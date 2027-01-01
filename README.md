# SYDY — Company Profile, Portfolio & Mini CMS

Website resmi **SYDY Solutions** dibangun dengan arsitektur modern terpisah antara **Frontend (Next.js App Router + Tailwind CSS)** untuk Cloudflare Pages dan **Backend API (Hono + TypeScript + Prisma + PostgreSQL)** untuk Cloudflare Workers.

## Struktur Proyek

```text
sydy/
├── app/       # Frontend Next.js App Router + Tailwind CSS (Cloudflare Pages)
└── server/    # Backend Hono + Prisma + Zod + JWT (Cloudflare Workers)
```

## Fitur Utama

- **Landing Page Modern (Navy & Electric Blue)**:
  - Navbar sticky & responsive
  - Hero Section dark mode + mockup dashboard penjualan interaktif
  - Stats Bar 3 kolom pencapaian
  - Tentang Kami + grid 2×2 keunggulan
  - Banner Promo biru elektrik
  - 3 Kartu Paket Harga (Standar, Medium/Popular Dark, Custom)
  - Grid 3×2 Portofolio Produk & Proyek + halaman detail `/portfolio/[slug]`
  - Section Kontak (kartu info, WhatsApp CTA, Google Maps embed, dan form konsultasi)
  - Footer dark mode
- **Mini CMS / Admin Dashboard (`/admin`)**:
  - Autentikasi JWT (`/admin/login`)
  - Ringkasan statistik dashboard
  - Editor konten Hero, Stats, Tentang, Promo, dan Kontak (`/admin/settings`)
  - CRUD Paket Harga (`/admin/packages`)
  - CRUD Portofolio Proyek (`/admin/projects`)
  - Manajemen Pesan Konsultasi Klien (`/admin/inquiries`)

## Setup Lokal

### 1. Backend (`server/`)

```bash
cd server
npm install
```

Atur koneksi PostgreSQL pada `server/.dev.vars` (dan `server/.env` jika menjalankan Prisma CLI):

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sydy?schema=public"
JWT_SECRET="sydy-local-dev-jwt-secret-key-change-in-production-2026"
CORS_ORIGIN="http://localhost:3000"
```

Jalankan migrasi, generate Prisma Client, dan seed data awal:

```bash
npx prisma generate
npx prisma migrate dev
npm run prisma:seed
```

Jalankan server API lokal (port `8787`):

```bash
npm run dev
```

Akun admin default hasil seed:
- **Email**: `admin@sydy.id`
- **Password**: `admin123`

### 2. Frontend (`app/`)

```bash
cd app
npm install
npm run dev
```

Buka browser di `http://localhost:3000`.
> Jika backend belum dijalankan, Landing Page dan halaman Portofolio tetap tampil dengan data bawaan (fallback), lalu otomatis sinkron ke API ketika `server` aktif.

## Deploy ke Cloudflare

### Backend (Cloudflare Workers + Hyperdrive)
1. Buat konfigurasi Hyperdrive di Cloudflare Dashboard yang terhubung ke PostgreSQL production Anda.
2. Aktifkan blok `[[hyperdrive]]` di `server/wrangler.toml`.
3. Set secret production:
   ```bash
   cd server
   npx wrangler secret put JWT_SECRET
   npx wrangler secret put DATABASE_URL
   npm run deploy
   ```

### Frontend (Cloudflare Pages)
1. Hubungkan repository ke Cloudflare Pages dengan Root directory `app`.
2. Set environment variable `NEXT_PUBLIC_API_URL` ke URL Worker production Anda.
3. Build command: `npm run build`.
