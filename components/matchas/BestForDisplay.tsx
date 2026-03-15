interface BestForItem {
  category: string;
  count: number;
  percentage: number;
}

interface BestForDisplayProps {
  bestForData: BestForItem[];
  reviewCount: number;
}

export function BestForDisplay({ bestForData, reviewCount }: BestForDisplayProps) {
  const getMedal = (index: number): string => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return '•';
  };

  // Show top 3 only
  const topThree = bestForData.slice(0, 3);

  if (topThree.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold text-matcha-dark mb-4">
        Best For
      </h3>

      <div className="space-y-3">
        {topThree.map((item, index) => (
          <div key={item.category} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{getMedal(index)}</span>
              <div>
                <div className="font-semibold text-matcha-dark">
                  {item.category}
                </div>
                <div className="text-sm text-text-secondary">
                  {item.count} {item.count === 1 ? 'reviewer' : 'reviewers'}
                </div>
              </div>
            </div>
            <div className="text-2xl font-bold text-matcha">
              {item.percentage.toFixed(0)}%
            </div>
          </div>
        ))}
      </div>

      <p className="text-sm text-text-secondary text-center mt-6">
        Based on reviewer recommendations
      </p>
    </div>
  );
}
