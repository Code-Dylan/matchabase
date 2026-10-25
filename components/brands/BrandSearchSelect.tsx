'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, Plus, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { normalizeSearchTerm } from '@/lib/utils/search';
import { AddBrandModal } from './AddBrandModal';

interface Brand {
  id: string;
  slug: string;
  name: string;
  logo_url: string | null;
}

interface BrandSearchSelectProps {
  selectedBrandId: string | null;
  onSelect: (brandId: string | null, brandName: string | null) => void;
  userId: string;
}

export function BrandSearchSelect({ selectedBrandId, onSelect, userId }: BrandSearchSelectProps) {
  const [query, setQuery] = useState('');
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchBrands = async () => {
      setLoading(true);
      const supabase = createClient();
      const { data } = await supabase
        .from('brands')
        .select('id, slug, name, logo_url')
        .eq('status', 'approved')
        .order('name');
      setBrands((data as any) || []);
      setLoading(false);
    };
    fetchBrands();
  }, []);

  useEffect(() => {
    if (selectedBrandId) {
      const found = brands.find(b => b.id === selectedBrandId);
      if (found && found.id !== selectedBrand?.id) setSelectedBrand(found);
    } else if (selectedBrand) {
      setSelectedBrand(null);
      setQuery('');
    }
  }, [selectedBrandId, brands]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const normalized = normalizeSearchTerm(query);
  const filtered = normalized
    ? brands.filter(b => normalizeSearchTerm(b.name).includes(normalized))
    : brands;

  const handlePick = (brand: Brand) => {
    setSelectedBrand(brand);
    onSelect(brand.id, brand.name);
    setIsOpen(false);
    setQuery('');
  };

  const handleClear = () => {
    setSelectedBrand(null);
    onSelect(null, null);
    setQuery('');
  };

  const handleBrandCreated = (brand: Brand) => {
    setBrands(prev => [...prev, brand].sort((a, b) => a.name.localeCompare(b.name, 'en')));
    handlePick(brand);
    setShowAddModal(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <label className="block text-sm font-medium text-gray-800 mb-1">Brand *</label>

      {selectedBrand ? (
        <div className="flex items-center gap-3 px-4 py-2 border border-gray-300 rounded-lg bg-white">
          <div className="w-8 h-8 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center flex-shrink-0">
            {selectedBrand.logo_url ? (
              <img src={selectedBrand.logo_url} alt={selectedBrand.name} className="w-full h-full object-contain" />
            ) : (
              <span className="text-sm font-bold text-matcha-dark">
                {selectedBrand.name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <span className="flex-1 font-medium text-gray-800">{selectedBrand.name}</span>
          <button
            type="button"
            onClick={handleClear}
            className="p-1 rounded hover:bg-gray-100 transition-colors"
          >
            <X className="h-4 w-4 text-gray-500" />
          </button>
        </div>
      ) : (
        <>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setIsOpen(true); }}
              onFocus={() => setIsOpen(true)}
              placeholder="Search brands or add a new one..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
            />
          </div>

          {isOpen && (
            <div className="absolute left-0 right-0 mt-1 bg-white rounded-lg border border-gray-200 shadow-xl z-30 max-h-72 overflow-y-auto">
              {loading ? (
                <div className="px-4 py-3 text-sm text-gray-500">Loading...</div>
              ) : filtered.length > 0 ? (
                <>
                  {filtered.slice(0, 8).map(brand => (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() => handlePick(brand)}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors text-left"
                    >
                      <div className="w-7 h-7 rounded overflow-hidden bg-gray-100 flex items-center justify-center flex-shrink-0">
                        {brand.logo_url ? (
                          <img src={brand.logo_url} alt={brand.name} className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-xs font-bold text-matcha-dark">
                            {brand.name.charAt(0).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-gray-800">{brand.name}</span>
                    </button>
                  ))}
                  {query.trim() && (
                    <button
                      type="button"
                      onClick={() => { setShowAddModal(true); setIsOpen(false); }}
                      className="w-full flex items-center gap-2 px-4 py-2 border-t border-gray-100 text-sm text-matcha hover:bg-matcha-light/20 transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                      Add new brand: "{query.trim()}"
                    </button>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => { setShowAddModal(true); setIsOpen(false); }}
                  className="w-full flex items-center gap-2 px-4 py-3 text-sm text-matcha hover:bg-matcha-light/20 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  {query.trim() ? `Add new brand: "${query.trim()}"` : 'Add a new brand'}
                </button>
              )}
            </div>
          )}
        </>
      )}

      {showAddModal && (
        <AddBrandModal
          initialName={query.trim()}
          userId={userId}
          onClose={() => setShowAddModal(false)}
          onCreated={handleBrandCreated}
        />
      )}
    </div>
  );
}
