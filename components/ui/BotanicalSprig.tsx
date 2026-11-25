export function BotanicalSprig({ className }: { className: string }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 115 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path className="stem" d="M108 105 Q83 72 13 12"/>
      <path className="leaf" d="M80 78 Q46 83 42 48 Q70 47 80 78Z"/>
      <path className="leaf" d="M65 61 Q65 29 36 25 Q35 51 65 61Z"/>
      <path className="leaf" d="M48 46 Q18 54 13 27 Q35 19 48 46Z"/>
      <path className="leaf" d="M29 29 Q29 8 9 7 Q5 26 29 29Z"/>
      <path className="leaf vein" d="M80 78 Q60 64 46 49"/>
      <path className="leaf vein" d="M65 61 L40 29"/>
      <path className="leaf vein" d="M48 46 L16 28"/>
    </svg>
  );
}
