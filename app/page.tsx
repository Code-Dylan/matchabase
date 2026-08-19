'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, TrendingUp, Users, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { createClient } from '@/lib/supabase/client';
import { getAllCultivars } from '@/lib/constants/cultivars-data';
import { SearchBar } from '@/components/ui/SearchBar';

// Helper to format numbers
function formatCompactNumber(num: number): string {
  if (num < 1000) return num.toString();
  if (num < 1000000) return (num / 1000).toFixed(1) + 'k';
  if (num < 1000000000) return (num / 1000000).toFixed(1) + 'M';
  return (num / 1000000000).toFixed(1) + 'B';
}

export default function HomePage() {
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

  return (
    // ✅ Removed opaque background – now transparent, letting the paper texture show through
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="relative py-12 px-4 overflow-hidden">
          {/* Subtle decorative pattern (optional – can be removed if you prefer only the paper) */}
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="home-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.5" fill="#7FB069" opacity="0.15" />
                </pattern>
                <radialGradient id="home-fade" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="white" stopOpacity="1" />
                  <stop offset="40%" stopColor="white" stopOpacity="0.7" />
                  <stop offset="70%" stopColor="white" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#home-dots)" />
              <rect width="100%" height="100%" fill="url(#home-fade)" />
            </svg>
          </div>

          <div className="container-custom max-w-5xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-matcha-dark mb-4 leading-tight animate-fadeInUp">
              The Matcha Encyclopedia
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-6 max-w-3xl mx-auto animate-fadeInUp">
              Discover, review, and compare matcha products from around the world.
            </p>

            <div className="max-w-2xl mx-auto mb-8 animate-fadeInUp">
              <SearchBar />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10 animate-fadeInUp">
              <Link href="/matchas" className="btn-primary text-base px-6 py-3 shadow-md">
                Browse Matchas
              </Link>
              <Link href="/cultivars" className="btn-secondary text-base px-6 py-3">
                Explore Cultivars
              </Link>
            </div>

            {!loadingStats ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 shadow-lg border border-gray-100/50 hover:shadow-xl transition-all duration-300">
                  <div className="text-3xl mb-2">🍵</div>
                  <div className="text-2xl font-bold text-matcha-dark mb-1">
                    {formatCompactNumber(matchaCount)}
                  </div>
                  <div className="text-sm text-gray-600">Matchas</div>
                </div>
                <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 shadow-lg border border-gray-100/50 hover:shadow-xl transition-all duration-300">
                  <div className="text-3xl mb-2">⭐</div>
                  <div className="text-2xl font-bold text-matcha-dark mb-1">
                    {formatCompactNumber(reviewCount)}
                  </div>
                  <div className="text-sm text-gray-600">Reviews</div>
                </div>
                <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 shadow-lg border border-gray-100/50 hover:shadow-xl transition-all duration-300">
                  <div className="text-3xl mb-2">🌿</div>
                  <div className="text-2xl font-bold text-matcha-dark mb-1">
                    {formatCompactNumber(cultivarCount)}
                  </div>
                  <div className="text-sm text-gray-600">Cultivars</div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto animate-pulse">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-gray-100 rounded-2xl p-5 h-24"></div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-12 px-4 bg-white/40 backdrop-blur-sm">
          <div className="container-custom max-w-6xl text-center">
            <h2 className="text-3xl font-bold text-matcha-dark mb-4">How Matchabase Works</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              {[
                { icon: Search, title: 'Discover', desc: 'Browse our extensive database of matcha products.' },
                { icon: TrendingUp, title: 'Review', desc: 'Share your tasting notes and experiences.' },
                { icon: Users, title: 'Connect', desc: 'Join a community of matcha enthusiasts.' },
              ].map(f => (
                <div key={f.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-matcha-light/60 backdrop-blur-sm rounded-2xl mb-4">
                    <f.icon className="h-8 w-8 text-matcha" />
                  </div>
                  <h3 className="text-xl font-bold text-matcha-dark mb-2">{f.title}</h3>
                  <p className="text-gray-600">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 px-4 bg-matcha-light/20 backdrop-blur-sm">
          <div className="container-custom max-w-4xl text-center">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/20">
              <h2 className="text-3xl font-bold text-matcha-dark mb-4">Ready to Explore?</h2>
              <p className="text-lg text-gray-600 mb-6">
                Join thousands of matcha lovers discovering and reviewing their favorite products.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Link href="/signup" className="btn-primary text-base px-6 py-3">
                  Join the Community
                </Link>
                <Link href="/matchas" className="btn-secondary text-base px-6 py-3">
                  Browse Matchas
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}