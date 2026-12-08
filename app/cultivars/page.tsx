'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { getAllCultivars } from '@/lib/constants/cultivars-data';
import { PinkBlobs } from '@/components/ui/PinkBlobs';

const STATIC_CULTIVARS = getAllCultivars();

export default function CultivarsPage() {
  const [cultivars, setCultivars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('All');

  useEffect(() => {
    async function fetchCultivars() {
      const supabase = createClient();
      const { data, error } = await supabase.from('cultivars').select('*').order('name', { ascending: true });
      if (error) { setCultivars(STATIC_CULTIVARS); setLoading(false); return; }
      const dbData = (data || []) as any[];
      const dbIdSet = new Set(dbData.map(c => c.id));
      const merged: any[] = [];
      for (const c of dbData) {
        merged.push({ ...c, name_japanese: c.name_japanese, bestFor: c.best_for || [], flavor_umami: c.flavor_umami, flavor_sweetness: c.flavor_sweetness, flavor_vegetal: c.flavor_vegetal, flavor_astringency: c.flavor_astringency });
      }
      for (const c of STATIC_CULTIVARS) {
        if (!dbIdSet.has(c.id)) {
          merged.push({ ...c, name_japanese: c.nameJapanese, bestFor: c.bestFor || [], flavorProfile: c.flavorProfile });
        }
      }
      merged.sort((a, b) => a.name.localeCompare(b.name, 'en'));
      setCultivars(merged);
      setLoading(false);
    }
    fetchCultivars();
  }, []);

  const getFlavor = (c: any, key: 'umami' | 'sweetness' | 'vegetal' | 'astringency') => {
    if (c.flavorProfile) return c.flavorProfile[key] ?? 3;
    const map = { umami: c.flavor_umami, sweetness: c.flavor_sweetness, vegetal: c.flavor_vegetal, astringency: c.flavor_astringency };
    return map[key] ?? 3;
  };

  const filteredCultivars = cultivars.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || (c.name_japanese || '').includes(searchTerm) || (c.description || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = selectedTier === 'All' || (c.tier || '').toLowerCase() === selectedTier.toLowerCase();
    return matchesSearch && matchesTier;
  });

  const tiers = ['All', 'Common', 'Premium', 'Heritage', 'Modern'];

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <main className="flex-1">
        <section className="relative py-12 md:py-20 px-4 overflow-hidden isolate" style={{ background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)' }}>
          <PinkBlobs />
          <div className="container-custom max-w-5xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-serif text-[#17271C] mb-4">
              Tea Cultivars Encyclopedia
            </h1>
            <p className="text-lg md:text-xl text-[#77766E] mb-6 max-w-3xl mx-auto">
              Explore the diverse world of tea plant varieties that create unique matcha flavors and characteristics.
            </p>

            {loading ? (
              <div className="max-w-2xl mx-auto mb-8 animate-pulse"><div className="h-12 bg-[#E9E1D5] rounded-md"></div></div>
            ) : (
              <>
                <div className="max-w-2xl mx-auto mb-6">
                  <div className="relative group">
                    <input
                      type="text"
                      placeholder="Search cultivars by name or characteristics..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-4 py-3 md:px-6 md:py-4 pr-12 text-base md:text-lg border border-[#D9D2C6] rounded-md focus:outline-none focus:ring-2 focus:ring-[#82936D] text-[#29362B] bg-[#F8F5EF]"
                    />
                    <Search className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 h-5 w-5 md:h-6 md:w-6 text-[#77766E]" />
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-6">
                  {tiers.map((tier) => (
                    <button
                      key={tier}
                      onClick={() => setSelectedTier(tier)}
                      className={`px-4 py-2 md:px-6 md:py-2.5 rounded-md text-sm md:text-base font-medium transition-all duration-300 ${
                        selectedTier === tier
                          ? 'bg-[#D5A3A5] text-[#17271C] shadow-sm' // ✅ Fixed active state color
                          : 'bg-[#F8F5EF] text-[#526B43] border border-[#D9D2C6] hover:bg-[#E9E1D5]'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                  {/* ✅ Fixed Add Cultivar button */}
                  <Link
                    href="/cultivars/submit"
                    className="px-4 py-2 md:px-6 md:py-2.5 rounded-md text-sm md:text-base font-medium transition-all duration-300 bg-[#D5A3A5] text-[#17271C] hover:bg-[#E8C5C5] shadow-sm flex items-center gap-1 md:gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Cultivar</span>
                  </Link>
                </div>

                <p className="text-sm text-[#77766E] mt-2">
                  Showing {filteredCultivars.length} of {cultivars.length} cultivars
                </p>
              </>
            )}
          </div>
        </section>

        <section className="py-8 md:py-12 px-4 bg-[#101D14]">
          <div className="container-custom max-w-7xl">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="bg-[#E9E1D5] rounded-sm border border-[#D9D2C6] p-4 md:p-6 animate-pulse h-56 md:h-80"></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
                {filteredCultivars.map((cultivar) => (
                  <Link
                    key={cultivar.id}
                    href={`/cultivars/${cultivar.id}`}
                    className="group rounded-sm border border-[#D9D2C6] hover:border-[#82936D] transition-all duration-300 flex flex-col h-full overflow-hidden bg-[#F8F5EF]"
                  >
                    <div className="p-3 md:p-6 flex flex-col h-full">
                      <div className="flex items-start justify-between mb-2 md:mb-4">
                        <div>
                          <h3 className="text-sm md:text-2xl font-bold text-[#17271C] font-serif mb-0.5 md:mb-1 group-hover:text-[#526B43] transition-colors">
                            {cultivar.name}
                          </h3>
                          {cultivar.name_japanese && (
                            <p className="text-[10px] md:text-sm text-[#77766E]">{cultivar.name_japanese}</p>
                          )}
                        </div>
                        <span className={`px-2 py-0.5 md:px-3 md:py-1 rounded-sm text-[8px] md:text-xs font-semibold border border-[#D9D2C6] bg-[#E9E1D5] text-[#526B43]`}>
                          {cultivar.tier ? cultivar.tier.charAt(0).toUpperCase() + cultivar.tier.slice(1) : 'Common'}
                        </span>
                      </div>

                      <div className="mb-2 md:mb-3">
                        <span className={`px-2 py-0.5 md:px-3 md:py-1 rounded-sm text-[8px] md:text-xs font-semibold border border-[#D9D2C6] bg-[#E9E1D5] text-[#77766E]`}>
                          {cultivar.rarity ? cultivar.rarity.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Unknown'}
                        </span>
                      </div>

                      <p className="text-[10px] md:text-sm text-[#29362B] mb-2 md:mb-4 line-clamp-3 flex-1">
                        {cultivar.description}
                      </p>

                      <div className="mt-auto">
                        <div className="grid grid-cols-2 gap-x-2 md:gap-x-4 gap-y-1 md:gap-y-2 mb-2 md:mb-4">
                          {(['umami', 'sweetness', 'vegetal', 'astringency'] as const).map((key) => (
                            <div key={key}>
                              <div className="flex justify-between text-[8px] md:text-xs text-[#77766E] mb-0.5 capitalize">{key}</div>
                              <div className="flex gap-0.5 md:gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <div key={i} className={`flex-1 h-1 md:h-1.5 rounded-full ${i < getFlavor(cultivar, key) ? 'bg-[#526B43]' : 'bg-[#E9E1D5] border border-[#D9D2C6]'}`} />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 md:pt-4 border-t border-[#D9D2C6]">
                          <span className="text-[#526B43] text-[10px] md:text-sm font-semibold group-hover:gap-3 flex items-center gap-1 md:gap-2 transition-all">
                            View Details <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                          </span>
                        </div>
                      </div>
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
