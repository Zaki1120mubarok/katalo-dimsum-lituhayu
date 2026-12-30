import Link from 'next/link';
import { mockSettings } from '@/lib/mockData';
import { buildWhatsAppUrl } from '@/lib/format';

export default function Navbar() {
  const waUrl = buildWhatsAppUrl(
    mockSettings.whatsapp_number,
    `Halo ${mockSettings.store_name}, saya ingin memesan dimsum.`
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-cream/95 backdrop-blur border-b border-[#EFE5D6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 min-w-0">
        <Link href="/" className="flex items-center gap-2 min-w-0 shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden ring-2 ring-coral/25 bg-cream shrink-0">
            <img src="/images/logo-dimsum.jpeg" alt="Dimsum Lituhayu" className="w-full h-full object-cover scale-110" />
          </div>
          <div className="leading-tight min-w-0">
            <span className="block font-bold text-sm sm:text-lg text-coral truncate">Dimsum Lituhayu</span>
            <span className="hidden sm:block text-[11px] text-mocha">@dimsumlituhayu</span>
          </div>
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium shrink-0">
          <Link href="/" className="px-3 py-1.5 rounded-full hover:bg-blush hover:text-coral transition whitespace-nowrap">
            Beranda
          </Link>
          <Link href="/produk" className="px-3 py-1.5 rounded-full hover:bg-blush hover:text-coral transition whitespace-nowrap">
            Katalog
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 sm:px-4 py-1.5 rounded-full bg-[#1FA855] text-white hover:bg-[#198f48] transition whitespace-nowrap"
          >
            Pesan WA
          </a>
        </nav>
      </div>
    </header>
  );
}
