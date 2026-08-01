'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { CHARACTERISTICS_OPTIONS, BEST_FOR_OPTIONS } from '@/lib/constants/form-options';

interface Cultivar {
  id: string;
  name: string;
  name_japanese?: string;
  tier: string;
  rarity: string;
  description: string;
  characteristics: string[];
  history: string;
  best_for: string[];
  color?: string;
  aroma?: string;
  _source?: 'submission' | 'cultivars';
  _status?: string;
}

export function EditCultivarForm({ cultivar }: { cultivar: Cultivar }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [name, setName] = useState(cultivar.name);
  const [nameJapanese, setNameJapanese] = useState(cultivar.name_japanese || '');
  const [description, setDescription] = useState(cultivar.description);
  const [tier, setTier] = useState(cultivar.tier);
  const [rarity, setRarity] = useState(cultivar.rarity);
  const [characteristics, setCharacteristics] = useState<string[]>(cultivar.characteristics || []);
  const [history, setHistory] = useState(cultivar.history || '');
  const [bestForTags, setBestForTags] = useState<string[]>(cultivar.best_for || []);
  const [color, setColor] = useState(cultivar.color || '');
  const [aroma, setAroma] = useState(cultivar.aroma || '');

  const [charSearch, setCharSearch] = useState('');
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
      const supabase = createClient();

      const updateData = {
        name,
        name_japanese: nameJapanese || null,
        tier,
        rarity,
        description,
        characteristics,
        history,
        best_for: bestForTags,
        color: color || null,
        aroma: aroma || null,
      };

      let table;
      if (cultivar._source === 'submission') {
        // Update submission
        const submissionData = {
          cultivar_name: name,
          japanese_name: nameJapanese || null,
          tier,
          rarity,
          description,
          characteristics,
          history,
          best_for_tags: bestForTags,
          status: 'pending', // keep pending
        };
        table = supabase.from('cultivar_submissions') as any;
        await table.update(submissionData).eq('id', cultivar.id);
      } else {
        // Update cultivars table
        table = supabase.from('cultivars') as any;
        await table.update(updateData).eq('id', cultivar.id);
      }

      setSuccess(true);
      setTimeout(() => router.push('/admin/cultivars'), 1500);
    } catch (err) {
      console.error(err);
      setError('Failed to update cultivar. Please try again.');
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-bold text-matcha-dark mb-2">Cultivar Updated!</h2>
        <p className="text-text-secondary mb-6">Redirecting...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">{error}</div>}

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Cultivar Name (English) *</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full px-4 py-2 border rounded-lg" />
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Traditional Name (Optional)</label>
        <input type="text" value={nameJapanese} onChange={e => setNameJapanese(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Tier *</label>
        <select value={tier} onChange={e => setTier(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
          <option value="common">Common</option>
          <option value="premium">Premium</option>
          <option value="heritage">Heritage</option>
          <option value="modern">Modern</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Rarity *</label>
        <select value={rarity} onChange={e => setRarity(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
          <option value="very-common">Very Common</option>
          <option value="common">Common</option>
          <option value="uncommon">Uncommon</option>
          <option value="rare">Rare</option>
          <option value="very-rare">Very Rare</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Description *</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} rows={4} required className="w-full px-4 py-2 border rounded-lg" />
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Characteristics (max 6) *</label>
        <div className="relative mb-2">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input type="text" value={charSearch} onChange={e => setCharSearch(e.target.value)} placeholder="Search characteristics..." className="w-full pl-10 pr-4 py-2 border rounded-lg" />
        </div>
        <div className="border rounded-lg p-3 max-h-48 overflow-y-auto grid grid-cols-2 md:grid-cols-3 gap-2">
          {filteredChars.map(opt => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
              <input type="checkbox" checked={characteristics.includes(opt)} onChange={() => toggleChar(opt)} className="text-matcha" />
              <span className="text-sm">{opt}</span>
            </label>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-1">Selected: {characteristics.length}/6</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">History *</label>
        <textarea value={history} onChange={e => setHistory(e.target.value)} rows={3} required className="w-full px-4 py-2 border rounded-lg" />
      </div>

      <div>
        <label className="block text-sm font-medium text-matcha-dark mb-1">Best For Tags (max 5) *</label>
        <div className="relative mb-2">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input type="text" value={bestForSearch} onChange={e => setBestForSearch(e.target.value)} placeholder="Search best for tags..." className="w-full pl-10 pr-4 py-2 border rounded-lg" />
        </div>
        <div className="border rounded-lg p-3 max-h-48 overflow-y-auto grid grid-cols-2 md:grid-cols-3 gap-2">
          {filteredBestFor.map(tag => (
            <label key={tag} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
              <input type="checkbox" checked={bestForTags.includes(tag)} onChange={() => toggleBestFor(tag)} className="text-matcha" />
              <span className="text-sm">{tag}</span>
            </label>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-1">Selected: {bestForTags.length}/5</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-matcha-dark mb-1">Color (Optional)</label>
          <input type="text" value={color} onChange={e => setColor(e.target.value)} placeholder="e.g., Bright green" className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-matcha-dark mb-1">Aroma (Optional)</label>
          <input type="text" value={aroma} onChange={e => setAroma(e.target.value)} placeholder="e.g., Floral, grassy" className="w-full px-4 py-2 border rounded-lg" />
        </div>
      </div>

      <button type="submit" disabled={loading} className="w-full btn-primary py-3 disabled:opacity-50">
        {loading ? 'Updating...' : 'Update Cultivar'}
      </button>
    </form>
  );
}