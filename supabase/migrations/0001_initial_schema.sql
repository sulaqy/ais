create extension if not exists pgcrypto;

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  source_url text not null,
  original_url text not null unique,
  original_title text not null,
  original_excerpt text,
  original_content text,
  original_published_at timestamptz,
  chinese_title text not null,
  chinese_summary text not null,
  key_points jsonb not null default '[]'::jsonb,
  category text not null check (category in ('industry', 'tools', 'vibe-coding', 'business')),
  tags jsonb not null default '[]'::jsonb,
  importance_score integer not null default 5 check (importance_score between 1 and 10),
  status text not null default 'pending' check (status in ('pending', 'published', 'failed', 'hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_status_created_at_idx on public.articles (status, created_at desc);
create index if not exists articles_category_created_at_idx on public.articles (category, created_at desc);
create index if not exists articles_original_published_at_idx on public.articles (original_published_at desc);

create table if not exists public.fetch_logs (
  id uuid primary key default gen_random_uuid(),
  job_type text not null,
  status text not null,
  message text,
  fetched_count integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.articles enable row level security;
alter table public.fetch_logs enable row level security;

create policy "Public can read published articles"
  on public.articles for select
  using (status = 'published');

create policy "Public can read fetch logs"
  on public.fetch_logs for select
  using (true);
