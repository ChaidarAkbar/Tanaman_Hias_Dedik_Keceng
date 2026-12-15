import { useEffect, useRef, useState, type ComponentType } from 'react';
import { Flower2, MapPin, Star, Trees } from 'lucide-react';
import { prefersReducedMotion } from '../utils/petal';
import { Reveal } from './motion/Reveal';

interface CountUpProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

function CountUp({ value, decimals = 0, suffix = '' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const run = () => {
      if (prefersReducedMotion()) {
        setDisplay(value);
        return;
      }
      const start = performance.now();
      const duration = 1600;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(value * eased);
        if (t < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals).replace('.', ',')}
      {suffix}
    </span>
  );
}

interface StatsStripProps {
  totalPlants: number;
  avgRating: number;
}

interface StatItem {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  tone: 'green' | 'rose';
}

export function StatsStrip({ totalPlants, avgRating }: StatsStripProps) {
  const items: StatItem[] = [
    { value: totalPlants, suffix: '+', label: 'Jenis tanaman siap pilih di kios', icon: Flower2, tone: 'rose' },
    { value: avgRating, decimals: 1, suffix: '/5', label: 'Rating rata-rata pelanggan Malang', icon: Star, tone: 'green' },
    { value: 3, label: 'Layanan jasa taman panggilan', icon: Trees, tone: 'rose' },
    { value: 5, label: 'Kecamatan Kota Malang terlayani antar', icon: MapPin, tone: 'green' },
  ];

  return (
    <section aria-label="Sekilas angka Dedik Keceng" className="relative z-20 -mt-12 pb-12 sm:-mt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-3xl border border-[#E3E0D6] bg-white/95 p-3 shadow-xl shadow-[#1C2620]/6 backdrop-blur sm:gap-4 sm:p-4 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.label} variant="zoom" delay={i * 110}>
                <div className="group flex h-full items-center gap-3 rounded-2xl bg-[#F7F6F1] p-3.5 transition-colors hover:bg-[#EBF1EC] sm:p-4">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 ${
                      item.tone === 'rose' ? 'bg-[#F9EBF0] text-[#C95D78]' : 'bg-[#2B593F] text-white'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-2xl font-bold text-[#1C2620] sm:text-3xl">
                      <CountUp value={item.value} decimals={item.decimals} suffix={item.suffix} />
                    </p>
                    <p className="text-[11px] leading-snug text-[#526058] sm:text-xs">{item.label}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
