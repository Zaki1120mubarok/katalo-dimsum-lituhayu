import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-[#EFE5D6]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-coral/25 bg-cream">
            <img src="/images/logo-dimsum.jpeg" alt="Dimsum Lituhayu" className="w-full h-full object-cover scale-110" />
          </div>
          <span className="font-bold text-lg text-coral">Dimsum Lituhayu</span>
        </Link>
        <nav className="flex items-center gap-2 text-sm font-medium">
          <Link href="/" className="px-3.5 py-1.5 rounded-full hover:bg-blush hover:text-coral transition">Beranda</Link>
          <Link href="/produk" className="px-3.5 py-1.5 rounded-full hover:bg-blush hover:text-coral transition">Katalog</Link>
          <Link href="/admin" className="px-3.5 py-1.5 rounded-full bg-coral text-white hover:bg-coralDark transition">Admin</Link>
        </nav>
      </div>
    </header>
  );
}
