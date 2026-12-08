'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { PinkBlobs } from '@/components/ui/PinkBlobs';
import { normalizeSearchTerm } from '@/lib/utils/search';

interface Brand {
  id: string;
  slug: string;
  name: string;
  logo_url: string | null;
  description: string | null;
  country: string | null;
  matcha_count?: number;
}

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function fetchBrands() {
      const supabase = createClient();
      const { data: brandsData } = await supabase
        .from('brands')
        .select('*')
        .eq('status', 'approved')
        .order('name', { ascending: true });

      if (!brandsData) { setLoading(false); return; }

      const { data: matchasData } = await supabase
        .from('matchas')
        .select('brand_id')
        .eq('status', 'approved')
        .not('brand_id', 'is', null);

      const counts: Record<string, number> = {};
      (matchasData || []).forEach((m: any) => {
        counts[m.brand_id] = (counts[m.brand_id] || 0) + 1;
      });

      setBrands(
        brandsData.map((b: any) => ({
          ...b,
          matcha_count: counts[b.id] || 0,
        }))
      );
      setLoading(false);
    }
    fetchBrands();
  }, []);

  const filtered = brands.filter(b => {
    if (!searchTerm.trim()) return true;
    const n = normalizeSearchTerm(searchTerm);
    return (
      normalizeSearchTerm(b.name).includes(n) ||
      (b.description || '').toLowerCase().includes(n)
    );
  });

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <main className="flex-1">
        <section
          className="relative py-12 md:py-20 px-4 overflow-hidden isolate"
          style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}
        >
          <PinkBlobs />
          <div className="container-custom max-w-5xl text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-serif text-[#17271C] mb-4">
              Matcha Brands
            </h1>
            <p className="text-lg md:text-xl text-[#77766E] mb-6 max-w-3xl mx-auto">
              Explore matcha producers, tea shops, and brands from around the world.
            </p>

            <div className="max-w-2xl mx-auto mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search brands by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 md:px-6 md:py-4 pr-12 text-base md:text-lg border border-[#D9D2C6] rounded-md focus:outline-none focus:ring-2 focus:ring-[#82936D] text-[#29362B] bg-[#F8F5EF]"
                />
                <Search className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 h-5 w-5 md:h-6 md:w-6 text-[#77766E]" />
              </div>
            </div>

            {/* ✅ Fixed Button Colors */}
            <Link
              href="/brands/submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-medium bg-[#D5A3A5] text-[#17271C] hover:bg-[#E8C5C5] transition-colors shadow-sm"
            >
              <Plus className="h-4 w-4" />
              Add a Brand
            </Link>
          </div>
        </section>

        <section className="py-8 md:py-12 px-4 bg-[#101D14]">
          <div className="container-custom max-w-7xl">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[1,2,3,4,5,6,7,8].map(i => (
                  <div key={i} className="bg-[#E9E1D5] rounded-sm p-6 animate-pulse h-48" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-[#F8F5EF] text-lg">No brands found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                {filtered.map(brand => (
                  <Link
                    key={brand.id}
                    href={`/brands/${brand.slug}`}
                    className="group rounded-sm border border-[#D9D2C6] hover:border-[#82936D] transition-all duration-300 overflow-hidden bg-[#F8F5EF]"
                  >
                    <div className="p-4 md:p-6 flex flex-col items-center text-center h-full">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-sm overflow-hidden bg-[#F8F5EF] border border-[#D9D2C6] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                        {brand.logo_url ? (
                          <img
                            src={brand.logo_url}
                            alt={brand.name}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <span className="text-2xl md:text-3xl font-bold text-[#17271C] font-serif">
                            {brand.name.charAt(0).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm md:text-lg font-bold text-[#17271C] font-serif group-hover:text-[#526B43] transition-colors line-clamp-2">
                        {brand.name}
                      </h3>
                      {brand.country && (
                        <p className="text-xs text-[#77766E] mt-1 capitalize">{brand.country}</p>
                      )}
                      <p className="text-xs text-[#82936D] mt-2 font-medium">
                        {brand.matcha_count} {brand.matcha_count === 1 ? 'matcha' : 'matchas'}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
