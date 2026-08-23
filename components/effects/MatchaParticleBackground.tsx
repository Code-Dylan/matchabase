'use client';

import { useEffect, useRef } from 'react';

export function MatchaParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // ✅ Use `!` to assert that these are definitely not null
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d', { alpha: false })!;

    let W = 0,
      H = 0,
      DPR = 1;
    let particles: any[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let lastTime = performance.now();
    let animationFrame: number;

    const CONFIG = {
      spacing: 14,
      jitter: 3,
      interactionRadius: 200,
      explosionTrigger: 60,
    };

    const COLORS = [
      [73, 91, 48],
      [79, 99, 53],
      [66, 87, 45],
      [92, 105, 54],
      [58, 78, 42],
      [105, 110, 57],
    ];

    const EXPLOSION_DURATION = 1200;
    const REFORMATION_TIMEOUT = 5000;
    const FRAGMENT_LIFE_DECAY = 0.0006;

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;

      canvas.width = W * DPR;
      canvas.height = H * DPR;
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      createField();
    }

    function random(a: number, b: number) {
      return a + Math.random() * (b - a);
    }

    function createField() {
      particles = [];
      for (let y = -CONFIG.spacing; y < H + CONFIG.spacing; y += CONFIG.spacing) {
        for (let x = -CONFIG.spacing; x < W + CONFIG.spacing; x += CONFIG.spacing) {
          if (Math.random() < 0.11) continue;

          const px = x + random(-CONFIG.jitter, CONFIG.jitter);
          const py = y + random(-CONFIG.jitter, CONFIG.jitter);
          const c = COLORS[(Math.random() * COLORS.length) | 0];

          particles.push({
            x: px,
            y: py,
            ox: px,
            oy: py,
            size: random(0.55, 1.65),
            baseSize: 0,
            color: c,
            state: 'normal',
            timer: 0,
            fragments: [],
          });
        }
      }
    }

    function spawnExplosion(p: any) {
      if (p.state !== 'normal' && p.state !== 'reforming') return;

      p.state = 'exploding';
      p.timer = 0;
      p.fragments = [];

      const count = 22 + ((Math.random() * 24) | 0);

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distanceBias = Math.random() < 0.78 ? Math.pow(Math.random(), 1.8) : Math.random();
        const speed = random(0.8, 3.8) * (0.55 + distanceBias);

        p.fragments.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: random(0.35, 1.05),
          life: 1,
          drag: random(0.9, 0.965),
          gravity: random(-0.008, 0.012),
          wobble: random(0.4, 1.6),
          phase: random(0, Math.PI * 2),
        });
      }
    }

    function updateParticle(p: any, dt: number, time: number) {
      const nearX = mouse.x - p.x;
      const nearY = mouse.y - p.y;
      const dist = Math.hypot(nearX, nearY);

      if (p.state === 'normal' && dist < CONFIG.explosionTrigger && mouse.active) {
        spawnExplosion(p);
      }

      if (p.state === 'exploding') {
        p.timer += dt;
        for (const f of p.fragments) {
          f.x += f.vx * dt * 0.034;
          f.y += f.vy * dt * 0.034;
          f.vx *= Math.pow(f.drag, dt * 0.045);
          f.vy *= Math.pow(f.drag, dt * 0.045);
          f.vy += f.gravity * dt * 0.05;

          f.x += Math.sin(time * 0.003 * f.wobble + f.phase) * 0.022 * dt;
          f.y += Math.cos(time * 0.0025 * f.wobble + f.phase) * 0.022 * dt;

          f.life -= FRAGMENT_LIFE_DECAY * dt;
        }
        if (p.timer > EXPLOSION_DURATION) {
          p.state = 'reforming';
          p.timer = 0;
        }
      } else if (p.state === 'reforming') {
        p.timer += dt;
        let allClose = true;
        const strength = 0.0006 + Math.min(0.008, p.timer * 0.000003);

        for (const f of p.fragments) {
          const dx = p.ox - f.x;
          const dy = p.oy - f.y;
          const d = Math.hypot(dx, dy);

          f.vx += dx * strength * dt;
          f.vy += dy * strength * dt;
          f.vx *= Math.pow(0.9, dt * 0.045);
          f.vy *= Math.pow(0.9, dt * 0.045);
          f.x += f.vx * dt * 0.034;
          f.y += f.vy * dt * 0.034;
          f.life = Math.min(1, f.life + 0.0015 * dt);

          if (d > 6) allClose = false;
        }

        if (allClose || p.timer > REFORMATION_TIMEOUT) {
          p.state = 'normal';
          p.fragments = [];
          p.timer = 0;
        }
      }
    }

    function drawFragments(p: any) {
      for (const f of p.fragments) {
        const alpha = Math.max(0, Math.min(1, f.life));
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(118,205,59,${alpha * 0.72})`;
        ctx.fill();
      }
    }

    function drawParticle(p: any) {
      if (p.state === 'normal') {
        const c = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`;
        ctx.fill();
      } else {
        drawFragments(p);
      }
    }

    function drawBackground() {
      ctx.fillStyle = '#101a13';
      ctx.fillRect(0, 0, W, H);

      const g = ctx.createRadialGradient(
        W * 0.5,
        H * 0.45,
        0,
        W * 0.5,
        H * 0.45,
        Math.max(W, H) * 0.7
      );

      g.addColorStop(0, 'rgba(57,82,42,0.12)');
      g.addColorStop(0.55, 'rgba(28,49,31,0.05)');
      g.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    function frame(now: number) {
      const dt = Math.min(32, now - lastTime);
      lastTime = now;

      drawBackground();

      for (const p of particles) {
        updateParticle(p, dt, now);
        drawParticle(p);
      }

      animationFrame = requestAnimationFrame(frame);
    }

    // ========== TOUCH AND POINTER HANDLING ==========
    let isTouching = false;

    function onTouchStart(e: TouchEvent) {
      const touch = e.touches[0];
      if (touch) {
        mouse.x = touch.clientX;
        mouse.y = touch.clientY;
        mouse.active = true;
        isTouching = true;
      }
    }

    function onTouchMove(e: TouchEvent) {
      const touch = e.touches[0];
      if (touch && isTouching) {
        mouse.x = touch.clientX;
        mouse.y = touch.clientY;
        mouse.active = true;
      }
    }

    function onTouchEnd() {
      mouse.active = false;
      isTouching = false;
    }

    function onTouchCancel() {
      mouse.active = false;
      isTouching = false;
    }

    function onPointerMove(e: PointerEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }

    function onPointerLeave() {
      mouse.active = false;
    }

    function onResize() {
      resize();
    }

    resize();
    requestAnimationFrame(frame);

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchCancel, { passive: true });
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchCancel);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ background: '#101a13' }}
    />
  );
}