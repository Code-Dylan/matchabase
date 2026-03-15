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
      <div className={`card p-6 h-full hover:shadow-xl transition-all group cursor-pointer flex flex-col ${
        featured ? 'border-2 border-gold' : ''
      }`}>
        {/* Icon & Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="text-5xl">🌿</div>
          <span className={`${rarity.color} text-white text-xs px-2 py-1 rounded-full font-medium`}>
            {rarity.label}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-xl font-bold text-matcha-dark mb-1 group-hover:text-matcha transition-colors">
          {cultivar.name}
        </h3>
        <p className="text-sm text-text-secondary mb-3">{cultivar.nameJapanese}</p>

        {/* Short Description */}
        <p className="text-sm text-text-primary mb-4 line-clamp-3 flex-grow">
          {cultivar.description}
        </p>

        {/* Flavor Profile Mini */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-secondary">Umami</span>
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
            <span className="text-text-secondary">Sweetness</span>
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

        {/* Learn More - FIXED: Now at bottom */}
        <div className="text-matcha text-sm font-medium group-hover:underline mt-auto">
          Learn More →
        </div>
      </div>
    </Link>
  );
}
