import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin } from 'lucide-react';

interface MatchaCardProps {
  id: string;
  slug: string;
  brandName: string;
  productName: string;
  imageUrl?: string | null;
  priceUsd?: number | null;           // ✅ now optional
  packageSizeG?: number | null;       // ✅ now optional
  pricePerGram?: number | null;       // ✅ now optional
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
  // Helper to format price display
  const renderPrice = () => {
    if (priceUsd && packageSizeG && pricePerGram) {
      return (
        <>
          <div className="text-2xl font-bold text-matcha-dark">${priceUsd.toFixed(2)}</div>
          <div className="text-sm text-gray-500">{packageSizeG}g · ${pricePerGram.toFixed(2)}/g</div>
        </>
      );
    }
    return (
      <div className="text-lg font-semibold text-matcha-dark">Price varies</div>
    );
  };

  return (
    <Link href={`/matchas/${slug}`}>
      <div className="group h-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-matcha/20 hover:-translate-y-2">
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          {imageUrl ? (
            <>
              <Image
                src={imageUrl}
                alt={`${brandName} ${productName}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-8xl group-hover:scale-110 transition-transform duration-500">🍵</span>
            </div>
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <span className="px-4 py-2 bg-white text-matcha-dark font-semibold rounded-full text-sm shadow-lg whitespace-nowrap">
              View Details →
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-3">
            <p className="text-sm font-medium text-matcha mb-1">{brandName}</p>
            <h3 className="text-lg font-bold text-matcha-dark line-clamp-2 group-hover:text-matcha transition-colors duration-300">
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
                      : 'fill-gray-200 text-gray-200'
                  } transition-all duration-300`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-matcha-dark">
              {averageRating?.toFixed(1) || '0.0'}
            </span>
            <span className="text-sm text-gray-500">({reviewCount})</span>
          </div>

          <div className="flex items-center gap-1 text-sm text-gray-600 mb-4">
            <MapPin className="h-4 w-4 text-matcha" />
            <span className="capitalize">{originCountry}{originRegion ? `, ${originRegion}` : ''}</span>
          </div>

          {cultivars && cultivars.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {cultivars.slice(0, 2).map((cultivar) => (
                <span key={cultivar} className="px-2.5 py-1 bg-matcha-light/50 text-matcha text-xs font-medium rounded-full border border-matcha/10 group-hover:bg-matcha group-hover:text-white transition-all duration-300">
                  {cultivar}
                </span>
              ))}
              {cultivars.length > 2 && (
                <span className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                  +{cultivars.length - 2}
                </span>
              )}
            </div>
          )}

          <div className="pt-4 border-t border-gray-100 flex items-end justify-between">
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