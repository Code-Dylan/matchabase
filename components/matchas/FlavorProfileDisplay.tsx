interface FlavorProfileDisplayProps {
  avgUmami: number;
  avgSweetness: number;
  avgVegetal: number;
  avgCreaminess: number;
  avgAstringency: number;
  avgBitterness: number;
  reviewCount: number;
}

export function FlavorProfileDisplay({
  avgUmami,
  avgSweetness,
  avgVegetal,
  avgCreaminess,
  avgAstringency,
  avgBitterness,
  reviewCount
}: FlavorProfileDisplayProps) {
  const FlavorBar = ({ label, value }: { label: string; value: number }) => {
    const percentage = (value / 5) * 100;
    
    return (
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-matcha-dark">{label}</span>
          <span className="text-sm font-bold text-matcha">{value.toFixed(1)}/5</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-matcha to-green-600 transition-all duration-300 rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold text-matcha-dark mb-4">
        Flavor Profile
      </h3>

      <div className="space-y-3">
        <FlavorBar label="Umami" value={avgUmami} />
        <FlavorBar label="Sweetness" value={avgSweetness} />
        <FlavorBar label="Vegetal" value={avgVegetal} />
        <FlavorBar label="Creaminess" value={avgCreaminess} />
        <FlavorBar label="Astringency" value={avgAstringency} />
        <FlavorBar label="Bitterness" value={avgBitterness} />
      </div>

      <p className="text-sm text-text-secondary text-center mt-4">
        Average ratings from {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
      </p>
    </div>
  );
}
