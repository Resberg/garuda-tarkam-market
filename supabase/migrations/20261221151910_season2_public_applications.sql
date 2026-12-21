-- The public Season 2 board includes every submitted squad. Keep the separate
-- review policy and column grants unchanged: only admins can update status.
alter policy visible on public.season2_teams
  using (status in ('pending', 'approved', 'rejected'));
