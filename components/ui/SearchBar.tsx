'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { ALL_COUNTRIES } from '@/lib/constants/form-options';
import { normalizeSearchTerm } from '@/lib/utils/search';

interface Suggestion {
  id: string;
  label: string;
  type: 'matcha' | 'cultivar' | 'origin';
  slug?: string;
}

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim().length > 0) {
        fetchSuggestions(query.trim());
      } else {
        setSuggestions([]);
        setIsOpen(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  async function fetchSuggestions(searchTerm: string) {
    setLoading(true);
    try {
      const supabase = createClient();
      const results: Suggestion[] = [];

      // ✅ Normalize the search term (removes accents)
      const normalized = normalizeSearchTerm(searchTerm).replace(/[%_]/g, '\\$&');

      // Matchas — search against normalized columns (also match raw as fallback)
      const { data: matchas } = await (supabase
        .from('matchas')
        .select('id, slug, brand_name, product_name')
        .eq('status', 'approved')
        .or(
          [
            `brand_name_normalized.ilike.%${normalized}%`,
            `product_name_normalized.ilike.%${normalized}%`,
            `brand_name.ilike.%${searchTerm}%`,
            `product_name.ilike.%${searchTerm}%`,
          ].join(',')
        )
        .limit(5) as any);

      if (matchas) {
        matchas.forEach((m: any) => {
          results.push({
            id: m.id,
            slug: m.slug,
            label: `${m.brand_name} ${m.product_name}`,
            type: 'matcha',
          });
        });
      }

      // Cultivars — normalize in JS since they come from DB
      const { data: cultivars } = await (supabase
        .from('cultivars')
        .select('id, name')
        .limit(20) as any);

      if (cultivars) {
        const matched = cultivars.filter((c: any) =>
          normalizeSearchTerm(c.name).includes(normalized)
        ).slice(0, 5);
        matched.forEach((c: any) => {
          results.push({
            id: c.id,
            label: c.name,
            type: 'cultivar',
          });
        });
      }

      // Origins — normalize in JS
      const matchedOrigins = ALL_COUNTRIES
        .filter(c => normalizeSearchTerm(c.label).includes(normalized))
        .slice(0, 3)
        .map(c => ({
          id: c.value,
          label: c.label,
          type: 'origin' as const,
        }));

      results.push(...matchedOrigins);

      setSuggestions(results.slice(0, 10));
      setIsOpen(results.length > 0);
    } catch (err) {
      console.error('Search suggestions error:', err);
    } finally {
      setLoading(false);
    }
  }

  function handleSelect(suggestion: Suggestion) {
    setQuery(suggestion.label);
    setIsOpen(false);
    if (suggestion.type === 'matcha' && suggestion.slug) {
      router.push(`/matchas/${suggestion.slug}`);
    } else if (suggestion.type === 'cultivar') {
      router.push(`/cultivars/${suggestion.id}`);
    } else if (suggestion.type === 'origin') {
      router.push(`/matchas?origin=${suggestion.id}`);
    } else {
      router.push(`/matchas?search=${encodeURIComponent(suggestion.label)}`);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/matchas?search=${encodeURIComponent(query.trim())}`);
      setIsOpen(false);
    }
  }

  function clearQuery() {
    setQuery('');
    setSuggestions([]);
    setIsOpen(false);
  }

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form onSubmit={handleSubmit} className="frosted-search flex items-center w-full">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim().length > 0 && suggestions.length > 0 && setIsOpen(true)}
          placeholder="Search matcha by brand, cultivar, or origin..."
          className="w-full"
        />
        {query && (
          <button
            type="button"
            onClick={clearQuery}
            className="text-washi/40 hover:text-washi/70 transition-colors p-2"
          >
            <X className="h-5 w-5" />
          </button>
        )}
        <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-matcha-dark hover:bg-matcha-sage text-white rounded-xl font-medium transition-colors">
          <Search className="h-5 w-5" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </form>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-matcha-forest/95 backdrop-blur-xl rounded-xl border border-washi/10 shadow-2xl overflow-hidden z-50">
          <ul className="py-2 max-h-80 overflow-y-auto">
            {suggestions.map((suggestion) => (
              <li
                key={`${suggestion.type}-${suggestion.id}`}
                onClick={() => handleSelect(suggestion)}
                className="px-5 py-3 hover:bg-washi/5 cursor-pointer transition-colors flex items-center gap-3"
              >
                <span className="text-sm text-washi/40">
                  {suggestion.type === 'matcha' && '🍵 '}
                  {suggestion.type === 'cultivar' && '🌿 '}
                  {suggestion.type === 'origin' && '📍 '}
                </span>
                <span className="text-washi/80">{suggestion.label}</span>
                <span className="ml-auto text-xs text-washi/30 capitalize">
                  {suggestion.type}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
