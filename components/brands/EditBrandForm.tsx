'use client';

import { useState } from 'react';
import { updateBrand } from '@/app/actions/brand';

interface Brand {
  id: string;
  slug: string;
  name: string;
  logo_url: string | null;
  description: string | null;
  website: string | null;
  country: string | null;
  founded_year: number | null;
  instagram_url: string | null;
  status: string;
}

export function EditBrandForm({ brand }: { brand: Brand }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState(brand.name);
  const [slug, setSlug] = useState(brand.slug);
  const [logoUrl, setLogoUrl] = useState(brand.logo_url || '');
  const [description, setDescription] = useState(brand.description || '');
  const [website, setWebsite] = useState(brand.website || '');
  const [country, setCountry] = useState(brand.country || '');
  const [foundedYear, setFoundedYear] = useState(brand.founded_year?.toString() || '');
  const [instagramUrl, setInstagramUrl] = useState(brand.instagram_url || '');
  const [status, setStatus] = useState(brand.status);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!name.trim()) { setError('Name is required'); setLoading(false); return; }
    if (!slug.trim()) { setError('Slug is required'); setLoading(false); return; }

    try {
      await updateBrand(brand.id, {
        name: name.trim(),
        slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/(^-|-$)/g, ''),
        logo_url: logoUrl.trim() || null,
        description: description.trim() || null,
        website: website.trim() || null,
        country: country.trim() || null,
        founded_year: foundedYear ? parseInt(foundedYear) : null,
        instagram_url: instagramUrl.trim() || null,
        status,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to update brand');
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
        <label className="block text-sm font-medium text-gray-800 mb-1">Slug (URL) *</label>
        <input type="text" value={slug} onChange={e => setSlug(e.target.value)} required className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white font-mono text-sm" />
        <p className="text-xs text-gray-500 mt-1">Appears in URL: /brands/{slug || 'brand-slug'}</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Status</label>
        <select value={status} onChange={e => setStatus(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white">
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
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
          <input type="url" value={website} onChange={e => setWebsite(e.target.value)} placeholder="https://brand.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Instagram URL</label>
          <input type="url" value={instagramUrl} onChange={e => setInstagramUrl(e.target.value)} placeholder="https://instagram.com/brand" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Country</label>
          <input type="text" value={country} onChange={e => setCountry(e.target.value)} placeholder="e.g., Japan" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Founded Year</label>
          <input type="number" value={foundedYear} onChange={e => setFoundedYear(e.target.value)} placeholder="e.g., 1990" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
        </div>
      </div>

      <button type="submit" disabled={loading} className="w-full text-lg py-3 disabled:opacity-50 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all" style={{ background: 'var(--matcha-dark)' }}>
        {loading ? 'Saving...' : 'Save Brand'}
      </button>
    </form>
  );
}
