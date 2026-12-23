import React, { useEffect, useMemo, useRef } from 'react';

const ARMS = [
  'M0 0V-20M0-12l-5-5M0-12l5-5',
  'M0 0V-20M0-8l-6-5M0-8l6-5M0-15l-4-3M0-15l4-3',
  'M0 0V-14M0-14l-4-4 4-4 4 4z',
  'M0 0V-20M-4-17h8M0-7L6-11',
  'M0 0V-20M0-6l7-4v-6M0-6l-7-4v-6',
  'M0-5L4-10 0-20-4-10z',
];

const ANGLES = [0, 60, 120, 180, 240, 300];

/**
 * Renders animated 6-arm SVG snowflakes inside a relative/overflow-hidden hero container.
 */
export default function HeroSnowflakes() {
  const containerRef = useRef(null);
  const flakeRefs = useRef([]);
  const innerRefs = useRef([]);

  const flakes = useMemo(() => {
    if (typeof window === 'undefined') return [];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return [];

    const count = window.innerWidth < 700 ? 10 : 20;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: 8 + Math.random() * 10,
      left: Math.random() * 100,
      drift: Math.round(Math.random() * 100 - 50),
      rotation: (Math.random() < 0.5 ? -1 : 1) * (160 + Math.round(Math.random() * 100)),
      armPath: ARMS[i % ARMS.length],
      duration: 10000 + Math.random() * 8000,
    }));
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || flakes.length === 0) return undefined;

    const fallDistance = window.innerHeight + 60;
    const animations = [];

    flakeRefs.current.forEach((el, i) => {
      if (!el || !flakes[i]) return;
      const { duration: time, drift, rotation } = flakes[i];
      const anim = el.animate(
        [
          { transform: 'translate(0, 0) rotate(0deg)' },
          { transform: `translate(${drift}px, ${fallDistance}px) rotate(${rotation}deg)` },
        ],
        {
          duration: time,
          iterations: Infinity,
          delay: -Math.random() * time,
        }
      );
      animations.push(anim);
    });

    const cursor = { x: 0, y: 0, active: false };
    const offsets = flakes.map(() => ({ x: 0, y: 0 }));
    const radius = 180;
    const maxPull = 20;
    let rafId = 0;

    const onMouseMove = (e) => {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
      cursor.active = true;
    };

    const onMouseLeave = () => {
      cursor.active = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const tick = () => {
      for (let i = 0; i < flakes.length; i += 1) {
        const el = flakeRefs.current[i];
        const inner = innerRefs.current[i];
        if (!el || !inner) continue;

        let targetX = 0;
        let targetY = 0;

        if (cursor.active) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const dx = cursor.x - cx;
          const dy = cursor.y - cy;
          const dist = Math.hypot(dx, dy);

          if (dist > 1 && dist < radius) {
            const pull = (1 - dist / radius) * maxPull;
            targetX = (dx / dist) * pull;
            targetY = Math.max(0, dy / dist) * pull * 0.6;
          }
        }

        const off = offsets[i];
        off.x += (targetX - off.x) * 0.08;
        off.y += (targetY - off.y) * 0.08;

        if (Math.abs(off.x) > 0.05 || Math.abs(off.y) > 0.05) {
          inner.style.transform = `translate3d(${off.x.toFixed(2)}px, ${off.y.toFixed(2)}px, 0)`;
        } else if (inner.style.transform) {
          inner.style.transform = '';
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      animations.forEach((anim) => anim.cancel());
    };
  }, [flakes]);

  if (flakes.length === 0) return null;

  return (
    <div ref={containerRef} className="xmas-hero-snowflakes" aria-hidden="true">
      {flakes.map((f, i) => (
        <div
          key={f.id}
          ref={(el) => {
            flakeRefs.current[i] = el;
          }}
          className="xmas-hero-flake"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
          }}
        >
          <div
            ref={(el) => {
              innerRefs.current[i] = el;
            }}
            className="xmas-hero-flake-inner"
          >
            <svg viewBox="-25 -25 50 50" fill="none" stroke="#fffaf0" strokeWidth="2" strokeLinecap="round">
              {ANGLES.map((angle) => (
                <path key={angle} d={f.armPath} transform={`rotate(${angle})`} />
              ))}
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}
