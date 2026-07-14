import { MatchaCard } from './MatchaCard';

interface SimilarMatchasProps {
  matchas: Array<{
    id: string;
    slug: string;
    brand_name: string;
    product_name: string;
    image_url: string | null;
    price: number | null;
    package_size: number | null;
    price_per_gram: number | null;
    average_rating: number | null;
    review_count: number;
    cultivars: string[];
    origin_country: string | null;
    origin_region: string | null;
  }>;
}

export function SimilarMatchas({ matchas }: SimilarMatchasProps) {
  if (!matchas || matchas.length === 0) {
    return null;
  }

  // Helper to compute price per gram if missing
  const pricePerGram = (price: number | null, size: number | null) => {
    if (price && size && size > 0) return price / size;
    return 0;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-matcha-dark mb-6">
        Similar Matchas You Might Like
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {matchas.map((matcha) => (
          <MatchaCard
            key={matcha.id}
            id={matcha.id}
            slug={matcha.slug}
            brandName={matcha.brand_name}
            productName={matcha.product_name}
            imageUrl={matcha.image_url}
            priceUsd={matcha.price}
            packageSizeG={matcha.package_size}
            pricePerGram={pricePerGram(matcha.price, matcha.package_size)}
            averageRating={matcha.average_rating}
            reviewCount={matcha.review_count}
            cultivars={matcha.cultivars || []}
            originCountry={matcha.origin_country || 'Unknown'}
            originRegion={matcha.origin_region}
          />
        ))}
      </div>
    </div>
  );
}