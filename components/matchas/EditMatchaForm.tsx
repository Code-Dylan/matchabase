'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { getAllCultivars } from '@/lib/constants/cultivars-data';
import { ALL_COUNTRIES, getRegionsForCountry } from '@/lib/constants/form-options';

interface Matcha {
  id: string;
  slug: string; // ✅ added
  brand_name: string;
  product_name: string;
  price: number | null;
  package_size: number | null;
  price_per_gram: number | null;
  origin_country: string;
  origin_region: string | null;
  cultivars: string[];
  shade_grown: 'yes' | 'no' | 'unknown';
  organic_certified: 'yes' | 'no' | 'unknown';
  grind_type: 'stone' | 'industrial' | 'unknown';
  brand_website_link: string | null;
  amazon_affiliate_link: string | null;
  image_url: string | null;
  status: string;
}

export function EditMatchaForm({ matcha }: { matcha: Matcha }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [brandName, setBrandName] = useState(matcha.brand_name);
  const [productName, setProductName] = useState(matcha.product_name);
  const [price, setPrice] = useState(matcha.price?.toString() || '');
  const [packageSize, setPackageSize] = useState(matcha.package_size?.toString() || '');
  const [pricePerGram, setPricePerGram] = useState(matcha.price_per_gram?.toString() || '0.00');
  const [selectedCultivars, setSelectedCultivars] = useState<string[]>(matcha.cultivars || []);
  const [cultivarSearch, setCultivarSearch] = useState('');
  const [originCountry, setOriginCountry] = useState(matcha.origin_country || 'japan');
  const [originRegion, setOriginRegion] = useState(matcha.origin_region || '');
  const [regionSearch, setRegionSearch] = useState('');
  const [shadeGrown, setShadeGrown] = useState<'yes' | 'no' | 'unknown'>(matcha.shade_grown || 'unknown');
  const [organicCertified, setOrganicCertified] = useState<'yes' | 'no' | 'unknown'>(matcha.organic_certified || 'unknown');
  const [grindType, setGrindType] = useState<'stone' | 'industrial' | 'unknown'>(matcha.grind_type || 'unknown');
  const [imageUrl, setImageUrl] = useState(matcha.image_url || '');
  const [brandWebsiteLink, setBrandWebsiteLink] = useState(matcha.brand_website_link || '');
  const [amazonLink, setAmazonLink] = useState(matcha.amazon_affiliate_link || '');

  const allCultivars = getAllCultivars();
  const filteredCultivars = allCultivars.filter(c =>
    c.name.toLowerCase().includes(cultivarSearch.toLowerCase()) ||
    c.nameJapanese.includes(cultivarSearch)
  );

  const availableRegions = getRegionsForCountry(originCountry);
  const filteredRegions = availableRegions.filter(r =>
    r.toLowerCase().includes(regionSearch.toLowerCase())
  );

  useEffect(() => {
    const priceNum = parseFloat(price);
    const sizeNum = parseFloat(packageSize);
    if (priceNum > 0 && sizeNum > 0) {
      setPricePerGram((priceNum / sizeNum).toFixed(2));
    } else {
      setPricePerGram('0.00');
    }
  }, [price, packageSize]);

  const toggleCultivar = (cultivarId: string) => {
    setSelectedCultivars(prev =>
      prev.includes(cultivarId) ? prev.filter(id => id !== cultivarId) : [...prev, cultivarId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!brandName.trim()) { setError('Brand name required'); setLoading(false); return; }
    if (!productName.trim()) { setError('Product name required'); setLoading(false); return; }
    if (!price || parseFloat(price) <= 0) { setError('Valid price required'); setLoading(false); return; }
    if (!packageSize || parseFloat(packageSize) <= 0) { setError('Valid package size required'); setLoading(false); return; }
    if (!originCountry) { setError('Select origin country'); setLoading(false); return; }

    try {
      const supabase = createClient();
      const updateData = {
        brand_name: brandName.trim(),
        product_name: productName.trim(),
        price: parseFloat(price),
        package_size: parseFloat(packageSize),
        cultivars: selectedCultivars.length > 0 ? selectedCultivars : [],
        origin_country: originCountry,
        origin_region: originRegion.trim() || null,
        shade_grown: shadeGrown,
        organic_certified: organicCertified,
        grind_type: grindType,
        image_url: imageUrl.trim() || null,
        brand_website_link: brandWebsiteLink.trim() || null,
        amazon_affiliate_link: amazonLink.trim() || null,
        updated_at: new Date().toISOString(),
      };

      const table = supabase.from('matchas') as any;
      const { error: updateError } = await table
        .update(updateData)
        .eq('id', matcha.id);

      if (updateError) throw updateError;

      setSuccess(true);
      setTimeout(() => router.push(`/matchas/${matcha.slug}`), 1500);
    } catch (err) {
      console.error(err);
      setError('Failed to update matcha. Please try again.');
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-bold text-matcha-dark mb-2">Matcha Updated!</h2>
        <p className="text-text-secondary mb-6">Redirecting to matcha page...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">{error}</div>}

      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">Basic Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">Brand Name *</label>
            <input type="text" value={brandName} onChange={e => setBrandName(e.target.value)} required className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">Product Name *</label>
            <input type="text" value={productName} onChange={e => setProductName(e.target.value)} required className="w-full px-4 py-2 border rounded-lg" />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">Pricing</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">Price (USD) *</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">$</span>
              <input type="number" value={price} onChange={e => setPrice(e.target.value)} step="0.01" min="0" required className="w-full pl-7 pr-4 py-2 border rounded-lg" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">Package Size (g) *</label>
            <div className="relative">
              <input type="number" value={packageSize} onChange={e => setPackageSize(e.target.value)} step="1" min="0" required className="w-full px-4 pr-12 py-2 border rounded-lg" />
              <span className="absolute right-3 top-2 text-gray-500">g</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">Price per Gram</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">$</span>
              <input type="text" value={pricePerGram} readOnly className="w-full pl-7 pr-10 py-2 border rounded-lg bg-gray-50 text-gray-600" />
              <span className="absolute right-3 top-2 text-gray-500">/g</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-2">Cultivars</h3>
        <div className="relative mb-3">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          <input type="text" value={cultivarSearch} onChange={e => setCultivarSearch(e.target.value)} placeholder="Search cultivars..." className="w-full pl-10 pr-4 py-2 border rounded-lg" />
        </div>
        <div className="border rounded-lg p-3 max-h-64 overflow-y-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {filteredCultivars.map(cultivar => (
              <label key={cultivar.id} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-matcha-light">
                <input type="checkbox" checked={selectedCultivars.includes(cultivar.id)} onChange={() => toggleCultivar(cultivar.id)} className="mr-2" />
                <span className="text-sm">{cultivar.name}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {selectedCultivars.map(id => {
            const c = allCultivars.find(c => c.id === id);
            return c ? <span key={id} className="px-3 py-1 bg-matcha text-white text-sm rounded-full">{c.name}</span> : null;
          })}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">Origin</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">Country *</label>
            <select value={originCountry} onChange={e => { setOriginCountry(e.target.value); setOriginRegion(''); }} required className="w-full px-4 py-2 border rounded-lg">
              {ALL_COUNTRIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">Region (Optional)</label>
            {availableRegions.length > 0 ? (
              <div>
                <div className="relative mb-2">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <input type="text" value={regionSearch} onChange={e => setRegionSearch(e.target.value)} placeholder="Search regions..." className="w-full pl-10 pr-4 py-2 border rounded-lg" />
                </div>
                <select value={originRegion} onChange={e => setOriginRegion(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
                  <option value="">Select a region</option>
                  {filteredRegions.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            ) : (
              <input type="text" value={originRegion} onChange={e => setOriginRegion(e.target.value)} placeholder="Enter region manually" className="w-full px-4 py-2 border rounded-lg" />
            )}
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">Production Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-2">Shade Grown</label>
            <div className="space-y-2">
              {['yes', 'no', 'unknown'].map(v => (
                <label key={v} className="flex items-center">
                  <input type="radio" name="shadeGrown" value={v} checked={shadeGrown === v} onChange={() => setShadeGrown(v as any)} className="mr-2" />
                  <span className="text-sm capitalize">{v}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-2">Organic Certified</label>
            <div className="space-y-2">
              {['yes', 'no', 'unknown'].map(v => (
                <label key={v} className="flex items-center">
                  <input type="radio" name="organicCertified" value={v} checked={organicCertified === v} onChange={() => setOrganicCertified(v as any)} className="mr-2" />
                  <span className="text-sm capitalize">{v}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-2">Grind Type</label>
            <div className="space-y-2">
              {['stone', 'industrial', 'unknown'].map(v => (
                <label key={v} className="flex items-center">
                  <input type="radio" name="grindType" value={v} checked={grindType === v} onChange={() => setGrindType(v as any)} className="mr-2" />
                  <span className="text-sm capitalize">{v === 'stone' ? 'Stone Ground' : v === 'industrial' ? 'Industrial' : 'Unknown'}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">Links & Images</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">Image URL (Optional)</label>
            <input type="url" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">Brand Website (Optional)</label>
            <input type="url" value={brandWebsiteLink} onChange={e => setBrandWebsiteLink(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">Amazon Link (Optional)</label>
            <input type="url" value={amazonLink} onChange={e => setAmazonLink(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
          </div>
        </div>
      </div>

      <button type="submit" disabled={loading} className="w-full btn-primary text-lg py-4 disabled:opacity-50">
        {loading ? 'Updating...' : 'Update Matcha'}
      </button>
    </form>
  );
}