import { Fragment } from 'react';
import { Flower2, Leaf } from 'lucide-react';

const PLANT_WORDS = [
  'Bugenvil Variegata',
  'Bonsai Serut',
  'Anggrek Tanah Ungu',
  'Monstera Kafe',
  'Palem Kuning',
  'Bonsai Santigi',
  'Jasa Taman Rumah',
  'Pasar Bunga Splendid',
];

const SERVICE_WORDS = [
  'Ambil di Toko',
  'Antar Wilayah Kota Malang',
  'Buka 06.30 – 17.00 WIB',
  'Tanaman Segar Setiap Hari',
  'Konsultasi Gratis via WhatsApp',
];

function Row({ words, variant }: { words: string[]; variant: 'green' | 'rose' }) {
  // Content is duplicated so the -50% translate loops seamlessly
  const loop = [...words, ...words];
  return (
    <div
      className={`flex w-max items-center ${
        variant === 'green' ? 'animate-marquee gap-8 py-4' : 'animate-marquee-reverse gap-6 py-2.5'
      }`}
    >
      {loop.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {variant === 'green' ? (
            <span className="whitespace-nowrap font-serif text-xl italic text-[#F7F6F1] sm:text-2xl">
              {word}
            </span>
          ) : (
            <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E3A5A] sm:text-xs">
              {word}
            </span>
          )}
          {variant === 'green' ? (
            <Flower2 aria-hidden="true" className="animate-spin-slow h-5 w-5 shrink-0 text-[#F4A6BE]" />
          ) : (
            <Leaf aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#C95D78]" />
          )}
        </Fragment>
      ))}
    </div>
  );
}

/** Two crossing ribbons that scroll in opposite directions. */
export function PlantMarquee() {
  return (
    <section aria-hidden="true" className="marquee-band relative overflow-hidden py-10 sm:py-12">
      <div className="relative -mx-[5%] w-[110%] rotate-[2deg] bg-[#F9EBF0] shadow-sm">
        <Row words={SERVICE_WORDS} variant="rose" />
      </div>
      <div className="relative z-10 -mx-[5%] -mt-3 w-[110%] -rotate-[1.5deg] bg-[#2B593F] shadow-lg shadow-[#1C2620]/15">
        <Row words={PLANT_WORDS} variant="green" />
      </div>
    </section>
  );
}
