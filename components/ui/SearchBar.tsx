'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { ALL_COUNTRIES } from '@/lib/constants/form-options';

interface Suggestion {
  id: string;
  label: string;
  type: 'matcha' | 'cultivar' | 'origin';
  slug?: string; // for matcha redirect
}

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close suggestions on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch suggestions with debounce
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

      // 1. Matchas (brand and product) – include slug
      const { data: matchas } = await (supabase
        .from('matchas')
        .select('id, slug, brand_name, product_name')
        .eq('status', 'approved')
        .or(`brand_name.ilike.%${searchTerm}%,product_name.ilike.%${searchTerm}%`)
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

      // 2. Cultivars (from cultivars table)
      const { data: cultivars } = await (supabase
        .from('cultivars')
        .select('id, name')
        .ilike('name', `%${searchTerm}%`)
        .limit(5) as any);

      if (cultivars) {
        cultivars.forEach((c: any) => {
          results.push({
            id: c.id,
            label: c.name,
            type: 'cultivar',
          });
        });
      }

      // 3. Origins (static list)
      const matchedOrigins = ALL_COUNTRIES
        .filter(c => c.label.toLowerCase().includes(searchTerm.toLowerCase()))
        .slice(0, 3)
        .map(c => ({
          id: c.value,
          label: c.label,
          type: 'origin' as const,
        }));

      results.push(...matchedOrigins);

      // Limit total suggestions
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

    // Redirect based on type
    if (suggestion.type === 'matcha' && suggestion.slug) {
      router.push(`/matchas/${suggestion.slug}`);
    } else if (suggestion.type === 'cultivar') {
      router.push(`/cultivars/${suggestion.id}`);
    } else if (suggestion.type === 'origin') {
      router.push(`/matchas?origin=${suggestion.id}`);
    } else {
      // Fallback: search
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
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim().length > 0 && suggestions.length > 0 && setIsOpen(true)}
          placeholder="Search for matcha by brand, cultivar, or origin..."
          className="w-full px-6 py-5 pr-16 text-lg border-2 border-gray-200 rounded-2xl 
                   focus:outline-none focus:ring-2 focus:ring-matcha focus:border-transparent 
                   shadow-lg shadow-matcha/5 transition-all duration-300
                   bg-white/90 backdrop-blur-sm"
        />
        {query && (
          <button
            type="button"
            onClick={clearQuery}
            className="absolute right-14 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        )}
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-matcha hover:bg-matcha-dark text-white p-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center"
        >
          <Search className="h-6 w-6" />
        </button>
      </form>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50">
          <ul className="py-2 max-h-80 overflow-y-auto">
            {suggestions.map((suggestion) => (
              <li
                key={`${suggestion.type}-${suggestion.id}`}
                onClick={() => handleSelect(suggestion)}
                className="px-6 py-3 hover:bg-matcha-light/50 cursor-pointer transition-colors flex items-center gap-3"
              >
                <span className="text-sm font-medium text-gray-600">
                  {suggestion.type === 'matcha' && '🍵 '}
                  {suggestion.type === 'cultivar' && '🌿 '}
                  {suggestion.type === 'origin' && '📍 '}
                </span>
                <span className="text-gray-800">{suggestion.label}</span>
                <span className="ml-auto text-xs text-gray-400 capitalize">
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