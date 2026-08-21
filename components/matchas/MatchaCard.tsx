import Link from 'next/link';
import { Star, MapPin } from 'lucide-react';

interface MatchaCardProps {
  id: string;
  slug: string;
  brandName: string;
  productName: string;
  imageUrl?: string | null;
  priceUsd?: number | null;
  packageSizeG?: number | null;
  pricePerGram?: number | null;
  averageRating: number | null;
  reviewCount: number;
  cultivars: string[];
  originCountry: string;
  originRegion?: string | null;
}

export function MatchaCard({
  slug,
  brandName,
  productName,
  imageUrl,
  priceUsd,
  packageSizeG,
  pricePerGram,
  averageRating,
  reviewCount,
  cultivars,
  originCountry,
  originRegion,
}: MatchaCardProps) {
  const renderPrice = () => {
    if (priceUsd && packageSizeG && pricePerGram) {
      return (
        <>
          <div className="text-2xl font-bold text-white">${priceUsd.toFixed(2)}</div>
          <div className="text-sm text-white/50">{packageSizeG}g · ${pricePerGram.toFixed(2)}/g</div>
        </>
      );
    }
    return <div className="text-lg font-semibold text-white">Price varies</div>;
  };

  return (
    <Link href={`/matchas/${slug}`}>
      <div className="glass-card group h-full overflow-hidden transition-all duration-500 hover:border-matcha/30 hover:-translate-y-2">
        <div className="relative aspect-square overflow-hidden rounded-t-[16px] bg-black/20">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${brandName} ${productName}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-8xl group-hover:scale-110 transition-transform duration-500">🍵</span>
            </div>
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <span className="px-4 py-2 glass text-white font-semibold rounded-full text-sm shadow-lg whitespace-nowrap">
              View Details →
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="mb-3">
            <p className="text-sm font-medium text-matcha mb-1">{brandName}</p>
            <h3 className="text-lg font-bold text-white line-clamp-2 group-hover:text-matcha transition-colors duration-300">
              {productName}
            </h3>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= Math.round(averageRating || 0)
                      ? 'fill-gold text-gold'
                      : 'fill-white/20 text-white/20'
                  } transition-all duration-300`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-white">
              {averageRating?.toFixed(1) || '0.0'}
            </span>
            <span className="text-sm text-white/40">({reviewCount})</span>
          </div>

          <div className="flex items-center gap-1 text-sm text-white/60 mb-4">
            <MapPin className="h-4 w-4 text-matcha" />
            <span className="capitalize">{originCountry}{originRegion ? `, ${originRegion}` : ''}</span>
          </div>

          {cultivars && cultivars.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {cultivars.slice(0, 2).map((cultivar) => (
                <span
                  key={cultivar}
                  className="px-2.5 py-1 bg-white/10 text-matcha text-xs font-medium rounded-full border border-white/10 group-hover:bg-matcha group-hover:text-white transition-all duration-300"
                >
                  {cultivar}
                </span>
              ))}
              {cultivars.length > 2 && (
                <span className="px-2.5 py-1 bg-white/10 text-white/60 text-xs font-medium rounded-full border border-white/10">
                  +{cultivars.length - 2}
                </span>
              )}
            </div>
          )}

          <div className="pt-4 border-t border-white/10 flex items-end justify-between">
            <div>{renderPrice()}</div>
            <div className="text-matcha opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}