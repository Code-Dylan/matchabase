'use client';

import { useEffect } from 'react';

export function CursorTrail() {
  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      console.log('Touch device – cursor trail disabled');
      return;
    }

    if (document.getElementById('cursor-trail-layer')) return;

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
    document.body.appendChild(backgroundLayer);

    let lastTrailTime = 0;
    const trailInterval = 50;

    function createTrail(x: number, y: number) {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.left = `${x - 75}px`;
      trail.style.top = `${y - 75}px`;
      backgroundLayer.appendChild(trail);
      setTimeout(() => trail.remove(), 3000);
    }

    function handleMouseMove(e: MouseEvent) {
      const now = Date.now();
      if (now - lastTrailTime > trailInterval) {
        createTrail(e.clientX, e.clientY);
        lastTrailTime = now;
      }
    }

    function handleClick(e: MouseEvent) {
      createTrail(e.clientX, e.clientY);
    }

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
      backgroundLayer.remove();
    };
  }, []);

  return null;
}