'use client';

import { useEffect } from 'react';

export function CursorTrail() {
  useEffect(() => {
    // Create dedicated background layer for cursor trails
    const backgroundLayer = document.createElement('div');
    backgroundLayer.id = 'cursor-trail-layer';
    backgroundLayer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    `;
    document.body.insertBefore(backgroundLayer, document.body.firstChild);

    let lastTrailTime = 0;
    const trailInterval = 50; // Create trail every 50ms

    function createTrail(x: number, y: number) {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.left = `${x - 75}px`; // Center the 150px circle
      trail.style.top = `${y - 75}px`;
      backgroundLayer.appendChild(trail);

      // Remove trail after animation completes
      setTimeout(() => {
        trail.remove();
      }, 3000);
    }

    function handleMouseMove(e: MouseEvent) {
      const currentTime = Date.now();
      
      // Throttle trail creation
      if (currentTime - lastTrailTime > trailInterval) {
        createTrail(e.clientX, e.clientY);
        lastTrailTime = currentTime;
      }
    }

    function handleClick(e: MouseEvent) {
      // Create instant trail on click
      createTrail(e.clientX, e.clientY);
    }

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleClick);

    // Cleanup
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
      backgroundLayer.remove();
    };
  }, []);

  return null; // This component doesn't render anything
}
