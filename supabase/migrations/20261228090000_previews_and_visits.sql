-- Free, watermarked previews that couples can send to each other before buying.
-- Text only: photos stay on the customer's device until they order.
create table if not exists public.previews (
  id text primary key,
  template_slug text not null,
  draft jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists previews_created_at_idx on public.previews (created_at);

-- How far visitors get, and where they came from. No names, emails or addresses.
create table if not exists public.visits (
  id bigint generated always as identity primary key,
  visitor text not null,
  step text not null,
  source text not null default 'direct',
  design text,
  created_at timestamptz not null default now()
);
create index if not exists visits_created_at_idx on public.visits (created_at);

-- Row security on, with no policies: only the server can read or write these.
alter table public.previews enable row level security;
alter table public.visits enable row level security;

create or replace function public.visit_funnel(days integer default 30)
returns table (source text, step text, visitors bigint)
language sql stable
set search_path = ''
as $$
  select v.source, v.step, count(distinct v.visitor)
  from public.visits v
  where v.created_at > now() - make_interval(days => days)
  group by v.source, v.step
$$;
revoke all on function public.visit_funnel(integer) from public, anon, authenticated;
grant execute on function public.visit_funnel(integer) to service_role;
