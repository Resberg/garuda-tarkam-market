-- 8 returning clubs + 16 approved teams = 24. Reopen with: drop trigger a_registration_closed on public.season2_teams;
create function private.s2_registration_closed() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
  raise exception 'Pendaftaran Season 2 sudah ditutup. 24 tim sudah lengkap.';
end $$;
revoke all on function private.s2_registration_closed() from public, anon, authenticated;
create trigger a_registration_closed before insert on public.season2_teams
for each statement execute function private.s2_registration_closed();
