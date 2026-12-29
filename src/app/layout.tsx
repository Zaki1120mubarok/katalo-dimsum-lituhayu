import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Dimsum Lituhayu — Katalog Digital UMKM',
  description: 'Katalog online dimsum fresh homemade kemasan eco kraft. Pesan praktis via WhatsApp.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-white border-t border-[#EFE5D6] py-6 text-center text-xs text-mocha">
          <strong className="text-espresso">Dimsum Lituhayu</strong> • Katalog Digital UMKM (Eco-Technopreneurship UNUHA)
        </footer>
      </body>
    </html>
  );
}
