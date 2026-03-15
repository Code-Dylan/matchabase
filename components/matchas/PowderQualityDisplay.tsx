interface PowderQualityDisplayProps {
  avgFineness: number;
  reviewCount: number;
}

export function PowderQualityDisplay({ avgFineness, reviewCount }: PowderQualityDisplayProps) {
  const getFinenesslabel = (rating: number): string => {
    if (rating >= 4.5) return 'Exceptionally Fine';
    if (rating >= 3.5) return 'Very Fine';
    if (rating >= 2.5) return 'Fine';
    if (rating >= 1.5) return 'Somewhat Coarse';
    return 'Coarse';
  };

  const getColor = (rating: number): string => {
    if (rating >= 4.5) return 'text-green-600';
    if (rating >= 3.5) return 'text-matcha';
    if (rating >= 2.5) return 'text-yellow-600';
    if (rating >= 1.5) return 'text-orange-600';
    return 'text-red-600';
  };

  const percentage = (avgFineness / 5) * 100;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold text-matcha-dark mb-4">
        Powder Quality
      </h3>

      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-4xl font-bold text-matcha-dark mb-1">
            {avgFineness.toFixed(1)}/5
          </div>
          <div className={`text-lg font-semibold ${getColor(avgFineness)}`}>
            {getFinenesslabel(avgFineness)}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-text-secondary mb-2">
          <span>Texture / Fineness</span>
          <span>{percentage.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-matcha to-green-600 transition-all duration-300 rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <p className="text-sm text-text-secondary text-center">
        Based on {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
      </p>
    </div>
  );
}
