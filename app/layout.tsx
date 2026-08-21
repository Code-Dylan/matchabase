import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { MatchaParticleBackground } from '@/components/effects/MatchaParticleBackground';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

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
        <MatchaParticleBackground />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1 py-12 px-4 relative">
            <div className="container-custom max-w-7xl relative z-10">
              {/* Glass wrapper around page content */}
              <div className="glass">
                <div className="glass-content">
                  {children}
                </div>
              </div>
            </div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}