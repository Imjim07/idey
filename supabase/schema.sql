-- Idey, phase 0. Run once in the Supabase SQL editor.
-- Row level security is on with no policies, so only the server's secret key
-- can read or write these tables.

create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  organisation text not null,
  type text not null check (type in ('School', 'Estate', 'Facility', 'Other')),
  size integer not null check (size > 0),
  role text not null,
  whatsapp text not null
);
alter table public.waitlist enable row level security;

-- No cookies, IP addresses or device details are stored.
create table public.page_views (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  path text not null,
  source text
);
alter table public.page_views enable row level security;

-- Daily views, sign-ups and conversion, in Lagos time.
create view public.daily_conversion with (security_invoker = true) as
with v as (
  select (created_at at time zone 'Africa/Lagos')::date as day, count(*) as views
  from public.page_views group by 1
), w as (
  select (created_at at time zone 'Africa/Lagos')::date as day, count(*) as signups
  from public.waitlist group by 1
)
select
  day,
  coalesce(views, 0) as views,
  coalesce(signups, 0) as signups,
  round(100.0 * coalesce(signups, 0) / nullif(views, 0), 1) as conversion_percent
from v full join w using (day)
order by day desc;
