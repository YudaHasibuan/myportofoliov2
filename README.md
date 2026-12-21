# Portfolio Website — M Yuda Hasibuan

Website portofolio pribadi berbasis **Next.js 14 (App Router)**, **Three.js**, **Framer Motion**, **GSAP**, dan **Supabase** dengan dashboard admin dinamis di `/admin`.

- **Live Website:** https://m-yudahasibuan.vercel.app
- **Admin Dashboard:** https://m-yudahasibuan.vercel.app/admin

## Fitur Utama

- **Hero 3D Interaktif:** Visualisasi WebGL menggunakan Three.js (`@react-three/fiber` & `@react-three/drei`), animasi teks berjalan parallax, dan profil lokasi.
- **Konten Dinamis via Supabase + `/admin`:**
  - **Hero, Profil & CV:** Ubah nama, brand navbar, teks parallax, lokasi, foto profil, serta upload file CV (PDF) ke Supabase Storage.
  - **About & Skills:** Kelola paragraf bio, kategori skill/tools, dan username GitHub Contribution Graph.
  - **Experience Timeline:** Kelola riwayat pengalaman kerja/freelance, pendidikan, dan sertifikasi.
  - **Projects & Studi Kasus:** Tambah, edit, hapus, urutkan proyek, filter kategori, galeri screenshot, dan halaman detail `/projects/[slug]`.
  - **SEO, Sosial Media & Widget:** Atur metadata dinamis (`generateMetadata`, `robots.txt`, `sitemap.xml`), link sosial media (termasuk Spotify Artist), dan toggle widget (Spotify, TikTok, Discord, GitHub Graph, Preloader).
  - **Inbox Pesan:** Form kontak dengan proteksi honeypot anti-spam yang menyimpan pesan masuk ke Supabase dan opsional mengirim notifikasi email via Gmail SMTP.

## Tech Stack

- **Framework:** Next.js 14, React 18, TypeScript
- **Styling & UI:** Tailwind CSS, Radix UI, Lucide React, `next-themes`
- **Animasi & 3D:** Three.js, Framer Motion, GSAP, Locomotive Scroll
- **Backend & Database:** Supabase (PostgreSQL + Storage), Next.js Route Handlers & Server Actions
- **Integrasi:** Spotify API, Discord Widget API, GitHub Calendar, TikTok Embed, Nodemailer + React Email

## Menjalankan Secara Lokal

1. **Install dependensi:**
   ```bash
   npm install
   ```
2. **Siapkan database Supabase:**
   Jalankan skema SQL di [`supabase/schema.sql`](./supabase/schema.sql) pada SQL Editor project Supabase Anda.
3. **Konfigurasi environment variables:**
   Salin `.env.example` menjadi `.env.local` lalu isi nilainya:
   ```bash
   cp .env.example .env.local
   ```
4. **Jalankan server development:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` (atau `/admin` untuk dashboard pengelolaan konten).

## Struktur Utama

```text
app/
  admin/               # Halaman dashboard admin
  api/                 # Route handlers (admin CRUD, upload, portfolio, contact, spotify)
  projects/[slug]/     # Halaman detail studi kasus proyek
  layout.tsx           # Metadata SEO dinamis & theme/scroll providers
  page.tsx             # Halaman utama (SSR dinamis)
  robots.ts            # Konfigurasi robots.txt dinamis
  sitemap.ts           # Sitemap dinamis
components/
  admin/               # Editor Hero/CV, About, Experience, Projects, SEO, Inbox
  about/               # About, GitHub Graph, Spotify, TikTok, Discord
  contact/             # Contact form & social links
  experience/          # Timeline pengalaman, pendidikan & sertifikasi
  hero/                # Hero 3D & teks animasi
  projects/            # Daftar proyek & filter kategori
lib/                   # Repository Supabase, auth admin, default fallback, contact & Spotify
supabase/schema.sql    # Skema tabel, RLS & Storage bucket
```
