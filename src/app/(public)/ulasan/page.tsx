'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';

export default function UlasanPage() {
  const { state, addReview } = useAppStore();
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [menuName, setMenuName] = useState(state.products[0]?.name || 'Dimsum isi 4');
  const [comment, setComment] = useState('');
  const [saved, setSaved] = useState(false);

  const avg = state.reviews.length ? (state.reviews.reduce((s, r) => s + r.rating, 0) / state.reviews.length).toFixed(1) : '0.0';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    addReview({
      id: `r-${Date.now()}`,
      customer_name: name.trim(),
      rating,
      menu_name: menuName,
      comment: comment.trim(),
      created_at: new Date().toISOString().slice(0, 10)
    });
    setName('');
    setRating(5);
    setComment('');
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 min-w-0">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-espresso">Ulasan &amp; Rating Pelanggan</h1>
          <p className="text-xs sm:text-sm text-mocha mt-1">Setiap ulasan otomatis masuk dan dipantau di Dashboard Admin.</p>
        </div>
        <div className="px-4 py-2 rounded-2xl bg-white border border-[#EFE5D6] text-center">
          <p className="text-2xl font-bold text-amber-500">★ {avg}</p>
          <p className="text-[11px] text-mocha">dari {state.reviews.length} ulasan</p>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-6 min-w-0">
        <form onSubmit={handleSubmit} className="md:col-span-5 bg-white rounded-3xl border border-[#EFE5D6] p-5 space-y-4 h-fit">
          <h2 className="font-bold text-lg text-espresso">Tulis Ulasan</h2>
          <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Nama kamu" className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4D5C2] text-sm" />
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map(star => (
              <button key={star} type="button" onClick={() => setRating(star)} className={`text-2xl ${star <= rating ? 'text-amber-400' : 'text-gray-300'}`}>★</button>
            ))}
          </div>
          <select value={menuName} onChange={e => setMenuName(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E4D5C2] text-sm bg-white">
            {state.products.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
          </select>
          <textarea required rows={3} value={comment} onChange={e => setComment(e.target.value)} placeholder="Ceritakan pengalamanmu..." className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4D5C2] text-sm" />
          <button type="submit" className="w-full py-2.5 rounded-xl bg-coral hover:bg-coralDark text-white font-semibold text-sm">Kirim Ulasan</button>
          {saved && <p className="text-xs text-eco font-semibold text-center">Terima kasih! Ulasanmu berhasil disimpan.</p>}
        </form>

        <div className="md:col-span-7 space-y-3 min-w-0">
          {state.reviews.map(r => (
            <div key={r.id} className="bg-white rounded-2xl border border-[#EFE5D6] p-4 space-y-1.5">
              <div className="flex justify-between gap-2"><strong className="text-sm text-espresso">{r.customer_name}</strong><span className="text-amber-400 text-sm">{'★'.repeat(r.rating)}</span></div>
              <p className="text-[11px] font-semibold text-coral">{r.menu_name} • {r.created_at}</p>
              <p className="text-sm text-mocha">{r.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
