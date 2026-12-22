-- Owner edits remain subject to replace_pending and validate_owner_swaps.
alter table public.season2_teams add column squad_revision integer not null default 0;
grant update(formation) on public.season2_teams to anon;

create function private.s2_bump_revision() returns trigger language plpgsql security invoker set search_path='' as $$
begin
  new.squad_revision := old.squad_revision + 1;
  return new;
end $$;
revoke all on function private.s2_bump_revision() from public,anon,authenticated;
create trigger bump_revision before update on public.season2_teams
for each row execute function private.s2_bump_revision();

create or replace function private.s2_validate_replacements() returns trigger
language plpgsql security invoker set search_path='' as $$
declare
  item jsonb;
  card private.s2_players%rowtype;
  lineup jsonb := '[]';
  usernames text[] := '{}';
  shirts integer[] := '{}';
  total integer := 0;
  i integer := 0;
  slots text[];
  n integer;
  club text;
begin
  if old.status <> 'pending' or new.status <> 'pending' or new.name is distinct from old.name
     or not public.s2_can_replace(old.id) then raise insufficient_privilege; end if;
  slots := string_to_array(case new.formation
    when '4-3-3' then 'GK RB CB CB LB CM CM CM LW ST RW'
    when '4-2-3-1' then 'GK RB CB CB LB CDM CDM RW CAM LW ST'
    when '4-2-4' then 'GK RB CB CB LB CM CM LW ST ST RW'
    when '4-4-2' then 'GK RB CB CB LB RM CM CM LM ST ST'
    when '3-5-2' then 'GK CB CB CB RWB LWB CM CM CM ST ST'
    when '5-3-2' then 'GK CB CB CB LWB RWB CM CM CM ST ST'
    when '4-3-1-2' then 'GK RB CB CB LB CM CM CM CAM ST ST'
    end, ' ');
  if slots is null or jsonb_typeof(new.players) is distinct from 'array' or
     jsonb_array_length(new.players) not between 11 and 99 then
    raise exception 'Pilih formasi dan isi 11–99 pemain.';
  end if;
  for item in select value from jsonb_array_elements(new.players) with ordinality order by ordinality loop
    i := i+1;
    if jsonb_typeof(item) <> 'object' or item - 'tiktok' - 'number' <> '{}'::jsonb then
      raise exception 'Hanya akun dan nomor punggung yang boleh dikirim. Muat ulang editor.';
    end if;
    select * into card from private.s2_players where tiktok=lower(btrim(item->>'tiktok'));
    if not found then raise exception 'Pemain ke-% belum terdaftar di LIVE.',i; end if;
    select name into club from private.s2_current_members where tiktok=card.tiktok;
    if found then raise exception '@% sudah masuk %.',card.tiktok,club; end if;
    if card.tiktok=any(usernames) then raise exception '@% sudah ada di skuad.',card.tiktok; end if;
    if coalesce(item->>'number','') !~ '^([1-9]|[0-9][1-9]|[1-9]0)$' then
      raise exception 'Nomor punggung harus 1–99.';
    end if;
    n := (item->>'number')::integer;
    if n=any(shirts) then raise exception 'Nomor % sudah dipakai.',n; end if;
    shirts := array_append(shirts,n);
    usernames := array_append(usernames,card.tiktok);
    total := total+card.ovr;
    lineup := lineup || jsonb_build_array(to_jsonb(card) || jsonb_build_object(
      'pos',coalesce(slots[i],card.role),'number',n::text));
  end loop;
  if total>88*i then raise exception 'Rata-rata OVR maksimal 88.'; end if;
  new.players := lineup;
  return new;
end $$;

create function public.s2_reject_revision(target uuid,reason text,expected integer) returns boolean
language plpgsql security invoker set search_path='' as $$
begin
  if not coalesce(private.s2_admin(),false) then raise insufficient_privilege; end if;
  perform set_config('tarkam.reason',coalesce(reason,''),true);
  update public.season2_teams set status='rejected' where id=target and status='pending' and squad_revision=expected;
  return found;
end $$;
revoke all on function public.s2_reject_revision(uuid,text,integer) from public,authenticated;
grant execute on function public.s2_reject_revision(uuid,text,integer) to anon;
notify pgrst,'reload schema';
