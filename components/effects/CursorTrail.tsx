'use client';

import { useEffect } from 'react';

export function CursorTrail() {
  useEffect(() => {
    console.log('CursorTrail mounted – attaching events');

    if (document.getElementById('cursor-trail-layer')) return;

    const layer = document.createElement('div');
    layer.id = 'cursor-trail-layer';
    layer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 9999;
    `;
    document.body.appendChild(layer);

    let lastTime = 0;
    const interval = 30;

    function createTrail(x: number, y: number) {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.left = `${x - 60}px`;
      trail.style.top = `${y - 60}px`;
      trail.style.width = '120px';
      trail.style.height = '120px';
      trail.style.position = 'fixed';
      trail.style.borderRadius = '50%';
      trail.style.background = 'radial-gradient(circle, rgba(80, 200, 120, 0.6) 0%, rgba(80, 200, 120, 0.2) 40%, rgba(80, 200, 120, 0) 70%)';
      trail.style.pointerEvents = 'none';
      trail.style.filter = 'blur(12px)';
      trail.style.animation = 'cursorFade 2.5s ease-out forwards';
      trail.style.zIndex = '9999';
      layer.appendChild(trail);
      setTimeout(() => trail.remove(), 2500);
    }

    function handleMouseMove(e: MouseEvent) {
      const now = Date.now();
      if (now - lastTime > interval) {
        createTrail(e.clientX, e.clientY);
        lastTime = now;
      }
    }

    function handleTouchMove(e: TouchEvent) {
      const touch = e.touches[0];
      if (touch) {
        const now = Date.now();
        if (now - lastTime > interval) {
          createTrail(touch.clientX, touch.clientY);
          lastTime = now;
        }
      }
    }

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('touchmove', handleTouchMove, { passive: true });

    console.log('CursorTrail events attached');

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
      layer.remove();
    };
  }, []);

  return null;
}