import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-[#F4F5F7] text-[#1F2937]">
      <header className="sticky top-0 z-40 w-full bg-espresso text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full bg-coral text-white text-[11px] font-bold uppercase tracking-wide shrink-0">
              Admin
            </span>
            <span className="font-bold text-sm sm:text-base truncate">Panel Pengelola Dimsum Lituhayu</span>
          </div>
          <Link
            href="/"
            className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium transition whitespace-nowrap shrink-0"
          >
            Lihat Toko ↗
          </Link>
        </div>
      </header>
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 min-w-0">{children}</main>
    </div>
  );
}
