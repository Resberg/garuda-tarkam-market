-- Publish only scoreboard fields for registered LIVE players.
create table private.s2_hall_stats (
  singleton boolean primary key default true check(singleton),
  cards jsonb not null check(jsonb_typeof(cards)='array')
);
alter table private.s2_hall_stats enable row level security;
revoke all on private.s2_hall_stats from public,anon,authenticated;
grant select,insert,update on private.s2_hall_stats to anon;
create policy hall_stats_read on private.s2_hall_stats for select to anon using (true);
create policy hall_stats_insert on private.s2_hall_stats for insert to anon with check ((select private.s2_can_sync()));
create policy hall_stats_update on private.s2_hall_stats for update to anon using ((select private.s2_can_sync())) with check ((select private.s2_can_sync()));

create function public.s2_publish_stats(cards jsonb) returns integer
language plpgsql security invoker set search_path='' as $$
declare snapshot jsonb;
begin
  if not private.s2_can_sync() then raise insufficient_privilege; end if;
  if jsonb_typeof(cards) is distinct from 'array' or jsonb_array_length(cards)=0 then
    raise exception 'Daftar statistik kosong.';
  end if;
  select jsonb_agg(to_jsonb(t)) into snapshot from jsonb_to_recordset(cards) as t(
    name text,tiktok text,goals integer,assists integer,tackles integer,saves integer,
    passes integer,games integer,coins bigint,comments bigint,seconds bigint,likes bigint,motm integer)
  where length(trim(t.name)) between 1 and 32 and (t.tiktok is null or t.tiktok ~ '^[a-z0-9_.]{1,24}$')
    and least(goals,assists,tackles,saves,passes,games,coins,comments,seconds,likes,motm)>=0;
  if jsonb_array_length(snapshot) is distinct from jsonb_array_length(cards) then raise exception 'Statistik tidak valid.'; end if;
  insert into private.s2_hall_stats(cards) values(snapshot)
    on conflict(singleton) do update set cards=excluded.cards;
  return jsonb_array_length(snapshot);
end $$;

create function public.s2_hall_stats() returns jsonb
language sql stable security invoker set search_path='' as $$
  select coalesce((select cards from private.s2_hall_stats where singleton),'[]'::jsonb)
$$;
revoke all on function public.s2_publish_stats(jsonb),public.s2_hall_stats() from public,authenticated;
grant execute on function public.s2_publish_stats(jsonb),public.s2_hall_stats() to anon;
notify pgrst,'reload schema';
