export const BADGES = {
  seedling: {
    id: 'seedling',
    name: 'Seedling',
    description: 'Joined Matchabase',
    icon: '🌱',
    requirement: 'Create account',
  },
  first_review: {
    id: 'first_review',
    name: 'First Review',
    description: 'Wrote your first review',
    icon: '✍️',
    requirement: '1 review',
  },
  reviewer: {
    id: 'reviewer',
    name: 'Reviewer',
    description: 'Active community reviewer',
    icon: '⭐',
    requirement: '10 reviews',
  },
  prolific_reviewer: {
    id: 'prolific_reviewer',
    name: 'Prolific Reviewer',
    description: 'Matcha review expert',
    icon: '🏆',
    requirement: '50 reviews',
  },
  contributor: {
    id: 'contributor',
    name: 'Contributor',
    description: 'Added first matcha to database',
    icon: '➕',
    requirement: '1 matcha added',
  },
  curator: {
    id: 'curator',
    name: 'Curator',
    description: 'Database builder',
    icon: '📚',
    requirement: '10 matchas added',
  },
  helpful: {
    id: 'helpful',
    name: 'Helpful',
    description: 'Community helpful contributor',
    icon: '👍',
    requirement: '50 helpful votes',
  },
  community_hero: {
    id: 'community_hero',
    name: 'Community Hero',
    description: 'Legendary contributor',
    icon: '🎖️',
    requirement: '500 helpful votes',
  },
} as const;

export type BadgeId = keyof typeof BADGES;
