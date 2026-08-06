export function DottedBackground() {
  return (
    <div className="absolute inset-0 opacity-40 pointer-events-none">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dot-pattern-elegant" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="#7FB069" opacity="0.25" />
            <circle cx="20" cy="20" r="0.6" fill="#7FB069" opacity="0.12" />
            <circle cx="38" cy="38" r="0.4" fill="#7FB069" opacity="0.08" />
          </pattern>
          <radialGradient id="dot-fade-elegant" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="35%" stopColor="white" stopOpacity="0.8" />
            <stop offset="70%" stopColor="white" stopOpacity="0.3" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#dot-pattern-elegant)" />
        <rect width="100%" height="100%" fill="url(#dot-fade-elegant)" />
      </svg>
    </div>
  );
}