-- Only the Supabase project owner can retrieve the admin code in Table Editor.
create schema if not exists private;
create table public.season2_access (
  singleton boolean primary key default true check (singleton),
  admin_code uuid not null default gen_random_uuid()
);
alter table public.season2_access enable row level security;
revoke all on public.season2_access from public, anon, authenticated;
insert into public.season2_access default values;

create function private.s2_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.season2_access
    where admin_code::text = (current_setting('request.headers', true)::jsonb ->> 'x-s2-admin')
  )
$$;
revoke all on function private.s2_admin() from public;
grant usage on schema private to anon;
grant execute on function private.s2_admin() to anon;
grant select (singleton) on public.season2_access to anon;
create policy check_code on public.season2_access for select to anon using ((select private.s2_admin()));

create function private.s2_validate() returns trigger
language plpgsql set search_path = '' as $$
declare
  p jsonb;
  total integer := 0;
  shirts integer[] := '{}';
  handles text[] := '{}';
  n integer;
  slots text[];
  i integer := 0;
begin
  slots := string_to_array(case new.formation
    when '4-3-3' then 'GK RB CB CB LB CM CM CM LW ST RW'
    when '4-2-3-1' then 'GK RB CB CB LB CDM CDM RW CAM LW ST'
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
    if jsonb_typeof(p) <> 'object' or not (p ?& array['name','tiktok','number','ovr','pos','style'])
      or p - array['name','tiktok','number','ovr','pos','style'] <> '{}'::jsonb
      or jsonb_typeof(p->'name') <> 'string' or jsonb_typeof(p->'tiktok') <> 'string'
      or jsonb_typeof(p->'style') <> 'string' or jsonb_typeof(p->'pos') <> 'string'
      or jsonb_typeof(p->'number') <> 'number' or jsonb_typeof(p->'ovr') <> 'number'
      or p->>'number' !~ '^[1-9][0-9]?$' or p->>'ovr' !~ '^[1-9][0-9]?$'
      or char_length(p->>'name') > 32 or char_length(p->>'style') > 80
      or p->>'name' !~ '[^[:space:]]' or p->>'style' !~ '[^[:space:]]'
      or p->>'tiktok' !~ '^[A-Za-z0-9_.]{1,24}$' or right(p->>'tiktok',1) = '.'
      or p->>'pos' not in ('GK','RB','CB','LB','LWB','RWB','CDM','CM','CAM','LM','RM','LW','RW','ST')
      or (i <= 11 and p->>'pos' <> slots[i]) then
      raise exception 'Data pemain tidak valid';
    end if;
    n := (p->>'number')::integer;
    if n = any(shirts) or lower(p->>'tiktok') = any(handles) then
      raise exception 'Nomor atau akun TikTok ganda';
    end if;
    shirts := array_append(shirts,n);
    handles := array_append(handles,lower(p->>'tiktok'));
    total := total + (p->>'ovr')::integer;
  end loop;
  if total > 88*i then raise exception 'Rata-rata OVR maksimal 88'; end if;
  return new;
end $$;

create table public.season2_teams (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  name text not null check (char_length(name) between 1 and 40),
  formation text not null,
  players jsonb not null
);
create trigger validate_squad before insert or update of name,formation,players
on public.season2_teams for each row execute function private.s2_validate();
create unique index s2_active_name on public.season2_teams (lower(name)) where status <> 'rejected';
create index s2_queue on public.season2_teams (status,created_at);
alter table public.season2_teams enable row level security;
revoke all on public.season2_teams from public, anon, authenticated;
grant select, insert (name,formation,players), update (status) on public.season2_teams to anon;
create policy submit on public.season2_teams for insert to anon with check (status = 'pending');
create policy visible on public.season2_teams for select to anon
  using (status = 'approved' or (select private.s2_admin()));
create policy review on public.season2_teams for update to anon
  using ((select private.s2_admin())) with check ((select private.s2_admin()));
