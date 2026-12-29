create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
alter table public.leads enable row level security;
create policy "Anyone can insert leads" on public.leads for insert with check (true);
create policy "Authenticated users read leads" on public.leads for select using (auth.role() = 'authenticated');
