'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { updateBrand } from '@/app/actions/brand';

function generateSlug(name: string): string {
  return name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function NewBrandForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [description, setDescription] = useState('');
  const [website, setWebsite] = useState('');
  const [country, setCountry] = useState('');
  const [foundedYear, setFoundedYear] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!name.trim()) { setError('Name is required'); setLoading(false); return; }

    try {
      const supabase = createClient();
      const baseSlug = generateSlug(name);
      let slug = baseSlug;
      let attempt = 1;
      while (attempt < 20) {
        const { data: existing } = await supabase.from('brands').select('id').eq('slug', slug).maybeSingle();
        if (!existing) break;
        attempt++;
        slug = `${baseSlug}-${attempt}`;
      }

      const { error: insertError } = await supabase.from('brands').insert({
        slug,
        name: name.trim(),
        logo_url: logoUrl.trim() || null,
        description: description.trim() || null,
        website: website.trim() || null,
        country: country.trim() || null,
        founded_year: foundedYear ? parseInt(foundedYear) : null,
        instagram_url: instagramUrl.trim() || null,
        status: 'approved',
      } as any);

      if (insertError) throw insertError;
      router.push('/admin/brands');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Failed to create brand');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-sm">{error}</div>}

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Name *</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Logo URL</label>
        <input type="url" value={logoUrl} onChange={e => setLogoUrl(e.target.value)} placeholder="https://example.com/logo.png" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Website</label>
          <input type="url" value={website} onChange={e => setWebsite(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Instagram URL</label>
          <input type="url" value={instagramUrl} onChange={e => setInstagramUrl(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Country</label>
          <input type="text" value={country} onChange={e => setCountry(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Founded Year</label>
          <input type="number" value={foundedYear} onChange={e => setFoundedYear(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
        </div>
      </div>

      <button type="submit" disabled={loading} className="w-full text-lg py-3 disabled:opacity-50 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all" style={{ background: 'var(--matcha-dark)' }}>
        {loading ? 'Creating...' : 'Create Brand'}
      </button>
    </form>
  );
}
