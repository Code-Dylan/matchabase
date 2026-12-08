interface ColorProfileDisplayProps {
  avgDryPowder: number;
  avgWhisked: number;
  avgLatte: number;
  reviewCount: number;
}

export function ColorProfileDisplay({
  avgDryPowder,
  avgWhisked,
  avgLatte,
  reviewCount
}: ColorProfileDisplayProps) {
  const ColorBar = ({ label, value, description }: { label: string; value: number; description: string }) => {
    const percentage = (value / 5) * 100;
    
    return (
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <div>
            <span className="text-sm font-medium text-[#17271C]">{label}</span>
            <span className="text-xs text-[#77766E] block">{description}</span>
          </div>
          <span className="text-sm font-bold text-[#526B43]">{value.toFixed(1)}/5</span>
        </div>
        {/* ✅ Matched colors and borders to the Flavor Profile bars */}
        <div className="w-full bg-[#E9E1D5] rounded-full h-2 overflow-hidden border border-[#D9D2C6]">
          <div
            className="h-full bg-[#526B43] transition-all duration-300 rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div>
      <h3 className="text-xl font-serif text-[#17271C] mb-4">
        Color Profile
      </h3>

      <div className="space-y-3">
        <ColorBar label="Dry Powder" value={avgDryPowder} description="Vibrancy of powder" />
        <ColorBar label="Whisked" value={avgWhisked} description="After whisking with water" />
        <ColorBar label="Latte" value={avgLatte} description="Mixed with milk" />
      </div>

      <p className="text-sm text-[#77766E] text-center mt-4">
        Average ratings from {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
      </p>
    </div>
  );
}
