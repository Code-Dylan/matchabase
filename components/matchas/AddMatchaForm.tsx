'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { getAllCultivars } from '@/lib/constants/cultivars-data';

interface AddMatchaFormProps {
  userId: string;
}

// Comprehensive country list
const COUNTRIES = [
  { code: 'japan', name: 'Japan' },
  { code: 'china', name: 'China' },
  { code: 'korea', name: 'South Korea' },
  { code: 'taiwan', name: 'Taiwan' },
  { code: 'vietnam', name: 'Vietnam' },
  { code: 'indonesia', name: 'Indonesia' },
  { code: 'india', name: 'India' },
  { code: 'sri_lanka', name: 'Sri Lanka' },
  { code: 'kenya', name: 'Kenya' },
  { code: 'usa', name: 'United States' },
  { code: 'canada', name: 'Canada' },
  { code: 'uk', name: 'United Kingdom' },
  { code: 'france', name: 'France' },
  { code: 'germany', name: 'Germany' },
  { code: 'other', name: 'Other' },
].sort((a, b) => a.name.localeCompare(b.name));

export function AddMatchaForm({ userId }: AddMatchaFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Form state
  const [brandName, setBrandName] = useState('');
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [packageSize, setPackageSize] = useState('');
  const [pricePerGram, setPricePerGram] = useState('0.00');
  const [selectedCultivars, setSelectedCultivars] = useState<string[]>([]);
  const [cultivarSearch, setCultivarSearch] = useState('');
  const [originCountry, setOriginCountry] = useState('japan');
  const [countrySearch, setCountrySearch] = useState('');
  const [originRegion, setOriginRegion] = useState('');
  const [shadeGrown, setShadeGrown] = useState<'yes' | 'no' | 'unknown'>('unknown');
  const [organicCertified, setOrganicCertified] = useState<'yes' | 'no' | 'unknown'>('unknown');
  const [grindType, setGrindType] = useState<'stone' | 'industrial' | 'unknown'>('unknown');
  const [imageUrl, setImageUrl] = useState('');
  const [brandWebsiteLink, setBrandWebsiteLink] = useState('');
  const [amazonLink, setAmazonLink] = useState('');

  const allCultivars = getAllCultivars();

  // Filter cultivars based on search
  const filteredCultivars = allCultivars.filter(c =>
    c.name.toLowerCase().includes(cultivarSearch.toLowerCase()) ||
    c.nameJapanese.includes(cultivarSearch)
  );

  // Filter countries based on search
  const filteredCountries = COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(countrySearch.toLowerCase())
  );

  // Auto-calculate price per gram
  useEffect(() => {
    const priceNum = parseFloat(price);
    const sizeNum = parseFloat(packageSize);
    if (priceNum > 0 && sizeNum > 0) {
      const calculated = priceNum / sizeNum;
      setPricePerGram(calculated.toFixed(2));
    } else {
      setPricePerGram('0.00');
    }
  }, [price, packageSize]);

  const toggleCultivar = (cultivarId: string) => {
    setSelectedCultivars(prev =>
      prev.includes(cultivarId)
        ? prev.filter(id => id !== cultivarId)
        : [...prev, cultivarId]
    );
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

    // Validation
    if (!brandName.trim()) {
      setError('Please enter a brand name');
      setLoading(false);
      return;
    }

    if (!productName.trim()) {
      setError('Please enter a product name');
      setLoading(false);
      return;
    }

    if (!price || parseFloat(price) <= 0) {
      setError('Please enter a valid price');
      setLoading(false);
      return;
    }

    if (!packageSize || parseFloat(packageSize) <= 0) {
      setError('Please enter a valid package size');
      setLoading(false);
      return;
    }

    if (!originCountry) {
      setError('Please select an origin country');
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      const slug = generateSlug(brandName, productName);

      // Check if slug already exists
      const { data: existing } = await supabase
        .from('matchas')
        .select('id')
        .eq('slug', slug)
        .single();

      if (existing) {
        setError('A matcha with this brand and product name already exists. Please make it more specific.');
        setLoading(false);
        return;
      }

      // Insert matcha
      const { error: insertError } = await supabase
        .from('matchas')
        .insert({
          slug,
          brand_name: brandName.trim(),
          product_name: productName.trim(),
          price: parseFloat(price),
          package_size: parseFloat(packageSize),
          price_per_gram: parseFloat(pricePerGram),
          cultivars: selectedCultivars.length > 0 ? selectedCultivars : null,
          origin_country: originCountry,
          origin_region: originRegion.trim() || null,
          shade_grown: shadeGrown,
          organic_certified: organicCertified,
          grind_type: grindType,
          image_url: imageUrl.trim() || null,
          brand_website_link: brandWebsiteLink.trim() || null,
          amazon_affiliate_link: amazonLink.trim() || null,
          submitted_by: userId,
          status: 'pending',
          average_rating: 0,
          review_count: 0,
          view_count: 0,
        });

      if (insertError) {
        throw insertError;
      }

      setSuccess(true);
    } catch (err) {
      console.error('Error submitting matcha:', err);
      setError('Failed to submit matcha. Please try again.');
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-matcha-dark mb-2">
          Submission Successful!
        </h2>
        <p className="text-text-secondary mb-6">
          Thank you for contributing to Matchabase! Your submission is pending review.
          You'll earn contribution points once it's approved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => window.location.reload()}
            className="btn-secondary"
          >
            Submit Another Matcha
          </button>
          <button
            onClick={() => router.push('/matchas')}
            className="btn-primary"
          >
            Browse Matchas
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Basic Information */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">
          Basic Information
        </h3>

        <div className="space-y-4">
          <div>
            <label htmlFor="brandName" className="block text-sm font-medium text-matcha-dark mb-1">
              Brand Name *
            </label>
            <input
              type="text"
              id="brandName"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="e.g., Ippodo Tea"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
            />
          </div>

          <div>
            <label htmlFor="productName" className="block text-sm font-medium text-matcha-dark mb-1">
              Product Name *
            </label>
            <input
              type="text"
              id="productName"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g., Ummon no Mukashi"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
            />
          </div>
        </div>
      </div>

      {/* Pricing - FIXED SPINNER SPACING */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">
          Pricing
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-matcha-dark mb-1">
              Price (USD) *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-text-secondary">$</span>
              <input
                type="number"
                id="price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="28.00"
                step="0.01"
                min="0"
                required
                className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
              />
            </div>
          </div>

          <div>
            <label htmlFor="packageSize" className="block text-sm font-medium text-matcha-dark mb-1">
              Package Size (g) *
            </label>
            <div className="relative">
              <input
                type="number"
                id="packageSize"
                value={packageSize}
                onChange={(e) => setPackageSize(e.target.value)}
                placeholder="40"
                step="1"
                min="0"
                required
                className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                style={{ paddingRight: '2.5rem' }}
              />
              <span className="absolute right-3 top-2 text-text-secondary pointer-events-none">g</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">
              Price per Gram
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-text-secondary">$</span>
              <input
                type="text"
                value={pricePerGram}
                readOnly
                className="w-full pl-7 pr-10 py-2 border border-gray-300 rounded-lg bg-gray-50 text-text-secondary"
              />
              <span className="absolute right-3 top-2 text-text-secondary">/g</span>
            </div>
            <p className="text-xs text-text-secondary mt-1">Auto-calculated</p>
          </div>
        </div>
      </div>

      {/* Cultivars - IMPROVED WITH SEARCH & SCROLL */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-2">
          Cultivars
        </h3>
        <p className="text-sm text-text-secondary mb-4">
          Select all cultivars used in this matcha (if known)
        </p>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-text-secondary" />
          <input
            type="text"
            value={cultivarSearch}
            onChange={(e) => setCultivarSearch(e.target.value)}
            placeholder="Search cultivars..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
          />
        </div>

        {/* Scrollable Cultivar Grid - MAX 4 ROWS */}
        <div className="border border-gray-300 rounded-lg p-3 max-h-64 overflow-y-auto mb-3">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {filteredCultivars.map((cultivar) => (
              <label
                key={cultivar.id}
                className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-matcha-light transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedCultivars.includes(cultivar.id)}
                  onChange={() => toggleCultivar(cultivar.id)}
                  className="mr-2 rounded border-gray-300 text-matcha focus:ring-matcha"
                />
                <span className="text-sm">
                  {cultivar.name}
                  <span className="text-xs text-text-secondary ml-1">
                    ({cultivar.nameJapanese})
                  </span>
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* "Other" Option - PERMANENT AT BOTTOM */}
        <div className="border-2 border-dashed border-matcha rounded-lg p-4 bg-matcha-light">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-matcha-dark">
                Don't see the cultivar you need?
              </p>
              <p className="text-sm text-text-secondary">
                Submit a new cultivar to expand our database
              </p>
            </div>
            <button
              type="button"
              onClick={() => router.push('/cultivars/submit')}
              className="btn-secondary whitespace-nowrap"
            >
              Add Cultivar
            </button>
          </div>
        </div>

        {/* Selected Cultivars Display */}
        {selectedCultivars.length > 0 && (
          <div className="mt-3">
            <p className="text-sm font-medium text-matcha-dark mb-2">
              Selected ({selectedCultivars.length}):
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedCultivars.map(id => {
                const cultivar = allCultivars.find(c => c.id === id);
                return cultivar ? (
                  <span
                    key={id}
                    className="inline-flex items-center px-3 py-1 bg-matcha text-white text-sm rounded-full"
                  >
                    {cultivar.name}
                  </span>
                ) : null;
              })}
            </div>
          </div>
        )}
      </div>

      {/* Origin - SEARCHABLE COUNTRIES */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">
          Origin
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-1">
              Country *
            </label>
            
            {/* Country Search */}
            <div className="relative mb-2">
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-text-secondary" />
              <input
                type="text"
                value={countrySearch}
                onChange={(e) => setCountrySearch(e.target.value)}
                placeholder="Search countries..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
              />
            </div>

            {/* Country Dropdown */}
            <select
              value={originCountry}
              onChange={(e) => setOriginCountry(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
            >
              {filteredCountries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="originRegion" className="block text-sm font-medium text-matcha-dark mb-1">
              Region (Optional)
            </label>
            <input
              type="text"
              id="originRegion"
              value={originRegion}
              onChange={(e) => setOriginRegion(e.target.value)}
              placeholder="e.g., Uji, Kyoto"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha mt-8"
            />
          </div>
        </div>
      </div>

      {/* Production Details */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">
          Production Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-2">
              Shade Grown
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="shadeGrown"
                  value="yes"
                  checked={shadeGrown === 'yes'}
                  onChange={(e) => setShadeGrown(e.target.value as 'yes')}
                  className="mr-2"
                />
                <span className="text-sm">Yes</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="shadeGrown"
                  value="no"
                  checked={shadeGrown === 'no'}
                  onChange={(e) => setShadeGrown(e.target.value as 'no')}
                  className="mr-2"
                />
                <span className="text-sm">No</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="shadeGrown"
                  value="unknown"
                  checked={shadeGrown === 'unknown'}
                  onChange={(e) => setShadeGrown(e.target.value as 'unknown')}
                  className="mr-2"
                />
                <span className="text-sm">Unknown</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-2">
              Organic Certified
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="organicCertified"
                  value="yes"
                  checked={organicCertified === 'yes'}
                  onChange={(e) => setOrganicCertified(e.target.value as 'yes')}
                  className="mr-2"
                />
                <span className="text-sm">Yes</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="organicCertified"
                  value="no"
                  checked={organicCertified === 'no'}
                  onChange={(e) => setOrganicCertified(e.target.value as 'no')}
                  className="mr-2"
                />
                <span className="text-sm">No</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="organicCertified"
                  value="unknown"
                  checked={organicCertified === 'unknown'}
                  onChange={(e) => setOrganicCertified(e.target.value as 'unknown')}
                  className="mr-2"
                />
                <span className="text-sm">Unknown</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-matcha-dark mb-2">
              Grind Type
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="grindType"
                  value="stone"
                  checked={grindType === 'stone'}
                  onChange={(e) => setGrindType(e.target.value as 'stone')}
                  className="mr-2"
                />
                <span className="text-sm">Stone Ground</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="grindType"
                  value="industrial"
                  checked={grindType === 'industrial'}
                  onChange={(e) => setGrindType(e.target.value as 'industrial')}
                  className="mr-2"
                />
                <span className="text-sm">Industrial</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="grindType"
                  value="unknown"
                  checked={grindType === 'unknown'}
                  onChange={(e) => setGrindType(e.target.value as 'unknown')}
                  className="mr-2"
                />
                <span className="text-sm">Unknown</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div>
        <h3 className="text-xl font-semibold text-matcha-dark mb-4">
          Links & Images
        </h3>

        <div className="space-y-4">
          <div>
            <label htmlFor="imageUrl" className="block text-sm font-medium text-matcha-dark mb-1">
              Image URL (Optional)
            </label>
            <input
              type="url"
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/matcha-image.jpg"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
            />
            <p className="text-xs text-text-secondary mt-1">
              Direct link to product image
            </p>
          </div>

          <div>
            <label htmlFor="brandWebsiteLink" className="block text-sm font-medium text-matcha-dark mb-1">
              Brand Website Link (Optional)
            </label>
            <input
              type="url"
              id="brandWebsiteLink"
              value={brandWebsiteLink}
              onChange={(e) => setBrandWebsiteLink(e.target.value)}
              placeholder="https://brand.com/product-page"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
            />
          </div>

          <div>
            <label htmlFor="amazonLink" className="block text-sm font-medium text-matcha-dark mb-1">
              Amazon Link (Optional)
            </label>
            <input
              type="url"
              id="amazonLink"
              value={amazonLink}
              onChange={(e) => setAmazonLink(e.target.value)}
              placeholder="https://amazon.com/product-link"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha"
            />
            <p className="text-xs text-text-secondary mt-1">
              You can edit and add your affiliate tags later in the database
            </p>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-4 border-t border-gray-200">
        <button
          type="submit"
          disabled={loading}
          className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Submitting...' : 'Submit for Review'}
        </button>
        <p className="text-xs text-text-secondary text-center mt-2">
          Your submission will be reviewed before being published
        </p>
      </div>
    </form>
  );
}
