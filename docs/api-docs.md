# Dokumentasi REST API — Dimsum Lituhayu

| Endpoint | Method | Fungsi |
| --- | --- | --- |
| `/api/products?search=&category=` | `GET` | Ambil semua produk (pencarian & filter kategori) |
| `/api/products` | `POST` | Tambah produk baru (Admin) |
| `/api/products/[id]` | `GET` | Detail 1 produk |
| `/api/products/[id]` | `PUT` | Perbarui produk (Admin) |
| `/api/products/[id]` | `DELETE` | Hapus produk (Admin) |
| `/api/categories` | `GET` / `POST` | Ambil / tambah kategori |
| `/api/settings` | `GET` / `PUT` | Ambil / perbarui info toko & WhatsApp |
