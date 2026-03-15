import Link from 'next/link';
import type { Cultivar } from '@/lib/constants/cultivars-data';

interface CultivarListItemProps {
  cultivar: Cultivar;
}

export function CultivarListItem({ cultivar }: CultivarListItemProps) {
  const getRarityColor = () => {
    const colors = {
      'very-common': 'text-gray-600',
      'common': 'text-green-600',
      'uncommon': 'text-blue-600',
      'rare': 'text-purple-600',
      'very-rare': 'text-gold',
    };
    return colors[cultivar.rarity];
  };

  const getTierBadge = () => {
    const badges = {
      common: { label: 'Common', color: 'bg-gray-100 text-gray-700' },
      premium: { label: 'Premium', color: 'bg-purple-100 text-purple-700' },
      heritage: { label: 'Heritage', color: 'bg-blue-100 text-blue-700' },
      modern: { label: 'Modern', color: 'bg-green-100 text-green-700' },
    };
    return badges[cultivar.tier];
  };

  const tier = getTierBadge();

  return (
    <Link href={`/cultivars/${cultivar.id}`}>
      <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-matcha transition-all group cursor-pointer">
        <div className="flex items-start justify-between">
          {/* Left: Content */}
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-3xl">🌿</span>
              <div>
                <h3 className="text-2xl font-bold text-matcha-dark group-hover:text-matcha transition-colors">
                  {cultivar.name}
                </h3>
                <p className="text-sm text-text-secondary">{cultivar.nameJapanese}</p>
              </div>
            </div>

            <p className="text-text-primary mb-4">
              {cultivar.description}
            </p>

            {/* Tags - FIXED SPACING */}
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-xs px-3 py-1 rounded-full ${tier.color} font-medium`}>
                {tier.label}
              </span>
              <span className={`text-xs px-3 py-1 font-medium ${getRarityColor()}`}>
                {cultivar.rarity.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </span>
              {cultivar.bestFor.slice(0, 2).map((use) => (
                <span key={use} className="text-xs px-3 py-1 bg-matcha-light text-matcha rounded-full">
                  {use}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Flavor Mini Chart */}
          <div className="ml-6 flex-shrink-0">
            <div className="bg-gray-50 rounded-lg p-4 w-48">
              <p className="text-xs font-semibold text-matcha-dark mb-3">Flavor Profile</p>
              <div className="space-y-2">
                {Object.entries(cultivar.flavorProfile).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between text-xs">
                    <span className="text-text-secondary capitalize w-20">{key}</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded ${
                            i < value ? 'bg-matcha' : 'bg-gray-200'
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

        {/* Learn More Arrow */}
        <div className="mt-4 pt-4 border-t border-gray-100 text-matcha text-sm font-medium group-hover:underline flex items-center">
          View Full Details →
        </div>
      </div>
    </Link>
  );
}
