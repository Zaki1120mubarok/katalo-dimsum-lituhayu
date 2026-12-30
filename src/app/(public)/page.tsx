import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { mockCategories, mockProducts, mockSettings } from '@/lib/mockData';
import { buildWhatsAppUrl, formatRupiah } from '@/lib/format';

export default function HomePage() {
  const featured = mockProducts.filter(p => p.is_featured);
  const priceList = mockProducts.filter(p => p.category_id !== 'cat-addon');
  const waUrl = buildWhatsAppUrl(mockSettings.whatsapp_number, `Halo ${mockSettings.store_name}, saya ingin memesan dimsum.`);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12 min-w-0">
      {/* Hero */}
      <section className="grid lg:grid-cols-12 gap-8 items-center min-w-0">
        <div className="lg:col-span-6 space-y-5 min-w-0">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-ecoSoft text-eco text-xs font-semibold">
            {mockSettings.instagram_handle} • Kemasan Food Grade
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-espresso break-words">
            Dimsum Hangat &amp; Lembut dari <span className="text-coral">{mockSettings.store_name}</span>
          </h1>
          <p className="text-sm sm:text-base text-mocha leading-relaxed">{mockSettings.tagline}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/produk" className="px-6 py-3 rounded-full bg-coral hover:bg-coralDark text-white font-semibold text-sm transition">
              Lihat Katalog Menu
            </Link>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-white border border-[#E4D5C2] text-espresso font-semibold text-sm hover:border-[#1FA855] transition">
              Pesan WhatsApp
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 min-w-0">
          <img src="/images/hero-dimsum.jpg" alt="Dimsum Lituhayu" className="w-full h-auto rounded-3xl shadow-lg border border-[#EFE5D6] object-cover aspect-[16/10]" />
        </div>
      </section>

      {/* Daftar Harga Ringkas (sesuai menu.jpeg) */}
      <section className="bg-white rounded-3xl border border-[#EFE5D6] p-5 sm:p-8 shadow-sm grid md:grid-cols-12 gap-6 items-center min-w-0">
        <div className="md:col-span-7 space-y-4 min-w-0">
          <div>
            <h2 className="text-2xl font-bold text-espresso">Daftar Menu &amp; Harga</h2>
            <p className="text-xs sm:text-sm text-mocha mt-1">Sesuai daftar harga resmi {mockSettings.instagram_handle}</p>
          </div>
          <div className="divide-y divide-[#F3EADF]">
            {priceList.map(item => (
              <Link
                key={item.id}
                href={`/produk/${item.id}`}
                className="py-2.5 flex items-center justify-between gap-3 hover:text-coral transition min-w-0"
              >
                <span className="text-sm sm:text-base font-medium truncate">{item.name}</span>
                <span className="text-sm sm:text-base font-bold text-coral shrink-0">{formatRupiah(item.price)}</span>
              </Link>
            ))}
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-900 space-y-1">
            <p><strong>Info Penting:</strong> Untuk <strong>isi 3, 4, dan 6</strong> belum termasuk chilli oil.</p>
            <p>Tambah <strong>Chilli Oil: {formatRupiah(mockSettings.chilli_oil_price)} / cup</strong>.</p>
          </div>
        </div>
        <div className="md:col-span-5 min-w-0">
          <img src="/images/daftar-menu.jpeg" alt="Daftar Menu Resmi Dimsum Lituhayu" className="w-full h-auto rounded-2xl border border-[#EFE5D6] shadow-sm" />
        </div>
      </section>

      {/* Menu Unggulan */}
      <section className="space-y-5 min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-espresso">Menu Favorit</h2>
            <p className="text-sm text-mocha">Pilihan paling sering dipesan di Dimsum Lituhayu.</p>
          </div>
          <Link href="/produk" className="text-sm font-semibold text-coral hover:underline">Lihat semua →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 min-w-0">
          {featured.map(p => {
            const cat = mockCategories.find(c => c.id === p.category_id)?.name || 'Lainnya';
            return <ProductCard key={p.id} product={p} categoryName={cat} />;
          })}
        </div>
      </section>
    </div>
  );
}
