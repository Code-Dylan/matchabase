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
    if (rating >= 4.5) return 'text-[#526B43]';
    if (rating >= 3.5) return 'text-[#82936D]';
    if (rating >= 2.5) return 'text-[#D5A3A5]';
    if (rating >= 1.5) return 'text-[#B98589]';
    return 'text-[#29362B]';
  };

  const percentage = (avgFineness / 5) * 100;

  return (
    <div>
      <h3 className="text-xl font-serif text-[#17271C] mb-4">
        Powder Quality
      </h3>

      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-4xl font-serif text-[#17271C] mb-1">
            {avgFineness.toFixed(1)}/5
          </div>
          <div className={`text-lg font-semibold ${getColor(avgFineness)}`}>
            {getFinenesslabel(avgFineness)}
          </div>
        </div>
      </div>

      {/* ✅ Fixed bar colors */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-[#77766E] mb-2">
          <span>Texture / Fineness</span>
          <span>{percentage.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-[#E9E1D5] rounded-full h-3 overflow-hidden border border-[#D9D2C6]">
          <div
            className="h-full bg-[#526B43] transition-all duration-300 rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <p className="text-sm text-[#77766E] text-center">
        Based on {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
      </p>
    </div>
  );
}
