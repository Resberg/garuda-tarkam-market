create table private.s2_levels (
  ref text primary key,
  tier text not null check (tier in ('Akademi','Tim Kota','Timnas')),
  club text check(length(club)<=60)
);
alter table private.s2_levels enable row level security;
revoke all on private.s2_levels from public, anon, authenticated;
grant select,insert,update,delete on private.s2_levels to anon;
create policy read_levels on private.s2_levels for select to anon using (true);
create policy insert_levels on private.s2_levels for insert to anon with check ((select private.s2_can_sync()));
create policy update_levels on private.s2_levels for update to anon using ((select private.s2_can_sync())) with check ((select private.s2_can_sync()));
create policy delete_levels on private.s2_levels for delete to anon using ((select private.s2_can_sync()));

create function public.s2_sync_rosters(roster jsonb,unlinked jsonb) returns integer
language plpgsql security invoker set search_path='' as $$
declare n integer;
begin
  if not private.s2_can_sync() then raise insufficient_privilege; end if;
  n:=public.s2_sync_directory(roster,unlinked);
  insert into private.s2_levels as old(ref,tier,club)
  select p->>'tiktok',p->>'tier',p->>'club' from jsonb_array_elements(roster) items(p)
  union all
  select '#'||ord,p->>'tier',p->>'club' from jsonb_array_elements(unlinked) with ordinality items(p,ord)
  on conflict(ref) do update set tier=excluded.tier,club=excluded.club where old is distinct from excluded;
  delete from private.s2_levels where ref not in
    (select tiktok from private.s2_players union all select '#'||slot from private.s2_unlinked);
  return n;
end $$;

create function public.s2_rosters() returns jsonb
language sql stable security invoker set search_path='' as $$
  with cards as (
    select tiktok ref,tiktok,name,number,ovr,role,style from private.s2_players
    union all
    select '#'||slot,null,name,number,ovr,role,style from private.s2_unlinked
  )
  select coalesce(jsonb_agg(jsonb_build_object('name',c.name,'tiktok',c.tiktok,'number',c.number,
   'ovr',c.ovr,'role',c.role,'style',c.style,'tier',l.tier,'club',l.club,'team',t.name)
   order by c.ovr desc,c.name,c.ref),'[]'::jsonb)
  from cards c left join private.s2_levels l using(ref)
  left join private.s2_memberships m on m.tiktok=c.tiktok
  left join public.season2_teams t on t.id=m.team_id and t.status='approved'
$$;
revoke all on function public.s2_rosters(), public.s2_sync_rosters(jsonb,jsonb) from public,authenticated;
grant execute on function public.s2_rosters(), public.s2_sync_rosters(jsonb,jsonb) to anon;
notify pgrst,'reload schema';
