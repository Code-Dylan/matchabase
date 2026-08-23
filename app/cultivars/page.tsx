'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { getAllCultivars, type Cultivar } from '@/lib/constants/cultivars-data';
import { PinkBlobs } from '@/components/ui/PinkBlobs';

const STATIC_CULTIVARS = getAllCultivars();

interface DBCultivar {
  id: string;
  name: string;
  name_japanese: string | null;
  tier: string;
  rarity: string;
  description: string;
  color: string | null;
  aroma: string | null;
  flavor_umami: number;
  flavor_sweetness: number;
  flavor_vegetal: number;
  flavor_astringency: number;
  characteristics: string[];
  history: string | null;
  best_for: string[];
  created_at: string;
}

type CombinedCultivar = {
  id: string;
  name: string;
  name_japanese?: string | null;
  tier: string;
  rarity: string;
  description: string;
  color?: string | null;
  aroma?: string | null;
  flavorProfile?: {
    umami: number;
    sweetness: number;
    vegetal: number;
    astringency: number;
  };
  flavor_umami?: number;
  flavor_sweetness?: number;
  flavor_vegetal?: number;
  flavor_astringency?: number;
  characteristics: string[];
  history: string;
  bestFor: string[];
};

export default function CultivarsPage() {
  const [cultivars, setCultivars] = useState<CombinedCultivar[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('All');

  useEffect(() => {
    async function fetchCultivars() {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('cultivars')
        .select('*')
        .order('name', { ascending: true });

      if (error) {
        console.error('Error fetching cultivars:', error);
        setCultivars(STATIC_CULTIVARS);
        setLoading(false);
        return;
      }

      const dbData = (data || []) as DBCultivar[];
      const dbIdSet = new Set(dbData.map(c => c.id));

      const merged: CombinedCultivar[] = [];

      for (const c of dbData) {
        merged.push({
          id: c.id,
          name: c.name,
          name_japanese: c.name_japanese,
          tier: c.tier,
          rarity: c.rarity,
          description: c.description,
          color: c.color,
          aroma: c.aroma,
          flavor_umami: c.flavor_umami,
          flavor_sweetness: c.flavor_sweetness,
          flavor_vegetal: c.flavor_vegetal,
          flavor_astringency: c.flavor_astringency,
          characteristics: c.characteristics || [],
          history: c.history || '',
          bestFor: c.best_for || [],
        });
      }

      for (const c of STATIC_CULTIVARS) {
        if (!dbIdSet.has(c.id)) {
          merged.push({
            id: c.id,
            name: c.name,
            name_japanese: c.nameJapanese,
            tier: c.tier,
            rarity: c.rarity,
            description: c.description,
            color: c.color,
            aroma: c.aroma,
            flavorProfile: c.flavorProfile,
            characteristics: c.characteristics || [],
            history: c.history || '',
            bestFor: c.bestFor || [],
          });
        }
      }

      merged.sort((a, b) => a.name.localeCompare(b.name));
      setCultivars(merged);
      setLoading(false);
    }

    fetchCultivars();
  }, []);

  const getFlavor = (c: CombinedCultivar, key: 'umami' | 'sweetness' | 'vegetal' | 'astringency') => {
    if (c.flavorProfile) {
      return c.flavorProfile[key] ?? 3;
    }
    const map = {
      umami: c.flavor_umami,
      sweetness: c.flavor_sweetness,
      vegetal: c.flavor_vegetal,
      astringency: c.flavor_astringency,
    };
    return map[key] ?? 3;
  };

  const filteredCultivars = cultivars.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (c.name_japanese || '').includes(searchTerm) ||
                          (c.description || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = selectedTier === 'All' || (c.tier || '').toLowerCase() === selectedTier.toLowerCase();
    return matchesSearch && matchesTier;
  });

  const tiers = ['All', 'Common', 'Premium', 'Heritage', 'Modern'];

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <main className="flex-1">
        {/* ============================================
            HERO – Beige-Pink Background + Blobs
            ============================================ */}
        <section
          className="relative py-12 md:py-20 px-4 overflow-hidden isolate"
          style={{
            background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
          }}
        >
          <PinkBlobs />
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237FB069' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />

          <div className="container-custom max-w-5xl mx-auto text-center relative z-10">
            <h1 className="text-3xl md:text-5xl md:text-6xl font-bold text-matcha-dark mb-4 md:mb-6 animate-fadeInUp">
              Tea Cultivars Encyclopedia
            </h1>
            <p className="text-base md:text-xl md:text-2xl text-gray-700 mb-6 md:mb-8 max-w-3xl mx-auto animate-fadeInUp">
              Explore the diverse world of tea plant varieties that create unique matcha flavors and characteristics.
            </p>

            {loading ? (
              <div className="max-w-2xl mx-auto mb-8 md:mb-12 animate-pulse">
                <div className="h-12 bg-gray-200 rounded-2xl"></div>
              </div>
            ) : (
              <>
                <div className="max-w-2xl mx-auto mb-4 md:mb-6 animate-fadeInUp">
                  <div className="relative group">
                    <input
                      type="text"
                      placeholder="Search cultivars by name or characteristics..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-4 py-3 md:px-6 md:py-4 pr-12 md:pr-14 text-base md:text-lg border-2 border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-matcha focus:border-transparent shadow-lg shadow-matcha/5 transition-all duration-300 bg-white/90 backdrop-blur-sm"
                    />
                    <Search className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 h-5 w-5 md:h-6 md:w-6 text-gray-500" />
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-6 md:mb-8 animate-fadeInUp">
                  {tiers.map((tier) => (
                    <button
                      key={tier}
                      onClick={() => setSelectedTier(tier)}
                      className={`px-3 py-1.5 md:px-6 md:py-2 rounded-full text-xs md:text-base font-medium transition-all duration-300 ${
                        selectedTier === tier
                          ? 'bg-matcha text-white shadow-lg shadow-matcha/30'
                          : 'bg-white text-gray-700 hover:bg-matcha-light hover:text-matcha border border-gray-300'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                  <Link
                    href="/cultivars/submit"
                    className="px-3 py-1.5 md:px-6 md:py-2 rounded-full text-xs md:text-base font-medium transition-all duration-300 bg-gold text-white hover:bg-yellow-600 shadow-md flex items-center gap-1 md:gap-2"
                  >
                    <Plus className="h-3 w-3 md:h-4 md:w-4" />
                    <span>Add Cultivar</span>
                  </Link>
                </div>

                <p className="text-xs md:text-sm text-gray-600 mt-2">
                  Showing {filteredCultivars.length} of {cultivars.length} cultivars
                </p>
              </>
            )}
          </div>
        </section>

        {/* ============================================
            CULTIVARS GRID
            ============================================ */}
        <section className="py-8 md:py-12 px-4">
          <div className="container-custom max-w-7xl">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-4 md:p-6 animate-pulse h-56 md:h-80"></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
                {filteredCultivars.map((cultivar) => (
                  <Link
                    key={cultivar.id}
                    href={`/cultivars/${cultivar.id}`}
                    className="group rounded-xl md:rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl hover:border-matcha/30 hover:-translate-y-2 transition-all duration-500 flex flex-col h-full overflow-hidden"
                    style={{
                      background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
                    }}
                  >
                    <div className="p-3 md:p-6 flex flex-col h-full">
                      <div className="flex items-start justify-between mb-2 md:mb-4">
                        <div>
                          <h3 className="text-sm md:text-2xl font-bold text-matcha-dark mb-0.5 md:mb-1 group-hover:text-matcha transition-colors">
                            {cultivar.name}
                          </h3>
                          {cultivar.name_japanese && (
                            <p className="text-[10px] md:text-sm text-gray-500">{cultivar.name_japanese}</p>
                          )}
                        </div>
                        <span className={`px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[8px] md:text-xs font-semibold ${
                          cultivar.tier === 'common' ? 'bg-gray-100 text-gray-700' :
                          cultivar.tier === 'premium' ? 'bg-purple-100 text-purple-700' :
                          cultivar.tier === 'heritage' ? 'bg-amber-100 text-amber-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {cultivar.tier ? cultivar.tier.charAt(0).toUpperCase() + cultivar.tier.slice(1) : 'Common'}
                        </span>
                      </div>

                      <div className="mb-2 md:mb-3">
                        <span className={`px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[8px] md:text-xs font-semibold ${
                          cultivar.rarity === 'very-common' ? 'bg-gray-100 text-gray-700' :
                          cultivar.rarity === 'common' ? 'bg-green-100 text-green-700' :
                          cultivar.rarity === 'uncommon' ? 'bg-blue-100 text-blue-700' :
                          cultivar.rarity === 'rare' ? 'bg-purple-100 text-purple-700' :
                          'bg-rose-100 text-rose-700'
                        }`}>
                          {cultivar.rarity ? cultivar.rarity.split('-').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'Unknown'}
                        </span>
                      </div>

                      <p className="text-[10px] md:text-sm text-gray-600 mb-2 md:mb-4 line-clamp-3 flex-1">
                        {cultivar.description}
                      </p>

                      <div className="mt-auto">
                        <div className="grid grid-cols-2 gap-x-2 md:gap-x-4 gap-y-1 md:gap-y-2 mb-2 md:mb-4">
                          {(['umami', 'sweetness', 'vegetal', 'astringency'] as const).map((key) => (
                            <div key={key}>
                              <div className="flex justify-between text-[8px] md:text-xs text-gray-600 mb-0.5 capitalize">{key}</div>
                              <div className="flex gap-0.5 md:gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <div
                                    key={i}
                                    className={`flex-1 h-1 md:h-1.5 rounded-full ${
                                      i < getFlavor(cultivar, key) ? 'bg-matcha' : 'bg-gray-200'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 md:pt-4 border-t border-gray-200/50">
                          <span className="text-matcha text-[10px] md:text-sm font-semibold group-hover:gap-3 flex items-center gap-1 md:gap-2 transition-all">
                            View Details
                            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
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

        <section className="py-12 md:py-16 px-4 bg-white/50">
          <div className="container-custom max-w-4xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-matcha-dark mb-4">Understanding Tea Cultivars</h2>
            <p className="text-sm md:text-base text-gray-600 mb-8 leading-relaxed">
              Tea cultivars are distinct varieties of the Camellia sinensis plant, each with unique genetic traits that influence flavor, aroma, color, and growing characteristics.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div className="bg-white rounded-xl p-4 md:p-6 shadow-md border border-gray-200">
                <div className="text-2xl md:text-3xl mb-2 md:mb-3">🌱</div>
                <h3 className="font-bold text-matcha-dark mb-1 md:mb-2">Heritage</h3>
                <p className="text-xs md:text-sm text-gray-600">Traditional varieties preserved through generations</p>
              </div>
              <div className="bg-white rounded-xl p-4 md:p-6 shadow-md border border-gray-200">
                <div className="text-2xl md:text-3xl mb-2 md:mb-3">⭐</div>
                <h3 className="font-bold text-matcha-dark mb-1 md:mb-2">Premium</h3>
                <p className="text-xs md:text-sm text-gray-600">Cultivars prized for exceptional quality matcha</p>
              </div>
              <div className="bg-white rounded-xl p-4 md:p-6 shadow-md border border-gray-200">
                <div className="text-2xl md:text-3xl mb-2 md:mb-3">🔬</div>
                <h3 className="font-bold text-matcha-dark mb-1 md:mb-2">Modern</h3>
                <p className="text-xs md:text-sm text-gray-600">Recently developed for specific characteristics</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}