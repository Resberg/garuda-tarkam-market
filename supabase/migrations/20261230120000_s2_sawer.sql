begin;
create table private.s2_sawer(donation text primary key check(length(donation) between 8 and 80), donor text not null check(length(donor) between 1 and 80), amount bigint not null check(amount between 1 and 1000000000000), received timestamptz not null default now());
alter table private.s2_sawer enable row level security;
revoke all on private.s2_sawer from public,anon,authenticated;
create function public.s2_sawer_add(donation text,donor text,amount bigint) returns void language sql security definer set search_path='' as $$
 insert into private.s2_sawer(donation,donor,amount) values($1,$2,$3) on conflict do nothing
$$;
create function public.s2_sawer_top() returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce(jsonb_agg(jsonb_build_array(donor,total) order by total desc,donor),'[]') from (
  select (array_agg(donor order by received desc))[1] donor,sum(amount) total from private.s2_sawer group by lower(donor) order by 2 desc limit 100
 ) t
$$;
revoke all on function public.s2_sawer_add(text,text,bigint),public.s2_sawer_top() from public,anon,authenticated;
grant execute on function public.s2_sawer_add(text,text,bigint) to service_role;
grant execute on function public.s2_sawer_top() to anon;
notify pgrst,'reload schema';
commit;
