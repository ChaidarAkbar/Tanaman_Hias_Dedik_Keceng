import { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { prefersReducedMotion } from '../utils/petal';
import { BougainvilleaSprig } from './motion/BougainvilleaSprig';
import { PetalSvg } from './motion/FallingPetals';
import { SmartImage } from './SmartImage';

interface HeroSceneProps {
  avgRating: number;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Layered 3D composition: photo frame at the back, floating badges in the
 * middle, and bougainvillea branches & petals popping out towards the viewer.
 * Tilts with the mouse on desktop, gently "breathes" on its own everywhere.
 */
export function HeroScene({ avgRating }: HeroSceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const tilt = tiltRef.current;
    if (!scene || !tilt) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer || prefersReducedMotion()) return;

    const host = scene.closest('section') ?? scene;
    let frame = 0;

    const onMove = (event: Event) => {
      const e = event as PointerEvent;
      const rect = scene.getBoundingClientRect();
      const px = clamp((e.clientX - rect.left) / rect.width - 0.5, -0.65, 0.65);
      const py = clamp((e.clientY - rect.top) / rect.height - 0.5, -0.65, 0.65);
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        tilt.style.setProperty('--rx', `${(-py * 11).toFixed(2)}deg`);
        tilt.style.setProperty('--ry', `${(px * 15).toFixed(2)}deg`);
      });
    };
    const onLeave = () => {
      window.cancelAnimationFrame(frame);
      tilt.style.setProperty('--rx', '0deg');
      tilt.style.setProperty('--ry', '0deg');
    };

    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    return () => {
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className="hero-scene animate-rise relative mx-auto w-full max-w-xl lg:max-w-none"
      style={{ animationDelay: '250ms' }}
    >
      <div className="hero-idle">
        <div ref={tiltRef} className="hero-tilt relative">
          {/* Back plate (sits behind the photo) */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2.4rem] bg-gradient-to-br from-[#F9EBF0] via-white to-[#EBF1EC] shadow-xl shadow-[#C95D78]/10 sm:-inset-5"
            style={{ transform: 'translateZ(-60px)' }}
          />

          {/* Photo frame */}
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl shadow-[#1C2620]/15">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <SmartImage
                src="/images/hero-nursery.jpg"
                alt="Kios Usaha Tanaman Hias Dedik Keceng dengan bugenvil merah muda dan bonsai di Pasar Bunga Splendid Malang"
                fallbackLabel="Kios Dedik Keceng • Pasar Bunga Splendid"
                loading="eager"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1C2620]/70 via-[#1C2620]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white sm:right-24">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C95D78] px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-xs">
                  Unggulan Kios Ibu Nanik
                </span>
                <p className="mt-1.5 font-serif text-lg font-medium leading-snug">
                  Bugenvil, Bonsai & Tanaman Kafe Segar
                </p>
              </div>
            </div>
          </div>

          {/* Floating badge: open hours */}
          <div
            className="absolute -top-3 left-2 sm:-left-8 sm:top-8"
            style={{ transform: 'translateZ(60px)' }}
          >
            <div className="animate-float flex items-center gap-2 rounded-2xl border border-white bg-white/95 px-2.5 py-1.5 shadow-xl shadow-[#1C2620]/12 sm:gap-2.5 sm:px-3.5 sm:py-2.5">
              <span className="animate-pulse-dot h-2.5 w-2.5 shrink-0 rounded-full bg-[#2B593F]" />
              <div className="leading-tight">
                <p className="text-[10px] font-medium text-[#526058] sm:text-[11px]">Buka setiap hari</p>
                <p className="text-xs font-bold text-[#1C2620] sm:text-sm">06.30 – 17.00 WIB</p>
              </div>
            </div>
          </div>

          {/* Floating badge: rating */}
          <div
            className="absolute -bottom-5 right-2 sm:-right-8 sm:bottom-24"
            style={{ transform: 'translateZ(85px)' }}
          >
            <div
              className="animate-float-slow flex items-center gap-2 rounded-2xl border border-white bg-white/95 px-2.5 py-1.5 shadow-xl shadow-[#C95D78]/15 sm:gap-2.5 sm:px-3.5 sm:py-2.5"
              style={{ animationDelay: '-2s' }}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#F9EBF0] sm:h-9 sm:w-9">
                <Star className="h-4 w-4 fill-[#C95D78] text-[#C95D78] sm:h-5 sm:w-5" />
              </span>
              <div className="leading-tight">
                <p className="font-serif text-base font-bold text-[#1C2620] sm:text-lg">
                  {avgRating.toFixed(1).replace('.', ',')}
                  <span className="font-sans text-[11px] font-medium text-[#526058] sm:text-xs"> / 5</span>
                </p>
                <p className="text-[10px] font-medium text-[#526058] sm:text-[11px]">Ulasan warga Malang</p>
              </div>
            </div>
          </div>

          {/* Pop-out bougainvillea branch — top right, bursting out of the frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -top-9 w-28 sm:-right-10 sm:-top-16 sm:w-52 lg:w-60"
            style={{ transform: 'translateZ(110px)' }}
          >
            <div className="animate-sway" style={{ transformOrigin: '8% 96%' }}>
              <BougainvilleaSprig />
            </div>
          </div>

          {/* Pop-out branch — left side, mirrored */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 bottom-[30%] w-24 sm:-left-14 sm:bottom-[26%] sm:w-40"
            style={{ transform: 'translateZ(75px)' }}
          >
            <div style={{ transform: 'scaleX(-1)' }}>
              <div className="animate-sway-slow" style={{ transformOrigin: '8% 96%' }}>
                <BougainvilleaSprig tone="magenta" />
              </div>
            </div>
          </div>

          {/* Petals hovering closest to the viewer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[38%] -top-6 h-8 w-7"
            style={{ transform: 'translateZ(140px)' }}
          >
            <div className="animate-petal-hover h-full w-full">
              <PetalSvg gradientId="hero-petal-a" from="#FCE1E9" to="#C95D78" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 right-[30%] h-10 w-8"
            style={{ transform: 'translateZ(130px) rotate(140deg)' }}
          >
            <div className="animate-petal-hover h-full w-full" style={{ animationDelay: '-3s' }}>
              <PetalSvg gradientId="hero-petal-b" from="#F7C1D1" to="#B8456A" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] top-[46%] hidden h-6 w-5 sm:block"
            style={{ transform: 'translateZ(160px) rotate(-30deg)' }}
          >
            <div className="animate-petal-hover h-full w-full" style={{ animationDelay: '-1.5s' }}>
              <PetalSvg gradientId="hero-petal-c" from="#FBD3DF" to="#E07A9A" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
