create table private.tm_bid(day date, pid text, amount int not null check(amount between 1 and 1000000000), primary key(day,pid),unique(day,amount));
create table private.tm_sale(day date primary key,pid text,amount int);
create table private.tm_prize(period text,kind text,pid text,points bigint,primary key(period,kind,pid));
revoke all on private.tm_bid,private.tm_sale,private.tm_prize from public,anon,authenticated;
create function public.tm_market(ticket text,lot date default null,offer int default null) returns jsonb
language plpgsql security definer set search_path='' as $$
declare who text; uid uuid; today date; balance bigint; high int; mine int; reason text;
begin
 if ticket is null or ticket !~ '^[a-f0-9]{64}$' then return null; end if;
 select a.id,a.live_id into uid,who from private.tm_sessions s join private.tm_accounts a on s.account=a.id
 where s.digest=encode(sha256(convert_to(ticket,'UTF8')),'hex') and s.expires>now();
 if uid is null then return null;end if;
 if offer is not null then perform pg_advisory_xact_lock(72003,44);end if;
 today:=(clock_timestamp() at time zone 'Asia/Jakarta')::date;
 if who is not null then
 select (c.card->>'wallet')::bigint into balance from private.sb_career c where c.pid=who and private.tm_card(uid)->>'source'='live';
 if balance is null then who:=null; end if;
 end if;
 select coalesce(max(amount),0),max(amount) filter(where pid=who) into high,mine from private.tm_bid where day=today;
 if offer is not null then
 if lot is distinct from today then reason:='Item sudah berganti.';
 elsif balance is null then reason:='Hubungkan profil LIVE dahulu.';
 elsif offer<greatest(10,high+1) then reason:='Bid sudah terlampaui.';
 elsif offer>balance or offer>1000000000 then reason:='Saldo NB tidak cukup.';
 else
 insert into private.tm_bid values(today,who,offer) on conflict(day,pid) do update set amount=excluded.amount;
 high:=offer;mine:=offer;
 end if;
 end if;
 return jsonb_build_object('day',today,'now',floor(extract(epoch from clock_timestamp())*1000),'balance',balance,'high',high,'mine',mine,'error',reason,
 'awards',coalesce((select jsonb_agg(jsonb_build_array(period,kind,points) order by period desc) from private.tm_prize where pid=who),'[]'),
 'history',coalesce((select jsonb_agg(x order by x.day desc) from (select b.day,b.amount,case when s.day is null then 'Menunggu LIVE' when s.pid=who then 'Menang' when s.amount is null or b.amount>s.amount then 'Saldo kurang' else 'Kalah' end status from private.tm_bid b left join private.tm_sale s using(day) where b.pid=who and b.day<today order by b.day desc limit 60)x),'[]'));
end $$;
create function public.tm_market_sync(receipt jsonb default null, prizes jsonb default '[]') returns jsonb
language plpgsql security definer set search_path='' as $$
declare today date; due date; win text; price int;
begin
 if private.s2_can_sync() is not true then raise insufficient_privilege;end if;
 perform pg_advisory_xact_lock(72003,44);
 today:=(clock_timestamp() at time zone 'Asia/Jakarta')::date;
 insert into private.tm_prize select x->>0,x->>1,x->>2,(x->>3)::bigint from jsonb_array_elements(prizes)x
 where x->>0 < to_char(today,'YYYY-MM') and x->>1 in ('likes','comments','watchMs','coins') and (x->>3)::bigint>0 on conflict do nothing;
 select min(day) into due from private.tm_bid b where day<today and not exists(select from private.tm_sale s where s.day=b.day);
 if due is not null and receipt->>'day'=due::text then
 win:=receipt->>'pid'; price:=(receipt->>'amount')::int;
 if win is not null and not exists(select from private.tm_bid where day=due and pid=win and amount=price) then raise exception 'Invalid receipt';end if;
 insert into private.tm_sale values(due,win,price);
 return null;
 end if;
 if due is null then return null; end if;
 return jsonb_build_object('day',due,'bids',(select jsonb_agg(jsonb_build_object('pid',pid,'amount',amount) order by amount desc) from private.tm_bid where day=due));
end $$;
revoke all on function public.tm_market(text,date,int),public.tm_market_sync(jsonb,jsonb) from public,authenticated;
grant execute on function public.tm_market(text,date,int),public.tm_market_sync(jsonb,jsonb) to anon;
