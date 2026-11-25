import Link from 'next/link';
import { Star, MapPin } from 'lucide-react';
import { RootedBotanical } from '../ui/RootedBotanical';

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
          <div className="text-xl font-serif text-[#17271C]">${priceUsd.toFixed(2)}</div>
          <div className="text-xs text-[#77766E]">{packageSizeG}g · ${pricePerGram.toFixed(2)}/g</div>
        </>
      );
    }
    return <div className="text-base font-serif text-[#17271C]">Price varies</div>;
  };

  return (
    <Link href={`/matchas/${slug}`} className="block h-full group">
      {/* ✅ WRAP THE CARD IN THE ROOTED BOTANICAL */}
      <RootedBotanical variant="card" className="h-full">
        <div className="h-full flex flex-col bg-[#F8F5EF] border border-[#D9D2C6] rounded-sm overflow-hidden relative z-20">
          
          {/* Image Area */}
          <div className="relative aspect-square overflow-hidden bg-[#E9E1D5] rounded-t-sm">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={`${brandName} ${productName}`}
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-7xl opacity-50">🍵</span>
              </div>
            )}
          </div>

          {/* Content Area */}
          <div className="p-5 flex flex-col flex-grow bg-[#F8F5EF]">
            <div className="mb-4">
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#D5A3A5] mb-1">{brandName}</p>
              <h3 className="text-xl font-serif text-[#17271C] leading-tight line-clamp-2">
                {productName}
              </h3>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-3.5 w-3.5 ${
                      star <= Math.round(averageRating || 0)
                        ? 'fill-[#D5A3A5] text-[#D5A3A5]'
                        : 'fill-[#E9E1D5] text-[#E9E1D5]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-[#17271C]">
                {averageRating?.toFixed(1) || '0.0'}
              </span>
              <span className="text-xs text-[#77766E]">({reviewCount})</span>
            </div>

            <div className="flex items-center gap-1 text-xs text-[#77766E] mb-4 capitalize">
              <MapPin className="h-3 w-3 text-[#82936D]" />
              <span>{originCountry}{originRegion ? `, ${originRegion}` : ''}</span>
            </div>

            {cultivars && cultivars.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {cultivars.slice(0, 2).map((cultivar) => (
                  <span key={cultivar} className="px-2 py-1 bg-[#E6E9DF] text-[#526B43] text-[10px] font-medium rounded-sm">
                    {cultivar}
                  </span>
                ))}
                {cultivars.length > 2 && (
                  <span className="px-2 py-1 bg-[#E9E1D5] text-[#77766E] text-[10px] font-medium rounded-sm">
                    +{cultivars.length - 2}
                  </span>
                )}
              </div>
            )}

            <div className="mt-auto pt-4 border-t border-[#D9D2C6] flex items-end justify-between">
              <div>{renderPrice()}</div>
              <div className="text-[#526B43] text-xs font-semibold tracking-wide flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                View Details
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
      </RootedBotanical>
    </Link>
  );
}
