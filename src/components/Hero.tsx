import type { MouseEvent } from 'react';
import { ArrowRight, Clock, MapPin, Sparkles, Trees, Truck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { burstFromEvent } from '../utils/petalBurst';
import { HeroScene } from './HeroScene';
import { FallingPetals } from './motion/FallingPetals';
import { SmartImage } from './SmartImage';

interface HeroProps {
  totalAvailable: number;
  avgRating: number;
  onJumpToCatalog: () => void;
  onOpenGardenConsult: () => void;
}

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero({
  totalAvailable,
  avgRating,
  onJumpToCatalog,
  onOpenGardenConsult,
}: HeroProps) {
  const handleCatalog = (e: MouseEvent<HTMLButtonElement>) => {
    burstFromEvent(e);
    onJumpToCatalog();
  };
  const handleConsult = (e: MouseEvent<HTMLButtonElement>) => {
    burstFromEvent(e);
    onOpenGardenConsult();
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-botanical-pattern pb-20 pt-10 sm:pb-28 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      {/* Drifting soft colour blobs */}
      <div
        aria-hidden="true"
        className="animate-blob pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#F9EBF0] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-blob pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#EBF1EC] blur-3xl"
        style={{ animationDelay: '-6s' }}
      />

      {/* Background layer of tumbling bougainvillea petals */}
      <FallingPetals layer="back" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left copy column */}
          <div className="lg:col-span-6">
            <div
              className="animate-rise inline-flex items-center gap-2 rounded-full border border-[#D4DFD7] bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#2B593F] shadow-2xs backdrop-blur sm:text-sm"
              style={delay(0)}
            >
              <MapPin className="h-4 w-4 text-[#C95D78]" />
              <span>{BUSINESS_INFO.locationShort}</span>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.12] text-[#1C2620] sm:text-5xl lg:text-[3.35rem]">
              <span className="animate-rise block" style={delay(120)}>
                Tanaman Hias Segar &
              </span>
              <span className="animate-rise block" style={delay(240)}>
                <span className="relative inline-block text-[#2B593F]">
                  Jasa Taman Keluarga
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 14"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-3 w-full"
                  >
                    <path
                      d="M3 10C70 3 160 2 297 7"
                      pathLength={1}
                      stroke="#C95D78"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                      className="animate-draw"
                    />
                  </svg>
                </span>
              </span>
              <span className="animate-rise block" style={delay(360)}>
                dari Hati Kota Malang
              </span>
            </h1>

            <p
              className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-[#526058] sm:text-lg"
              style={delay(480)}
            >
              Koleksi bugenvil berbunga rimbun, bonsai berkarakter, anggrek
              tanah, hingga tanaman dekorasi kafe pilihan langsung dari kios{' '}
              <strong className="font-semibold text-[#1C2620]">
                Ibu Nanik (Dedik Keceng)
              </strong>
              . Buka setiap hari pukul 06.30–17.00 WIB — siap diambil di toko
              atau diantar aman ke wilayah Kota Malang.
            </p>

            <div
              className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={delay(600)}
            >
              <button
                type="button"
                onClick={handleCatalog}
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-[#2B593F] px-6 py-4 text-base font-semibold text-white shadow-lg shadow-[#2B593F]/25 transition-all hover:-translate-y-0.5 hover:bg-[#1F432F] hover:shadow-xl active:scale-[0.98]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">Lihat Katalog Tanaman</span>
                <ArrowRight className="relative h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={handleConsult}
                className="group inline-flex items-center justify-center gap-2.5 rounded-2xl border-2 border-[#2B593F]/25 bg-white/90 px-6 py-3.5 text-base font-semibold text-[#2B593F] backdrop-blur transition-all hover:-translate-y-0.5 hover:border-[#2B593F] hover:bg-[#EBF1EC] active:scale-[0.98]"
              >
                <Trees className="h-5 w-5 transition-transform group-hover:-rotate-12 group-hover:scale-110" />
                <span>Konsultasi Jasa Taman</span>
              </button>
            </div>

            {/* Trust strip */}
            <div
              className="animate-rise mt-8 grid grid-cols-1 gap-3 border-t border-[#E3E0D6] pt-6 sm:grid-cols-3"
              style={delay(720)}
            >
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF1EC] text-[#2B593F]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1C2620]">Buka Setiap Hari</p>
                  <p className="text-xs text-[#526058]">06.30 – 17.00 WIB</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F9EBF0] text-[#C95D78]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1C2620]">
                    {totalAvailable} Tanaman Siap Pilih
                  </p>
                  <p className="text-xs text-[#526058]">Mulai Rp10.000</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF1EC] text-[#2B593F]">
                  <Truck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1C2620]">Khusus Kota Malang</p>
                  <p className="text-xs text-[#526058]">Ambil toko / antar</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: interactive 3D scene */}
          <div className="px-4 sm:px-8 lg:col-span-6 lg:px-6">
            <HeroScene avgRating={avgRating} />

            <div
              className="animate-rise mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2"
              style={delay(800)}
            >
              <div className="flex items-center gap-3 rounded-2xl border border-[#E3E0D6] bg-white/95 p-3 shadow-xs transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                  <SmartImage
                    src="/images/bugenvil-variegata.jpg"
                    alt="Bugenvil Variegata Pink Fanta"
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-[#F9EBF0] px-2 py-0.5 text-[10px] font-semibold text-[#C95D78]">
                    Terlaris
                  </span>
                  <p className="truncate text-sm font-semibold text-[#1C2620]">Bugenvil Variegata</p>
                  <p className="text-xs font-semibold text-[#2B593F]">Rp45.000</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[#E3E0D6] bg-white/95 p-3 shadow-xs transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                  <SmartImage
                    src="/images/bonsai-serut.jpg"
                    alt="Bonsai Serut Gaya Tegak Berliku"
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-[#EBF1EC] px-2 py-0.5 text-[10px] font-semibold text-[#2B593F]">
                    Rawatan Lama
                  </span>
                  <p className="truncate text-sm font-semibold text-[#1C2620]">Bonsai Serut Pilihan</p>
                  <p className="text-xs font-semibold text-[#2B593F]">Rp850.000</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Foreground: a few large, softly blurred petals for depth-of-field */}
      <FallingPetals layer="front" className="z-20" />
    </section>
  );
}
