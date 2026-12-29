export function formatRupiah(amount: number): string {
  return 'Rp' + (Number(amount) || 0).toLocaleString('id-ID');
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = String(phone || '6281234567890').replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}
