create extension if not exists pgcrypto;

create table if not exists states (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  jurisdiction_type text not null check (jurisdiction_type in ('State','Union Territory')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists recruiting_organisations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  official_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists job_postings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organisation_id uuid references recruiting_organisations(id),
  jurisdiction text not null,
  state_name text,
  status text not null check (status in ('Open','Upcoming','Closed','Archived')),
  notification_version integer not null default 1,
  closing_date date,
  official_url text,
  notification_url text,
  verification_status text not null default 'unverified',
  last_verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists traffic_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('page_view','visit','eligibility_check')),
  event_key text not null,
  route text,
  occurred_at timestamptz not null default now(),
  unique (event_type, event_key)
);

create table if not exists daily_analytics (
  day date primary key,
  page_views bigint not null default 0,
  visits bigint not null default 0,
  eligibility_checks bigint not null default 0
);

alter table states enable row level security;
alter table recruiting_organisations enable row level security;
alter table job_postings enable row level security;
alter table traffic_events enable row level security;
alter table daily_analytics enable row level security;

create policy "Published job listings are public" on job_postings for select
  using (verification_status in ('verified','source_link_verified'));

create table if not exists admin_roles (
  role text primary key,
  description text not null
);

create table if not exists admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null references admin_roles(role),
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id),
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists correction_reports (
  id uuid primary key default gen_random_uuid(),
  job_posting_id uuid references job_postings(id),
  report text not null,
  status text not null default 'pending' check (status in ('pending','reviewed','resolved','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists ingestion_runs (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  status text not null check (status in ('running','completed','failed','review_required')),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  summary jsonb not null default '{}'::jsonb
);

create table if not exists translations (
  id uuid primary key default gen_random_uuid(),
  language_code text not null,
  translation_key text not null,
  translation_value text not null,
  reviewed boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (language_code, translation_key)
);

alter table admin_profiles enable row level security;
alter table audit_logs enable row level security;
alter table correction_reports enable row level security;
alter table ingestion_runs enable row level security;
alter table translations enable row level security;

create policy "Administrators can manage profiles"
  on admin_profiles for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Administrators can read audit logs"
  on audit_logs for select
  using (exists (select 1 from admin_profiles where user_id = auth.uid()));

create policy "Public can submit correction reports"
  on correction_reports for insert
  with check (length(trim(report)) between 10 and 5000);

create policy "Administrators can review corrections"
  on correction_reports for all
  using (exists (select 1 from admin_profiles where user_id = auth.uid()))
  with check (exists (select 1 from admin_profiles where user_id = auth.uid()));

create policy "Reviewed translations are public"
  on translations for select
  using (reviewed = true);

insert into admin_roles (role, description) values
  ('super_admin', 'Full platform administration'),
  ('job_editor', 'Manage and verify recruitment listings'),
  ('reviewer', 'Review imports and correction reports')
on conflict (role) do nothing;

insert into states (name, jurisdiction_type) values
  ('Andhra Pradesh','State'), ('Arunachal Pradesh','State'), ('Assam','State'), ('Bihar','State'),
  ('Chhattisgarh','State'), ('Goa','State'), ('Gujarat','State'), ('Haryana','State'),
  ('Himachal Pradesh','State'), ('Jharkhand','State'), ('Karnataka','State'), ('Kerala','State'),
  ('Madhya Pradesh','State'), ('Maharashtra','State'), ('Manipur','State'), ('Meghalaya','State'),
  ('Mizoram','State'), ('Nagaland','State'), ('Odisha','State'), ('Punjab','State'),
  ('Rajasthan','State'), ('Sikkim','State'), ('Tamil Nadu','State'), ('Telangana','State'),
  ('Tripura','State'), ('Uttar Pradesh','State'), ('Uttarakhand','State'), ('West Bengal','State'),
  ('Andaman and Nicobar Islands','Union Territory'), ('Chandigarh','Union Territory'),
  ('Dadra and Nagar Haveli and Daman and Diu','Union Territory'), ('Delhi','Union Territory'),
  ('Jammu and Kashmir','Union Territory'), ('Ladakh','Union Territory'),
  ('Lakshadweep','Union Territory'), ('Puducherry','Union Territory')
on conflict (name) do nothing;

create policy "States are public" on states for select using (true);
create policy "Recruiting organisations are public" on recruiting_organisations for select using (true);

