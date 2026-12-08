'use client';

import { useEffect, useRef } from 'react';

export function RootedBotanical({ children, variant, className = '' }: { children: React.ReactNode, variant: 'search' | 'card', className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Measure the SVG paths on mount and calculate their lengths
    const svg = containerRef.current?.querySelector('.botanical-svg');
    if (!svg) return;

    svg.querySelectorAll('.stem').forEach((stem) => {
      try {
        const length = (stem as SVGPathElement).getTotalLength();
        (stem as SVGElement).style.setProperty('--length', length.toString());
      } catch (e) {}
    });
  }, []);

  // For the Search Bar: Stems start at y=0 (top border) and y=200 (bottom border) and grow outwards
  const SearchSVG = () => (
    <svg className="botanical-svg" viewBox="0 0 800 200" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top Edge Growth */}
      <path className="stem main" d="M 200 0 C 190 -30 210 -50 180 -80" />
      <path className="stem branch" d="M 195 -40 C 170 -50 160 -70 150 -90" />
      <path className="leaf l1" d="M 180 -80 Q 160 -90 150 -70 Q 170 -60 180 -80 Z" />
      
      <path className="stem main" d="M 500 0 C 510 -30 490 -50 520 -80" />
      <path className="stem branch" d="M 505 -40 C 530 -50 540 -70 550 -90" />
      <path className="leaf light l2" d="M 520 -80 Q 540 -90 550 -70 Q 530 -60 520 -80 Z" />

      {/* Bottom Edge Growth */}
      <path className="stem main" d="M 300 200 C 290 230 310 250 280 280" />
      <path className="stem branch" d="M 295 240 C 270 250 260 270 250 290" />
      <path className="leaf l3" d="M 280 280 Q 260 290 250 270 Q 270 260 280 280 Z" />

      <path className="stem main" d="M 600 200 C 610 230 590 250 620 280" />
      <path className="stem branch" d="M 605 240 C 630 250 640 270 650 290" />
      <path className="leaf light l4" d="M 620 280 Q 640 290 650 270 Q 630 260 620 280 Z" />
    </svg>
  );

  // For the Cards: Stems start at x=0 (left border) and x=300 (right border) and grow outwards
  const CardSVG = () => (
    <svg className="botanical-svg" viewBox="0 0 300 400" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left Edge Growth */}
      <path className="stem main" d="M 0 250 C -20 230 -20 200 -40 180" />
      <path className="stem branch" d="M -10 215 C -30 210 -40 190 -50 170" />
      <path className="leaf l1" d="M -40 180 Q -50 160 -30 150 Q -20 170 -40 180 Z" />
      
      <path className="stem main" d="M 0 320 C -15 335 -15 355 -30 370" />
      <path className="leaf light l2" d="M -30 370 Q -40 390 -20 400 Q -10 380 -30 370 Z" />

      {/* Right Edge Growth */}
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
