export function BotanicalVine({ className = '' }: { className?: string }) {
  return (
    <svg 
      className={`corner-vine ${className}`} 
      viewBox="0 0 50 50" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Main stem */}
      <path 
        d="M0,0 C15,10 20,25 35,45" 
        stroke="currentColor" 
        strokeWidth="1" 
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path 
        d="M10,8 C15,5 20,10 15,15 C10,12 8,10 10,8 Z" 
        fill="currentColor" 
        opacity="0.6"
      />
      <path 
        d="M18,20 C25,18 28,25 22,28 C18,25 16,22 18,20 Z" 
        fill="currentColor" 
        opacity="0.6"
      />
      <path 
        d="M26,35 C33,33 36,40 30,43 C26,40 24,37 26,35 Z" 
        fill="currentColor" 
        opacity="0.6"
      />
    </svg>
  );
}
