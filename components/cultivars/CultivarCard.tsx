import Link from 'next/link';
import type { Cultivar } from '@/lib/constants/cultivars-data';

interface CultivarCardProps {
  cultivar: Cultivar;
  featured?: boolean;
}

export function CultivarCard({ cultivar, featured }: CultivarCardProps) {
  const getRarityBadge = () => {
    const badges = {
      'very-common': { label: 'Very Common', color: 'bg-white/10 text-white/80' },
      'common': { label: 'Common', color: 'bg-white/15 text-white' },
      'uncommon': { label: 'Uncommon', color: 'bg-blue-500/20 text-blue-300' },
      'rare': { label: 'Rare', color: 'bg-purple-500/20 text-purple-300' },
      'very-rare': { label: 'Very Rare', color: 'bg-gold/20 text-gold' },
    };
    return badges[cultivar.rarity];
  };

  const rarity = getRarityBadge();

  return (
    <Link href={`/cultivars/${cultivar.id}`}>
      <div className={`glass-card h-full hover:shadow-xl transition-all group cursor-pointer flex flex-col ${
        featured ? 'border-gold/40' : ''
      }`}>
        <div className="flex items-start justify-between mb-4">
          <div className="text-4xl">🌿</div>
          <span className={`${rarity.color} text-xs px-2 py-1 rounded-full font-medium border border-white/10`}>
            {rarity.label}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-matcha transition-colors">
          {cultivar.name}
        </h3>
        <p className="text-sm text-white/50 mb-3">{cultivar.nameJapanese}</p>

        <p className="text-sm text-white/70 mb-4 line-clamp-3 flex-grow">
          {cultivar.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-white/50">Umami</span>
            <div className="flex space-x-0.5">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i < cultivar.flavorProfile.umami ? 'bg-matcha' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-white/50">Sweetness</span>
            <div className="flex space-x-0.5">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i < cultivar.flavorProfile.sweetness ? 'bg-matcha' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="text-matcha text-sm font-medium group-hover:underline mt-auto">
          Learn More →
        </div>
      </div>
    </Link>
  );
}