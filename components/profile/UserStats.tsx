interface UserStatsProps {
  profile: {
    contribution_points: number;
    reviews_written: number;
    matchas_added: number;
    helpful_votes_received: number;
  };
}

export function UserStats({ profile }: UserStatsProps) {
  const stats = [
    {
      label: 'Contribution Points',
      value: profile.contribution_points.toLocaleString(),
      icon: '⭐',
    },
    {
      label: 'Reviews Written',
      value: profile.reviews_written.toLocaleString(),
      icon: '✍️',
    },
    {
      label: 'Matchas Added',
      value: profile.matchas_added.toLocaleString(),
      icon: '➕',
    },
    {
      label: 'Helpful Votes',
      value: profile.helpful_votes_received.toLocaleString(),
      icon: '👍',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <div className="text-3xl mb-2">{stat.icon}</div>
          <div className="text-2xl font-bold text-matcha-dark">
            {stat.value}
          </div>
          <div className="text-sm text-text-secondary">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
