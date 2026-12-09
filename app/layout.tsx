import type { Metadata } from 'next';
import { Manrope, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { MatchaParticleBackground } from '@/components/effects/MatchaParticleBackground';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const manrope = Manrope({ 
  subsets: ['latin'],
  variable: '--font-manrope',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
});

export const metadata: Metadata = {
  title: 'Matchabase - The Matcha Encyclopedia',
  description: 'Matchabase (matchabase.app) is an online platform for matcha enthusiasts to discover, review, rate, and compare matcha powders, cultivars, and brands.',
  metadataBase: new URL('https://matchabase.app'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // ✅ JSON-LD Schema for AI Overviews & Entity Recognition
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://matchabase.app/#website',
        url: 'https://matchabase.app',
        name: 'Matchabase',
        description: 'The Matcha Encyclopedia. Discover, review, and compare matcha products from around the world.',
      },
      {
        '@type': 'Organization',
        '@id': 'https://matchabase.app/#organization',
        name: 'Matchabase',
        url: 'https://matchabase.app',
        logo: 'https://matchabase.app/logo.png', 
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Matchabase',
        operatingSystem: 'Web',
        applicationCategory: 'Encyclopedia',
        url: 'https://matchabase.app',
      }
    ]
  };

  return (
    <html lang="en" className={`${manrope.variable} ${instrumentSerif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${manrope.className} antialiased relative min-h-screen bg-mb-ivory`}>
        <MatchaParticleBackground />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
