-- Data Contoh Awal Dimsum Lituhayu

INSERT INTO store_settings (id, store_name, whatsapp_number, tagline, open_hours, address)
VALUES (
  1,
  'Dimsum Lituhayu',
  '6281234567890',
  'Dibuat fresh setiap hari dengan bahan ayam pilihan, saus mentai torch creamy, dan chili oil racikan rumah.',
  'Setiap hari, 10.00 - 21.00 WIB',
  'Martapura, Ogan Komering Ulu Timur, Sumsel'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO categories (name, slug) VALUES
  ('Dimsum Mentai', 'dimsum-mentai'),
  ('Dimsum Kukus', 'dimsum-kukus'),
  ('Dimsum Goreng', 'dimsum-goreng'),
  ('Paket Platter', 'paket-platter')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, price, unit, description, packaging_info, image_url, status, is_featured)
SELECT c.id, p.name, p.slug, p.price, p.unit, p.description, p.packaging_info, p.image_url, p.status, p.is_featured
FROM (VALUES
  ('dimsum-mentai', 'Dimsum Mentai Original', 'dimsum-mentai-original', 25000, 'Isi 4 pcs', 'Siomay ayam lembut disiram saus mentai creamy gurih yang di-torch wangi dengan taburan nori panggang.', 'Kraft Eco Box Food Grade', '/images/dimsum-mentai.jpg', 'Tersedia', true),
  ('dimsum-kukus', 'Dimsum Ayam Original', 'dimsum-ayam-original', 18000, 'Isi 6 pcs', 'Klasik favorit semua usia dengan daging ayam cincang juicy dan parutan wortel segar.', 'Paper Box Food Grade', '/images/dimsum-original.jpg', 'Tersedia', true),
  ('dimsum-kukus', 'Dimsum Keju Lumer', 'dimsum-keju-lumer', 24000, 'Isi 5 pcs', 'Dimsum ayam hangat dengan lelehan keju mozzarella keemasan dan taburan peterseli.', 'Kraft Eco Box Food Grade', '/images/dimsum-keju.jpg', 'Tersedia', true),
  ('dimsum-goreng', 'Dimsum Rambutan Goreng', 'dimsum-rambutan-goreng', 20000, 'Isi 5 pcs', 'Bola ayam udang berbalut kulit pangsit iris yang digoreng renyah keemasan + saus asam manis.', 'Tray Kraft Eco Friendly', '/images/dimsum-rambutan.jpg', 'Tersedia', false),
  ('paket-platter', 'Platter Mix Lituhayu', 'platter-mix-lituhayu', 68000, 'Isi 16 pcs Mix', 'Paket lengkap isi Mentai, Original, Keju Lumer, dan Pangsit Goreng + 2 cup saus.', 'Box Platter Kraft Besar', '/images/platter-mix.jpg', 'Pre-Order', false),
  ('dimsum-mentai', 'Mentai Party Cup', 'mentai-party-cup', 38000, 'Isi 6 pcs', 'Porsi puas dimsum mentai torch dengan ekstra saus creamy dan chili oil melimpah.', 'Kraft Eco Box Food Grade', '/images/hero-dimsum.jpg', 'Tersedia', false)
) AS p(cat_slug, name, slug, price, unit, description, packaging_info, image_url, status, is_featured)
JOIN categories c ON c.slug = p.cat_slug
ON CONFLICT (slug) DO NOTHING;
