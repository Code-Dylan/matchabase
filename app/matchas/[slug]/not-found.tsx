import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 bg-cream flex items-center justify-center py-16">
        <div className="text-center px-4">
          <div className="text-8xl mb-6">🍵</div>
          <h1 className="text-4xl font-bold text-matcha-dark mb-4">
            Matcha Not Found
          </h1>
          <p className="text-lg text-text-secondary mb-8 max-w-md mx-auto">
            Sorry, we couldn't find the matcha you're looking for. 
            It may have been removed or the link might be incorrect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/matchas" className="btn-primary">
              Browse All Matchas
            </Link>
            <Link href="/" className="btn-secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
