'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { getAllCultivars } from '@/lib/constants/cultivars-data';

interface MatchaFiltersProps {
  currentFilters: {
    search?: string;
    sortBy?: string;
    cultivars?: string[];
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
  const [origin, setOrigin] = useState(currentFilters.origin || '');
  const [minPrice, setMinPrice] = useState(currentFilters.minPrice || '');
  const [maxPrice, setMaxPrice] = useState(currentFilters.maxPrice || '');

  const cultivars = getAllCultivars();
  const countries = ['japan', 'china', 'korea', 'taiwan'];

  const hasActiveFilters =
    search || selectedCultivars.length > 0 || origin || minPrice || maxPrice;

  function handleCultivarToggle(cultivarId: string) {
    const newCultivars = selectedCultivars.includes(cultivarId)
      ? selectedCultivars.filter((c) => c !== cultivarId)
      : [...selectedCultivars, cultivarId];
    setSelectedCultivars(newCultivars);
  }

  function handleApplyFilters() {
    onFilterChange({
      search,
      sortBy,
      cultivars: selectedCultivars,
      origin,
      minPrice,
      maxPrice,
    });
  }

  function handleClearAll() {
    setSearch('');
    setSortBy('rating');
    setSelectedCultivars([]);
    setOrigin('');
    setMinPrice('');
    setMaxPrice('');
    onFilterChange({});
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-matcha-dark">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={handleClearAll}
            className="text-sm text-matcha hover:text-matcha-dark transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Sort By */}
      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">
          Sort By
        </label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha transition-all"
        >
          <option value="rating">Highest Rated</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>
      </div>

      {/* Search */}
      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">
          Search
        </label>
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Brand or product..."
            className="w-full px-3 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Cultivars */}
      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">
          Cultivars
        </label>
        <div className="max-h-48 overflow-y-auto space-y-2 border border-gray-200 rounded-lg p-3">
          {cultivars.map((cultivar) => (
            <label
              key={cultivar.id}
              className="flex items-center space-x-2 cursor-pointer hover:bg-matcha-light/30 p-1 rounded transition-colors"
            >
              <input
                type="checkbox"
                checked={selectedCultivars.includes(cultivar.id)}
                onChange={() => handleCultivarToggle(cultivar.id)}
                className="w-4 h-4 text-matcha border-gray-300 rounded focus:ring-matcha"
              />
              <span className="text-sm text-gray-700">{cultivar.name}</span>
            </label>
          ))}
        </div>
        {selectedCultivars.length > 0 && (
          <div className="mt-2 text-xs text-matcha">
            {selectedCultivars.length} selected
          </div>
        )}
      </div>

      {/* Origin */}
      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">
          Origin
        </label>
        <select
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha transition-all"
        >
          <option value="">All Countries</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country.charAt(0).toUpperCase() + country.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Price per Gram */}
      <div>
        <label className="block text-sm font-semibold text-matcha-dark mb-2">
          Price per Gram
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min"
            step="0.01"
            min="0"
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha transition-all"
          />
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max"
            step="0.01"
            min="0"
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha transition-all"
          />
        </div>
      </div>

      {/* Apply Button */}
      <button
        onClick={handleApplyFilters}
        className="w-full btn-primary"
      >
        Apply Filters
      </button>
    </div>
  );
}
