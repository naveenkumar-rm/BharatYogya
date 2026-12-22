-- Run once in your Supabase SQL editor; grant administrator access explicitly.
create table if not exists public.site_metrics (metric text primary key check(metric in ('views','visits','checks')), total bigint not null default 0 check(total>=0));
insert into public.site_metrics(metric) values('views'),('visits'),('checks') on conflict do nothing;
alter table public.site_metrics enable row level security;
revoke all on public.site_metrics from anon, authenticated;
create or replace function public.increment_public_metric(metric text) returns void language plpgsql security definer set search_path='' as $$
begin
  if metric not in ('views','visits','checks') then raise exception 'Invalid metric'; end if;
  update public.site_metrics m set total=m.total+1 where m.metric=increment_public_metric.metric;
end; $$;
create or replace function public.read_public_metrics() returns jsonb language sql stable security definer set search_path='' as $$
select coalesce(jsonb_object_agg(metric,total),'{}'::jsonb) from public.site_metrics; $$;
revoke all on function public.increment_public_metric(text) from public;
revoke all on function public.read_public_metrics() from public;
grant execute on function public.increment_public_metric(text),public.read_public_metrics() to anon,authenticated;

create table if not exists public.bharatyogya_admins(user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.bharatyogya_admins enable row level security;
revoke all on public.bharatyogya_admins from anon,authenticated;
create or replace function public.is_bharatyogya_admin() returns boolean language sql stable security definer set search_path='' as $$
select exists(select 1 from public.bharatyogya_admins where user_id=auth.uid()); $$;
revoke all on function public.is_bharatyogya_admin() from public;
grant execute on function public.is_bharatyogya_admin() to authenticated;
create table if not exists public.recruitment_reviews(url text primary key check(url like 'https://%'),title text not null,state text not null check(state in ('pending','reviewed','rejected')),updated_at timestamptz not null default now());
alter table public.recruitment_reviews enable row level security;
revoke all on public.recruitment_reviews from anon,authenticated;
grant select,insert,update on public.recruitment_reviews to authenticated;
drop policy if exists admin_reviews on public.recruitment_reviews;
create policy admin_reviews on public.recruitment_reviews for all to authenticated using(public.is_bharatyogya_admin()) with check(public.is_bharatyogya_admin());
-- After creating an administrator account, insert its UUID manually:
-- insert into public.bharatyogya_admins(user_id) values ('YOUR_AUTH_USER_UUID');
-- Aggregate counters are approximations; add server-side rate limiting before treating them as authoritative.
