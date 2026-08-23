'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { getAllCultivars } from '@/lib/constants/cultivars-data';
import { ALL_COUNTRIES, getRegionsForCountry } from '@/lib/constants/form-options';

interface AddMatchaFormProps {
  userId: string;
}

const HARVEST_OPTIONS = ['1st Harvest', '2nd Harvest', '3rd Harvest', '4th Harvest', '5th Harvest'];

export function AddMatchaForm({ userId }: AddMatchaFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [brandName, setBrandName] = useState('');
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [packageSize, setPackageSize] = useState('');
  const [pricePerGram, setPricePerGram] = useState('0.00');
  const [selectedCultivars, setSelectedCultivars] = useState<string[]>([]);
  const [cultivarSearch, setCultivarSearch] = useState('');
  const [originCountry, setOriginCountry] = useState('japan');
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [regionSearch, setRegionSearch] = useState('');
  const [shadeGrown, setShadeGrown] = useState<'yes' | 'no' | 'unknown'>('unknown');
  const [organicCertified, setOrganicCertified] = useState<'yes' | 'no' | 'unknown'>('unknown');
  const [grindType, setGrindType] = useState<'stone' | 'industrial' | 'unknown'>('unknown');
  const [selectedHarvests, setSelectedHarvests] = useState<string[]>([]);
  const [harvestUnknown, setHarvestUnknown] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [brandWebsiteLink, setBrandWebsiteLink] = useState('');
  const [amazonLink, setAmazonLink] = useState('');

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

  const toggleRegion = (region: string) => {
    setSelectedRegions(prev =>
      prev.includes(region) ? prev.filter(r => r !== region) : [...prev, region]
    );
  };

  const toggleHarvest = (harvest: string) => {
    if (harvestUnknown) {
      setHarvestUnknown(false);
      setSelectedHarvests(prev =>
        prev.includes(harvest) ? prev.filter(h => h !== harvest) : [...prev, harvest]
      );
      return;
    }
    setSelectedHarvests(prev => {
      if (prev.includes(harvest)) {
        return prev.filter(h => h !== harvest);
      } else {
        return [...prev, harvest];
      }
    });
  };

  const toggleHarvestUnknown = () => {
    if (!harvestUnknown) {
      setHarvestUnknown(true);
      setSelectedHarvests([]);
    } else {
      setHarvestUnknown(false);
    }
  };

  const generateSlug = (brand: string, product: string) => {
    return `${brand}-${product}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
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

    let harvestData: string[] | null = null;
    if (harvestUnknown) {
      harvestData = ['unknown'];
    } else if (selectedHarvests.length > 0) {
      harvestData = selectedHarvests;
    }

    try {
      const supabase = createClient();
      const slug = generateSlug(brandName, productName);

      const { data: existing } = await supabase
        .from('matchas')
        .select('id')
        .eq('slug', slug)
        .single();

      if (existing) {
        setError('Matcha with this brand and product name already exists.');
        setLoading(false);
        return;
      }

      const insertData = {
        slug,
        brand_name: brandName.trim(),
        product_name: productName.trim(),
        price: parseFloat(price),
        package_size: parseFloat(packageSize),
        cultivars: selectedCultivars.length > 0 ? selectedCultivars : null,
        origin_country: originCountry,
        // ✅ Store as comma-separated string
        origin_region: selectedRegions.length > 0 ? selectedRegions.join(', ') : null,
        shade_grown: shadeGrown,
        organic_certified: organicCertified,
        grind_type: grindType,
        harvest: harvestData,
        image_url: imageUrl.trim() || null,
        brand_website_link: brandWebsiteLink.trim() || null,
        amazon_affiliate_link: amazonLink.trim() || null,
        submitted_by: userId,
        status: 'pending',
        average_rating: 0,
        review_count: 0,
        view_count: 0,
      };

      const { error: insertError } = await supabase
        .from('matchas')
        .insert(insertData as any);

      if (insertError) {
        console.error('Supabase insert error:', insertError);
        throw insertError;
      }
      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to submit matcha. Please try again.');
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-matcha-dark mb-2">Submission Successful!</h2>
        <p className="text-gray-600 mb-6">Your matcha is pending review. You'll earn contribution points once approved.</p>
        <div className="flex gap-4 justify-center">
          <button onClick={() => window.location.reload()} className="btn-secondary">Submit Another</button>
          <button onClick={() => router.push('/matchas')} className="btn-primary">Browse Matchas</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">{error}</div>}

      {/* Basic Information */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">Basic Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Brand Name *</label>
            <input
              type="text"
              value={brandName}
              onChange={e => setBrandName(e.target.value)}
              placeholder="e.g., Ippodo Tea"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Product Name *</label>
            <input
              type="text"
              value={productName}
              onChange={e => setProductName(e.target.value)}
              placeholder="e.g., Ummon no Mukashi"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
            />
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">Pricing</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Price (USD) *</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-600">$</span>
              <input
                type="number"
                value={price}
                onChange={e => setPrice(e.target.value)}
                step="0.01"
                min="0"
                required
                className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg [appearance:textfield] text-gray-800 bg-white"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Package Size (g) *</label>
            <div className="relative">
              <input
                type="number"
                value={packageSize}
                onChange={e => setPackageSize(e.target.value)}
                step="1"
                min="0"
                required
                className="w-full px-4 pr-12 py-2 border border-gray-300 rounded-lg [appearance:textfield] text-gray-800 bg-white"
              />
              <span className="absolute right-3 top-2 text-gray-600">g</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Price per Gram</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-600">$</span>
              <input
                type="text"
                value={pricePerGram}
                readOnly
                className="w-full pl-7 pr-10 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-800"
              />
              <span className="absolute right-3 top-2 text-gray-600">/g</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cultivars */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-2">Cultivars</h3>
        <p className="text-sm text-gray-600 mb-4">Select all cultivars used in this matcha (if known)</p>
        <div className="relative mb-3">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
          <input
            type="text"
            value={cultivarSearch}
            onChange={e => setCultivarSearch(e.target.value)}
            placeholder="Search cultivars..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
          />
        </div>
        <div className="border border-gray-300 rounded-lg p-3 max-h-64 overflow-y-auto bg-white">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {filteredCultivars.map(cultivar => (
              <label key={cultivar.id} className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 text-gray-800">
                <input
                  type="checkbox"
                  checked={selectedCultivars.includes(cultivar.id)}
                  onChange={() => toggleCultivar(cultivar.id)}
                  className="mr-2 text-matcha focus:ring-matcha"
                />
                <span className="text-sm">{cultivar.name} <span className="text-xs text-gray-500">({cultivar.nameJapanese})</span></span>
              </label>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => router.push('/cultivars/submit')}
          className="mt-3 text-sm text-matcha hover:text-matcha-dark font-medium transition-colors"
        >
          Don't see the cultivar? Add one →
        </button>
        {selectedCultivars.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedCultivars.map(id => {
              const c = allCultivars.find(c => c.id === id);
              return c ? <span key={id} className="px-3 py-1 bg-matcha text-white text-sm rounded-full">{c.name}</span> : null;
            })}
          </div>
        )}
      </div>

      {/* Origin */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">Origin</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Country *</label>
            <select
              value={originCountry}
              onChange={e => { setOriginCountry(e.target.value); setSelectedRegions([]); setRegionSearch(''); }}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
            >
              {ALL_COUNTRIES.map(country => (
                <option key={country.value} value={country.value}>{country.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Regions (Optional)</label>
            <p className="text-xs text-gray-500 mb-2">Select all regions that apply</p>
            <div className="relative mb-2">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
              <input
                type="text"
                value={regionSearch}
                onChange={e => setRegionSearch(e.target.value)}
                placeholder="Search regions..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
              />
            </div>
            {availableRegions.length > 0 ? (
              <div className="border border-gray-300 rounded-lg p-3 max-h-48 overflow-y-auto bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {filteredRegions.map(region => (
                    <label key={region} className="flex items-center p-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 text-gray-800">
                      <input
                        type="checkbox"
                        checked={selectedRegions.includes(region)}
                        onChange={() => toggleRegion(region)}
                        className="mr-2 text-matcha focus:ring-matcha"
                      />
                      <span className="text-sm">{region}</span>
                    </label>
                  ))}
                </div>
              </div>
            ) : (
              <input
                type="text"
                value={regionSearch}
                onChange={e => setRegionSearch(e.target.value)}
                placeholder="Enter region manually"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
              />
            )}
            {selectedRegions.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {selectedRegions.map(r => (
                  <span key={r} className="px-2 py-0.5 bg-matcha/20 text-matcha-dark text-xs rounded-full">{r}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Production Details */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">Production Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">Shade Grown</label>
            <div className="space-y-2">
              {['yes', 'no', 'unknown'].map(val => (
                <label key={val} className="flex items-center text-gray-800">
                  <input
                    type="radio"
                    name="shadeGrown"
                    value={val}
                    checked={shadeGrown === val}
                    onChange={() => setShadeGrown(val as any)}
                    className="mr-2"
                  />
                  <span className="text-sm capitalize">{val}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">Organic Certified</label>
            <div className="space-y-2">
              {['yes', 'no', 'unknown'].map(val => (
                <label key={val} className="flex items-center text-gray-800">
                  <input
                    type="radio"
                    name="organicCertified"
                    value={val}
                    checked={organicCertified === val}
                    onChange={() => setOrganicCertified(val as any)}
                    className="mr-2"
                  />
                  <span className="text-sm capitalize">{val}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">Grind Type</label>
            <div className="space-y-2">
              {['stone', 'industrial', 'unknown'].map(val => (
                <label key={val} className="flex items-center text-gray-800">
                  <input
                    type="radio"
                    name="grindType"
                    value={val}
                    checked={grindType === val}
                    onChange={() => setGrindType(val as any)}
                    className="mr-2"
                  />
                  <span className="text-sm capitalize">{val === 'stone' ? 'Stone Ground' : val === 'industrial' ? 'Industrial' : 'Unknown'}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">Harvest (Optional)</label>
            <p className="text-xs text-gray-500 mb-2">Select all harvests that apply</p>
            <div className="space-y-2">
              {HARVEST_OPTIONS.map(harvest => (
                <label key={harvest} className="flex items-center text-gray-800">
                  <input
                    type="checkbox"
                    checked={selectedHarvests.includes(harvest)}
                    onChange={() => toggleHarvest(harvest)}
                    disabled={harvestUnknown}
                    className="mr-2 text-matcha focus:ring-matcha disabled:opacity-40"
                  />
                  <span className="text-sm">{harvest}</span>
                </label>
              ))}
              <label className="flex items-center text-gray-800 border-t border-gray-200 pt-2 mt-1">
                <input
                  type="checkbox"
                  checked={harvestUnknown}
                  onChange={toggleHarvestUnknown}
                  className="mr-2 text-matcha focus:ring-matcha"
                />
                <span className="text-sm font-medium">Unknown</span>
              </label>
            </div>
            {selectedHarvests.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {selectedHarvests.map(h => (
                  <span key={h} className="px-2 py-0.5 bg-matcha/20 text-matcha-dark text-xs rounded-full">
                    {h}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Links & Images */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">Links & Images</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Image URL (Optional)</label>
            <input
              type="url"
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Brand Website (Optional)</label>
            <input
              type="url"
              value={brandWebsiteLink}
              onChange={e => setBrandWebsiteLink(e.target.value)}
              placeholder="https://brand.com/product"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Amazon Link (Optional)</label>
            <input
              type="url"
              value={amazonLink}
              onChange={e => setAmazonLink(e.target.value)}
              placeholder="https://amazon.com/product"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-matcha text-gray-800 bg-white"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full text-lg py-4 disabled:opacity-50 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
        style={{ background: 'var(--matcha-dark)', border: 'none' }}
      >
        {loading ? 'Submitting...' : 'Submit for Review'}
      </button>
      <p className="text-xs text-center text-gray-600">Your submission will be reviewed before being published</p>
    </form>
  );
}