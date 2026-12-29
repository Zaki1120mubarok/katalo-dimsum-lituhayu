# Dokumentasi REST API — Dimsum Lituhayu

| Endpoint | Method | Fungsi |
| --- | --- | --- |
| `/api/products?search=&category=` | `GET` | Ambil semua produk (mendukung pencarian & filter kategori) |
| `/api/products` | `POST` | Tambah produk baru (Admin) |
| `/api/products/[id]` | `GET` | Ambil detail 1 produk |
| `/api/products/[id]` | `PUT` | Perbarui data produk (Admin) |
| `/api/products/[id]` | `DELETE` | Hapus produk (Admin) |
| `/api/categories` | `GET` / `POST` | Ambil atau tambah kategori |
| `/api/settings` | `GET` / `PUT` | Ambil atau perbarui info toko & WhatsApp |
