import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CursorTrail } from '@/components/effects/CursorTrail';

const inter = Inter({ subsets: ['latin'] });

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
    <html lang="en">
      <body className={inter.className}>
        <CursorTrail />
        {children}
      </body>
    </html>
  );
}
