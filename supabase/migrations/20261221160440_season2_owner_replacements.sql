-- Only the browser holding the private edit code can replace unavailable players.
-- No edit credential is present in a public team row or returned by roster reads.
create table private.s2_team_keys (
  team_id uuid primary key references public.season2_teams(id) on delete cascade,
  digest bytea not null
);
alter table private.s2_team_keys enable row level security;
revoke all on private.s2_team_keys from public, anon, authenticated;
grant select,insert,update on private.s2_team_keys to anon;

create function private.s2_edit_digest() returns bytea
language sql stable security invoker set search_path='' as $$
  select sha256(convert_to(nullif(current_setting('request.headers',true)::jsonb->>'x-s2-edit',''),'UTF8'))
$$;
revoke all on function private.s2_edit_digest() from public,authenticated;
grant execute on function private.s2_edit_digest() to anon;
create policy verify_key on private.s2_team_keys for select to anon
  using (digest=(select private.s2_edit_digest()) or (select private.s2_admin()));
create policy admin_issue on private.s2_team_keys for insert to anon
  with check ((select private.s2_admin()));
create policy admin_reset on private.s2_team_keys for update to anon
  using ((select private.s2_admin())) with check ((select private.s2_admin()));

-- Only attach a client-generated UUID to a NEW row. Legacy teams must be
-- verified by an admin, never claimed by submitting a public team ID.
create function private.s2_attach_key() returns trigger
language plpgsql security definer set search_path='' as $$
declare
  code text := current_setting('request.headers',true)::jsonb->>'x-s2-edit';
begin
  if code is null then return new; end if;
  if code !~ '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$' then
    raise exception 'Kode edit tidak valid. Muat ulang formulir.';
  end if;
  insert into private.s2_team_keys(team_id,digest) values (new.id,private.s2_edit_digest());
  return new;
end $$;
revoke all on function private.s2_attach_key() from public,anon,authenticated;
create trigger attach_team_key after insert on public.season2_teams
  for each row execute function private.s2_attach_key();

create function public.s2_issue_edit_code(target uuid) returns uuid
language plpgsql security invoker set search_path='' as $$
declare
  code uuid := gen_random_uuid();
begin
  if not private.s2_admin() then raise insufficient_privilege; end if;
  perform 1 from public.season2_teams where id=target and status='pending' for update;
  if not found then raise exception 'Tim sudah tidak menunggu keputusan.'; end if;
  insert into private.s2_team_keys(team_id,digest)
    values (target,sha256(convert_to(code::text,'UTF8')))
    on conflict (team_id) do update set digest=excluded.digest;
  return code;
end $$;

create function public.s2_can_replace(target uuid) returns boolean
language sql stable security invoker set search_path='' as $$
  select exists(select 1 from private.s2_team_keys k join public.season2_teams t on t.id=k.team_id
    where k.team_id=target and t.status='pending' and k.digest=private.s2_edit_digest())
$$;
revoke all on function public.s2_can_replace(uuid),public.s2_issue_edit_code(uuid) from public,authenticated;
grant execute on function public.s2_can_replace(uuid),public.s2_issue_edit_code(uuid) to anon;

create policy replace_pending on public.season2_teams for update to anon
  using (status='pending' and id in (select team_id from private.s2_team_keys where digest=private.s2_edit_digest()))
  with check (status='pending' and id in (select team_id from private.s2_team_keys where digest=private.s2_edit_digest()));

create function private.s2_validate_replacements() returns trigger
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
  if jsonb_typeof(new.players) is distinct from 'array' or jsonb_array_length(new.players)<>jsonb_array_length(old.players) then
    raise exception 'Jumlah pemain tidak boleh berubah.';
  end if;
  for original in select value from jsonb_array_elements(old.players) loop
    item := new.players->i;
    i := i+1;
    if item->>'previous' is distinct from original->>'tiktok' then
      raise exception 'Skuad telah berubah. Muat ulang dan periksa lagi.';
    end if;
    chosen := lower(btrim(item->>'tiktok'));
    if chosen is distinct from original->>'tiktok' then
      if not exists(select 1 from private.s2_memberships where tiktok=original->>'tiktok') then
        raise exception 'Pemain ke-% masih tersedia dan tidak boleh diganti.',i;
      end if;
      select * into card from private.s2_players where tiktok=chosen;
      if not found then raise exception 'Pengganti ke-% belum terdaftar di LIVE.',i; end if;
      if item->>'number' is distinct from card.number or item->>'ovr' is distinct from card.ovr::text then
        raise exception 'Profil @% berubah. Pilih ulang penggantinya.',chosen;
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
revoke all on function private.s2_validate_replacements() from public,anon,authenticated;

-- Keep the existing validation for submissions and admin corrections. The
-- existing exclusive_roster trigger checks every final lineup under lock.
drop trigger validate_squad on public.season2_teams;
create trigger validate_squad before insert on public.season2_teams
  for each row execute function private.s2_validate();
create trigger validate_admin_edits before update of name,formation,players on public.season2_teams
  for each row when (private.s2_admin()) execute function private.s2_validate();
create trigger validate_owner_swaps before update of name,formation,players on public.season2_teams
  for each row when (not private.s2_admin()) execute function private.s2_validate_replacements();
notify pgrst,'reload schema';
