'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { 
  CHARACTERISTICS_OPTIONS, 
  BEST_FOR_OPTIONS 
} from '@/lib/constants/form-options';

export function SubmitCultivarForm({ userId }: { userId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [nameJapanese, setNameJapanese] = useState('');
  const [description, setDescription] = useState('');
  const [source, setSource] = useState('');
  const [tier, setTier] = useState('common');
  const [rarity, setRarity] = useState('common');
  const [characteristics, setCharacteristics] = useState<string[]>([]);
  const [characteristicSearch, setCharacteristicSearch] = useState('');
  const [history, setHistory] = useState('');
  const [bestForTags, setBestForTags] = useState<string[]>([]);
  const [bestForSearch, setBestForSearch] = useState('');

  // Filter characteristics based on search
  const filteredCharacteristics = CHARACTERISTICS_OPTIONS.filter(c =>
    c.toLowerCase().includes(characteristicSearch.toLowerCase())
  );

  const filteredBestFor = BEST_FOR_OPTIONS.filter(tag =>
    tag.toLowerCase().includes(bestForSearch.toLowerCase())
  );

  const toggleCharacteristic = (char: string) => {
    if (characteristics.includes(char)) {
      setCharacteristics(characteristics.filter(c => c !== char));
    } else if (characteristics.length < 6) {
      setCharacteristics([...characteristics, char]);
    } else {
      alert('Maximum 6 characteristics allowed');
    }
  };

  const toggleBestFor = (tag: string) => {
    if (bestForTags.includes(tag)) {
      setBestForTags(bestForTags.filter(t => t !== tag));
    } else if (bestForTags.length < 5) {
      setBestForTags([...bestForTags, tag]);
    } else {
      alert('Maximum 5 tags allowed');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) { setError('Name required'); return; }
    if (!description.trim()) { setError('Description required'); return; }
    if (characteristics.length === 0) { setError('Select at least one characteristic'); return; }
    if (!history.trim()) { setError('History required'); return; }
    if (bestForTags.length === 0) { setError('Select at least one Best For tag'); return; }

    setLoading(true);
    try {
      const res = await fetch('/api/cultivars/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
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
        <label className="block text-sm font-medium text-matcha-dark mb-1">Cultivar Name (English) *</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:ring-matcha" />
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Traditional Name (Optional)</label>
        <input type="text" value={nameJapanese} onChange={e => setNameJapanese(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Tier *</label>
        <select value={tier} onChange={e => setTier(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-matcha">
          <option value="common">Common</option>
          <option value="premium">Premium</option>
          <option value="heritage">Heritage</option>
          <option value="modern">Modern</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Rarity *</label>
        <select value={rarity} onChange={e => setRarity(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-matcha">
          <option value="very-common">Very Common</option>
          <option value="common">Common</option>
          <option value="uncommon">Uncommon</option>
          <option value="rare">Rare</option>
          <option value="very-rare">Very Rare</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Description *</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} rows={4} required className="w-full px-4 py-2 border rounded-lg focus:ring-matcha" />
      </div>

      {/* Characteristics - Searchable checkboxes */}
      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Characteristics (max 6) *</label>
        <div className="relative mb-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={characteristicSearch}
            onChange={e => setCharacteristicSearch(e.target.value)}
            placeholder="Search characteristics..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-matcha"
          />
          {characteristicSearch && (
            <button type="button" onClick={() => setCharacteristicSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="h-4 w-4 text-gray-400" />
            </button>
          )}
        </div>
        <div className="border rounded-lg p-3 max-h-48 overflow-y-auto grid grid-cols-2 md:grid-cols-3 gap-2">
          {filteredCharacteristics.map(opt => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
              <input
                type="checkbox"
                checked={characteristics.includes(opt)}
                onChange={() => toggleCharacteristic(opt)}
                className="text-matcha focus:ring-matcha"
              />
              <span className="text-sm">{opt}</span>
            </label>
          ))}
          {filteredCharacteristics.length === 0 && (
            <p className="text-sm text-gray-500 col-span-full text-center py-2">No matching characteristics</p>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-1">Selected: {characteristics.length}/6</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">History *</label>
        <textarea value={history} onChange={e => setHistory(e.target.value)} rows={3} required className="w-full px-4 py-2 border rounded-lg focus:ring-matcha" />
      </div>

      {/* Best For - Searchable checkboxes */}
      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Best For Tags (max 5) *</label>
        <div className="relative mb-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={bestForSearch}
            onChange={e => setBestForSearch(e.target.value)}
            placeholder="Search best for tags..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-matcha"
          />
          {bestForSearch && (
            <button type="button" onClick={() => setBestForSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="h-4 w-4 text-gray-400" />
            </button>
          )}
        </div>
        <div className="border rounded-lg p-3 max-h-48 overflow-y-auto grid grid-cols-2 md:grid-cols-3 gap-2">
          {filteredBestFor.map(tag => (
            <label key={tag} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
              <input
                type="checkbox"
                checked={bestForTags.includes(tag)}
                onChange={() => toggleBestFor(tag)}
                className="text-matcha focus:ring-matcha"
              />
              <span className="text-sm">{tag}</span>
            </label>
          ))}
          {filteredBestFor.length === 0 && (
            <p className="text-sm text-gray-500 col-span-full text-center py-2">No matching tags</p>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-1">Selected: {bestForTags.length}/5</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Source/Reference (Optional)</label>
        <input type="url" value={source} onChange={e => setSource(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
      </div>

      <button type="submit" disabled={loading} className="w-full btn-primary py-3 disabled:opacity-50">
        {loading ? 'Submitting...' : 'Submit Cultivar'}
      </button>
    </form>
  );
}