-- Only the live host has a writer key. No TikTok IDs, chat, gifts or XP are synced.
create table private.s2_writer (
  singleton boolean primary key default true check (singleton),
  key_digest text not null check (length(key_digest)=64)
);
alter table private.s2_writer enable row level security;
revoke all on private.s2_writer from public,anon,authenticated;
create function private.s2_can_sync() returns boolean
language sql stable security definer set search_path='' as $$
  select exists(select 1 from private.s2_writer where key_digest =
    encode(sha256(convert_to(current_setting('request.headers',true)::jsonb->>'x-s2-sync','UTF8')),'hex'))
$$;
revoke all on function private.s2_can_sync() from public,authenticated;
grant execute on function private.s2_can_sync() to anon;

create table private.s2_players (
  tiktok text primary key check (tiktok ~ '^[a-z0-9_.]{1,24}$' and right(tiktok,1)<>'.'),
  name text not null check (length(btrim(name)) between 1 and 32),
  number text not null check (number ~ '^(0?[1-9]|[1-9][0-9])$'),
  ovr integer not null check (ovr between 1 and 99),
  role text not null check (role in ('GK','BACK','CM','CDM','CAM','LW','RW','ST')),
  style text not null check (length(style) between 1 and 100)
);
alter table private.s2_players enable row level security;
revoke all on private.s2_players from public,authenticated;
grant select,insert,update,delete on private.s2_players to anon;
-- The private schema is not exposed by PostgREST.
create policy read_for_lookup on private.s2_players for select to anon using (true);
create policy sync_insert on private.s2_players for insert to anon with check ((select private.s2_can_sync()));
create policy sync_update on private.s2_players for update to anon using ((select private.s2_can_sync())) with check ((select private.s2_can_sync()));
create policy sync_delete on private.s2_players for delete to anon using ((select private.s2_can_sync()));

create function public.s2_sync_live(roster jsonb) returns integer
language plpgsql security invoker set search_path='' as $$
begin
  if not private.s2_can_sync() then raise insufficient_privilege; end if;
  if roster is null or jsonb_array_length(roster) < 1 then raise exception 'Data kosong'; end if;
  perform pg_advisory_xact_lock(721702);
  insert into private.s2_players as old
  select * from jsonb_populate_recordset(null::private.s2_players,roster)
  on conflict(tiktok) do update set name=excluded.name,number=excluded.number,
    ovr=excluded.ovr,role=excluded.role,style=excluded.style
  where old is distinct from excluded;
  delete from private.s2_players where tiktok not in (select p->>'tiktok' from jsonb_array_elements(roster) p);
  return (select count(*) from private.s2_players);
end $$;

create function public.s2_search_live(prefix text)
returns table(tiktok text,name text,number text,ovr integer,role text,style text)
language sql stable security invoker set search_path='' as $$
  with q as (select lower(regexp_replace(btrim(prefix),'^@','')) term)
  select p.* from private.s2_players p cross join q
  where term ~ '^[a-z0-9_.]{1,24}$' and
    ((length(term)>=2 and starts_with(p.tiktok,term)) or p.tiktok=term)
  order by (p.tiktok=term) desc, p.tiktok limit 8
$$;

create function public.s2_refresh_live(handles text[])
returns table(tiktok text,name text,number text,ovr integer,role text,style text)
language sql stable security invoker set search_path='' as $$
  select p.* from private.s2_players p where cardinality(handles) between 1 and 99 and p.tiktok=any(handles)
$$;
revoke all on function public.s2_search_live(text),public.s2_refresh_live(text[]),public.s2_sync_live(jsonb) from public,authenticated;
grant execute on function public.s2_search_live(text),public.s2_refresh_live(text[]),public.s2_sync_live(jsonb) to anon;
