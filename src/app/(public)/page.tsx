'use client';

import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { useAppStore } from '@/lib/store';
import { buildWhatsAppUrl, formatRupiah } from '@/lib/format';

export default function HomePage() {
  const { state } = useAppStore();
  const featured = state.products.filter(p => p.is_featured).slice(0, 6);
  const priceList = state.products.filter(p => p.category_id !== 'cat-addon');
  const avgRating = state.reviews.length
    ? (state.reviews.reduce((s, r) => s + r.rating, 0) / state.reviews.length).toFixed(1)
    : '5.0';
  const waUrl = buildWhatsAppUrl(
    state.settings.whatsapp_number,
    `Halo ${state.settings.store_name}, saya ingin pesan dimsum (Ready / PO).`
  );

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12 min-w-0">
      <section className="grid lg:grid-cols-12 gap-8 items-center min-w-0">
        <div className="lg:col-span-6 space-y-4 min-w-0">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-ecoSoft text-eco text-xs font-semibold">{state.settings.cod_area}</span>
            <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">Open Pre-Order (PO)</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-espresso break-words">
            Dimsum Hangat &amp; Lembut dari <span className="text-coral">{state.settings.store_name}</span>
          </h1>
          <p className="text-sm sm:text-base text-mocha leading-relaxed">{state.settings.tagline}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/produk" className="px-6 py-3 rounded-full bg-coral hover:bg-coralDark text-white font-semibold text-sm transition">Lihat Menu &amp; Pesan</Link>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-[#1FA855] hover:bg-[#198f48] text-white font-semibold text-sm transition">Chat WhatsApp</a>
          </div>
        </div>
        <div className="lg:col-span-6 min-w-0">
          <img src="/images/hero-dimsum.jpg" alt="Dimsum Lituhayu" className="w-full h-auto rounded-3xl shadow-lg border border-[#EFE5D6] object-cover aspect-[16/10]" />
        </div>
      </section>

      <section className="bg-white rounded-3xl border border-[#EFE5D6] p-5 sm:p-8 shadow-sm grid md:grid-cols-12 gap-6 items-center min-w-0">
        <div className="md:col-span-7 space-y-4 min-w-0">
          <h2 className="text-2xl font-bold text-espresso">Daftar Menu ({state.settings.instagram_handle})</h2>
          <div className="divide-y divide-[#F3EADF]">
            {priceList.map(item => (
              <Link key={item.id} href={`/produk/${item.id}`} className="py-2.5 flex items-center justify-between gap-3 hover:text-coral transition">
                <span className="text-sm sm:text-base font-medium truncate">{item.name}</span>
                <span className="text-sm sm:text-base font-bold text-coral shrink-0">{formatRupiah(item.price)}</span>
              </Link>
            ))}
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-900 space-y-1">
            <p>Untuk <strong>isi 3, 4, dan 6</strong> belum termasuk chilli oil.</p>
            <p>Tambah <strong>Chilli Oil: {formatRupiah(state.settings.chilli_oil_price)} / cup</strong>.</p>
          </div>
        </div>
        <div className="md:col-span-5 min-w-0">
          <img src="/images/daftar-menu.jpeg" alt="Daftar Menu Resmi Dimsum Lituhayu" className="w-full h-auto rounded-2xl border border-[#EFE5D6]" />
        </div>
      </section>

      <section className="space-y-5 min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-bold text-espresso">Menu Favorit</h2>
          <Link href="/produk" className="text-sm font-semibold text-coral hover:underline">Lihat semua menu →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 min-w-0">
          {(featured.length ? featured : state.products.slice(0, 3)).map(p => (
            <ProductCard key={p.id} product={p} categoryName={state.categories.find(c => c.id === p.category_id)?.name || 'Lainnya'} />
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-12 gap-6 min-w-0">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EFE5D6] overflow-hidden shadow-sm flex flex-col min-w-0">
          <div className="p-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#F3EADF]">
            <div>
              <h2 className="text-lg font-bold text-espresso">Lokasi &amp; Area COD Sukaraja</h2>
              <p className="text-xs text-mocha">{state.settings.address} • {state.settings.open_hours}</p>
            </div>
            <a href={state.settings.maps_link} target="_blank" rel="noopener noreferrer" className="px-3.5 py-1.5 rounded-full bg-coral text-white text-xs font-semibold">Buka Google Maps ↗</a>
          </div>
          <div className="w-full h-64 bg-creamSoft">
            <iframe title="Peta Area COD Sukaraja" src={state.settings.maps_embed} className="w-full h-full border-0" loading="lazy" />
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-3xl border border-[#EFE5D6] p-5 shadow-sm flex flex-col justify-between gap-4 min-w-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-espresso">Ulasan Pembeli</h2>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">★ {avgRating} / 5 ({state.reviews.length})</span>
            </div>
            <div className="space-y-2.5">
              {state.reviews.slice(0, 3).map(r => (
                <div key={r.id} className="p-3 rounded-2xl bg-creamSoft/70 border border-[#EFE5D6]">
                  <div className="flex justify-between text-xs"><strong className="text-espresso">{r.customer_name}</strong><span className="text-amber-500">{'★'.repeat(r.rating)}</span></div>
                  <p className="text-xs text-mocha mt-1">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
          <Link href="/ulasan" className="w-full py-2.5 rounded-xl bg-blush text-coral hover:bg-coral hover:text-white text-center text-sm font-semibold transition">Tulis Ulasan &amp; Rating</Link>
        </div>
      </section>
    </div>
  );
}
