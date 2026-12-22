-- Owners with a valid edit code may append substitutes while the team is pending.
-- Existing players keep their order and stay locked unless another team was approved with them.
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
      if original is not null and not exists(select 1 from private.s2_memberships where tiktok=original->>'tiktok') then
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
