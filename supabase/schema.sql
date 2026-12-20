-- Skema SQL untuk tabel, timeline experience, inbox kontak & storage portfolio dinamis (Postgres 17 / Supabase)

-- 1. Tabel pengaturan Profil (Hero, Navbar, CV), About (Bio & Skills), SEO, Socials & Widgets
create table if not exists public.portfolio_settings (
  id text primary key default 'main',
  profile jsonb not null,
  about jsonb not null,
  seo jsonb not null default '{}'::jsonb,
  socials jsonb not null default '{}'::jsonb,
  widgets jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Tabel daftar Projects + Detail Studi Kasus
create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  title text not null,
  description text not null,
  image text not null default '/images/project-1.png',
  tech text[] not null default '{}',
  link_project text not null default '',
  repo text not null default '',
  category text not null default 'Web Dev',
  role text not null default '',
  period text not null default '',
  highlights text[] not null default '{}',
  case_study text not null default '',
  gallery text[] not null default '{}',
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_portfolio_projects_sort
  on public.portfolio_projects (sort_order asc, created_at asc);

create index if not exists idx_portfolio_projects_slug
  on public.portfolio_projects (slug);

-- 3. Tabel Timeline Experience, Education & Certifications
create table if not exists public.portfolio_experiences (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'work' check (category in ('work', 'education', 'certification')),
  title text not null,
  organization text not null,
  period text not null default '',
  location text not null default '',
  description text not null default '',
  highlights text[] not null default '{}',
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_portfolio_experiences_sort
  on public.portfolio_experiences (sort_order asc, created_at asc);

-- 4. Tabel Inbox Pesan Contact Form (privat, hanya diakses server via service_role/secret key)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  email_sent boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_messages_created
  on public.contact_messages (created_at desc);

-- 5. Aktifkan Row Level Security (RLS)
alter table public.portfolio_settings enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.portfolio_experiences enable row level security;
alter table public.contact_messages enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.portfolio_settings to anon, authenticated;
grant select on public.portfolio_projects to anon, authenticated;
grant select on public.portfolio_experiences to anon, authenticated;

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

drop policy if exists "Allow public read experiences" on public.portfolio_experiences;
create policy "Allow public read experiences"
  on public.portfolio_experiences
  for select
  to anon, authenticated
  using (true);

-- 6. Bucket Storage publik untuk foto profil, gambar proyek, galeri & CV PDF
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do update set public = true;

drop policy if exists "Allow public read portfolio-assets" on storage.objects;
create policy "Allow public read portfolio-assets"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-assets');
