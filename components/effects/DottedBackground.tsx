export function DottedBackground() {
  return (
    <div className="absolute inset-0 opacity-50 pointer-events-none">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Define the dot pattern */}
          <pattern id="dot-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#7FB069" opacity="0.6" />
          </pattern>
          
          {/* Radial gradient mask for fade effect */}
          <radialGradient id="dot-fade" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="40%" stopColor="white" stopOpacity="0.7" />
            <stop offset="70%" stopColor="white" stopOpacity="0.3" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Apply pattern with radial fade */}
        <rect width="100%" height="100%" fill="url(#dot-pattern)" />
        <rect width="100%" height="100%" fill="url(#dot-fade)" />
      </svg>
    </div>
  );
}
