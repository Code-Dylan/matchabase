'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { CHARACTERISTICS_OPTIONS, BEST_FOR_OPTIONS } from '@/lib/constants/form-options';

export function SubmitCultivarForm({ userId }: { userId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Basic fields
  const [name, setName] = useState('');
  const [nameJapanese, setNameJapanese] = useState('');
  const [description, setDescription] = useState('');
  const [source, setSource] = useState('');
  const [tier, setTier] = useState('common');
  const [rarity, setRarity] = useState('common');
  const [history, setHistory] = useState('');
  const [color, setColor] = useState('');
  const [aroma, setAroma] = useState('');

  // Characteristics – multi-select with search
  const [characteristics, setCharacteristics] = useState<string[]>([]);
  const [charSearch, setCharSearch] = useState('');

  // Best‑for tags – multi-select with search
  const [bestForTags, setBestForTags] = useState<string[]>([]);
  const [bestForSearch, setBestForSearch] = useState('');

  const toggleChar = (option: string) => {
    if (characteristics.includes(option)) {
      setCharacteristics(prev => prev.filter(c => c !== option));
    } else if (characteristics.length < 6) {
      setCharacteristics(prev => [...prev, option]);
    } else {
      alert('Maximum 6 characteristics allowed');
    }
  };

  const toggleBestFor = (option: string) => {
    if (bestForTags.includes(option)) {
      setBestForTags(prev => prev.filter(t => t !== option));
    } else if (bestForTags.length < 5) {
      setBestForTags(prev => [...prev, option]);
    } else {
      alert('Maximum 5 tags allowed');
    }
  };

  const filteredChars = CHARACTERISTICS_OPTIONS.filter(c =>
    c.toLowerCase().includes(charSearch.toLowerCase())
  );

  const filteredBestFor = BEST_FOR_OPTIONS.filter(t =>
    t.toLowerCase().includes(bestForSearch.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!name.trim()) { setError('Cultivar name required'); setLoading(false); return; }
    if (!description.trim()) { setError('Description required'); setLoading(false); return; }
    if (characteristics.length === 0) { setError('Select at least one characteristic'); setLoading(false); return; }
    if (!history.trim()) { setError('History required'); setLoading(false); return; }
    if (bestForTags.length === 0) { setError('Select at least one Best For tag'); setLoading(false); return; }

    try {
      const res = await fetch('/api/cultivars/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          name: name.trim(),
          nameJapanese: nameJapanese.trim(),
          description: description.trim(),
          source: source.trim(),
          tier,
          rarity,
          characteristics,
          history: history.trim(),
          bestForTags,
          color: color.trim(),
          aroma: aroma.trim(),
        }),
      });

      if (res.status === 401) {
        router.push(`/login?redirect=${encodeURIComponent('/cultivars/submit')}`);
        return;
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');

      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🌿</div>
        <h2 className="text-2xl font-bold text-matcha-dark mb-2">Cultivar Submitted!</h2>
        <p className="text-text-secondary mb-6">Thank you! Our team will review it.</p>
        <button onClick={() => router.push('/cultivars')} className="btn-primary">View Cultivars</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">{error}</div>}

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Cultivar Name (English) *</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Traditional Name (Optional)</label>
        <input
          type="text"
          value={nameJapanese}
          onChange={e => setNameJapanese(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Tier *</label>
        <select
          value={tier}
          onChange={e => setTier(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
        >
          <option value="common">Common</option>
          <option value="premium">Premium</option>
          <option value="heritage">Heritage</option>
          <option value="modern">Modern</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Rarity *</label>
        <select
          value={rarity}
          onChange={e => setRarity(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
        >
          <option value="very-common">Very Common</option>
          <option value="common">Common</option>
          <option value="uncommon">Uncommon</option>
          <option value="rare">Rare</option>
          <option value="very-rare">Very Rare</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Description *</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={4}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
        />
      </div>

      {/* ✅ New: Color Field */}
      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Color (Optional)</label>
        <input
          type="text"
          value={color}
          onChange={e => setColor(e.target.value)}
          placeholder="e.g., Bright green, Deep emerald"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
        />
        <p className="mt-1 text-xs text-gray-600">Describe the color of the tea leaves or powder</p>
      </div>

      {/* ✅ New: Aroma Field */}
      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Aroma (Optional)</label>
        <input
          type="text"
          value={aroma}
          onChange={e => setAroma(e.target.value)}
          placeholder="e.g., Floral, grassy, sweet"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
        />
        <p className="mt-1 text-xs text-gray-600">Describe the aroma of the tea</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Characteristics (max 6) *</label>
        <div className="relative mb-2">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
          <input
            type="text"
            value={charSearch}
            onChange={e => setCharSearch(e.target.value)}
            placeholder="Search characteristics..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
          />
          {charSearch && (
            <button type="button" onClick={() => setCharSearch('')} className="absolute right-3 top-2.5">
              <X className="h-4 w-4 text-gray-500" />
            </button>
          )}
        </div>
        <div className="border border-gray-300 rounded-lg p-3 max-h-48 overflow-y-auto bg-white">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {filteredChars.map(opt => (
              <label key={opt} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded text-gray-800">
                <input
                  type="checkbox"
                  checked={characteristics.includes(opt)}
                  onChange={() => toggleChar(opt)}
                  className="text-matcha"
                />
                <span className="text-sm">{opt}</span>
              </label>
            ))}
          </div>
        </div>
        <p className="text-xs text-gray-600 mt-1">Selected: {characteristics.length}/6</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">History *</label>
        <textarea
          value={history}
          onChange={e => setHistory(e.target.value)}
          rows={3}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Best For Tags (max 5) *</label>
        <div className="relative mb-2">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
          <input
            type="text"
            value={bestForSearch}
            onChange={e => setBestForSearch(e.target.value)}
            placeholder="Search best for tags..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
          />
          {bestForSearch && (
            <button type="button" onClick={() => setBestForSearch('')} className="absolute right-3 top-2.5">
              <X className="h-4 w-4 text-gray-500" />
            </button>
          )}
        </div>
        <div className="border border-gray-300 rounded-lg p-3 max-h-48 overflow-y-auto bg-white">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {filteredBestFor.map(tag => (
              <label key={tag} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded text-gray-800">
                <input
                  type="checkbox"
                  checked={bestForTags.includes(tag)}
                  onChange={() => toggleBestFor(tag)}
                  className="text-matcha"
                />
                <span className="text-sm">{tag}</span>
              </label>
            ))}
          </div>
        </div>
        <p className="text-xs text-gray-600 mt-1">Selected: {bestForTags.length}/5</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Source/Reference (Optional)</label>
        <input
          type="url"
          value={source}
          onChange={e => setSource(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full text-lg py-4 disabled:opacity-50 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
        style={{ background: 'var(--matcha-dark)', border: 'none' }}
      >
        {loading ? 'Submitting...' : 'Submit Cultivar'}
      </button>
    </form>
  );
}