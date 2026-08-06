'use client';

import { useEffect } from 'react';

export function CursorTrail() {
  useEffect(() => {
    console.log('CursorTrail mounted – attaching events');

    // Create the layer if it doesn't exist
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
      z-index: 0;
    `;
    document.body.appendChild(layer);

    let lastTime = 0;
    const interval = 50;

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
      if (now - lastTime > interval) {
        createTrail(x, y);
        lastTime = now;
      }
    }

    function onMouseMove(e: MouseEvent) {
      handleMove(e.clientX, e.clientY);
    }

    function onMouseClick(e: MouseEvent) {
      createTrail(e.clientX, e.clientY);
    }

    function onTouchMove(e: TouchEvent) {
      const touch = e.touches[0];
      if (touch) handleMove(touch.clientX, touch.clientY);
    }

    function onTouchStart(e: TouchEvent) {
      const touch = e.touches[0];
      if (touch) createTrail(touch.clientX, touch.clientY);
    }

    // Attach events
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('click', onMouseClick);
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchstart', onTouchStart, { passive: true });

    console.log('CursorTrail events attached');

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