'use client';
import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { getAllCultivars } from '@/lib/constants/cultivars-data';
import { ALL_COUNTRIES } from '@/lib/constants/form-options';
import { createClient } from '@/lib/supabase/client';
import { normalizeSearchTerm } from '@/lib/utils/search';

interface MatchaFiltersProps {
  currentFilters: {
    search?: string;
    sortBy?: string;
    cultivars?: string[];
    brands?: string[];
    origin?: string;
    minPrice?: string;
    maxPrice?: string;
  };
  onFilterChange: (filters: any) => void;
}

export function MatchaFilters({ currentFilters = {}, onFilterChange }: MatchaFiltersProps) {
  const [search, setSearch] = useState(currentFilters.search || '');
  const [sortBy, setSortBy] = useState(currentFilters.sortBy || 'rating');
  const [selectedCultivars, setSelectedCultivars] = useState<string[]>(currentFilters.cultivars || []);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(currentFilters.brands || []);
  const [origin, setOrigin] = useState(currentFilters.origin || '');
  const [minPrice, setMinPrice] = useState(currentFilters.minPrice || '');
  const [maxPrice, setMaxPrice] = useState(currentFilters.maxPrice || '');
  const [cultivarSearch, setCultivarSearch] = useState('');
  const [brandSearch, setBrandSearch] = useState('');
  const [dbCultivars, setDbCultivars] = useState<{ id: string; name: string }[]>([]);
  const [brands, setBrands] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient();
      const [{ data: cData }, { data: bData }] = await Promise.all([
        supabase.from('cultivars').select('id, name').order('name'),
        supabase.from('brands').select('id, name').eq('status', 'approved').order('name'),
      ]);
      if (cData) setDbCultivars(cData);
      if (bData) setBrands(bData);
    };
    fetchData();
  }, []);

  const staticCultivars = getAllCultivars();
  const allCultivars = [...dbCultivars];
  staticCultivars.forEach(sc => {
    if (!allCultivars.some(dc => dc.id === sc.id)) {
      allCultivars.push({ id: sc.id, name: sc.name });
    }
  });
  allCultivars.sort((a, b) => a.name.localeCompare(b.name, 'en'));

  const normCult = normalizeSearchTerm(cultivarSearch);
  const filteredCultivars = allCultivars.filter(c => normalizeSearchTerm(c.name).includes(normCult));

  const normBrand = normalizeSearchTerm(brandSearch);
  const filteredBrands = brands.filter(b => normalizeSearchTerm(b.name).includes(normBrand));

  const hasActiveFilters = search || selectedCultivars.length > 0 || selectedBrands.length > 0 || origin || minPrice || maxPrice;

  function handleCultivarToggle(cultivarId: string) {
    setSelectedCultivars(prev =>
      prev.includes(cultivarId) ? prev.filter(c => c !== cultivarId) : [...prev, cultivarId]
    );
  }

  function handleBrandToggle(brandId: string) {
    setSelectedBrands(prev =>
      prev.includes(brandId) ? prev.filter(b => b !== brandId) : [...prev, brandId]
    );
  }

  function handleApplyFilters() {
    onFilterChange({ search, sortBy, cultivars: selectedCultivars, brands: selectedBrands, origin, minPrice, maxPrice });
  }

  function handleClearAll() {
    setSearch('');
    setSortBy('rating');
    setSelectedCultivars([]);
    setSelectedBrands([]);
    setOrigin('');
    setMinPrice('');
    setMaxPrice('');
    setCultivarSearch('');
    setBrandSearch('');
    onFilterChange({});
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-matcha-dark">Filters</h2>
        {hasActiveFilters && <button onClick={handleClearAll} className="text-sm text-matcha hover:text-matcha-dark">Clear All</button>}
      </div>

      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">Sort By</label>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-matcha">
          <option value="rating">Highest Rated</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">Search</label>
        <div className="relative">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Brand or product..." className="w-full px-3 py-2 pr-10 border border-gray-200 rounded-lg focus:ring-matcha" />
          {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"><X className="h-4 w-4" /></button>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">Brand</label>
        <input type="text" placeholder="Search brands..." value={brandSearch} onChange={e => setBrandSearch(e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-200 rounded-lg focus:ring-matcha" />
        <div className="max-h-40 overflow-y-auto space-y-2 border border-gray-200 rounded-lg p-3">
          {filteredBrands.map(brand => (
            <label key={brand.id} className="flex items-center space-x-2 cursor-pointer hover:bg-matcha-light/30 p-1 rounded">
              <input type="checkbox" checked={selectedBrands.includes(brand.id)} onChange={() => handleBrandToggle(brand.id)} className="w-4 h-4 text-matcha border-gray-300 rounded focus:ring-matcha" />
              <span className="text-sm text-gray-700">{brand.name}</span>
            </label>
          ))}
        </div>
        {selectedBrands.length > 0 && <div className="mt-2 text-xs text-matcha">{selectedBrands.length} selected</div>}
      </div>

      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">Cultivars</label>
        <input type="text" placeholder="Search cultivars..." value={cultivarSearch} onChange={e => setCultivarSearch(e.target.value)} className="w-full px-3 py-2 mb-2 border border-gray-200 rounded-lg focus:ring-matcha" />
        <div className="max-h-48 overflow-y-auto space-y-2 border border-gray-200 rounded-lg p-3">
          {filteredCultivars.map(cultivar => (
            <label key={cultivar.id} className="flex items-center space-x-2 cursor-pointer hover:bg-matcha-light/30 p-1 rounded">
              <input type="checkbox" checked={selectedCultivars.includes(cultivar.id)} onChange={() => handleCultivarToggle(cultivar.id)} className="w-4 h-4 text-matcha border-gray-300 rounded focus:ring-matcha" />
              <span className="text-sm text-gray-700">{cultivar.name}</span>
            </label>
          ))}
        </div>
        {selectedCultivars.length > 0 && <div className="mt-2 text-xs text-matcha">{selectedCultivars.length} selected</div>}
      </div>

      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">Origin</label>
        <select value={origin} onChange={e => setOrigin(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-matcha">
          <option value="">All Countries</option>
          {ALL_COUNTRIES.map(country => (<option key={country.value} value={country.value}>{country.label}</option>))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">Price per Gram</label>
        <div className="grid grid-cols-2 gap-2">
          <input type="number" value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="Min" step="0.01" className="px-3 py-2 border border-gray-200 rounded-lg" />
          <input type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="Max" step="0.01" className="px-3 py-2 border border-gray-200 rounded-lg" />
        </div>
      </div>

      <button onClick={handleApplyFilters} className="w-full btn-primary">Apply Filters</button>
    </div>
  );
}
