# Dimsum Lituhayu (@dimsumlituhayu) — v1.3

Halaman **Pembeli** (`/`, `/produk`, `/ulasan`) dan **Dashboard Admin** (`/admin`) **terpisah layout-nya** namun **tetap terhubung langsung**:
- Admin bisa **tambah/edit/hapus menu & upload gambar** dari HP/laptop -> langsung tampil di katalog pembeli.
- Setiap pesanan **WhatsApp (Ready/PO, COD Area Sukaraja, Transfer/QRIS)** dari pembeli otomatis masuk ke **Dashboard Admin -> Pemesanan & Penjualan** lengkap dengan rekap omzet.
- Ulasan/rating dari `/ulasan` otomatis tampil di halaman pembeli dan tab **Ulasan** admin.
- Data contoh tersinkronisasi lewat `src/lib/store.ts` (browser `localStorage`), dan sudah disiapkan skema Supabase di `database/schema.sql` jika ingin sinkronisasi lintas HP/perangkat.

Login Admin demo: `admin@dimsumlituhayu.id` / `lituhayu123`
