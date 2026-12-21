# Personal Portfolio & Dynamic CMS — M Yuda Hasibuan

Website portofolio interaktif berbasis **Next.js 14 (App Router)**, **Three.js (WebGL)**, **Framer Motion**, **GSAP**, dan **Supabase (PostgreSQL + Storage)**. Dirancang bukan hanya sebagai halaman statis, tetapi dilengkapi **Admin Dashboard (`/admin`)** untuk mengelola profil, CV PDF, pengalaman, daftar proyek beserta studi kasus, metadata SEO, link sosial media, hingga Inbox pesan masuk secara real-time.

- **Production Website:** https://m-yudahasibuan.vercel.app
- **Admin Dashboard:** https://m-yudahasibuan.vercel.app/admin
- **Repository:** https://github.com/YudaHasibuan/myportofoliov2

---

## Arsitektur & Fitur Utama

### 1. Frontend & Pengalaman Visual
- **Hero 3D Interaktif (`components/hero/`):** Kanvas WebGL dengan `PixelatedSphere` & animasi partikel `Birds` via `@react-three/fiber` dan `@react-three/drei`, dipadukan dengan teks parallax berbasis kecepatan scroll (`useScroll` + `useVelocity`) dan indikator lokasi dengan `DigitalGlobe`.
- **Smooth Scrolling & Theme (`components/providers/`):** Mendukung tema *Light/Dark/System* via `next-themes` serta smooth scrolling (`locomotive-scroll`) yang otomatis dinonaktifkan pada rute `/admin` dan `/projects/[slug]` agar scrolling dashboard dan halaman artikel tetap responsif.
- **Preloader Non-Blocking (`components/preload/`):** Ditampilkan sebagai overlay fullscreen satu kali per sesi (`sessionStorage`) sehingga seluruh konten utama tetap ter-render utuh di HTML SSR untuk kebutuhan SEO dan kecepatan *First Contentful Paint*.

### 2. Bagian Konten Dinamis (Terhubung ke Supabase)
- **Hero, Profil & CV:** Brand navbar, nama hero, teks parallax 2 baris, label lokasi 3 baris, foto profil, serta tombol **Download CV (PDF)** di section *About* dan *Navigation Drawer*.
- **About, Skills & Widget Sosial (`components/about/`):** Paragraf bio dinamis, kelompok skill yang dapat ditambah/hapus, **GitHub Contribution Graph** (`react-github-calendar`), kartu **Spotify** (*Now Playing / Last Played* beserta fallback tautan profil artis), **TikTok Creator Embed**, dan **Discord Server Widget**—masing-masing memiliki toggle tampil/sembunyi.
- **Timeline Experience, Education & Certifications (`components/experience/`):** Menampilkan riwayat kerja/freelance, pendidikan, dan sertifikasi dengan filter kategori (*Semua / Pengalaman / Pendidikan / Sertifikasi*).
- **Projects & Studi Kasus (`/projects/[slug]`):** Filter kategori proyek di beranda, kartu proyek animasi, serta halaman detail `/projects/[slug]` lengkap dengan peran, tahun, studi kasus multi-paragraf, highlight fitur, galeri screenshot, tautan live demo, dan repository.
- **Contact Form & Inbox (`components/contact/`, `actions/formAction.tsx`):** Validasi server-side dengan Server Action, proteksi honeypot anti-spam, penyimpanan pesan langsung ke tabel `contact_messages` di Supabase, dan opsi notifikasi email HTML (`@react-email/render` + `nodemailer`) via Gmail SMTP.

### 3. Admin Dashboard (`/admin`)
- Autentikasi berbasis password (`ADMIN_PASSWORD`) dengan cookie sesi HTTP-only bertanda tangan **HMAC-SHA256** (`crypto.timingSafeEqual`).
- **6 Tab Pengelolaan:**
  1. **Hero, Profil & CV** — edit teks hero, upload foto profil, dan upload CV PDF (maks. 10 MB) ke Supabase Storage (`portfolio-assets`).
  2. **About & Skills** — atur judul, paragraf bio, username GitHub, serta kategori & daftar skill.
  3. **Experience** — tambah, edit, hapus, dan atur urutan timeline kerja/pendidikan/sertifikasi.
  4. **Projects** — CRUD proyek, slug, kategori, studi kasus, highlight fitur, upload cover & galeri screenshot, serta reorder urutan tampilan.
  5. **SEO, Sosial & Widget** — atur `siteTitle`, `titleTemplate`, `description`, `siteUrl`, `ogImage`, `twitterHandle`, `keywords`, seluruh URL sosial media (termasuk `spotifyUrl`), serta toggle widget.
  6. **Inbox Pesan** — baca pesan masuk dari pengunjung, tandai sudah/belum dibaca, balas langsung via `mailto:`, atau hapus pesan.

