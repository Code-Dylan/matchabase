export function FloralBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="washi-fiber">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" result="noise" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1.4 0"
              in="noise"
              result="softNoise"
            />
            <feBlend mode="multiply" in="SourceGraphic" in2="softNoise" />
          </filter>
        </defs>
        {/* Warm, natural paper color */}
        <rect width="100%" height="100%" fill="#f5efe6" filter="url(#washi-fiber)" />
      </svg>
    </div>
  );
}