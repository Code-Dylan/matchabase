'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { MatchaCard } from '@/components/matchas/MatchaCard';
import { MatchaFilters } from '@/components/matchas/MatchaFilters';
import { createClient } from '@/lib/supabase/client';
import { PinkBlobs } from '@/components/ui/PinkBlobs';
import { Filter, X } from 'lucide-react';
import { normalizeSearchTerm } from '@/lib/utils/search';

export default function BrowseContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [matchas, setMatchas] = useState<any[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const currentFilters = {
    search: searchParams.get('search') || '',
    sortBy: searchParams.get('sortBy') || 'rating',
    cultivars: searchParams.get('cultivars')?.split(',').filter(Boolean) || [],
    origin: searchParams.get('origin') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
  };

  useEffect(() => {
    fetchMatchas();
  }, [searchParams]);

  async function fetchMatchas() {
    try {
      setLoading(true);
      setError(null);
      const supabase = createClient();

      let query = supabase
        .from('matchas')
        .select('*', { count: 'exact' })
        .eq('status', 'approved');

      if (currentFilters.search) {
        // ✅ Normalize the term (removes accents) and search against normalized columns
        const raw = currentFilters.search.trim();
        const normalized = normalizeSearchTerm(raw);

        // If the user typed "Jō", we also want to match "Jō" literally in case
        // the normalized column is empty for any reason — so we search BOTH.
        const rawSafe = raw.replace(/[%_]/g, '\\$&');
        const normSafe = normalized.replace(/[%_]/g, '\\$&');

        query = query.or(
          [
            `brand_name_normalized.ilike.%${normSafe}%`,
            `product_name_normalized.ilike.%${normSafe}%`,
            `origin_country_normalized.ilike.%${normSafe}%`,
            `brand_name.ilike.%${rawSafe}%`,
            `product_name.ilike.%${rawSafe}%`,
          ].join(',')
        );
      }

      if (currentFilters.cultivars.length > 0) {
        query = query.overlaps('cultivars', currentFilters.cultivars);
      }

      if (currentFilters.origin) {
        query = query.eq('origin_country', currentFilters.origin);
      }

      if (currentFilters.minPrice) {
        query = query.gte('price_per_gram', parseFloat(currentFilters.minPrice));
      }

      if (currentFilters.maxPrice) {
        query = query.lte('price_per_gram', parseFloat(currentFilters.maxPrice));
      }

      switch (currentFilters.sortBy) {
        case 'rating':
          query = query.order('average_rating', { ascending: false, nullsFirst: false });
          break;
        case 'price-low':
          query = query.order('price_per_gram', { ascending: true });
          break;
        case 'price-high':
          query = query.order('price_per_gram', { ascending: false });
          break;
        case 'newest':
          query = query.order('created_at', { ascending: false });
          break;
      }

      const { data, error: fetchError, count } = await query;

      if (fetchError) throw fetchError;

      setMatchas(data || []);
      setTotalCount(count || 0);
    } catch (err) {
      console.error(err);
      setError('Error loading matchas. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleFilterChange(newFilters: any) {
    const params = new URLSearchParams();
    if (newFilters.search) params.set('search', newFilters.search);
    if (newFilters.sortBy && newFilters.sortBy !== 'rating') params.set('sortBy', newFilters.sortBy);
    if (newFilters.cultivars?.length > 0) params.set('cultivars', newFilters.cultivars.join(','));
    if (newFilters.origin) params.set('origin', newFilters.origin);
    if (newFilters.minPrice) params.set('minPrice', newFilters.minPrice);
    if (newFilters.maxPrice) params.set('maxPrice', newFilters.maxPrice);
    router.push(`/matchas?${params.toString()}`);
    setShowFilters(false);
  }

  const hasFilters = !!(currentFilters.search || currentFilters.cultivars.length || currentFilters.origin || currentFilters.minPrice || currentFilters.maxPrice);

  return (
    <div className="container-custom max-w-7xl relative z-10">
      {/* Title */}
      <div className="mb-6 p-4 rounded-2xl frosted">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">Browse Matchas</h1>
        <p className="text-sm md:text-xl text-white/80">Discover and compare matcha products from premium brands worldwide</p>
      </div>

      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4 flex items-center justify-between">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl text-white border border-white/20 hover:bg-white/20 transition-colors"
        >
          <Filter className="h-5 w-5" />
          <span>Filters</span>
          {hasFilters && <span className="ml-1 text-xs bg-matcha text-white rounded-full px-2 py-0.5">•</span>}
        </button>
        {hasFilters && (
          <button
            onClick={() => {
              router.push('/matchas');
              setShowFilters(false);
            }}
            className="text-sm text-white/60 hover:text-white transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Mobile Filters Dropdown */}
      {showFilters && (
        <div className="lg:hidden relative mb-4">
          <div className="absolute right-0 top-0 z-20">
            <button
              onClick={() => setShowFilters(false)}
              className="p-2 text-white/70 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div
            className="relative rounded-2xl overflow-hidden isolate"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
            <PinkBlobs />
            <div className="relative z-10 p-4 [&_*:not(.btn-primary)]:text-black [&_.btn-primary]:text-white [&_.btn-primary]:bg-matcha-dark [&_.btn-primary]:hover:bg-matcha-sage [&_.btn-primary]:shadow-md [&_.btn-primary]:hover:shadow-lg [&_.btn-primary]:px-6 [&_.btn-primary]:py-3 [&_.btn-primary]:rounded-xl [&_.btn-primary]:font-semibold [&_.btn-primary]:transition-all [&_.btn-primary]:border-none [&_.btn-primary]:hover:-translate-y-0.5">
              <MatchaFilters currentFilters={currentFilters} onFilterChange={handleFilterChange} />
            </div>
          </div>
        </div>
      )}

      {/* Desktop Filters Sidebar */}
      <div className="hidden lg:grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div
            className="sticky top-4 relative overflow-hidden rounded-2xl isolate"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
            <PinkBlobs />
            <div className="relative z-10 [&_*:not(.btn-primary)]:text-black [&_.btn-primary]:text-white [&_.btn-primary]:bg-matcha-dark [&_.btn-primary]:hover:bg-matcha-sage [&_.btn-primary]:shadow-md [&_.btn-primary]:hover:shadow-lg [&_.btn-primary]:px-6 [&_.btn-primary]:py-3 [&_.btn-primary]:rounded-xl [&_.btn-primary]:font-semibold [&_.btn-primary]:transition-all [&_.btn-primary]:border-none [&_.btn-primary]:hover:-translate-y-0.5">
              <MatchaFilters currentFilters={currentFilters} onFilterChange={handleFilterChange} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          {!loading && (
            <div
              className="mb-6 relative overflow-hidden rounded-xl isolate"
              style={{
                background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
              }}
            >
              <PinkBlobs />
              <div className="relative z-10 p-4 bg-white rounded-xl border border-gray-100 shadow-sm [&_*]:text-black">
                <div className="flex items-center justify-between">
                  <div>
                    Showing <span className="font-bold text-matcha-dark">{matchas.length}</span> of{' '}
                    <span className="font-bold text-matcha-dark">{totalCount}</span> matchas
                    {hasFilters && <span className="ml-2 text-matcha font-semibold">(filtered)</span>}
                  </div>
                  {hasFilters && (
                    <button
                      onClick={() => router.push('/matchas')}
                      className="text-sm text-matcha hover:text-matcha-dark font-semibold"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-6 shadow-md">
              <p className="font-semibold">⚠️ {error}</p>
            </div>
          )}
          {loading && (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-matcha border-t-transparent"></div>
              <p className="mt-6 text-xl text-gray-600 font-medium">Discovering matchas...</p>
            </div>
          )}
          {!loading && matchas.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
              {matchas.map((matcha) => {
                const pricePerGram = matcha.price_per_gram || (matcha.price / matcha.package_size);
                return (
                  <MatchaCard
                    key={matcha.id}
                    id={matcha.id}
                    slug={matcha.slug}
                    brandName={matcha.brand_name}
                    productName={matcha.product_name}
                    imageUrl={matcha.image_url}
                    priceUsd={Number(matcha.price)}
                    packageSizeG={Number(matcha.package_size)}
                    pricePerGram={Number(pricePerGram)}
                    averageRating={matcha.average_rating}
                    reviewCount={matcha.review_count}
                    cultivars={matcha.cultivars || []}
                    originCountry={matcha.origin_country}
                    originRegion={matcha.origin_region}
                  />
                );
              })}
            </div>
          )}
          {!loading && matchas.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl shadow-lg border border-gray-100">
              <div className="text-9xl mb-6 animate-float">🔍</div>
              <h3 className="text-3xl font-bold text-matcha-dark mb-4">No matchas found</h3>
              <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">Try adjusting your filters or search terms to discover more matchas</p>
              <button onClick={() => router.push('/matchas')} className="btn-primary text-lg px-8 py-4 shadow-xl">
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile results grid */}
      <div className="lg:hidden">
        {!loading && matchas.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {matchas.map((matcha) => {
              const pricePerGram = matcha.price_per_gram || (matcha.price / matcha.package_size);
              return (
                <MatchaCard
                  key={matcha.id}
                  id={matcha.id}
                  slug={matcha.slug}
                  brandName={matcha.brand_name}
                  productName={matcha.product_name}
                  imageUrl={matcha.image_url}
                  priceUsd={Number(matcha.price)}
                  packageSizeG={Number(matcha.package_size)}
                  pricePerGram={Number(pricePerGram)}
                  averageRating={matcha.average_rating}
                  reviewCount={matcha.review_count}
                  cultivars={matcha.cultivars || []}
                  originCountry={matcha.origin_country}
                  originRegion={matcha.origin_region}
                />
              );
            })}
          </div>
        )}
        {!loading && matchas.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl shadow-lg border border-gray-100">
            <div className="text-9xl mb-6 animate-float">🔍</div>
            <h3 className="text-3xl font-bold text-matcha-dark mb-4">No matchas found</h3>
            <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">Try adjusting your filters or search terms to discover more matchas</p>
            <button onClick={() => router.push('/matchas')} className="btn-primary text-lg px-8 py-4 shadow-xl">
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
