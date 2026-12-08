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
          <span className="text-sm font-medium text-[#17271C]">{label}</span>
          <span className="text-sm font-bold text-[#526B43]">{value.toFixed(1)}/5</span>
        </div>
        {/* ✅ Fixed bar colors */}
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

      <p className="text-sm text-[#77766E] text-center mt-4">
        Average ratings from {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
      </p>
    </div>
  );
}
