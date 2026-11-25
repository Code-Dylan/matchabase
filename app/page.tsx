'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { getAllCultivars } from '@/lib/constants/cultivars-data';
import { SearchBar } from '@/components/ui/SearchBar';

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
      const { count: matchas } = await supabase.from('matchas').select('*', { count: 'exact', head: true });
      const { count: reviews } = await supabase.from('reviews').select('*', { count: 'exact', head: true });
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
          HERO SECTION (Fixed Contrast)
          ============================================ */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-20 pb-16 px-4 overflow-hidden isolate">
        {/* Ambient vignette behind particles */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(5,15,8,0.6)_100%)] pointer-events-none z-0" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h1 className="text-6xl md:text-[100px] leading-[0.95] tracking-tight text-[#F8F5EF] font-serif mb-6">
            The Matcha<br />Encyclopedia
          </h1>
          <p className="text-lg md:text-xl text-[#82936D] max-w-2xl mx-auto mb-10">
            Discover, review, and compare matcha products from around the world.
          </p>

          <div className="max-w-2xl mx-auto mb-10">
            <SearchBar />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/matchas" className="btn-editorial text-base px-8 py-4">
              Browse Matchas
            </Link>
            <Link href="/cultivars" className="btn-editorial-outline text-base px-8 py-4 text-[#F8F5EF] border-[#F8F5EF]/30 hover:bg-[#F8F5EF]/10 hover:border-[#F8F5EF]">
              Explore Cultivars
            </Link>
          </div>

          {/* EDITORIAL STATS STRIP */}
          {!loadingStats ? (
            <div className="max-w-3xl mx-auto mt-20 border-t border-b border-[#F8F5EF]/20 grid grid-cols-3">
              <div className="py-6 px-4 text-center">
                <div className="text-4xl font-serif text-[#F8F5EF] mb-1">{formatCompactNumber(matchaCount)}</div>
                <div className="text-xs uppercase tracking-[0.15em] text-[#F8F5EF]/60">Matchas</div>
              </div>
              <div className="py-6 px-4 text-center border-l border-[#F8F5EF]/20">
                <div className="text-4xl font-serif text-[#F8F5EF] mb-1">{formatCompactNumber(reviewCount)}</div>
                <div className="text-xs uppercase tracking-[0.15em] text-[#F8F5EF]/60">Reviews</div>
              </div>
              <div className="py-6 px-4 text-center border-l border-[#F8F5EF]/20">
                <div className="text-4xl font-serif text-[#F8F5EF] mb-1">{formatCompactNumber(cultivarCount)}</div>
                <div className="text-xs uppercase tracking-[0.15em] text-[#F8F5EF]/60">Cultivars</div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto mt-20 border-t border-b border-[#F8F5EF]/20 grid grid-cols-3 animate-pulse">
              {[1, 2, 3].map(i => (
                <div key={i} className="py-10 border-l border-[#F8F5EF]/20 first:border-l-0" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============================================
          BEIGE EDITORIAL SECTION
          ============================================ */}
      <section className="paper-texture py-24 px-4 relative">
        <div className="container-custom max-w-5xl relative z-10">
          <div className="text-center mb-20">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#526B43] block mb-4">
              How It Works
            </span>
            <h2 className="text-4xl md:text-6xl text-[#17271C] mb-6">
              Your Matcha Journey
            </h2>
            <p className="text-lg text-[#29362B] max-w-2xl mx-auto">
              From discovery to tasting notes there is everything you need to explore the world of matcha.
            </p>
          </div>

          {/* 3-Column Editorial Layout (No Cards) */}
          <div className="grid md:grid-cols-3 gap-12 md:gap-8">
            {[
              {
                num: '01',
                title: 'Discover',
                desc: 'Browse our extensive database of matcha products from premium brands worldwide.',
              },
              {
                num: '02',
                title: 'Review',
                desc: 'Share your tasting notes and experiences with the community.',
              },
              {
                num: '03',
                title: 'Connect',
                desc: 'Join thousands of matcha enthusiasts exploring together.',
              },
            ].map((item, i) => (
              <div key={i} className="relative md:border-l md:border-[#D9D2C6] md:pl-8 first:border-l-0 first:pl-0">
                <div className="text-5xl font-serif text-[#D5A3A5] mb-4 opacity-70">{item.num}</div>
                <h3 className="text-2xl font-serif text-[#17271C] mb-3">{item.title}</h3>
                <p className="text-[#77766E] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-32 max-w-4xl mx-auto bg-[#F8F5EF] border border-[#D9D2C6] rounded-sm p-12 md:p-16 text-center shadow-mb-soft relative overflow-hidden">
             {/* Ambient Rose */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#D5A3A5] rounded-full blur-[60px] opacity-20 pointer-events-none" />
            
            <h3 className="text-3xl md:text-4xl font-serif text-[#17271C] mb-4 relative z-10">Ready to Explore?</h3>
            <p className="text-[#29362B] mb-8 max-w-lg mx-auto relative z-10">
              Join thousands of matcha lovers discovering and reviewing their favorite products.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
              <Link href="/signup" className="btn-editorial text-base px-8 py-3">
                Join the Community
              </Link>
              <Link href="/matchas" className="btn-editorial-outline text-base px-8 py-3">
                Browse Matchas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
