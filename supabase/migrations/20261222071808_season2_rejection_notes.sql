create table private.s2_rejections (
 team_id uuid primary key references public.season2_teams(id) on delete cascade,
 reason text not null check(char_length(reason) between 1 and 300)
);
alter table private.s2_rejections enable row level security;
revoke all on private.s2_rejections from public,anon,authenticated;
grant select,insert,update,delete on private.s2_rejections to anon;
create policy review_rejections on private.s2_rejections for all to anon
 using ((select private.s2_admin())) with check ((select private.s2_admin()));

create function private.s2_require_reason() returns trigger
language plpgsql security invoker set search_path='' as $$
declare note text;
begin
 if new.status='rejected' then
  note:=regexp_replace(current_setting('tarkam.reason',true),'^[[:space:]]+|[[:space:]]+$','','g');
  if coalesce(char_length(note),0) not between 1 and 300 then
   raise exception 'Isi alasan penolakan (1–300 karakter).';
  end if;
  insert into private.s2_rejections(team_id,reason) values(new.id,note)
    on conflict(team_id) do update set reason=excluded.reason;
 elsif old.status='rejected' then
  delete from private.s2_rejections where team_id=new.id;
 end if;
 return new;
end $$;
revoke all on function private.s2_require_reason() from public;
create trigger require_rejection_reason after update of status on public.season2_teams
 for each row when (old.status is distinct from new.status) execute function private.s2_require_reason();

create function public.s2_reject_team(target uuid,reason text) returns boolean
language plpgsql security invoker set search_path='' as $$
begin
 if not private.s2_admin() then raise insufficient_privilege; end if;
 perform set_config('tarkam.reason',coalesce(reason,''),true);
 update public.season2_teams set status='rejected' where id=target and status='pending';
 return found;
end $$;
create function public.s2_rejection_notes() returns table(team_id uuid,reason text)
language sql stable security invoker set search_path='' as $$
 select team_id,reason from private.s2_rejections where (select private.s2_admin())
$$;
revoke all on function public.s2_reject_team(uuid,text),public.s2_rejection_notes() from public,authenticated;
grant execute on function public.s2_reject_team(uuid,text),public.s2_rejection_notes() to anon;
notify pgrst,'reload schema';
