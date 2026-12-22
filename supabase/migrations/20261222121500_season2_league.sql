-- Season 2 only. The approval roster stays intact as the registration record.
create table private.s2_league (
 singleton boolean primary key default true check(singleton),
 revision integer not null default 0,
 changes jsonb not null default '{}' check(jsonb_typeof(changes)='object'),
 moves jsonb not null default '{}' check(jsonb_typeof(moves)='object')
);
insert into private.s2_league default values;
alter table private.s2_league enable row level security;
revoke all on private.s2_league from public, anon, authenticated;
grant select,update on private.s2_league to anon;
create policy league_reads on private.s2_league for select to anon using(true);
create policy league_writes on private.s2_league for update to anon
 using ((select private.s2_admin())) with check ((select private.s2_admin()));

create function public.s2_league_read() returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object('revision',revision,'changes',changes,'moves',moves) from private.s2_league
$$;

create function public.s2_league_save(expected integer, patch jsonb, assignments jsonb, approved_ids uuid[])
returns integer language plpgsql security invoker set search_path='' as $$
declare next_version integer;
begin
 if not coalesce(private.s2_admin(),false) then raise insufficient_privilege; end if;
 if jsonb_typeof(patch) is distinct from 'object' or jsonb_typeof(assignments) is distinct from 'object'
    or octet_length(patch::text)>5000000 then raise exception 'Data liga tidak valid.'; end if;
 perform pg_advisory_xact_lock(72003,1);
 if array(select id from public.season2_teams where status='approved' order by id)
    is distinct from array(select unnest(approved_ids) order by 1)
 then raise exception 'Daftar klub berubah. Klik Sync lalu ulangi.'; end if;
 update private.s2_league set revision=revision+1,changes=patch,moves=assignments
 where revision=expected returning revision into next_version;
 if not found then raise exception 'Data Season 2 berubah. Klik Sync lalu ulangi.'; end if;
 return next_version;
end $$;
revoke all on function public.s2_league_save(integer,jsonb,jsonb,uuid[]), public.s2_league_read() from public, authenticated;
grant execute on function public.s2_league_save(integer,jsonb,jsonb,uuid[]), public.s2_league_read() to anon;

create view private.s2_current_members with (security_invoker=true) as
 select m.tiktok,t.name from private.s2_memberships m
 join public.season2_teams t on t.id=m.team_id and t.status='approved'
 where not exists (select from private.s2_league l where l.moves ? m.tiktok)
 union all
 select e.key,e.value from private.s2_league l cross join lateral jsonb_each_text(l.moves) e
 where e.value is not null;
grant select on private.s2_current_members to anon;

create or replace function public.s2_approved_team(handle text) returns table(team text)
language sql stable security invoker set search_path='' as $$
 select m.name from private.s2_current_members m where m.tiktok=lower(regexp_replace(btrim(handle),'^@',''))
$$;

-- Serialize approvals and transfers. Reopening a club requires its roster changes to be undone first.
create or replace function private.s2_exclusive_roster() returns trigger
language plpgsql security definer set search_path='' as $$
declare username text; owner_name text;
begin
 perform pg_advisory_xact_lock(72003,1);
 if new.status='approved' or (tg_op='UPDATE' and old.status='approved') then
   update private.s2_league set revision=revision+1;
 end if;
 if tg_op='UPDATE' and old.status='approved' then
   if new.status<>'approved' and exists(
     select from private.s2_league l where exists(select from jsonb_each_text(l.moves) e where e.value=old.name)
      or exists(select from private.s2_memberships m where m.team_id=old.id and l.moves ? m.tiktok)
      or exists(select from jsonb_array_elements(l.changes->'addedMatches') g
        where 's2-'||old.id::text in (g->>'home',g->>'away'))
   ) then raise exception 'Batalkan transfer dan pertandingan terkait di Riwayat S2 terlebih dahulu.'; end if;
   delete from private.s2_memberships where team_id=old.id;
 end if;
 if new.status='rejected' or (tg_op='UPDATE' and new.status='pending' and old.players=new.players) then return new; end if;
 for username in select lower(p->>'tiktok') from jsonb_array_elements(new.players) p order by 1 loop
   if tg_op='UPDATE' and old.status='approved' and new.status='approved' then
     if not exists(select from jsonb_array_elements(old.players) p where lower(p->>'tiktok')=username) then
       raise exception 'Akun pengajuan yang disetujui tidak boleh diganti.';
     end if;
     insert into private.s2_memberships values(username,new.id);
     continue;
   end if;
   select name into owner_name from private.s2_current_members where tiktok=username;
   if found then raise exception '@% sudah masuk tim %. Pilih pemain lain.',username,owner_name; end if;
   if new.status='approved' then
     delete from private.s2_memberships where tiktok=username;
     update private.s2_league set moves=moves-username,revision=revision+1 where moves ? username;
     insert into private.s2_memberships values(username,new.id);
   end if;
 end loop;
 return new;
