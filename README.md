# Katalog Digital UMKM — Dimsum Lituhayu

Proyek website katalog digital UMKM **Dimsum Lituhayu** (Eco-Technopreneurship UNUHA — Informatika).
Dibangun menggunakan **Next.js 14 (TypeScript)**, **Tailwind CSS**, dan **Supabase (PostgreSQL)**.

## 7 Fitur Utama
1. **Beranda** — Hero, informasi UMKM, kategori cepat, dan menu unggulan.
2. **Daftar Produk** — Menampilkan semua varian dimsum dengan status ketersediaan & kemasan eco kraft.
3. **Kategori Produk** — Filter dinamis berdasarkan kategori menu.
4. **Detail Produk** — Foto besar, deskripsi lengkap, info kemasan, dan kalkulator subtotal.
5. **Pencarian Produk** — Pencarian real-time berdasarkan nama, deskripsi, atau kategori.
6. **Tombol Pemesanan WhatsApp** — Membuat format pesan `wa.me` otomatis sesuai jumlah & catatan.
7. **Dashboard Admin** — CRUD produk, kelola kategori, dan ubah informasi toko/nomor WhatsApp.

## Cara Menjalankan Lokal
```bash
npm install
cp .env.example .env.local
# Isi variabel Supabase di .env.local lalu jalankan:
npm run dev
```

## Setup Database (Supabase)
1. Buka SQL Editor di dashboard Supabase kamu.
2. Jalankan isi file `database/schema.sql`.
3. Jalankan isi file `database/seed.sql` untuk memasukkan data awal Dimsum Lituhayu.
