import { useEffect, useState, type CSSProperties } from 'react';
import { PETAL_PATH, prefersReducedMotion } from '../../utils/petal';
import { PETAL_BURST_EVENT, type PetalBurstDetail } from '../../utils/petalBurst';

interface BurstPetal {
  id: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  size: number;
  color: string;
  delay: number;
}

const BURST_COLORS = ['#C95D78', '#E07A9A', '#F4A6BE', '#B8456A', '#FBD3DF', '#6FA383'];
const PETALS_PER_BURST = 14;

/** Global layer: listens for burst events and sprays bougainvillea petals. */
export function PetalBurstLayer() {
  const [petals, setPetals] = useState<BurstPetal[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const timers: number[] = [];
    const handler = (event: Event) => {
      const { x, y } = (event as CustomEvent<PetalBurstDetail>).detail;
      const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const created: BurstPetal[] = Array.from({ length: PETALS_PER_BURST }, (_, i) => {
        const angle = (Math.PI * 2 * i) / PETALS_PER_BURST + (Math.random() - 0.5) * 0.5;
        const distance = 60 + Math.random() * 80;
        return {
          id: `${stamp}-${i}`,
          x,
          y,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance + 45 + Math.random() * 35,
          rot: (Math.random() - 0.5) * 600,
          size: 10 + Math.random() * 11,
          color: BURST_COLORS[i % BURST_COLORS.length],
          delay: Math.random() * 90,
        };
      });

      setPetals((prev) => [...prev, ...created]);
      const timer = window.setTimeout(() => {
        const ids = new Set(created.map((p) => p.id));
        setPetals((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 1350);
      timers.push(timer);
    };

    window.addEventListener(PETAL_BURST_EVENT, handler);
    return () => {
      window.removeEventListener(PETAL_BURST_EVENT, handler);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      {petals.map((p) => {
        const style = {
          left: p.x,
          top: p.y,
          width: p.size,
          height: p.size * 1.25,
          animationDelay: `${p.delay}ms`,
          '--dx': `${p.dx}px`,
          '--dy': `${p.dy}px`,
          '--rot': `${p.rot}deg`,
        } as CSSProperties;
        return (
          <span key={p.id} className="burst-petal" style={style}>
            <svg viewBox="0 0 24 30" className="h-full w-full">
              <path d={PETAL_PATH} fill={p.color} />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
