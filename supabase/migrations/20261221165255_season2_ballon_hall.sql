-- Only display names, optional public handles and verified title counts
-- leave the live host. Keep the ranking separate from editable team sheets.
create table private.s2_ballon (
  singleton boolean primary key default true check(singleton),
  leaders jsonb not null check(jsonb_typeof(leaders)='array'),
  total integer not null check(total>0)
);
alter table private.s2_ballon enable row level security;
revoke all on private.s2_ballon from public, anon, authenticated;
grant select,insert,update on private.s2_ballon to anon;
create policy hall_read on private.s2_ballon for select to anon using (true);
create policy hall_publish on private.s2_ballon for insert to anon with check ((select private.s2_can_sync()));
create policy hall_update on private.s2_ballon for update to anon using ((select private.s2_can_sync())) with check ((select private.s2_can_sync()));

create function public.s2_publish_ballon(leaders jsonb) returns integer
language plpgsql security invoker set search_path='' as $$
declare
  snapshot jsonb;
  wins integer;
begin
  if not private.s2_can_sync() then raise insufficient_privilege; end if;
  if jsonb_typeof(leaders) is distinct from 'array' or jsonb_array_length(leaders)<1 then
    raise exception 'Daftar juara kosong.';
  end if;
  if exists(select 1 from jsonb_array_elements(leaders) t(p)
      where coalesce(length(btrim(p->>'name')),0) not between 1 and 32
        or jsonb_typeof(p->'name') is distinct from 'string'
        or coalesce(p->>'titles','') !~ '^[1-9][0-9]{0,7}$'
        or (p->>'tiktok' is not null and p->>'tiktok' !~ '^[a-z0-9_.]{1,24}$')) then
    raise exception 'Data juara tidak valid.';
  end if;
  select jsonb_agg(jsonb_build_object('name',p->>'name','tiktok',p->>'tiktok','titles',(p->>'titles')::integer)
        order by (p->>'titles')::integer desc,ord), sum((p->>'titles')::integer)
    into snapshot,wins from jsonb_array_elements(leaders) with ordinality t(p,ord);
  insert into private.s2_ballon as old(singleton,leaders,total) values(true,snapshot,wins)
    on conflict(singleton) do update set leaders=excluded.leaders,total=excluded.total
    where old.total<=excluded.total;
  if not found then raise exception 'Jumlah gelar lebih rendah dari arsip.'; end if;
  return jsonb_array_length(snapshot);
end $$;

create function public.s2_ballon_hall() returns jsonb
language sql stable security invoker set search_path='' as $$
  select coalesce((select leaders from private.s2_ballon where singleton),'[]'::jsonb)
$$;

-- Show admins whether a code already exists, without exposing codes or digests.
create function public.s2_key_status(targets uuid[]) returns table(team_id uuid)
language plpgsql stable security invoker set search_path='' as $$
begin
  if not private.s2_admin() then raise insufficient_privilege; end if;
  return query select k.team_id from private.s2_team_keys k where k.team_id=any(targets);
end $$;

revoke all on function public.s2_ballon_hall(),public.s2_publish_ballon(jsonb),public.s2_key_status(uuid[]) from public,authenticated;
grant execute on function public.s2_ballon_hall(),public.s2_publish_ballon(jsonb),public.s2_key_status(uuid[]) to anon;
notify pgrst,'reload schema';
