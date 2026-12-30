CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  price INTEGER NOT NULL CHECK (price >= 0),
  unit TEXT NOT NULL,
  description TEXT NOT NULL,
  packaging_info TEXT DEFAULT 'Kraft Eco Box Food Grade',
  chili_oil_note TEXT,
  image_url TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Tersedia' CHECK (status IN ('Tersedia', 'Pre-Order', 'Habis')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  order_type TEXT NOT NULL CHECK (order_type IN ('Ready', 'PO')),
  delivery_method TEXT NOT NULL CHECK (delivery_method IN ('COD Area Sukaraja', 'Ambil di Tempat')),
  address TEXT,
  schedule_note TEXT,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('Tunai (COD)', 'Transfer Bank', 'QRIS / E-Wallet')),
  items_summary TEXT NOT NULL,
  total_price INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'Menunggu Konfirmasi' CHECK (status IN ('Menunggu Konfirmasi', 'Diproses', 'Selesai', 'Batal')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  menu_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
