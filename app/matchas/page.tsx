import { Suspense } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DottedBackground } from '@/components/effects/DottedBackground';
import BrowseContent from './BrowseContent';

export default function BrowseMatchasPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cream via-white to-cream">
      <Navbar />
      <main className="flex-1 py-8 relative overflow-hidden">
        <DottedBackground />
        <Suspense fallback={
          <div className="container-custom max-w-7xl relative z-10">
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-matcha border-t-transparent"></div>
              <p className="mt-6 text-xl text-gray-600 font-medium">Loading matchas...</p>
            </div>
          </div>
        }>
          <BrowseContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}