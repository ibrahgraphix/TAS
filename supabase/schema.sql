-- Tanzania Apps Solutions (TAS) - Leads Table Schema
-- Run this in your Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  project_type text not null,
  name text not null,
  phone text not null,
  description text not null,
  language text not null default 'en',
  source_page text not null default '/contact',
  status text not null default 'new',
  ip_hash text
);

-- Enable Row Level Security with NO public policies.
-- Only the server-side /api/lead.ts function writes using the service-role key.
alter table public.leads enable row level security;

-- Optional index to keep server-side rate-limit lookups fast.
create index if not exists idx_leads_ip_hash_created_at
  on public.leads (ip_hash, created_at desc);
