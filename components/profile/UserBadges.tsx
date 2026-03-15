import { BADGES } from '@/lib/constants/badges';

interface UserBadgesProps {
  badges: string[];
}

export function UserBadges({ badges }: UserBadgesProps) {
  if (!badges || badges.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="text-lg font-semibold text-matcha-dark mb-4">
        Badges Earned
      </h3>
      <div className="flex flex-wrap gap-4">
        {badges.map((badgeId) => {
          const badge = BADGES[badgeId as keyof typeof BADGES];
          if (!badge) return null;

          return (
            <div
              key={badgeId}
              className="flex items-center space-x-3 bg-matcha-light px-4 py-3 rounded-lg"
              title={badge.requirement}
            >
              <span className="text-3xl">{badge.icon}</span>
              <div>
                <div className="font-semibold text-matcha-dark">
                  {badge.name}
                </div>
                <div className="text-xs text-text-secondary">
                  {badge.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
