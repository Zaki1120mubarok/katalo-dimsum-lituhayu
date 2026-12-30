'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { buildWhatsAppUrl, formatRupiah } from '@/lib/format';

export default function DetailProdukPage() {
  const params = useParams<{ id: string }>();
  const { state, addOrder } = useAppStore();
  const product = state.products.find(p => p.id === params.id);

  const [qty, setQty] = useState(1);
  const [chilliQty, setChilliQty] = useState(0);
  const [customerName, setCustomerName] = useState('');
  const [orderType, setOrderType] = useState<'Ready' | 'PO'>(product?.status === 'Pre-Order' ? 'PO' : 'Ready');
  const [deliveryMethod, setDeliveryMethod] = useState<'COD Area Sukaraja' | 'Ambil di Tempat'>('COD Area Sukaraja');
  const [paymentMethod, setPaymentMethod] = useState<'Tunai (COD)' | 'Transfer Bank' | 'QRIS / E-Wallet'>('Tunai (COD)');
  const [address, setAddress] = useState('');
  const [scheduleNote, setScheduleNote] = useState('');
  const [note, setNote] = useState('');
  const [orderSentMsg, setOrderSentMsg] = useState('');

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-3">
        <h1 className="text-2xl font-bold">Produk tidak ditemukan</h1>
        <Link href="/produk" className="text-coral font-semibold hover:underline">Kembali ke katalog</Link>
      </div>
    );
  }

  const categoryName = state.categories.find(c => c.id === product.category_id)?.name || 'Lainnya';
  const isChilliAddon = product.category_id === 'cat-addon';
  const chilliSubtotal = isChilliAddon ? 0 : chilliQty * state.settings.chilli_oil_price;
  const subtotal = product.price * qty + chilliSubtotal;

  const itemsSummary = `${product.name} x${qty}${!isChilliAddon && chilliQty > 0 ? `, Chilli Oil x${chilliQty}` : ''}`;

  const lines = [
    `Halo ${state.settings.store_name}, saya ingin memesan (${orderType}):`,
    `Nama: ${customerName || 'Pelanggan'}`,
    `- ${product.name} (${product.unit}) x ${qty} = ${formatRupiah(product.price * qty)}`,
    !isChilliAddon && chilliQty > 0 ? `- Tambah Chilli Oil x ${chilliQty} cup = ${formatRupiah(chilliSubtotal)}` : '',
    `Pengiriman: ${deliveryMethod}`,
    deliveryMethod === 'COD Area Sukaraja' && address ? `Alamat/Patokan: ${address}` : '',
    orderType === 'PO' && scheduleNote ? `Jadwal PO: ${scheduleNote}` : '',
    `Pembayaran: ${paymentMethod}`,
    note ? `Catatan: ${note}` : '',
    `Total Estimasi: ${formatRupiah(subtotal)}`
  ].filter(Boolean);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `ORD-${String(Math.floor(100 + Math.random() * 900))}`;
    addOrder({
      id: orderId,
      customer_name: customerName.trim() || 'Pelanggan',
      order_type: orderType,
      delivery_method: deliveryMethod,
      payment_method: paymentMethod,
      schedule_note: orderType === 'PO' ? (scheduleNote.trim() || 'Menunggu jadwal') : 'Segera',
      address: deliveryMethod === 'COD Area Sukaraja' ? (address.trim() || 'Area Sukaraja') : 'Ambil di Lokasi',
      items_summary: itemsSummary,
      total_price: subtotal,
      status: 'Menunggu Konfirmasi',
      created_at: new Date().toISOString().slice(0, 10)
    });
    setOrderSentMsg(`Pesanan ${orderId} tercatat di Dashboard Admin! Membuka WhatsApp...`);
    const url = buildWhatsAppUrl(state.settings.whatsapp_number, lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 min-w-0">
      <Link href="/produk" className="text-sm font-semibold text-mocha hover:text-coral">← Kembali ke Menu</Link>
      <div className="bg-white rounded-3xl border border-[#EFE5D6] overflow-hidden shadow-sm grid md:grid-cols-2 min-w-0">
        <div className="flex flex-col">
          <img src={product.image_url} alt={product.name} className="w-full h-64 md:h-80 object-cover" />
          <div className="p-5 space-y-2 border-t border-[#F3EADF] flex-1">
            <span className="text-xs font-semibold text-coral uppercase tracking-wider">{categoryName}</span>
            <h1 className="text-2xl font-bold text-espresso">{product.name}</h1>
            <p className="text-2xl font-bold text-coral">{formatRupiah(product.price)} <span className="text-xs font-normal text-mocha">/ {product.unit}</span></p>
            <p className="text-sm text-mocha">{product.description}</p>
            {product.chili_oil_note && (
              <span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
                {product.chili_oil_note}
              </span>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmitOrder} className="p-5 sm:p-6 bg-cream/40 border-t md:border-t-0 md:border-l border-[#F3EADF] space-y-3.5 min-w-0">
          <h2 className="font-bold text-lg text-espresso">Form Pemesanan WhatsApp</h2>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-espresso">Jumlah Porsi:</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 h-8 rounded-full bg-white border border-[#E4D5C2] font-bold">−</button>
              <span className="font-bold w-6 text-center">{qty}</span>
              <button type="button" onClick={() => setQty(q => q + 1)} className="w-8 h-8 rounded-full bg-white border border-[#E4D5C2] font-bold">+</button>
            </div>
          </div>

          {!isChilliAddon && (
            <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-white border border-[#EFE5D6]">
              <div>
                <p className="text-xs font-semibold text-espresso">Tambah Chilli Oil</p>
                <p className="text-[11px] text-mocha">+{formatRupiah(state.settings.chilli_oil_price)} / cup</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setChilliQty(q => Math.max(0, q - 1))} className="w-7 h-7 rounded-full border border-[#E4D5C2] text-sm font-bold">−</button>
                <span className="text-sm font-bold w-5 text-center">{chilliQty}</span>
                <button type="button" onClick={() => setChilliQty(q => q + 1)} className="w-7 h-7 rounded-full border border-[#E4D5C2] text-sm font-bold">+</button>
              </div>
            </div>
          )}

          <input type="text" required value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Nama Pembeli" className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E4D5C2] text-sm" />

          <div className="grid grid-cols-2 gap-2">
            <select value={orderType} onChange={e => setOrderType(e.target.value as 'Ready' | 'PO')} className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5C2] text-xs sm:text-sm">
              <option value="Ready">Ready Stock</option>
              <option value="PO">Pre-Order (PO)</option>
            </select>
            <select value={deliveryMethod} onChange={e => setDeliveryMethod(e.target.value as 'COD Area Sukaraja' | 'Ambil di Tempat')} className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5C2] text-xs sm:text-sm">
              <option value="COD Area Sukaraja">COD Area Sukaraja</option>
              <option value="Ambil di Tempat">Ambil di Tempat</option>
            </select>
          </div>

          {deliveryMethod === 'COD Area Sukaraja' && (
            <input type="text" value={address} onChange={e => setAddress(e.target.value)} placeholder="Alamat / Patokan di Area Sukaraja" className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E4D5C2] text-sm" />
          )}

          {orderType === 'PO' && (
            <input type="text" value={scheduleNote} onChange={e => setScheduleNote(e.target.value)} placeholder="Jadwal PO (mis. Besok jam 16.00)" className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E4D5C2] text-sm" />
          )}

          <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value as 'Tunai (COD)' | 'Transfer Bank' | 'QRIS / E-Wallet')} className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5C2] text-sm">
            <option value="Tunai (COD)">Pembayaran: Tunai (COD)</option>
            <option value="Transfer Bank">Pembayaran: Transfer Bank</option>
            <option value="QRIS / E-Wallet">Pembayaran: QRIS / E-Wallet</option>
          </select>

          <input type="text" value={note} onChange={e => setNote(e.target.value)} placeholder="Catatan tambahan (opsional)" className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E4D5C2] text-sm" />

          <div className="pt-2 border-t border-[#EFE5D6] flex items-center justify-between text-sm">
            <span className="text-mocha">Total Estimasi</span>
            <strong className="text-xl text-coral">{formatRupiah(subtotal)}</strong>
          </div>

          <button type="submit" className="w-full py-3 rounded-xl bg-[#1FA855] hover:bg-[#198f48] text-white font-semibold text-sm transition">
            Pesan &amp; Kirim via WhatsApp
          </button>
          {orderSentMsg && <p className="text-xs text-eco font-semibold bg-ecoSoft px-3 py-2 rounded-xl text-center">{orderSentMsg}</p>}
        </form>
      </div>
    </div>
  );
}
