import { createClient } from '@/lib/supabase/server';
import { MetadataRoute } from 'next';
import { getAllCultivars } from '@/lib/constants/cultivars-data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://matchabase.app';
  const supabase = await createClient();

  // Fetch matchas
  const { data: matchas } = await supabase
    .from('matchas')
    .select('slug, updated_at')
    .eq('status', 'approved');

  // Fetch brands
  const { data: brands } = await supabase
    .from('brands')
    .select('slug, updated_at')
    .eq('status', 'approved');

  // Fetch static cultivars
  const cultivars = getAllCultivars();

  const matchaUrls = (matchas || []).map((matcha: any) => ({
    url: `${baseUrl}/matchas/${matcha.slug}`,
    lastModified: matcha.updated_at ? new Date(matcha.updated_at) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const brandUrls = (brands || []).map((brand: any) => ({
    url: `${baseUrl}/brands/${brand.slug}`,
    lastModified: brand.updated_at ? new Date(brand.updated_at) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const cultivarUrls = cultivars.map((cultivar) => ({
    url: `${baseUrl}/cultivars/${cultivar.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const staticUrls = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1.0 },
    { url: `${baseUrl}/matchas`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${baseUrl}/cultivars`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${baseUrl}/brands`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },
  ];

  return [...staticUrls, ...matchaUrls, ...brandUrls, ...cultivarUrls];
}
