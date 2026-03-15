interface FlavorRatingSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  description?: string;
}

export function FlavorRatingSlider({
  label,
  value,
  onChange,
  description,
}: FlavorRatingSliderProps) {
  const labels = ['Very Low', 'Low', 'Medium', 'High', 'Very High'];

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <span className="font-medium text-text-primary">{label}</span>
          {description && (
            <span className="text-sm text-text-secondary ml-2">
              ({description})
            </span>
          )}
        </div>
        <span className="text-sm font-semibold text-matcha">
          {labels[value - 1]}
        </span>
      </div>
      <input
        type="range"
        min="1"
        max="5"
        step="1"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-matcha"
      />
      <div className="flex justify-between text-xs text-text-secondary mt-1">
        <span>1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
        <span>5</span>
      </div>
    </div>
  );
}
