'use client';

import { useEffect, useRef } from 'react';

export function RootedBotanical({ children, variant, className = '' }: { children: React.ReactNode, variant: 'search' | 'card', className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const svg = containerRef.current?.querySelector('.botanical-svg');
    if (!svg) return;

    svg.querySelectorAll('.stem').forEach((stem) => {
      try {
        const length = (stem as SVGPathElement).getTotalLength();
        (stem as SVGElement).style.setProperty('--length', length.toString());
      } catch (e) {}
    });
  }, []);

  // Expanded Search Bar SVG with 10 leaves
  const SearchSVG = () => (
    <svg className="botanical-svg" viewBox="0 0 800 200" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top Edge */}
      <path className="stem main" d="M 120 0 C 110 -20 120 -40 100 -60" />
      <path className="stem branch" d="M 115 -30 C 95 -40 90 -55 80 -70" />
      <path className="leaf l1" d="M 100 -60 Q 80 -70 70 -50 Q 90 -40 100 -60 Z" />

      <path className="stem main" d="M 280 0 C 290 -30 270 -50 300 -80" />
      <path className="stem branch" d="M 285 -40 C 310 -50 320 -70 330 -90" />
      <path className="leaf light l2" d="M 300 -80 Q 320 -90 330 -70 Q 310 -60 300 -80 Z" />

      <path className="stem main" d="M 520 0 C 510 -30 530 -50 500 -80" />
      <path className="stem branch" d="M 515 -40 C 490 -50 480 -70 470 -90" />
      <path className="leaf l3" d="M 500 -80 Q 480 -90 470 -70 Q 490 -60 500 -80 Z" />

      <path className="stem main" d="M 680 0 C 690 -20 680 -40 700 -60" />
      <path className="stem branch" d="M 685 -30 C 705 -40 710 -55 720 -70" />
      <path className="leaf light l4" d="M 700 -60 Q 720 -70 730 -50 Q 710 -40 700 -60 Z" />

      {/* Bottom Edge */}
      <path className="stem main" d="M 150 200 C 140 220 150 240 130 260" />
      <path className="stem branch" d="M 145 230 C 125 240 120 255 110 270" />
      <path className="leaf l5" d="M 130 260 Q 110 270 100 250 Q 120 240 130 260 Z" />

      <path className="stem main" d="M 350 200 C 360 230 340 250 370 280" />
      <path className="stem branch" d="M 355 240 C 380 250 390 270 400 290" />
      <path className="leaf light l6" d="M 370 280 Q 390 290 400 270 Q 380 260 370 280 Z" />

      <path className="stem main" d="M 550 200 C 540 220 550 240 530 260" />
      <path className="stem branch" d="M 545 230 C 525 240 520 255 510 270" />
      <path className="leaf l7" d="M 530 260 Q 510 270 500 250 Q 520 240 530 260 Z" />

      <path className="stem main" d="M 700 200 C 710 220 700 240 720 260" />
      <path className="stem branch" d="M 705 230 C 725 240 730 255 740 270" />
      <path className="leaf light l8" d="M 720 260 Q 740 270 750 250 Q 730 240 720 260 Z" />
      
      {/* Extra little sprigs for fullness */}
      <path className="stem branch" d="M 400 0 C 400 -15 410 -25 420 -20" />
      <path className="leaf l9" d="M 420 -20 Q 430 -30 440 -20 Q 430 -10 420 -20 Z" />

      <path className="stem branch" d="M 200 200 C 200 215 190 225 180 220" />
      <path className="leaf l10" d="M 180 220 Q 170 230 160 220 Q 170 210 180 220 Z" />
    </svg>
  );

  // Card SVG remains as is (4 leaves)
  const CardSVG = () => (
    <svg className="botanical-svg" viewBox="0 0 300 400" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path className="stem main" d="M 0 250 C -20 230 -20 200 -40 180" />
      <path className="stem branch" d="M -10 215 C -30 210 -40 190 -50 170" />
      <path className="leaf l1" d="M -40 180 Q -50 160 -30 150 Q -20 170 -40 180 Z" />
      
      <path className="stem main" d="M 0 320 C -15 335 -15 355 -30 370" />
      <path className="leaf light l2" d="M -30 370 Q -40 390 -20 400 Q -10 380 -30 370 Z" />

      <path className="stem main" d="M 300 120 C 320 100 320 70 340 50" />
      <path className="stem branch" d="M 310 85 C 330 80 340 60 350 40" />
      <path className="leaf l3" d="M 340 50 Q 350 30 330 20 Q 320 40 340 50 Z" />
      
      <path className="stem main" d="M 300 200 C 315 215 315 235 330 250" />
      <path className="leaf light l4" d="M 330 250 Q 340 270 320 280 Q 310 260 330 250 Z" />
    </svg>
  );

  return (
    <div 
      ref={containerRef} 
      className={`botanical-stage ${variant === 'search' ? 'search-botanical' : 'card-botanical'} ${className}`}
    >
      {variant === 'search' ? <SearchSVG /> : <CardSVG />}
      <div className="relative z-20 w-full h-full">
        {children}
      </div>
    </div>
  );
}
