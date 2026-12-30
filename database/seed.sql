INSERT INTO store_settings (id, store_name, instagram_handle, whatsapp_number, tagline, chilli_oil_price, open_hours, address)
VALUES (
  1,
  'Dimsum Lituhayu',
  '@dimsumlituhayu',
  '6281234567890',
  'Dimsum fresh homemade pilihan isi 3 sampai 16 pcs. Untuk isi 3, 4, dan 6 belum termasuk chilli oil (tambah Rp2.000/cup).',
  2000,
  'Setiap hari, 10.00 - 21.00 WIB',
  'Martapura, Ogan Komering Ulu Timur, Sumsel'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO categories (name, slug) VALUES
  ('Dimsum Reguler', 'dimsum-reguler'),
  ('Dimsum Ori', 'dimsum-ori'),
  ('Tambahan / Saus', 'tambahan-saus')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, slug, price, unit, description, packaging_info, chili_oil_note, image_url, status, is_featured)
SELECT c.id, p.name, p.slug, p.price, p.unit, p.description, p.packaging_info, p.chili_oil_note, p.image_url, p.status, p.is_featured
FROM (VALUES
  ('dimsum-reguler', 'Dimsum isi 3', 'dimsum-isi-3', 10000, 'Isi 3 pcs', 'Porsi pas untuk camilan ringan. Belum termasuk chilli oil (tambah Rp2.000 / cup).', 'Paper Box Food Grade', 'Belum termasuk chilli oil', '/images/dimsum-mentai.jpg', 'Tersedia', false),
  ('dimsum-reguler', 'Dimsum isi 4', 'dimsum-isi-4', 13000, 'Isi 4 pcs', 'Porsi favorit untuk ngemil santai. Belum termasuk chilli oil (tambah Rp2.000 / cup).', 'Kraft Eco Box Food Grade', 'Belum termasuk chilli oil', '/images/dimsum-mentai.jpg', 'Tersedia', true),
  ('dimsum-reguler', 'Dimsum isi 6', 'dimsum-isi-6', 20000, 'Isi 6 pcs', 'Porsi kenyang sendiri atau berdua. Belum termasuk chilli oil (tambah Rp2.000 / cup).', 'Kraft Eco Box Food Grade', 'Belum termasuk chilli oil', '/images/dimsum-keju.jpg', 'Tersedia', true),
  ('dimsum-reguler', 'Dimsum isi 8', 'dimsum-isi-8', 25000, 'Isi 8 pcs', 'Porsi hemat untuk dinikmati bareng teman atau keluarga.', 'Kraft Eco Box Food Grade', 'Tersedia opsi tambah chilli oil', '/images/hero-dimsum.jpg', 'Tersedia', true),
  ('dimsum-reguler', 'Dimsum isi 16', 'dimsum-isi-16', 55000, 'Isi 16 pcs', 'Paket besar cocok untuk kumpul keluarga, arisan, atau acara kampus.', 'Box Platter Kraft Besar', 'Tersedia opsi tambah chilli oil', '/images/platter-mix.jpg', 'Tersedia', false),
  ('dimsum-ori', 'Dimsum Ori isi 5', 'dimsum-ori-isi-5', 15000, 'Isi 5 pcs', 'Dimsum ayam original lembut rasa klasik tanpa ribet.', 'Paper Box Food Grade', 'Tersedia opsi tambah chilli oil', '/images/dimsum-original.jpg', 'Tersedia', false),
  ('dimsum-ori', 'Dimsum Ori isi 8', 'dimsum-ori-isi-8', 25000, 'Isi 8 pcs', 'Porsi puas dimsum ayam original favorit semua usia.', 'Kraft Eco Box Food Grade', 'Tersedia opsi tambah chilli oil', '/images/dimsum-original.jpg', 'Tersedia', false),
  ('tambahan-saus', 'Chilli Oil (Add-on)', 'chilli-oil-cup', 2000, '1 cup', 'Saus chilli oil gurih pedas racikan rumah. Cocok ditambahkan untuk menu isi 3, 4, 6 maupun porsi lainnya.', 'Cup Saus Food Grade', 'Add-on saus terpisah', '/images/hero-dimsum.jpg', 'Tersedia', false)
) AS p(cat_slug, name, slug, price, unit, description, packaging_info, chili_oil_note, image_url, status, is_featured)
JOIN categories c ON c.slug = p.cat_slug
ON CONFLICT (slug) DO NOTHING;