---

## Tech Stack

| Lapisan | Teknologi |
| :--- | :--- |
| **Framework & Bahasa** | Next.js `14.0.1` (App Router), React `18`, TypeScript `5` |
| **Styling & UI** | Tailwind CSS `3.3`, Radix UI (`avatar`, `separator`, `tabs`, `slot`), Lucide React, `next-themes` |
| **3D & Animasi** | Three.js (`three`, `@react-three/fiber`, `@react-three/drei`), Framer Motion, GSAP, Locomotive Scroll |
| **Database & Storage** | Supabase (`@supabase/supabase-js`) — PostgreSQL (RLS) + Storage Bucket `portfolio-assets` |
| **Data Fetching & Email** | SWR, Nodemailer, React Email (`@react-email/components`, `@react-email/render`) |
| **SEO & Optimasi** | Dynamic `generateMetadata()`, `app/robots.ts`, `app/sitemap.ts`, `sharp` |

---

## Referensi API Routes

| Endpoint | Method | Akses | Fungsi |
| :--- | :--- | :--- | :--- |
| `/api/portfolio` | `GET` | Publik | Mengambil seluruh data portofolio (fallback lokal jika Supabase belum diset) |
| `/api/contact` | `POST` | Publik | Menyimpan pesan contact form ke `contact_messages` & mengirim email SMTP |
| `/api/spotify` | `GET` | Publik | Mengambil lagu sedang diputar / terakhir diputar dari Spotify API |
| `/api/admin/login` | `GET`, `POST`, `DELETE` | Publik / Admin | Cek status sesi & koneksi Supabase, login password, dan logout |
| `/api/admin/settings` | `PUT` | Admin | Menyimpan `profile`, `about`, `seo`, `socials`, dan `widgets` |
| `/api/admin/projects` | `POST`, `PUT` | Admin | Tambah proyek baru dan ubah urutan (`reorder`) |
| `/api/admin/projects/[id]` | `PATCH`, `DELETE` | Admin | Edit detail proyek dan hapus proyek |
| `/api/admin/experiences` | `POST`, `PUT` | Admin | Tambah item timeline dan ubah urutan (`reorder`) |
| `/api/admin/experiences/[id]` | `PATCH`, `DELETE` | Admin | Edit item timeline dan hapus item |
| `/api/admin/messages` | `GET` | Admin | Mengambil daftar pesan masuk dari `contact_messages` |
| `/api/admin/messages/[id]` | `PATCH`, `DELETE` | Admin | Ubah status baca (`isRead`) dan hapus pesan |
| `/api/admin/upload` | `POST` | Admin | Upload gambar (maks. 5 MB) atau CV PDF (maks. 10 MB) ke Supabase Storage |
| `/api/admin/seed` | `POST` | Admin | Sinkronisasi data bawaan awal ke database Supabase |

---

## Konfigurasi Environment Variables

Salin `.env.example` menjadi `.env.local` sebelum menjalankan secara lokal, atau isi pada **Project Settings → Environment Variables** saat deploy ke Vercel:

