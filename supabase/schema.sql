-- Skema SQL untuk tabel & storage portfolio dinamis (Postgres 17 / Supabase)

-- 1. Tabel pengaturan Profil (Hero & Navbar) dan About (Bio & Skills)
create table if not exists public.portfolio_settings (
  id text primary key default 'main',
  profile jsonb not null,
  about jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Tabel daftar Projects
create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  title text not null,
  description text not null,
  image text not null default '/images/project-1.png',
  tech text[] not null default '{}',
  link_project text not null default '',
  repo text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_portfolio_projects_sort
  on public.portfolio_projects (sort_order asc, created_at asc);

-- 3. Aktifkan Row Level Security (RLS)
alter table public.portfolio_settings enable row level security;
alter table public.portfolio_projects enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.portfolio_settings to anon, authenticated;
grant select on public.portfolio_projects to anon, authenticated;

-- Publik boleh membaca (SELECT), sedangkan penulisan hanya lewat API server dengan SUPABASE_SERVICE_ROLE_KEY
drop policy if exists "Allow public read settings" on public.portfolio_settings;
create policy "Allow public read settings"
  on public.portfolio_settings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public read projects" on public.portfolio_projects;
create policy "Allow public read projects"
  on public.portfolio_projects
  for select
  to anon, authenticated
  using (true);

-- 4. Bucket Storage publik untuk foto profil & gambar proyek
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do update set public = true;

drop policy if exists "Allow public read portfolio-assets" on storage.objects;
create policy "Allow public read portfolio-assets"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-assets');
