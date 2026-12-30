# Katalog Digital UMKM — Dimsum Lituhayu (@dimsumlituhayu)

Website katalog digital UMKM **Dimsum Lituhayu** (Next.js 14, TypeScript, Tailwind CSS, Supabase).

## Perubahan v1.1
- Menu disesuaikan persis dengan daftar menu resmi `@dimsumlituhayu`:
  - Dimsum isi 3 — Rp10.000 *(belum termasuk chilli oil)*
  - Dimsum isi 4 — Rp13.000 *(belum termasuk chilli oil)*
  - Dimsum isi 6 — Rp20.000 *(belum termasuk chilli oil)*
  - Dimsum isi 8 — Rp25.000
  - Dimsum isi 16 — Rp55.000
  - Dimsum Ori isi 5 — Rp15.000
  - Dimsum Ori isi 8 — Rp25.000
  - Tambahan Chilli Oil — Rp2.000 / cup
- Layout **Pembeli** (`/`, `/produk`, `/produk/[id]`) dan **Admin** (`/admin`) **dipisah** menggunakan Route Group & Layout Next.js berbeda.
- Anti geser horizontal saat di-scroll di HP (`overflow-x-hidden` + `min-w-0` + viewport terkunci).

## Akses Halaman
- **Halaman Pembeli**: `/` dan `/produk` (tanpa tombol Admin di navbar)
- **Halaman Admin Terpisah**: `/admin` (login demo: `admin@dimsumlituhayu.id` / `lituhayu123`)
