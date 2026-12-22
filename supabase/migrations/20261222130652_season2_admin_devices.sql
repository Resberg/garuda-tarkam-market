-- One revocable session per remembered browser. No master code in browser storage.
create table private.s2_devices (digest bytea primary key);
alter table private.s2_devices enable row level security;
revoke all on private.s2_devices from public,anon,authenticated;

create function private.s2_reset_devices() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  delete from private.s2_devices;
  return null;
end $$;
revoke all on function private.s2_reset_devices() from public,anon,authenticated;
create trigger reset_admin_devices after update or delete or truncate on public.season2_access
for each statement execute function private.s2_reset_devices();

create or replace function private.s2_admin() returns boolean
language sql stable security definer set search_path='' as $$
  with h as (select current_setting('request.headers',true)::jsonb->>'x-s2-admin' as key)
  select exists(select from public.season2_access a,h where a.admin_code::text=h.key
    or exists(select from private.s2_devices d where d.digest=sha256(convert_to(h.key,'UTF8'))))
$$;

create function private.s2_device_action(forget boolean) returns text
language plpgsql security definer set search_path='' as $$
declare
  key text := current_setting('request.headers',true)::jsonb->>'x-s2-admin';
  ticket text;
begin
  if forget then
    delete from private.s2_devices where digest=sha256(convert_to(key,'UTF8'));
    return null;
  end if;
  -- Only the original code can issue a new device session.
  perform 1 from public.season2_access where admin_code::text=key for share;
  if not found then return null; end if;
  ticket := 's2.'||gen_random_uuid()::text||gen_random_uuid()::text;
  insert into private.s2_devices values (sha256(convert_to(ticket,'UTF8')));
  return ticket;
end $$;
create function public.s2_admin_device(forget boolean) returns text
language sql security invoker set search_path='' as $$
  select private.s2_device_action(forget)
$$;
revoke all on function private.s2_device_action(boolean),public.s2_admin_device(boolean) from public,authenticated;
grant execute on function private.s2_device_action(boolean),public.s2_admin_device(boolean) to anon;
notify pgrst,'reload schema';
