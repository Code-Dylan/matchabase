import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { CursorTrail } from '@/components/effects/CursorTrail';

const inter = Inter({ subsets: ['latin'] });
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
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
    <html lang="en" className={`${playfair.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <CursorTrail />
        {children}
      </body>
    </html>
  );
}