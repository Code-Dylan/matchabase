'use client';

import { useEffect, useRef } from 'react';

export function CursorTrail() {
  const trailsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const layer = document.createElement('div');
    layer.id = 'cursor-trail-layer';
    layer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    `;
    document.body.appendChild(layer);

    let lastTime = 0;

    function createTrail(x: number, y: number) {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.left = `${x - 75}px`;
      trail.style.top = `${y - 75}px`;
      layer.appendChild(trail);
      setTimeout(() => trail.remove(), 3000);
    }

    function handleMove(x: number, y: number) {
      const now = Date.now();
      if (now - lastTime > 50) {
        createTrail(x, y);
        lastTime = now;
      }
    }

    // Mouse events
    function onMouseMove(e: MouseEvent) {
      handleMove(e.clientX, e.clientY);
    }

    function onMouseClick(e: MouseEvent) {
      createTrail(e.clientX, e.clientY);
    }

    // Touch events (for phone)
    function onTouchMove(e: TouchEvent) {
      const touch = e.touches[0];
      if (touch) {
        handleMove(touch.clientX, touch.clientY);
      }
    }

    function onTouchStart(e: TouchEvent) {
      const touch = e.touches[0];
      if (touch) {
        createTrail(touch.clientX, touch.clientY);
      }
    }

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('click', onMouseClick);
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchstart', onTouchStart, { passive: true });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('click', onMouseClick);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchstart', onTouchStart);
      layer.remove();
    };
  }, []);

  return null;
}