'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, TrendingUp, Users, Sparkles } from 'lucide-react';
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
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 leading-tight animate-fadeInUp">
          The Matcha Encyclopedia
        </h1>
        <p className="text-xl md:text-2xl text-white/60 mb-6 max-w-3xl mx-auto animate-fadeInUp">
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
            <div className="glass-card text-center">
              <div className="text-3xl mb-2">🍵</div>
              <div className="text-2xl font-bold text-white mb-1">
                {formatCompactNumber(matchaCount)}
              </div>
              <div className="text-sm text-white/60">Matchas</div>
            </div>
            <div className="glass-card text-center">
              <div className="text-3xl mb-2">⭐</div>
              <div className="text-2xl font-bold text-white mb-1">
                {formatCompactNumber(reviewCount)}
              </div>
              <div className="text-sm text-white/60">Reviews</div>
            </div>
            <div className="glass-card text-center">
              <div className="text-3xl mb-2">🌿</div>
              <div className="text-2xl font-bold text-white mb-1">
                {formatCompactNumber(cultivarCount)}
              </div>
              <div className="text-sm text-white/60">Cultivars</div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass-card h-24"></div>
            ))}
          </div>
        )}
      </section>

      <section className="glass-card p-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">How Matchabase Works</h2>
        <div className="grid md:grid-cols-3 gap-8 mt-8">
          {[
            { icon: Search, title: 'Discover', desc: 'Browse our extensive database of matcha products.' },
            { icon: TrendingUp, title: 'Review', desc: 'Share your tasting notes and experiences.' },
            { icon: Users, title: 'Connect', desc: 'Join a community of matcha enthusiasts.' },
          ].map(f => (
            <div key={f.title} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 glass rounded-2xl mb-4">
                <f.icon className="h-8 w-8 text-matcha" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
              <p className="text-white/60">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-card p-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to Explore?</h2>
        <p className="text-lg text-white/60 mb-6">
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
      </section>
    </div>
  );
}