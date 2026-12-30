import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Dimsum Lituhayu — Katalog Digital UMKM',
  description: 'Katalog online Dimsum Lituhayu (@dimsumlituhayu). Pesan praktis via WhatsApp.'
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="overflow-x-hidden">
      <body className={`${inter.className} min-h-screen w-full max-w-full overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
