-- Materialize the authoritative LIVE snapshot only on submission. A later status
-- change by an admin preserves the exact lineup that the admin reviewed.
create or replace function private.s2_validate() returns trigger
language plpgsql set search_path='' as $$
declare
  p jsonb;
  player private.s2_players%rowtype;
  total integer := 0;
  shirts integer[] := '{}';
  handles text[] := '{}';
  slots text[];
  i integer := 0;
  lineup jsonb := '[]'::jsonb;
begin
  slots := string_to_array(case new.formation
    when '4-3-3' then 'GK RB CB CB LB CM CM CM LW ST RW'
    when '4-2-3-1' then 'GK RB CB CB LB CDM CDM RW CAM LW ST'
    when '4-2-4' then 'GK RB CB CB LB CM CM LW ST ST RW'
    when '4-4-2' then 'GK RB CB CB LB RM CM CM LM ST ST'
    when '3-5-2' then 'GK CB CB CB RWB LWB CM CM CM ST ST'
    when '5-3-2' then 'GK CB CB CB LWB RWB CM CM CM ST ST'
    when '4-3-1-2' then 'GK RB CB CB LB CM CM CM CAM ST ST'
    end, ' ');
  if slots is null or jsonb_typeof(new.players) <> 'array' or
      jsonb_array_length(new.players) not between 11 and 99 or
      octet_length(new.players::text) > 64000 then
    raise exception 'Formasi atau jumlah pemain tidak valid';
  end if;
  new.name := regexp_replace(new.name, '[[:space:]]+', ' ', 'g');
  new.name := btrim(new.name);
  for p in select jsonb_array_elements(new.players) loop
    i := i+1;
    select * into player from private.s2_players
      where tiktok=lower(regexp_replace(btrim(p->>'tiktok'),'^@',''));
    if not found then raise exception 'Pemain ke-% belum terdaftar di LIVE. Pilih ulang.', i; end if;
    if player.tiktok=any(handles) then raise exception 'Pemain sudah ada dalam skuad'; end if;
    if player.number::integer=any(shirts) then raise exception 'Nomor punggung % sudah dipakai',player.number; end if;
    if p->>'ovr' is distinct from player.ovr::text or p->>'number' is distinct from player.number or
       p->>'name' is distinct from player.name or p->>'style' is distinct from player.style or
       p->>'role' is distinct from player.role then
       raise exception 'Profil LIVE berubah. Perbarui skuad sebelum mengirim ulang.';
    end if;
    handles := array_append(handles,player.tiktok);
    shirts := array_append(shirts,player.number::integer);
    total := total + player.ovr;
    lineup := lineup || jsonb_build_array(to_jsonb(player) || jsonb_build_object('pos',coalesce(slots[i],player.role)));
  end loop;
  if total > 88*i then raise exception 'Rata-rata OVR maksimal 88'; end if;
  new.players := lineup;
  return new;
end $$;

-- LIVE needs the approved club name only, including for substitutes.
create function public.s2_approved_team(handle text)
returns table(team text)
language sql stable security invoker set search_path='' as $$
  select t.name
  from private.s2_memberships m
  join public.season2_teams t on t.id=m.team_id
  where t.status='approved'
    and m.tiktok=lower(regexp_replace(btrim(handle),'^@',''))
$$;
revoke all on function public.s2_approved_team(text) from public,authenticated;
grant execute on function public.s2_approved_team(text) to anon;
