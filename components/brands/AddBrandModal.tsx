'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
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
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState(initialName);
  const [logoUrl, setLogoUrl] = useState('');
  const [description, setDescription] = useState('');
  const [website, setWebsite] = useState('');
  const [country, setCountry] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Only render portal on the client
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setError('');

    if (!name.trim()) {
      setError('Brand name is required');
      return;
    }
    if (!userId) {
      setError('You must be signed in to add a brand.');
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      const baseSlug = generateSlug(name);

      // Find a unique slug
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

      // ✅ Insert WITHOUT .select().single() — avoids RLS edge cases on SELECT-after-INSERT
      const { error: insertError } = await supabase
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
        } as any);

      if (insertError) {
        console.error('Brand insert error:', insertError);
        throw new Error(insertError.message);
      }

      // ✅ Fetch it back (RLS allows approved brands to everyone)
      const { data: created, error: fetchError } = await supabase
        .from('brands')
        .select('id, slug, name, logo_url')
        .eq('slug', slug)
        .single();

      if (fetchError || !created) {
        console.error('Brand fetch-back error:', fetchError);
        throw new Error(fetchError?.message || 'Brand was created but could not be fetched.');
      }

      onCreated({
        id: (created as any).id,
        slug: (created as any).slug,
        name: (created as any).name,
        logo_url: (created as any).logo_url,
      });
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to create brand.');
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4"
      onClick={(e) => {
        // Click backdrop to close
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-matcha-dark">Add New Brand</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-gray-100 transition-colors"
          >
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
              autoFocus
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
    </div>,
    document.body
  );
}
