'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { ALL_COUNTRIES } from '@/lib/constants/form-options';
import { normalizeSearchTerm } from '@/lib/utils/search';
import { RootedBotanical } from './RootedBotanical';

interface Suggestion {
  id: string;
  label: string;
  type: 'matcha' | 'cultivar' | 'origin' | 'brand';
  slug?: string;
}

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim().length > 0) fetchSuggestions(query.trim());
      else { setSuggestions([]); setIsOpen(false); }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  async function fetchSuggestions(searchTerm: string) {
    try {
      const supabase = createClient();
      const results: Suggestion[] = [];
      const normalized = normalizeSearchTerm(searchTerm).replace(/[%_]/g, '\\$&');

      const { data: matchas } = await (supabase
        .from('matchas')
        .select('id, slug, brand_name, product_name')
        .eq('status', 'approved')
        .or([
          `brand_name_normalized.ilike.%${normalized}%`,
          `product_name_normalized.ilike.%${normalized}%`,
          `brand_name.ilike.%${searchTerm}%`,
          `product_name.ilike.%${searchTerm}%`,
        ].join(','))
        .limit(5) as any);

      if (matchas) {
        matchas.forEach((m: any) => {
          results.push({ id: m.id, slug: m.slug, label: `${m.brand_name} ${m.product_name}`, type: 'matcha' });
        });
      }

      const { data: brands } = await (supabase
        .from('brands')
        .select('id, slug, name')
        .eq('status', 'approved')
        .ilike('name_normalized', `%${normalized}%`)
        .limit(3) as any);

      if (brands) {
        brands.forEach((b: any) => {
          results.push({ id: b.id, slug: b.slug, label: b.name, type: 'brand' });
        });
      }

      const { data: cultivars } = await (supabase.from('cultivars').select('id, name').limit(20) as any);
      if (cultivars) {
        cultivars.filter((c: any) => normalizeSearchTerm(c.name).includes(normalized)).slice(0, 5).forEach((c: any) => {
          results.push({ id: c.id, label: c.name, type: 'cultivar' });
        });
      }

      ALL_COUNTRIES.filter(c => normalizeSearchTerm(c.label).includes(normalized)).slice(0, 3).forEach(c => {
        results.push({ id: c.value, label: c.label, type: 'origin' });
      });

      setSuggestions(results.slice(0, 10));
      setIsOpen(results.length > 0);
    } catch (err) {
      console.error('Search suggestions error:', err);
    }
  }

  function handleSelect(s: Suggestion) {
    setQuery(s.label);
    setIsOpen(false);
    if (s.type === 'matcha' && s.slug) router.push(`/matchas/${s.slug}`);
    else if (s.type === 'brand' && s.slug) router.push(`/brands/${s.slug}`);
    else if (s.type === 'cultivar') router.push(`/cultivars/${s.id}`);
    else if (s.type === 'origin') router.push(`/matchas?origin=${s.id}`);
    else router.push(`/matchas?search=${encodeURIComponent(s.label)}`);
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
    <div ref={wrapperRef} className="relative w-full z-50">
      <RootedBotanical variant="search">
      <form onSubmit={handleSubmit} className="frosted-search flex items-center w-full relative z-20">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim().length > 0 && suggestions.length > 0 && setIsOpen(true)}
          placeholder="Search matcha by brand, cultivar, or origin..."
          className="w-full"
        />
        {query && (
          <button type="button" onClick={clearQuery} className="text-washi/40 hover:text-washi/70 transition-colors p-2">
            <X className="h-5 w-5" />
          </button>
        )}
        <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-matcha-dark hover:bg-matcha-sage text-white rounded-xl font-medium transition-colors">
          <Search className="h-5 w-5" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </form>
      </RootedBotanical>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-matcha-forest/95 backdrop-blur-xl rounded-xl border border-washi/10 shadow-2xl overflow-hidden z-50">
        <form onSubmit={handleSubmit} className="frosted-search flex items-center w-full relative z-20">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.trim().length > 0 && suggestions.length > 0 && setIsOpen(true)}
            placeholder="Search matcha by brand, cultivar, or origin..."
            className="w-full"
          />
          {query && (
            <button type="button" onClick={clearQuery} className="text-[#F8F5EF]/40 hover:text-[#F8F5EF]/70 transition-colors p-2">
              <X className="h-5 w-5" />
            </button>
          )}
          <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-[#526B43] hover:bg-[#17271C] text-white rounded-md font-medium transition-colors">
            <Search className="h-5 w-5" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </form>
      </RootedBotanical>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-[#17271C]/95 backdrop-blur-xl rounded-xl border border-[#F8F5EF]/10 shadow-2xl overflow-hidden z-50">
          <ul className="py-2 max-h-80 overflow-y-auto">
            {suggestions.map((s) => (
              <li
                key={`${s.type}-${s.id}`}
                onClick={() => handleSelect(s)}
                className="px-5 py-3 hover:bg-[#F8F5EF]/5 cursor-pointer transition-colors flex items-center gap-3"
              >
                <span className="text-sm text-[#F8F5EF]/40">
                  {s.type === 'matcha' && '🍵 '}
                  {s.type === 'brand' && '🏷️ '}
                  {s.type === 'cultivar' && '🌿 '}
                  {s.type === 'origin' && '📍 '}
                </span>
                <span className="text-[#F8F5EF]/80">{s.label}</span>
                <span className="ml-auto text-xs text-[#F8F5EF]/30 capitalize">
                  {s.type}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
