export function FloralBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-20">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="floral-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            {/* Elegant floral motif */}
            <g transform="translate(30, 30)" opacity="0.15">
              <circle cx="0" cy="0" r="4" fill="#7FB069" />
              <circle cx="0" cy="-8" r="2.5" fill="#7FB069" />
              <circle cx="5.7" cy="-5.7" r="2.5" fill="#7FB069" />
              <circle cx="8" cy="0" r="2.5" fill="#7FB069" />
              <circle cx="5.7" cy="5.7" r="2.5" fill="#7FB069" />
              <circle cx="0" cy="8" r="2.5" fill="#7FB069" />
              <circle cx="-5.7" cy="5.7" r="2.5" fill="#7FB069" />
              <circle cx="-8" cy="0" r="2.5" fill="#7FB069" />
              <circle cx="-5.7" cy="-5.7" r="2.5" fill="#7FB069" />
            </g>
          </pattern>
          <radialGradient id="floral-fade" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="35%" stopColor="white" stopOpacity="0.8" />
            <stop offset="70%" stopColor="white" stopOpacity="0.3" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#floral-pattern)" />
        <rect width="100%" height="100%" fill="url(#floral-fade)" />
      </svg>
    </div>
  );
}