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
