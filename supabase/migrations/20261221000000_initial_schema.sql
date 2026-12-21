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
