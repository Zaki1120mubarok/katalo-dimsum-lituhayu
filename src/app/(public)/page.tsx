import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { mockCategories, mockProducts, mockSettings } from '@/lib/mockData';
import { buildWhatsAppUrl } from '@/lib/format';

export default function HomePage() {
  const featured = mockProducts.filter(p => p.is_featured);
  const waUrl = buildWhatsAppUrl(mockSettings.whatsapp_number, `Halo ${mockSettings.store_name}, saya ingin memesan dimsum.`);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">
      <section className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-ecoSoft text-eco text-xs font-semibold">
            Kemasan Kraft Food Grade • Ramah Lingkungan
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-espresso">
            Dimsum Hangat &amp; Lembut dari <span className="text-coral">{mockSettings.store_name}</span>
          </h1>
          <p className="text-base text-mocha leading-relaxed">{mockSettings.tagline}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/produk" className="px-6 py-3 rounded-full bg-coral hover:bg-coralDark text-white font-semibold text-sm transition">
              Lihat Katalog Menu
            </Link>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-white border border-[#E4D5C2] text-espresso font-semibold text-sm hover:border-[#1FA855] transition">
              Pesan WhatsApp
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <img src="/images/hero-dimsum.jpg" alt="Dimsum Lituhayu" className="w-full rounded-3xl shadow-lg border border-[#EFE5D6] object-cover aspect-[16/10]" />
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-espresso">Menu Unggulan</h2>
            <p className="text-sm text-mocha">Pilihan paling favorit pelanggan Dimsum Lituhayu.</p>
          </div>
          <Link href="/produk" className="text-sm font-semibold text-coral hover:underline">Lihat semua →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(p => {
            const cat = mockCategories.find(c => c.id === p.category_id)?.name || 'Lainnya';
            return <ProductCard key={p.id} product={p} categoryName={cat} />;
          })}
        </div>
      </section>
    </div>
  );
}
