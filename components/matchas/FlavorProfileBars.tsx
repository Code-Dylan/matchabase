interface FlavorProfileBarsProps {
  flavors: {
    umami: number;
    sweetness: number;
    vegetal: number;
    creaminess: number;
    astringency: number;
    bitterness: number;
  };
}

export function FlavorProfileBars({ flavors }: FlavorProfileBarsProps) {
  const flavorData = [
    { name: 'Umami', value: flavors.umami, color: 'bg-amber-500' },
    { name: 'Sweetness', value: flavors.sweetness, color: 'bg-pink-500' },
    { name: 'Vegetal', value: flavors.vegetal, color: 'bg-green-500' },
    { name: 'Creaminess', value: flavors.creaminess, color: 'bg-yellow-500' },
    { name: 'Astringency', value: flavors.astringency, color: 'bg-purple-500' },
    { name: 'Bitterness', value: flavors.bitterness, color: 'bg-gray-600' },
  ];

  return (
    <div className="space-y-4">
      {flavorData.map((flavor) => (
        <div key={flavor.name}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-text-primary">
              {flavor.name}
            </span>
            <span className="text-sm text-text-secondary">
              {flavor.value.toFixed(1)}/5.0
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full ${flavor.color} transition-all duration-500`}
              style={{ width: `${(flavor.value / 5) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
