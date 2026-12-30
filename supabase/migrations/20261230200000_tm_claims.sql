begin;
-- A claim only queues a request. The link itself is the admin's edit in private.s2_league.
create table private.tm_claims(
 account uuid not null references private.tm_accounts(id) on delete cascade,
 player text not null check(player ~ '^[A-Za-z0-9._-]{1,80}$'),
 status text not null default 'wait' check(status in ('wait','no')),
 created timestamptz not null default now(),
 primary key(account,player)
);
create unique index tm_claims_one_open on private.tm_claims(account) where status='wait';
alter table private.tm_claims enable row level security;
revoke all on private.tm_claims from public,anon,authenticated;
create trigger tm_after_claim after insert or update on private.tm_claims for each row execute function private.tm_dashboard_hint();

-- pick: null reads, '' withdraws the open claim, anything else claims that player.
create function public.tm_claim(ticket text,pick text default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid; who text; reason text;
begin
 if ticket is null or ticket !~ '^[a-f0-9]{64}$' then return null;end if;
 select a.id,a.handle into uid,who from private.tm_sessions s join private.tm_accounts a on a.id=s.account
 where s.digest=encode(sha256(convert_to(ticket,'UTF8')),'hex') and s.expires>now();
 if uid is null then return null;end if;
 if pick is not null then
  perform 1 from private.tm_accounts where id=uid for update;
  if pick='' then
   delete from private.tm_claims where account=uid and status='wait';
  elsif pick !~ '^[A-Za-z0-9._-]{1,80}$' then reason:='Pemain tidak dikenal.';
  elsif exists(select from private.tm_claims where account=uid and player=pick and status='no') then reason:='Klaim untuk pemain ini sudah ditolak admin.';
  elsif (select count(*) from private.tm_claims where account=uid and status='no')>=5 then reason:='Klaim akun ini sudah ditolak 5 kali. Hubungi admin.';
  elsif exists(select from private.s2_league l where nullif(lower(ltrim(l.changes->'playerEdits'->pick->>'tiktok','@')),'')<>who) then reason:='Pemain ini sudah tersambung ke akun lain.';
  else
   delete from private.tm_claims where account=uid and status='wait' and player<>pick;
   insert into private.tm_claims(account,player) values(uid,pick) on conflict do nothing;
  end if;
 end if;
 return jsonb_build_object('wait',(select player from private.tm_claims where account=uid and status='wait'),
  'rejected',coalesce((select jsonb_agg(player) from private.tm_claims where account=uid and status='no'),'[]'),'error',reason);
end $$;

create function public.tm_claims(reject_account uuid default null,reject_player text default null) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if private.s2_admin() is not true then raise insufficient_privilege;end if;
 if reject_account is not null then
  update private.tm_claims set status='no' where account=reject_account and player=reject_player and status='wait';
 end if;
 return coalesce((select jsonb_agg(x) from (
  select c.account,c.player,a.handle,c.created,
   coalesce(lower(ltrim(l.changes->'playerEdits'->c.player->>'tiktok','@'))=a.handle,false) linked
  from private.tm_claims c join private.tm_accounts a on a.id=c.account cross join private.s2_league l
  where c.status='wait' order by c.created limit 300) x),'[]');
end $$;
revoke all on function public.tm_claim(text,text),public.tm_claims(uuid,text) from public,anon,authenticated;
grant execute on function public.tm_claim(text,text),public.tm_claims(uuid,text) to anon;
notify pgrst,'reload schema';
commit;
