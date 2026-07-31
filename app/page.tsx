'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, TrendingUp, Users, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { createClient } from '@/lib/supabase/client';
import { DottedBackground } from '@/components/effects/DottedBackground';
import { getAllCultivars } from '@/lib/constants/cultivars-data';

// Helper function to format numbers like 1000 -> 1k, 1000000 -> 1M, etc.
function formatCompactNumber(num: number): string {
  if (num < 1000) return num.toString();
  if (num < 1000000) return (num / 1000).toFixed(1) + 'k';
  if (num < 1000000000) return (num / 1000000).toFixed(1) + 'M';
  return (num / 1000000000).toFixed(1) + 'B';
}

export default function HomePage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [matchaCount, setMatchaCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [cultivarCount, setCultivarCount] = useState(0);
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const supabase = createClient();
      const { count: matchas } = await supabase
        .from('matchas')
        .select('*', { count: 'exact', head: true });
      const { count: reviews } = await supabase
        .from('reviews')
        .select('*', { count: 'exact', head: true });
      setMatchaCount(matchas || 0);
      setReviewCount(reviews || 0);
      setCultivarCount(getAllCultivars().length);
      setLoadingStats(false);
    }
    fetchStats();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) router.push(`/matchas?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cream via-white to-cream">
      <Navbar />
      <main className="flex-1">
        <section className="relative py-20 px-4 overflow-hidden">
          <DottedBackground />
          <div className="absolute inset-0 opacity-50">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="dot-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.5" fill="#7FB069" opacity="0.6" />
                </pattern>
                <radialGradient id="dot-fade" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="white" stopOpacity="1" />
                  <stop offset="40%" stopColor="white" stopOpacity="0.7" />
                  <stop offset="70%" stopColor="white" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#dot-pattern)" />
              <rect width="100%" height="100%" fill="url(#dot-fade)" />
            </svg>
          </div>
          <div className="container-custom max-w-5xl mx-auto text-center relative z-10">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-matcha-dark mb-6 leading-tight animate-fadeInUp">
              The Matcha Encyclopedia
            </h1>
            <p className="text-2xl md:text-3xl text-gray-600 mb-8 max-w-3xl mx-auto animate-fadeInUp">
              Discover, review, and compare matcha products from around the world.
            </p>
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12 animate-fadeInUp">
              <div className="relative group">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search for matcha by brand, cultivar, or origin..."
                  className="w-full px-6 py-5 pr-16 text-lg border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-matcha bg-white/90 backdrop-blur-sm"
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-matcha hover:bg-matcha-dark text-white p-3 rounded-xl">
                  <Search className="h-6 w-6" />
                </button>
              </div>
            </form>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fadeInUp">
              <Link href="/matchas" className="btn-primary text-lg px-8 py-4 shadow-xl">Browse Matchas</Link>
              <Link href="/cultivars" className="btn-secondary text-lg px-8 py-4">Explore Cultivars</Link>
            </div>
            {!loadingStats ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="text-5xl mb-4">🍵</div>
                  <div className="text-4xl font-bold text-matcha-dark mb-2">{formatCompactNumber(matchaCount)}</div>
                  <div className="text-gray-600">Matchas</div>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="text-5xl mb-4">⭐</div>
                  <div className="text-4xl font-bold text-matcha-dark mb-2">{formatCompactNumber(reviewCount)}</div>
                  <div className="text-gray-600">Reviews</div>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="text-5xl mb-4">🌿</div>
                  <div className="text-4xl font-bold text-matcha-dark mb-2">{formatCompactNumber(cultivarCount)}</div>
                  <div className="text-gray-600">Cultivars</div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-pulse">
                {[1,2,3].map(i => <div key={i} className="bg-gray-100 rounded-2xl p-8 h-40"></div>)}
              </div>
            )}
          </div>
        </section>
        <section className="py-20 px-4 bg-white/50">
          <div className="container-custom max-w-6xl text-center">
            <h2 className="text-4xl font-bold text-matcha-dark mb-4">How Matchabase Works</h2>
            <div className="grid md:grid-cols-3 gap-12 mt-12">
              {[{ icon: Search, title: 'Discover', desc: 'Browse our extensive database of matcha products.' },
                { icon: TrendingUp, title: 'Review', desc: 'Share your tasting notes and experiences.' },
                { icon: Users, title: 'Connect', desc: 'Join a community of matcha enthusiasts.' }].map(f => (
                <div key={f.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-matcha-light rounded-2xl mb-6">
                    <f.icon className="h-10 w-10 text-matcha" />
                  </div>
                  <h3 className="text-2xl font-bold text-matcha-dark mb-4">{f.title}</h3>
                  <p className="text-gray-600">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-20 px-4 bg-matcha-light/30">
          <div className="container-custom max-w-4xl text-center">
            <div className="bg-white/90 rounded-3xl p-12 shadow-xl">
              <h2 className="text-4xl font-bold text-matcha-dark mb-6">Ready to Explore?</h2>
              <p className="text-xl text-gray-600 mb-10">Join thousands of matcha lovers discovering and reviewing their favorite products.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/signup" className="btn-primary text-lg px-8 py-4">Join the Community</Link>
                <Link href="/matchas" className="btn-secondary text-lg px-8 py-4">Browse Matchas</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}