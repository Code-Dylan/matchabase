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
            <span className="text-sm font-medium text-matcha-dark">{label}</span>
            <span className="text-xs text-text-secondary block">{description}</span>
          </div>
          <span className="text-sm font-bold text-matcha">{value.toFixed(1)}/5</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-400 via-green-500 to-green-600 transition-all duration-300 rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold text-matcha-dark mb-4">
        Color Profile
      </h3>

      <div className="space-y-3">
        <ColorBar 
          label="Dry Powder" 
          value={avgDryPowder}
          description="Vibrancy of powder"
        />
        <ColorBar 
          label="Whisked" 
          value={avgWhisked}
          description="After whisking with water"
        />
        <ColorBar 
          label="Latte" 
          value={avgLatte}
          description="Mixed with milk"
        />
      </div>

      <p className="text-sm text-text-secondary text-center mt-4">
        Average ratings from {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
      </p>
    </div>
  );
}