| Variabel | Wajib | Keterangan |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Ya* | URL project Supabase Anda |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Ya* | Publishable / Anon Key Supabase untuk pembacaan publik |
| `SUPABASE_SERVICE_ROLE_KEY` | Ya* | Secret / Service Role Key (khusus server) untuk tulis DB, upload, dan Inbox |
| `ADMIN_PASSWORD` | Ya | Password login dashboard `/admin` |
| `ADMIN_SESSION_SECRET` | Ya | String acak minimal 32 karakter untuk menandatangani cookie sesi |
| `SPOTIFY_CLIENT_ID` | Opsional | Client ID aplikasi Spotify untuk widget *Now Playing* |
| `SPOTIFY_CLIENT_SECRET` | Opsional | Client Secret aplikasi Spotify |
| `SPOTIFY_REFRESH_TOKEN` | Opsional | Refresh Token OAuth Spotify |
| `SMTP_EMAIL` | Opsional | Alamat Gmail pengirim notifikasi Contact Form |
| `SMTP_PASSWORD` | Opsional | Gmail App Password untuk Nodemailer |

*\*Tanpa konfigurasi Supabase, website tetap dapat berjalan di lokal menggunakan data fallback dari `lib/defaultPortfolio.ts`.*

---

## Instalasi & Menjalankan Lokal

1. **Clone repository & install dependensi:**
   ```bash
   git clone https://github.com/YudaHasibuan/myportofoliov2.git
   cd myportofoliov2
   npm install
   ```

2. **Siapkan database Supabase:**
   - Buat project baru di [Supabase](https://supabase.com).
   - Buka **SQL Editor**, salin seluruh isi [`supabase/schema.sql`](./supabase/schema.sql), lalu jalankan untuk membuat tabel `portfolio_settings`, `portfolio_projects`, `portfolio_experiences`, `contact_messages`, kebijakan RLS, serta bucket Storage `portfolio-assets`.

3. **Siapkan environment file:**
   ```bash
   cp .env.example .env.local
   ```
   Isi seluruh variabel di `.env.local`.

4. **Jalankan development server:**
   ```bash
   npm run dev
   ```
   - Website utama: `http://localhost:3000`
   - Admin dashboard: `http://localhost:3000/admin` (klik **Seed Data Awal ke Supabase** jika tabel baru masih kosong)

5. **Perintah Verifikasi Produksi:**
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   ```

---

## Struktur Direktori

```text
├── actions/                  # Next.js Server Actions (formAction.tsx)
├── app/
│   ├── admin/                # Halaman Admin Dashboard
│   ├── api/                  # Route Handlers (admin CRUD, upload, portfolio, contact, spotify)
│   ├── projects/[slug]/      # Halaman detail studi kasus proyek
│   ├── error.tsx             # Global Error Boundary
│   ├── not-found.tsx         # Halaman 404 custom
│   ├── layout.tsx            # Root layout + generateMetadata() dinamis
│   ├── page.tsx              # Entry SSR halaman utama
│   ├── robots.ts             # Konfigurasi robots.txt dinamis
│   └── sitemap.ts            # Sitemap XML dinamis
├── components/
│   ├── about/                # About, GithubGraph, Spotify, TiktokEmbed, DiscordServer
│   ├── admin/                # AdminDashboard, AdminLogin, ProfileEditor, AboutEditor, ExperienceEditor, ProjectsEditor, SiteSettingsEditor, InboxViewer
│   ├── contact/              # Contact, ContactForm, ContactLink, animasi GSAP
│   ├── experience/           # Timeline Experience, Education & Certifications
│   ├── hero/                 # Hero, HeroGraphic (Three.js), HeroText, ParallaxText
│   ├── navbar/               # Nav, NavHome, NavMenu, ThemeSwitcher
│   ├── preload/              # Preload overlay non-blocking
│   ├── projects/             # Projects filter & ProjectCard
│   ├── providers/            # ThemeProvider, SmoothScrollProvider, MagneticEffect
│   └── ui/                   # Komponen UI berbasis Radix & Tailwind
├── email/                    # Template email HTML React Email untuk Contact Form
├── hooks/                    # Custom hooks (SWR Spotify, Discord, IsomorphicLayoutEffect)
├── lib/                      # Repository Supabase, auth HMAC, defaultPortfolio, contactService, spotify
├── public/images/            # Aset gambar statis awal
├── supabase/schema.sql       # Skema SQL lengkap tabel, RLS & Storage
└── types/                    # Definisi TypeScript untuk portfolio, Spotify & Discord
```

---

## Lisensi & Penulis

Dikembangkan dan dikelola oleh **M Yuda Hasibuan** ([@YudaHasibuan](https://github.com/YudaHasibuan)).
