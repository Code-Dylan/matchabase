export function FloralBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="washi-fiber">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1.2 0"
              in="noise"
              result="softNoise"
            />
            <feBlend mode="multiply" in="SourceGraphic" in2="softNoise" />
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="#faf5ed" filter="url(#washi-fiber)" />
      </svg>
    </div>
  );
}