end $$;

create or replace function public.s2_search_live(prefix text)
returns table(tiktok text,name text,number text,ovr integer,role text,style text,team text)
language sql stable security invoker set search_path='' as $$
  with q as (select lower(regexp_replace(btrim(prefix),'^@','')) term)
  select p.*, t.name from private.s2_players p cross join q
  left join private.s2_current_members t on t.tiktok=p.tiktok
  where term ~ '^[a-z0-9_.]{1,24}$' and
    ((length(term)>=2 and starts_with(p.tiktok,term)) or p.tiktok=term)
  order by (p.tiktok=term) desc, p.tiktok limit 8
$$;
create or replace function public.s2_refresh_live(handles text[])
returns table(tiktok text,name text,number text,ovr integer,role text,style text,team text)
language sql stable security invoker set search_path='' as $$
  select p.*, t.name from private.s2_players p
  left join private.s2_current_members t on t.tiktok=p.tiktok
  where cardinality(handles) between 1 and 99 and p.tiktok=any(handles)
$$;
create or replace function public.s2_lookup_players(prefix text)
returns table(tiktok text,name text,number text,ovr integer,role text,style text,team text)
language sql stable security invoker set search_path='' as $$
  with q as (select lower(regexp_replace(btrim(prefix),'^@','')) term, starts_with(btrim(prefix),'@') handle_only),
  cards as (
    select p.tiktok,p.name,p.number,p.ovr,p.role,p.style from private.s2_players p
    union all
    select null::text,u.name,u.number,u.ovr,u.role,u.style from private.s2_unlinked u
  )
  select c.*,t.name from cards c cross join q
  left join private.s2_current_members t on t.tiktok=c.tiktok
  where length(term) between 1 and 64 and (
    c.tiktok=term or (not handle_only and lower(c.name)=term) or
    (length(term)>=2 and (strpos(c.tiktok,term)>0 or
      (not handle_only and strpos(lower(c.name),term)>0))))
  order by case when c.tiktok=term then 0 when lower(c.name)=term then 1
    when starts_with(c.tiktok,term) then 2 when starts_with(lower(c.name),term) then 3 else 4 end,
    c.tiktok, c.name, c.number
  limit 8
$$;

create or replace function public.s2_rosters() returns jsonb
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
  left join private.s2_current_members t on t.tiktok=c.tiktok
$$;

create or replace function private.s2_validate_replacements() returns trigger
language plpgsql security invoker set search_path='' as $$
declare
  original jsonb;
  item jsonb;
  chosen text;
  card private.s2_players%rowtype;
  lineup jsonb := '[]'::jsonb;
  usernames text[] := '{}';
  shirts integer[] := '{}';
  total integer := 0;
  i integer := 0;
begin
  if old.status<>'pending' or new.status<>'pending' or new.name is distinct from old.name or
     new.formation is distinct from old.formation or not public.s2_can_replace(old.id) then
    raise insufficient_privilege;
  end if;
  if jsonb_typeof(new.players) is distinct from 'array' or jsonb_array_length(new.players) not between jsonb_array_length(old.players) and 99 then
    raise exception 'Jumlah pemain tidak valid. Muat ulang dan periksa lagi.';
  end if;
  for item in select value from jsonb_array_elements(new.players) with ordinality order by ordinality loop
    original := old.players->i; -- null for an added substitute
    i := i+1;
    if item->>'previous' is distinct from original->>'tiktok' then
      raise exception 'Skuad telah berubah. Muat ulang dan periksa lagi.';
    end if;
    chosen := lower(btrim(item->>'tiktok'));
    if original is null or chosen is distinct from original->>'tiktok' then
      if original is not null and not exists(select 1 from private.s2_current_members where tiktok=original->>'tiktok') then
        raise exception 'Pemain ke-% masih tersedia dan tidak boleh diganti.',i;
      end if;
      select * into card from private.s2_players where tiktok=chosen;
      if not found then raise exception 'Pemain ke-% belum terdaftar di LIVE.',i; end if;
      if item->>'number' is distinct from card.number or item->>'ovr' is distinct from card.ovr::text then
        raise exception 'Profil @% berubah. Pilih ulang.',chosen;
      end if;
      item := to_jsonb(card) || jsonb_build_object('pos',case when i<=11 then original->>'pos' else card.role end);
    else
      item := original;
    end if;
    if chosen=any(usernames) then raise exception '@% sudah ada di skuad.',chosen; end if;
    if (item->>'number')::integer=any(shirts) then raise exception 'Nomor % sudah dipakai.',item->>'number'; end if;
    usernames := array_append(usernames,chosen);
    shirts := array_append(shirts,(item->>'number')::integer);
    total := total+(item->>'ovr')::integer;
    lineup := lineup || jsonb_build_array(item);
  end loop;
  if total>88*i then raise exception 'Rata-rata OVR maksimal 88.'; end if;
  new.players := lineup;
  return new;
end $$;
notify pgrst,'reload schema';
