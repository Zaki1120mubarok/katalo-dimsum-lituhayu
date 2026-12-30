import Navbar from '@/components/Navbar';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-full min-w-0">{children}</main>
      <footer className="w-full bg-white border-t border-[#EFE5D6] py-6 px-4 text-center text-xs text-mocha">
        <strong className="text-espresso">Dimsum Lituhayu</strong> • @dimsumlituhayu • Katalog Digital UMKM
      </footer>
    </div>
  );
}
