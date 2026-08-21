import Link from 'next/link';
import type { Cultivar } from '@/lib/constants/cultivars-data';

interface CultivarCardProps {
  cultivar: Cultivar;
  featured?: boolean;
}

export function CultivarCard({ cultivar, featured }: CultivarCardProps) {
  const getRarityBadge = () => {
    const badges = {
      'very-common': { label: 'Very Common', color: 'bg-gray-500' },
      'common': { label: 'Common', color: 'bg-green-500' },
      'uncommon': { label: 'Uncommon', color: 'bg-blue-500' },
      'rare': { label: 'Rare', color: 'bg-purple-500' },
      'very-rare': { label: 'Very Rare', color: 'bg-gold' },
    };
    return badges[cultivar.rarity];
  };

  const rarity = getRarityBadge();

  return (
    <Link href={`/cultivars/${cultivar.id}`}>
      <div
        className={`group h-full rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-100/50 flex flex-col ${
          featured ? 'border-2 border-gold' : ''
        }`}
        style={{
          background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
        }}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-start justify-between mb-4">
            <div className="text-5xl">🌿</div>
            <span className={`${rarity.color} text-white text-xs px-2 py-1 rounded-full font-medium`}>
              {rarity.label}
            </span>
          </div>

          <h3 className="text-xl font-bold text-matcha-dark mb-1 group-hover:text-matcha transition-colors">
            {cultivar.name}
          </h3>
          <p className="text-sm text-gray-500 mb-3">{cultivar.nameJapanese}</p>

          <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-grow">
            {cultivar.description}
          </p>

          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500">Umami</span>
              <div className="flex space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full ${
                      i < cultivar.flavorProfile.umami ? 'bg-matcha' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500">Sweetness</span>
              <div className="flex space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full ${
                      i < cultivar.flavorProfile.sweetness ? 'bg-matcha' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200/50">
            <span className="text-matcha text-sm font-medium group-hover:underline">
              Learn More →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}