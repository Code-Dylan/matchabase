'use client';

import { ReactNode } from 'react';

/**
 * RootedBotanical
 * ---------------
 * Wraps a component (e.g. the search bar) in a STRICTLY contained,
 * drifting-proof botanical animation layer:
 *
 *  - The wrapper is `relative` + `overflow-hidden`, so nothing can ever
 *    escape or "drift down the page".
 *  - Every leaf is absolutely positioned with percentage coordinates and
 *    animated ONLY via keyframes whose first and last frames are identical
 *    (0% === 100%), which makes cumulative drift impossible.
 *  - Leaves live at z-0; children render above them at z-20.
 */

interface LeafSpec {
  left: string;
  top: string;
  size: number;      // px
  duration: number;  // s
  delay: number;     // s
  rotation: number;  // deg (base tilt)
  opacity: number;
}

const SEARCH_LEAVES: LeafSpec[] = [
  { left: '6%',  top: '18%', size: 14, duration: 7,  delay: 0,    rotation: -20, opacity: 0.35 },
  { left: '22%', top: '62%', size: 11, duration: 9,  delay: 1.2,  rotation: 35,  opacity: 0.28 },
  { left: '41%', top: '24%', size: 16, duration: 8,  delay: 0.6,  rotation: -45, opacity: 0.30 },
  { left: '58%', top: '68%', size: 12, duration: 10, delay: 2.1,  rotation: 15,  opacity: 0.25 },
  { left: '74%', top: '30%', size: 15, duration: 7.5, delay: 0.9, rotation: -60, opacity: 0.32 },
  { left: '90%', top: '58%', size: 10, duration: 9.5, delay: 1.7, rotation: 40,  opacity: 0.26 },
];

const CARD_LEAVES: LeafSpec[] = [
  { left: '10%', top: '20%', size: 18, duration: 8,  delay: 0,    rotation: -25, opacity: 0.45 },
  { left: '30%', top: '70%', size: 14, duration: 10, delay: 0.8,  rotation: 40,  opacity: 0.38 },
  { left: '52%', top: '28%', size: 20, duration: 9,  delay: 0.3,  rotation: -50, opacity: 0.42 },
  { left: '70%', top: '64%', size: 15, duration: 11, delay: 1.4,  rotation: 20,  opacity: 0.35 },
  { left: '88%', top: '34%', size: 17, duration: 8.5, delay: 0.6, rotation: -35, opacity: 0.40 },
];

function Leaf({ spec }: { spec: LeafSpec }) {
  return (
    <span
      className="botanical-leaf"
      style={{
        left: spec.left,
        top: spec.top,
        width: `${spec.size}px`,
        height: `${spec.size}px`,
        opacity: spec.opacity,
        ['--leaf-rotation' as any]: `${spec.rotation}deg`,
        ['--leaf-opacity' as any]: `${spec.opacity}`,
        animationDuration: `${spec.duration}s`,
        animationDelay: `${spec.delay}s`,
      }}
      aria-hidden
    >
      {/* Simple, elegant single leaf — no stem, no branches */}
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full block">
        <path d="M12 2C7 6 4 10.5 4 15a8 8 0 0 0 16 0c0-4.5-3-9-8-13Zm0 3.4c2.2 2.6 3.6 5 4 7.1-.9-1.4-2.3-2.6-4-3.5-1.7.9-3.1 2.1-4 3.5.4-2.1 1.8-4.5 4-7.1Z" />
      </svg>
    </span>
  );
}

