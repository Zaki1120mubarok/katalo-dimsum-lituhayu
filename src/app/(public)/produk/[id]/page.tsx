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
  const [chilliQty, setChilliQty] = useState(0);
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
  const isChilliAddon = product.category_id === 'cat-addon';
  const chilliSubtotal = isChilliAddon ? 0 : chilliQty * mockSettings.chilli_oil_price;
  const subtotal = product.price * qty + chilliSubtotal;

  const lines = [
    `Halo ${mockSettings.store_name}, saya ingin memesan:`,
    `- ${product.name} (${product.unit}) x ${qty} = ${formatRupiah(product.price * qty)}`
  ];
  if (!isChilliAddon && chilliQty > 0) {
    lines.push(`- Tambah Chilli Oil x ${chilliQty} cup = ${formatRupiah(chilliSubtotal)}`);
  }
  if (note.trim()) lines.push(`Catatan: ${note.trim()}`);
  lines.push(`Total Estimasi: ${formatRupiah(subtotal)}`);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 min-w-0">
      <Link href="/produk" className="text-sm font-semibold text-mocha hover:text-coral">← Kembali ke Katalog</Link>
      <div className="bg-white rounded-3xl border border-[#EFE5D6] overflow-hidden shadow-sm grid md:grid-cols-2 min-w-0">
        <img src={product.image_url} alt={product.name} className="w-full h-64 md:h-full object-cover" />
        <div className="p-5 sm:p-6 space-y-4 flex flex-col justify-center min-w-0">
          <span className="text-xs font-semibold text-coral uppercase tracking-wider">{categoryName}</span>
          <h1 className="text-2xl font-bold text-espresso">{product.name}</h1>
          <p className="text-2xl font-bold text-coral">
            {formatRupiah(product.price)} <span className="text-xs font-normal text-mocha">/ {product.unit}</span>
          </p>
          <p className="text-sm text-mocha leading-relaxed">{product.description}</p>
          {product.chili_oil_note && (
            <span className="inline-block w-fit px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
              {product.chili_oil_note}
            </span>
          )}

          <div className="flex items-center gap-3 pt-1">
            <span className="text-xs font-semibold text-espresso">Jumlah:</span>
            <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 h-8 rounded-full border border-[#E4D5C2] font-bold">−</button>
            <span className="font-bold w-6 text-center">{qty}</span>
            <button onClick={() => setQty(q => q + 1)} className="w-8 h-8 rounded-full border border-[#E4D5C2] font-bold">+</button>
          </div>

          {!isChilliAddon && (
            <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-creamSoft border border-[#EFE5D6]">
              <div>
                <p className="text-xs font-semibold text-espresso">Tambah Chilli Oil</p>
                <p className="text-[11px] text-mocha">+{formatRupiah(mockSettings.chilli_oil_price)} / cup</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setChilliQty(q => Math.max(0, q - 1))} className="w-7 h-7 rounded-full bg-white border border-[#E4D5C2] text-sm font-bold">−</button>
                <span className="text-sm font-bold w-5 text-center">{chilliQty}</span>
                <button onClick={() => setChilliQty(q => q + 1)} className="w-7 h-7 rounded-full bg-white border border-[#E4D5C2] text-sm font-bold">+</button>
              </div>
            </div>
          )}

          <div className="text-sm text-mocha">
            Total Estimasi: <strong className="text-lg text-espresso">{formatRupiah(subtotal)}</strong>
          </div>

          <input
            type="text"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Catatan pesanan (opsional)"
            className="w-full px-3.5 py-2 rounded-xl border border-[#E4D5C2] text-sm"
          />
          <a
            href={buildWhatsAppUrl(mockSettings.whatsapp_number, lines.join('
'))}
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
