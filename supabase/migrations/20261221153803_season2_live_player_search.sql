-- Legacy cards are searchable by display name only. They cannot be selected
-- or enrolled until the live server has seen their real TikTok handle.
create table private.s2_unlinked (
  slot integer primary key,
  name text not null check (length(btrim(name)) between 1 and 32),
  number text not null check (number ~ '^(0?[1-9]|[1-9][0-9])$'),
  ovr integer not null check (ovr between 1 and 99),
  role text not null check (role in ('GK','BACK','CM','CDM','CAM','LW','RW','ST')),
  style text not null check (length(style) between 1 and 100)
);
alter table private.s2_unlinked enable row level security;
revoke all on private.s2_unlinked from public, anon, authenticated;
grant select,insert,update,delete on private.s2_unlinked to anon;
create policy lookup on private.s2_unlinked for select to anon using (true);
create policy sync_insert on private.s2_unlinked for insert to anon with check ((select private.s2_can_sync()));
create policy sync_update on private.s2_unlinked for update to anon using ((select private.s2_can_sync()));
create policy sync_delete on private.s2_unlinked for delete to anon using ((select private.s2_can_sync()));

create function public.s2_sync_directory(roster jsonb, unlinked jsonb) returns integer
language plpgsql security invoker set search_path='' as $$
declare
  linked integer;
begin
  -- Reuse the current writer check, transaction lock and profile validation.
  linked := public.s2_sync_live(roster);
  if jsonb_typeof(unlinked) is distinct from 'array' then raise exception 'Daftar kartu tidak valid'; end if;
  insert into private.s2_unlinked as old
    select ord::integer,p->>'name',p->>'number',(p->>'ovr')::integer,p->>'role',p->>'style'
    from jsonb_array_elements(unlinked) with ordinality as items(p,ord)
    on conflict(slot) do update set name=excluded.name, number=excluded.number, ovr=excluded.ovr,
      role=excluded.role,style=excluded.style where old is distinct from excluded;
  delete from private.s2_unlinked where slot>jsonb_array_length(unlinked);
  return linked + (select count(*)::integer from private.s2_unlinked);
end $$;

-- Literal matching avoids treating underscores in usernames as wildcards.
create function public.s2_lookup_players(prefix text)
returns table(tiktok text,name text,number text,ovr integer,role text,style text,team text)
language sql stable security invoker set search_path='' as $$
  with q as (select lower(regexp_replace(btrim(prefix),'^@','')) term, starts_with(btrim(prefix),'@') handle_only),
  cards as (
    select p.tiktok,p.name,p.number,p.ovr,p.role,p.style from private.s2_players p
    union all
    select null::text,u.name,u.number,u.ovr,u.role,u.style from private.s2_unlinked u
  )
  select c.*,t.name from cards c cross join q
  left join private.s2_memberships m on m.tiktok=c.tiktok
  left join public.season2_teams t on t.id=m.team_id and t.status='approved'
  where length(term) between 1 and 64 and (
    c.tiktok=term or (not handle_only and lower(c.name)=term) or
    (length(term)>=2 and (strpos(c.tiktok,term)>0 or
      (not handle_only and strpos(lower(c.name),term)>0))))
  order by case when c.tiktok=term then 0 when lower(c.name)=term then 1
    when starts_with(c.tiktok,term) then 2 when starts_with(lower(c.name),term) then 3 else 4 end,
    c.tiktok, c.name, c.number
  limit 8
$$;
revoke all on function public.s2_lookup_players(text),public.s2_sync_directory(jsonb,jsonb) from public,authenticated;
grant execute on function public.s2_lookup_players(text),public.s2_sync_directory(jsonb,jsonb) to anon;
notify pgrst,'reload schema';