export function RootedBotanical({
  variant = 'search',
  active = true,
  children,
}: {
  variant?: 'search' | 'card';
  active?: boolean;
  children?: ReactNode;
}) {
  const leaves = variant === 'card' ? CARD_LEAVES : SEARCH_LEAVES;

  return (
    <div
      className={[
        'relative w-full overflow-hidden isolate',
        variant === 'card' ? 'group-botanical' : '',
      ].join(' ')}
    >
      {/* Contained animation layer — clipped by the wrapper, never drifts out */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        {active && leaves.map((leaf, i) => <Leaf key={i} spec={leaf} />)}
      </div>

      {/* Content always sits above the leaves */}
      <div className="relative z-20">{children}</div>
    </div>
  );
}

export default RootedBotanical;
import { useEffect, useRef } from 'react';

interface RootedBotanicalProps {
  children: React.ReactNode;
  variant: 'search' | 'card';
  className?: string;
}

export function RootedBotanical({ children, variant, className = '' }: RootedBotanicalProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Measure the SVG paths on mount and calculate their lengths
    const svg = containerRef.current?.querySelector('.botanical-svg');
    if (!svg) return;

    svg.querySelectorAll('.stem').forEach((stem) => {
      try {
        const length = (stem as SVGPathElement).getTotalLength();
        (stem as SVGElement).style.setProperty('--length', length.toString());
      } catch (e) {
        // Fallback if getTotalLength is not supported
      }
    });
  }, []);

  // The massive, organic sprawling SVG for the Search Bar
  const SearchSVG = () => (
    <svg className="botanical-svg" viewBox="0 0 760 440" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      <path className="stem main" d="M220 140 C205 119 208 95 190 73 C178 56 160 49 151 29" />
      <path className="stem main" d="M325 140 C312 119 321 103 311 82 C302 62 285 51 282 28" />
      <path className="stem main" d="M440 140 C452 119 442 99 458 79 C472 62 490 54 500 32" />
      <path className="stem main" d="M545 140 C560 122 553 103 572 86 C588 71 605 68 618 48" />
      <path className="stem branch" d="M190 73 C213 72 226 61 235 43" />
      <path className="stem branch" d="M311 82 C291 79 276 69 267 51" />
      <path className="stem branch" d="M458 79 C438 75 427 61 421 43" />
      <path className="stem branch" d="M572 86 C550 82 538 69 533 53" />
      <path className="stem main" d="M165 174 C140 165 122 173 105 156 C88 139 87 118 68 108" />
      <path className="stem main" d="M165 235 C139 226 121 237 104 223 C86 208 80 187 57 181" />
      <path className="stem main" d="M165 278 C144 278 130 293 112 296 C91 299 78 286 61 279" />
      <path className="stem branch" d="M105 156 C112 136 107 119 93 107" />
      <path className="stem branch" d="M104 223 C121 207 128 191 122 173" />
      <path className="stem branch" d="M112 296 C114 314 104 329 89 338" />
      <path className="stem main" d="M595 174 C619 160 638 168 654 151 C671 134 672 113 692 103" />
      <path className="stem main" d="M595 231 C620 221 640 231 657 216 C674 201 682 184 703 176" />
      <path className="stem main" d="M595 278 C617 278 634 292 653 294 C673 296 685 283 702 275" />
      <path className="stem branch" d="M654 151 C646 132 651 115 666 103" />
      <path className="stem branch" d="M657 216 C641 201 634 187 640 169" />
      <path className="stem branch" d="M653 294 C650 311 661 327 676 336" />
      <path className="stem main" d="M220 300 C204 319 211 337 192 355 C178 368 160 374 150 395" />
      <path className="stem main" d="M330 300 C317 319 327 338 314 357 C302 376 287 380 281 406" />
      <path className="stem main" d="M445 300 C458 320 449 338 465 357 C480 376 496 380 502 404" />
      <path className="stem main" d="M545 300 C560 320 555 338 574 356 C590 370 607 376 618 397" />
      <path className="stem branch" d="M192 355 C212 355 226 366 235 383" />
      <path className="stem branch" d="M314 357 C294 358 281 373 275 390" />
      <path className="stem branch" d="M465 357 C446 356 434 371 428 389" />
      <path className="stem branch" d="M574 356 C554 355 541 369 536 387" />

      <g>
        <path className="leaf l1" d="M151 29 Q137 7 124 15 Q128 34 151 29Z"/><path className="vein" d="M151 29 Q136 21 124 15"/>
        <path className="leaf light l2" d="M235 43 Q244 19 262 23 Q260 41 235 43Z"/><path className="vein" d="M235 43 Q251 31 262 23"/>
        <path className="leaf l3" d="M282 28 Q267 8 252 14 Q259 33 282 28Z"/><path className="vein" d="M282 28 Q267 20 252 14"/>
        <path className="leaf light l4" d="M421 43 Q409 21 391 27 Q397 45 421 43Z"/><path className="vein" d="M421 43 Q404 33 391 27"/>
        <path className="leaf l5" d="M500 32 Q511 9 529 17 Q525 36 500 32Z"/><path className="vein" d="M500 32 Q517 25 529 17"/>
        <path className="leaf light l6" d="M618 48 Q631 26 648 35 Q641 54 618 48Z"/><path className="vein" d="M618 48 Q637 43 648 35"/>
        <path className="leaf l7" d="M68 108 Q43 98 43 119 Q57 133 68 108Z"/><path className="vein" d="M68 108 Q52 116 43 119"/>
        <path className="leaf light l8" d="M93 107 Q84 83 65 89 Q70 108 93 107Z"/><path className="vein" d="M93 107 Q77 94 65 89"/>
        <path className="leaf l9" d="M57 181 Q33 164 28 185 Q42 200 57 181Z"/><path className="vein" d="M57 181 Q39 185 28 185"/>
        <path className="leaf light l10" d="M122 173 Q127 150 145 151 Q146 172 122 173Z"/><path className="vein" d="M122 173 Q137 159 145 151"/>
        <path className="leaf l11" d="M61 279 Q38 264 33 285 Q47 299 61 279Z"/><path className="vein" d="M61 279 Q43 282 33 285"/>
        <path className="leaf light l12" d="M89 338 Q68 349 73 367 Q92 359 89 338Z"/><path className="vein" d="M89 338 Q79 353 73 367"/>
        <path className="leaf l1" d="M692 103 Q716 92 718 113 Q704 127 692 103Z"/><path className="vein" d="M692 103 Q709 111 718 113"/>
        <path className="leaf light l2" d="M666 103 Q675 79 694 85 Q689 105 666 103Z"/><path className="vein" d="M666 103 Q682 90 694 85"/>
        <path className="leaf l3" d="M703 176 Q728 159 733 180 Q719 195 703 176Z"/><path className="vein" d="M703 176 Q721 180 733 180"/>
        <path className="leaf light l4" d="M640 169 Q635 146 617 147 Q616 168 640 169Z"/><path className="vein" d="M640 169 Q625 155 617 147"/>
        <path className="leaf l5" d="M702 275 Q725 260 730 281 Q716 295 702 275Z"/><path className="vein" d="M702 275 Q720 278 730 281"/>
        <path className="leaf light l6" d="M676 336 Q697 347 692 365 Q673 357 676 336Z"/><path className="vein" d="M676 336 Q686 351 692 365"/>
        <path className="leaf l7" d="M150 395 Q127 406 132 425 Q151 415 150 395Z"/><path className="vein" d="M150 395 Q139 414 132 425"/>
        <path className="leaf light l8" d="M235 383 Q247 361 264 370 Q260 390 235 383Z"/><path className="vein" d="M235 383 Q251 378 264 370"/>
        <path className="leaf l9" d="M281 406 Q263 424 278 438 Q294 426 281 406Z"/><path className="vein" d="M281 406 Q277 424 278 438"/>
        <path className="leaf light l10" d="M428 389 Q414 368 398 379 Q405 398 428 389Z"/><path className="vein" d="M428 389 Q412 387 398 379"/>
        <path className="leaf l11" d="M502 404 Q515 382 532 392 Q526 411 502 404Z"/><path className="vein" d="M502 404 Q518 401 532 392"/>
        <path className="leaf light l12" d="M618 397 Q641 409 635 428 Q616 418 618 397Z"/><path className="vein" d="M618 397 Q629 416 635 428"/>
      </g>

      <path className="floating f1" d="M92 48 Q78 36 74 51 Q82 63 92 48Z"/>
      <path className="floating f2" d="M672 55 Q687 42 691 57 Q682 68 672 55Z"/>
      <path className="floating f3" d="M350 30 Q338 18 334 31 Q341 43 350 30Z"/>
    </svg>
  );

  // The much more subtle, shorter SVG for the Matcha Cards
  const CardSVG = () => (
    <svg className="botanical-svg" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      {/* Subtle vine growing up the left side */}
      <path className="stem main" d="M0 380 C20 340 10 280 30 240 C45 210 35 170 50 130" />
      <path className="stem branch" d="M30 240 C50 230 60 210 55 190" />
      <path className="stem branch" d="M15 310 C30 300 45 305 50 320" />
      
      {/* Subtle vine growing down the right side */}
      <path className="stem main" d="M300 20 C280 60 290 120 270 160 C255 190 265 230 250 270" />
      <path className="stem branch" d="M270 160 C250 170 240 190 245 210" />

      {/* Fewer leaves, smaller scale */}
      <g>
        <path className="leaf l1" d="M50 130 Q65 110 80 120 Q70 140 50 130Z"/>
        <path className="vein" d="M50 130 Q65 125 80 120"/>
        
        <path className="leaf light l2" d="M55 190 Q75 185 80 200 Q65 215 55 190Z"/>
        <path className="vein" d="M55 190 Q70 195 80 200"/>
        
        <path className="leaf l3" d="M50 320 Q35 335 45 350 Q60 340 50 320Z"/>
        
        <path className="leaf light l1" d="M250 270 Q230 285 240 300 Q255 290 250 270Z"/>
        <path className="vein" d="M250 270 Q240 285 240 300"/>
        
        <path className="leaf l2" d="M245 210 Q225 200 220 215 Q235 230 245 210Z"/>
      </g>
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
