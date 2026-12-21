-- Admins may correct name, shirt number, OVR and position of the players in a submitted
-- squad. The same accounts stay in the same order; viewers still only submit (insert).
create or replace function private.s2_validate() returns trigger
language plpgsql set search_path='' as $$
declare
  p jsonb;
  o jsonb;
  player private.s2_players%rowtype;
  total integer := 0;
  shirts integer[] := '{}';
  handles text[] := '{}';
  slots text[];
  i integer := 0;
  n integer;
  lineup jsonb := '[]'::jsonb;
begin
  if tg_op='UPDATE' then
    if new.formation is distinct from old.formation or new.name is distinct from old.name then
      raise exception 'Nama tim dan formasi tidak bisa diubah';
    end if;
    if new.players is not distinct from old.players then return new; end if;
    if not private.s2_admin() then raise insufficient_privilege; end if;
    if jsonb_typeof(new.players) <> 'array' or jsonb_array_length(new.players) <> jsonb_array_length(old.players) then
      raise exception 'Jumlah pemain tidak boleh berubah';
    end if;
    for p, o in select a.v, b.v from jsonb_array_elements(new.players) with ordinality a(v,k)
        join jsonb_array_elements(old.players) with ordinality b(v,k) using (k) order by k loop
      i := i+1;
      if jsonb_typeof(p) <> 'object' or p->>'tiktok' is distinct from o->>'tiktok' then
        raise exception 'Pemain ke-% tidak boleh diganti, hanya datanya', i;
      end if;
      if jsonb_typeof(p->'name') <> 'string' or btrim(p->>'name') !~ '^.{1,32}$' then
        raise exception 'Nama pemain ke-% harus 1-32 huruf', i;
      end if;
      if coalesce(p->>'number','') !~ '^0?[1-9][0-9]?$' or (p->>'number')::integer > 99 then
        raise exception 'Nomor punggung pemain ke-% harus 1-99', i;
      end if;
      if coalesce(p->>'ovr','') !~ '^[1-9][0-9]?$' then
        raise exception 'OVR pemain ke-% harus 1-99', i;
      end if;
      if p->>'pos' is null or p->>'pos' not in ('GK','RB','CB','LB','LWB','RWB','CDM','CM','CAM','LM','RM','LW','RW','ST') then
        raise exception 'Posisi pemain ke-% tidak valid', i;
      end if;
      n := (p->>'number')::integer;
      if n = any(shirts) then raise exception 'Nomor punggung % dipakai dua kali', n; end if;
      shirts := array_append(shirts, n);
      total := total + (p->>'ovr')::integer;
      -- Keep LIVE-only fields (tiktok, role, style) from the reviewed snapshot.
      lineup := lineup || jsonb_build_array(o || jsonb_build_object('name', btrim(p->>'name'),
        'number', n::text, 'ovr', (p->>'ovr')::integer, 'pos', p->>'pos'));
    end loop;
    if total > 88*i then raise exception 'Rata-rata OVR maksimal 88'; end if;
    new.players := lineup;
    return new;
  end if;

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

-- The existing review policy already limits every update to the admin code.
grant update (players) on public.season2_teams to anon;
