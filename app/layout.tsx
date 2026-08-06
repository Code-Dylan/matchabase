import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { CursorTrail } from '@/components/effects/CursorTrail';
import { DottedBackground } from '@/components/effects/DottedBackground';

const inter = Inter({ subsets: ['latin'] });
const heading = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  title: 'Matchabase - The Matcha Encyclopedia',
  description: 'Discover, review, and compare matcha products from around the world.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${heading.variable}`}>
      <body className={`${inter.className} antialiased relative min-h-screen`}>
        <CursorTrail />
        <DottedBackground />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}