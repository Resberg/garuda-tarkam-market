-- An approved starter or substitute belongs to exactly one team.
lock table public.season2_teams in share row exclusive mode;
create table private.s2_memberships (
  tiktok text primary key,
  team_id uuid not null references public.season2_teams(id) on delete cascade
);
create index s2_membership_team on private.s2_memberships(team_id);
alter table private.s2_memberships enable row level security;
revoke all on private.s2_memberships from public,anon,authenticated;
grant select on private.s2_memberships to anon;
create policy visible_memberships on private.s2_memberships for select to anon using (true);

insert into private.s2_memberships(tiktok,team_id)
select lower(p->>'tiktok'), t.id from public.season2_teams t
cross join lateral jsonb_array_elements(t.players) p where t.status='approved';

-- Run after validation. Status-only reviews cannot change the submitted roster.
-- Only this trigger writes membership rows. The unique key serializes competing approvals.
create function private.s2_exclusive_roster() returns trigger
language plpgsql security definer set search_path='' as $$
declare
  username text;
  owner_name text;
begin
  if tg_op='UPDATE' and old.status='approved' then
    delete from private.s2_memberships where team_id=old.id;
  end if;
  if new.status='rejected' or (tg_op='UPDATE' and new.status='pending' and old.players=new.players) then
    return new;
  end if;
  for username in select lower(p->>'tiktok') from jsonb_array_elements(new.players) p order by 1 loop
    perform pg_advisory_xact_lock(72002,hashtext(username));
    select t.name into owner_name from private.s2_memberships m
    join public.season2_teams t on t.id=m.team_id where m.tiktok=username;
    if found then
      raise exception '@% sudah masuk tim %. Pilih pemain lain.', username, owner_name;
    end if;
    if new.status='approved' then
      insert into private.s2_memberships values(username,new.id);
    end if;
  end loop;
  return new;
end $$;
revoke all on function private.s2_exclusive_roster() from public,anon,authenticated;
create trigger exclusive_roster after insert or update of players,status
on public.season2_teams for each row execute function private.s2_exclusive_roster();

drop function public.s2_search_live(text), public.s2_refresh_live(text[]);
create function public.s2_search_live(prefix text)
returns table(tiktok text,name text,number text,ovr integer,role text,style text,team text)
language sql stable security invoker set search_path='' as $$
  with q as (select lower(regexp_replace(btrim(prefix),'^@','')) term)
  select p.*, t.name from private.s2_players p cross join q
  left join private.s2_memberships m on m.tiktok=p.tiktok
  left join public.season2_teams t on t.id=m.team_id and t.status='approved'
  where term ~ '^[a-z0-9_.]{1,24}$' and
    ((length(term)>=2 and starts_with(p.tiktok,term)) or p.tiktok=term)
  order by (p.tiktok=term) desc, p.tiktok limit 8
$$;
create function public.s2_refresh_live(handles text[])
returns table(tiktok text,name text,number text,ovr integer,role text,style text,team text)
language sql stable security invoker set search_path='' as $$
  select p.*, t.name from private.s2_players p
  left join private.s2_memberships m on m.tiktok=p.tiktok
  left join public.season2_teams t on t.id=m.team_id and t.status='approved'
  where cardinality(handles) between 1 and 99 and p.tiktok=any(handles)
$$;
revoke all on function public.s2_search_live(text),public.s2_refresh_live(text[]) from public,authenticated;
grant execute on function public.s2_search_live(text),public.s2_refresh_live(text[]) to anon;
