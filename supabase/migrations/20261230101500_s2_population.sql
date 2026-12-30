begin;
create table private.s2_population(singleton boolean primary key default true check(singleton), followers bigint not null check(followers between 1 and 3000000000), synced timestamptz not null default now());
alter table private.s2_population enable row level security;
revoke all on private.s2_population from public,anon,authenticated;
create function public.s2_population_read() returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('followers',followers,'synced',synced) from private.s2_population where singleton
$$;
create function public.s2_population_write(total bigint) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if private.s2_can_sync() is not true then raise insufficient_privilege; end if;
 insert into private.s2_population(followers) values(total) on conflict(singleton) do update set followers=excluded.followers,synced=now();
 return true;
end $$;
revoke all on function public.s2_population_read(),public.s2_population_write(bigint) from public,authenticated;
grant execute on function public.s2_population_read(),public.s2_population_write(bigint) to anon;
notify pgrst,'reload schema';
commit;
