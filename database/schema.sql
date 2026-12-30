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
  chili_oil_note TEXT DEFAULT 'Sudah termasuk chilli oil',
  image_url TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Tersedia' CHECK (status IN ('Tersedia', 'Pre-Order', 'Habis')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS store_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  store_name TEXT NOT NULL DEFAULT 'Dimsum Lituhayu',
  instagram_handle TEXT NOT NULL DEFAULT '@dimsumlituhayu',
  whatsapp_number TEXT NOT NULL DEFAULT '6281234567890',
  tagline TEXT NOT NULL,
  chilli_oil_price INTEGER NOT NULL DEFAULT 2000,
  open_hours TEXT NOT NULL DEFAULT 'Setiap hari, 10.00 - 21.00 WIB',
  address TEXT NOT NULL DEFAULT 'Martapura, Ogan Komering Ulu Timur, Sumsel',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured);
