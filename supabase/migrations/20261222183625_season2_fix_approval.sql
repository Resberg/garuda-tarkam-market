-- The API's safeupdate guard rejects UPDATE without WHERE, so approving a team always failed.
create or replace function private.s2_exclusive_roster() returns trigger
language plpgsql security definer set search_path='' as $$
declare username text; owner_name text;
begin
 perform pg_advisory_xact_lock(72003,1);
 if new.status='approved' or (tg_op='UPDATE' and old.status='approved') then
   update private.s2_league set revision=revision+1 where singleton;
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
