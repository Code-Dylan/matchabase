'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface AddBrandModalProps {
  initialName: string;
  userId: string;
  onClose: () => void;
  onCreated: (brand: { id: string; slug: string; name: string; logo_url: string | null }) => void;
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function AddBrandModal({ initialName, userId, onClose, onCreated }: AddBrandModalProps) {
  const [name, setName] = useState(initialName);
  const [logoUrl, setLogoUrl] = useState('');
  const [description, setDescription] = useState('');
  const [website, setWebsite] = useState('');
  const [country, setCountry] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Brand name is required');
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      const baseSlug = generateSlug(name);

      let slug = baseSlug;
      let attempt = 1;
      while (attempt < 20) {
        const { data: existing } = await supabase
          .from('brands')
          .select('id')
          .eq('slug', slug)
          .maybeSingle();
        if (!existing) break;
        attempt++;
        slug = `${baseSlug}-${attempt}`;
      }

      const { data, error: insertError } = await supabase
        .from('brands')
        .insert({
          slug,
          name: name.trim(),
          logo_url: logoUrl.trim() || null,
          description: description.trim() || null,
          website: website.trim() || null,
          country: country.trim() || null,
          submitted_by: userId,
          status: 'approved',
        } as any)
        .select()
        .single();

      if (insertError) throw insertError;

      onCreated({
        id: (data as any).id,
        slug: (data as any).slug,
        name: (data as any).name,
        logo_url: (data as any).logo_url,
      });
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to create brand.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-matcha-dark">Add New Brand</h3>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 transition-colors">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Brand Name *</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Logo URL (Optional)</label>
            <input
              type="url"
              value={logoUrl}
              onChange={e => setLogoUrl(e.target.value)}
              placeholder="https://example.com/logo.png"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800"
            />
            <p className="text-xs text-gray-500 mt-1">Square image works best</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Description (Optional)</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800"
              placeholder="Short description of the brand"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Website (Optional)</label>
            <input
              type="url"
              value={website}
              onChange={e => setWebsite(e.target.value)}
              placeholder="https://brand.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Country (Optional)</label>
            <input
              type="text"
              value={country}
              onChange={e => setCountry(e.target.value)}
              placeholder="e.g., Japan"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50"
            style={{ background: 'var(--matcha-dark)' }}
          >
            {loading ? 'Creating...' : 'Create Brand'}
          </button>
        </form>
      </div>
    </div>
  );
}
