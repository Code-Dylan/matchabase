import Link from 'next/link';
import { Star, MapPin } from 'lucide-react';
import { RootedBotanical } from '@/components/ui/RootedBotanical';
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
    <Link href={`/matchas/${slug}`}>
      {/*
        Botanical hover layer: RootedBotanical variant="card" renders ONLY
        floating leaves (no branches/stems) inside a relative + overflow-hidden
        wrapper, so the animation is perfectly contained within the card.
      */}
      <RootedBotanical variant="card">
        <div className="group h-full rounded-xl md:rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100/50"
             style={{
               background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
             }}>
          <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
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
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl md:text-8xl group-hover:scale-110 transition-transform duration-500">🍵</span>
              </div>
            )}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-10">
              <span className="px-3 py-1 md:px-4 md:py-2 bg-white text-matcha-dark font-semibold rounded-full text-xs md:text-sm shadow-lg whitespace-nowrap">
                View Details →
              </span>
            </div>
          </div>

          <div className="p-3 md:p-5">
            <div className="mb-2 md:mb-3">
              <p className="text-xs md:text-sm font-medium text-matcha mb-0.5">{brandName}</p>
              <h3 className="text-sm md:text-lg font-bold text-matcha-dark line-clamp-2 group-hover:text-matcha transition-colors duration-300">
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

            <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-3 w-3 md:h-4 md:w-4 ${
                      star <= Math.round(averageRating || 0)
                        ? 'fill-gold text-gold'
                        : 'fill-gray-200 text-gray-200'
                    } transition-all duration-300`}
                  />
                ))}
              </div>
              <span className="text-xs md:text-sm font-semibold text-matcha-dark">
                {averageRating?.toFixed(1) || '0.0'}
              </span>
              <span className="text-[10px] md:text-sm text-gray-500">({reviewCount})</span>
            </div>

            <div className="flex items-center gap-1 text-[10px] md:text-sm text-gray-600 mb-2 md:mb-4">
              <MapPin className="h-3 w-3 md:h-4 md:w-4 text-matcha" />
              <span className="capitalize">{originCountry}{originRegion ? `, ${originRegion}` : ''}</span>
            </div>

            {cultivars && cultivars.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-2 md:mb-4">
                {cultivars.slice(0, 2).map((cultivar) => (
                  <span
                    key={cultivar}
                    className="px-1.5 py-0.5 md:px-2.5 md:py-1 bg-matcha-light/50 text-matcha text-[8px] md:text-xs font-medium rounded-full border border-matcha/10 group-hover:bg-matcha group-hover:text-white transition-all duration-300"
                  >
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
                  <span className="px-1.5 py-0.5 md:px-2.5 md:py-1 bg-gray-100 text-gray-600 text-[8px] md:text-xs font-medium rounded-full">
                  <span className="px-2 py-1 bg-[#E9E1D5] text-[#77766E] text-[10px] font-medium rounded-sm">
                    +{cultivars.length - 2}
                  </span>
                )}
              </div>
            )}

            <div className="pt-2 md:pt-4 border-t border-gray-200/50 flex items-end justify-between">
              <div>{renderPrice()}</div>
              <div className="text-matcha opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                <svg className="h-4 w-4 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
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
