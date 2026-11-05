'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

function generateSlug(name: string): string {
  return name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function SubmitBrandForm({ userId }: { userId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [description, setDescription] = useState('');
  const [website, setWebsite] = useState('');
  const [country, setCountry] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!name.trim()) { setError('Brand name is required'); setLoading(false); return; }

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
        submitted_by: userId,
        status: 'pending',
      } as any);

      if (insertError) throw insertError;
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to submit brand');
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-matcha-dark mb-2">Thanks!</h2>
        <p className="text-gray-600 mb-6">Your brand has been submitted for review. We'll approve it soon.</p>
        <button onClick={() => router.push('/brands')} className="btn-primary">Back to Brands</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-sm">{error}</div>}

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1">Brand Name *</label>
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
          <label className="block text-sm font-medium text-gray-800 mb-1">Country</label>
          <input type="text" value={country} onChange={e => setCountry(e.target.value)} placeholder="e.g., Japan" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-white" />
        </div>
      </div>

      <button type="submit" disabled={loading} className="w-full text-lg py-3 disabled:opacity-50 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all" style={{ background: 'var(--matcha-dark)' }}>
        {loading ? 'Submitting...' : 'Submit for Review'}
      </button>
    </form>
  );
}
