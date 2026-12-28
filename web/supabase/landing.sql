-- Tablas de la portada. Se pegan una vez en el editor SQL de Supabase.
-- Con RLS activado y sin politicas, solo el servidor (service role) lee y escribe.

create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) <= 120),
  company text not null check (char_length(company) <= 160),
  email text not null check (char_length(email) <= 254),
  assets text check (char_length(assets) <= 1000),
  lang text not null check (lang in ('es', 'en', 'pt'))
);
alter table public.contact_requests enable row level security;

create table if not exists public.site_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  event text not null check (event in ('visit', 'cta', 'proof', 'simulator', 'sent')),
  detail text check (char_length(detail) <= 40),
  lang text not null check (lang in ('es', 'en', 'pt'))
);
alter table public.site_events enable row level security;
