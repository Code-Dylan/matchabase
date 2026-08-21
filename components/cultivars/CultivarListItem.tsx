import Link from 'next/link';
import type { Cultivar } from '@/lib/constants/cultivars-data';

interface CultivarListItemProps {
  cultivar: Cultivar;
}

export function CultivarListItem({ cultivar }: CultivarListItemProps) {
  const getRarityColor = () => {
    const colors = {
      'very-common': 'text-white/50',
      'common': 'text-green-400',
      'uncommon': 'text-blue-400',
      'rare': 'text-purple-400',
      'very-rare': 'text-gold',
    };
    return colors[cultivar.rarity];
  };

  const getTierBadge = () => {
    const badges = {
      common: { label: 'Common', color: 'bg-white/10 text-white/70' },
      premium: { label: 'Premium', color: 'bg-purple-500/20 text-purple-300' },
      heritage: { label: 'Heritage', color: 'bg-blue-500/20 text-blue-300' },
      modern: { label: 'Modern', color: 'bg-green-500/20 text-green-300' },
    };
    return badges[cultivar.tier];
  };

  const tier = getTierBadge();

  return (
    <Link href={`/cultivars/${cultivar.id}`}>
      <div className="glass-card hover:shadow-xl transition-all group cursor-pointer">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-3xl">🌿</span>
              <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-matcha transition-colors">
                  {cultivar.name}
                </h3>
                <p className="text-sm text-white/50">{cultivar.nameJapanese}</p>
              </div>
            </div>

            <p className="text-white/70 mb-4">
              {cultivar.description}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-xs px-3 py-1 rounded-full border border-white/10 ${tier.color} font-medium`}>
                {tier.label}
              </span>
              <span className={`text-xs px-3 py-1 font-medium ${getRarityColor()}`}>
                {cultivar.rarity.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </span>
              {cultivar.bestFor.slice(0, 2).map((use) => (
                <span key={use} className="text-xs px-3 py-1 bg-matcha/20 text-matcha rounded-full border border-matcha/20">
                  {use}
                </span>
              ))}
            </div>
          </div>

          <div className="ml-6 flex-shrink-0 hidden md:block">
            <div className="bg-white/5 rounded-lg p-4 w-48 border border-white/5">
              <p className="text-xs font-semibold text-white/70 mb-3">Flavor Profile</p>
              <div className="space-y-2">
                {Object.entries(cultivar.flavorProfile).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between text-xs">
                    <span className="text-white/50 capitalize w-20">{key}</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded ${
                            i < value ? 'bg-matcha' : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10 text-matcha text-sm font-medium group-hover:underline flex items-center">
          View Full Details →
        </div>
      </div>
    </Link>
  );
}