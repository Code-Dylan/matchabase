'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, TrendingUp, Users } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { getAllCultivars } from '@/lib/constants/cultivars-data';
import { SearchBar } from '@/components/ui/SearchBar';
import { PinkBlobs } from '@/components/ui/PinkBlobs';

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
    <div>
      {/* ============================================
          HERO – Dark with comfortable spacing
          ============================================ */}
      <section
        className="hero-section section-dark"
        style={{
          minHeight: '76vh',
          paddingTop: '60px',
          paddingBottom: '40px',
        }}
      >
        <div className="container-custom max-w-5xl relative z-10">
          <h1
            className="hero-title animate-fadeInUp"
            style={{
              fontSize: 'clamp(3rem, 7.5vw, 5.2rem)',
              marginBottom: '16px',
            }}
          >
            The Matcha<br />Encyclopedia
          </h1>
          <p
            className="hero-subtitle animate-fadeInUp"
            style={{
              fontSize: 'clamp(1.1rem, 1.6vw, 1.4rem)',
              marginBottom: '28px',
            }}
          >
            Discover, review, and compare matcha products from around the world.
          </p>

          <div className="max-w-2xl mx-auto mb-10 animate-fadeInUp">
            <SearchBar />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp">
            <Link href="/matchas" className="btn-primary-dark text-base px-8 py-4">
              Browse Matchas
            </Link>
            <Link href="/cultivars" className="btn-secondary-ivory text-base px-8 py-4">
              Explore Cultivars
            </Link>
          </div>

          {!loadingStats ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-3xl mx-auto mt-12">
              <div className="frosted-card text-center">
                <div className="text-3xl mb-2">🍵</div>
                <div className="text-2xl font-bold text-ivory mb-1">
                  {formatCompactNumber(matchaCount)}
                </div>
                <div className="text-sm text-ivory/50">Matchas</div>
              </div>
              <div className="frosted-card text-center">
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-2xl font-bold text-ivory mb-1">
                  {formatCompactNumber(reviewCount)}
                </div>
                <div className="text-sm text-ivory/50">Reviews</div>
              </div>
              <div className="frosted-card text-center">
                <div className="text-3xl mb-2">🌿</div>
                <div className="text-2xl font-bold text-ivory mb-1">
                  {formatCompactNumber(cultivarCount)}
                </div>
                <div className="text-sm text-ivory/50">Cultivars</div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-3xl mx-auto mt-12 animate-pulse">
              {[1, 2, 3].map(i => (
                <div key={i} className="frosted-card h-24" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============================================
          BEIGE JOURNEY – WITH pink blobs
          ============================================ */}
      <section className="section-beige py-20 px-4 relative overflow-hidden isolate">
        <PinkBlobs />
        <div className="absolute inset-x-0 top-0 h-32 sakura-gradient-top pointer-events-none" />
        <div className="container-custom max-w-5xl relative z-10">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-matcha-dark tracking-widest uppercase">
              How It Works
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-matcha-dark mt-3">
              Your Matcha Journey
            </h2>
            <p className="text-matcha text-lg max-w-2xl mx-auto mt-4">
              From discovery to tasting notes there is everything you need to explore the world of matcha.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Search,
                title: 'Discover',
                desc: 'Browse our extensive database of matcha products from premium brands worldwide.',
              },
              {
                icon: TrendingUp,
                title: 'Review',
                desc: 'Share your tasting notes and experiences with the community.',
              },
              {
                icon: Users,
                title: 'Connect',
                desc: 'Join thousands of matcha enthusiasts exploring together.',
              },
            ].map((item, i) => (
              <div key={i} className="beige-card text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-matcha/10 text-matcha-dark mb-5">
                  <item.icon className="h-8 w-8 stroke-2" />
                </div>
                <h3 className="text-xl font-bold text-matcha-dark mb-3">{item.title}</h3>
                <p className="text-matcha text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 my-16">
            <div className="h-px w-16 bg-matcha/30" />
            <span className="text-sm text-matcha-dark font-medium tracking-widest opacity-80">
              Community Driven
            </span>
            <div className="h-px w-16 bg-matcha/30" />
          </div>

          <div className="beige-card text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-matcha-dark mb-4">Ready to Explore?</h3>
            <p className="text-matcha mb-8 max-w-lg mx-auto">
              Join thousands of matcha lovers discovering and reviewing their favorite products.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/signup" className="btn-primary-light text-base px-8 py-4">
                Join the Community
              </Link>
              <Link href="/matchas" className="btn-secondary-light text-base px-8 py-4">
                Browse Matchas
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-32 sakura-gradient-bottom pointer-events-none" />
      </section>
    </div>
  );
}