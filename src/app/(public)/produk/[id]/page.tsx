'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { mockCategories, mockProducts, mockSettings } from '@/lib/mockData';
import { buildWhatsAppUrl, formatRupiah } from '@/lib/format';

export default function DetailProdukPage() {
  const params = useParams<{ id: string }>();
  const product = mockProducts.find(p => p.id === params.id);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-3">
        <h1 className="text-2xl font-bold">Produk tidak ditemukan</h1>
        <Link href="/produk" className="text-coral font-semibold hover:underline">Kembali ke katalog</Link>
      </div>
    );
  }

  const categoryName = mockCategories.find(c => c.id === product.category_id)?.name || 'Lainnya';
  const subtotal = product.price * qty;
  const message = `Halo ${mockSettings.store_name}, saya ingin memesan:
- ${product.name} (${product.unit}) x ${qty} = ${formatRupiah(subtotal)}${note ? `
Catatan: ${note}` : ''}`;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <Link href="/produk" className="text-sm font-semibold text-mocha hover:text-coral">← Kembali ke Katalog</Link>
      <div className="bg-white rounded-3xl border border-[#EFE5D6] overflow-hidden shadow-sm grid md:grid-cols-2">
        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover min-h-[280px]" />
        <div className="p-6 space-y-4 flex flex-col justify-center">
          <span className="text-xs font-semibold text-coral uppercase tracking-wider">{categoryName}</span>
          <h1 className="text-2xl font-bold text-espresso">{product.name}</h1>
          <p className="text-2xl font-bold text-coral">{formatRupiah(product.price)} <span className="text-xs font-normal text-mocha">/ {product.unit}</span></p>
          <p className="text-sm text-mocha leading-relaxed">{product.description}</p>
          <span className="inline-block w-fit px-3 py-1 rounded-full bg-ecoSoft text-eco text-xs font-semibold">{product.packaging_info}</span>
          <div className="flex items-center gap-3 pt-2">
            <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 h-8 rounded-full border border-[#E4D5C2] font-bold">−</button>
            <span className="font-bold">{qty}</span>
            <button onClick={() => setQty(q => q + 1)} className="w-8 h-8 rounded-full border border-[#E4D5C2] font-bold">+</button>
            <span className="text-sm text-mocha ml-auto">Subtotal: <strong className="text-espresso">{formatRupiah(subtotal)}</strong></span>
          </div>
          <input
            type="text"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Catatan (mis. chili oil dipisah)"
            className="w-full px-3.5 py-2 rounded-xl border border-[#E4D5C2] text-sm"
          />
          <a
            href={buildWhatsAppUrl(mockSettings.whatsapp_number, message)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-xl bg-[#1FA855] hover:bg-[#198f48] text-white font-semibold text-center text-sm transition"
          >
            Pesan Sekarang via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
