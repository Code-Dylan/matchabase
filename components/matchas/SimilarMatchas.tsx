import { MatchaCard } from './MatchaCard';

interface SimilarMatchasProps {
  matchas: Array<{
    id: string;
    slug: string;
    brand_name: string;
    product_name: string;
    image_url: string | null;
    price: number;
    package_size: number;
    price_per_gram: number;
    average_rating: number;
    review_count: number;
    cultivars: string[];
    origin_country: string | null;
  }>;
}

export function SimilarMatchas({ matchas }: SimilarMatchasProps) {
  if (!matchas || matchas.length === 0) {
    return null;
  }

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
            price={matcha.price}
            packageSize={matcha.package_size}
            pricePerGram={matcha.price_per_gram}
            averageRating={matcha.average_rating}
            reviewCount={matcha.review_count}
            cultivars={matcha.cultivars || []}
            originCountry={matcha.origin_country}
          />
        ))}
      </div>
    </div>
  );
}
