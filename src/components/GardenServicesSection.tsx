import type { MouseEvent } from 'react';
import { Check, MapPin, MessageCircle, Scissors, Sprout, Trees } from 'lucide-react';
import { GARDEN_PORTFOLIO, GARDEN_SERVICES } from '../data/services';
import { burstFromEvent } from '../utils/petalBurst';
import { BougainvilleaSprig } from './motion/BougainvilleaSprig';
import { Reveal } from './motion/Reveal';
import { TiltCard } from './motion/TiltCard';
import { SmartImage } from './SmartImage';

interface GardenServicesSectionProps {
  onOpenConsult: (serviceTitle?: string) => void;
}

function ServiceIcon({ name }: { name: 'trees' | 'sprout' | 'scissors' }) {
  if (name === 'trees') return <Trees className="h-6 w-6" />;
  if (name === 'sprout') return <Sprout className="h-6 w-6" />;
  return <Scissors className="h-6 w-6" />;
}

export function GardenServicesSection({ onOpenConsult }: GardenServicesSectionProps) {
  const openWithBurst = (e: MouseEvent<HTMLButtonElement>, title?: string) => {
    burstFromEvent(e);
    onOpenConsult(title);
  };

  return (
    <section
      id="jasa-taman"
      className="relative scroll-mt-20 overflow-hidden border-y border-[#E3E0D6] bg-white py-16 sm:py-20"
    >
      {/* Decorative swaying branch in the corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-6 hidden w-52 opacity-25 lg:block"
      >
        <div style={{ transform: 'scaleX(-1) rotate(-25deg)' }}>
          <div className="animate-sway-slow" style={{ transformOrigin: '8% 96%' }}>
            <BougainvilleaSprig />
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF1EC] px-3.5 py-1 text-xs font-semibold text-[#2B593F]">
                <Trees className="h-3.5 w-3.5" />
                Jasa Taman Panggilan Kota Malang
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1C2620] sm:text-4xl">
                Wujudkan Halaman Rumah & Sudut Kafe yang Asri
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#526058] sm:text-base">
                Selain menjual tanaman hias di kios, suami Ibu Nanik juga melayani
                jasa pembuatan, penanaman, hingga perawatan taman langsung ke
                lokasi Anda di Kota Malang dengan biaya transparan dan pengerjaan
                rapi.
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => openWithBurst(e)}
              className="group relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[#2B593F] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#2B593F]/25 transition-all hover:-translate-y-0.5 hover:bg-[#1F432F] hover:shadow-xl sm:text-base"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <MessageCircle className="relative h-5 w-5" />
              <span className="relative">Tanya & Jadwalkan Survei via WhatsApp</span>
            </button>
          </div>
        </Reveal>

        {/* Services */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {GARDEN_SERVICES.map((service, index) => (
            <Reveal key={service.id} variant="flip" delay={index * 130} className="h-full">
              <div className="group flex h-full flex-col rounded-3xl border border-[#E3E0D6] bg-[#F7F6F1] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2B593F]/40 hover:bg-white hover:shadow-xl hover:shadow-[#1C2620]/6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2B593F] text-white shadow-md shadow-[#2B593F]/25 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                  <ServiceIcon name={service.iconName} />
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold text-[#1C2620]">{service.title}</h3>
                <p className="mt-1 text-xs font-semibold text-[#C95D78]">{service.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#526058]">{service.description}</p>

                <ul className="mt-5 flex-1 space-y-2 border-t border-[#E3E0D6] pt-4 text-sm text-[#1C2620]">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF1EC] text-[#2B593F] transition-colors group-hover:bg-[#2B593F] group-hover:text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-xs leading-relaxed sm:text-sm">{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={(e) => openWithBurst(e, service.title)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#2B593F]/30 bg-white px-4 py-2.5 text-sm font-semibold text-[#2B593F] transition-colors hover:bg-[#2B593F] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Konsultasi Layanan Ini</span>
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Portfolio */}
        <div className="mt-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1C2620] sm:text-3xl">
                  Galeri Hasil Karya di Kota Malang
                </h3>
                <p className="mt-1.5 text-sm text-[#526058]">
                  Contoh penataan taman rumah tinggal dan sudut hijau kafe yang kami kerjakan.
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F9EBF0] px-3 py-1 text-xs font-semibold text-[#C95D78]">
                Bisa disesuaikan luas lahan & anggaran
              </span>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GARDEN_PORTFOLIO.map((project, index) => (
              <Reveal key={project.id} variant="zoom" delay={index * 110} className="h-full">
                <TiltCard className="h-full" max={9}>
                  <figure className="group h-full overflow-hidden rounded-3xl border border-[#E3E0D6] bg-[#F7F6F1] transition-shadow duration-300 hover:shadow-xl hover:shadow-[#1C2620]/8">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBF1EC]">
                      <SmartImage
                        src={project.imageUrl}
                        alt={`${project.title} - ${project.location}`}
                        fallbackLabel={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C2620]/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <span className="absolute left-3 top-3 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-[#2B593F] shadow-xs">
                        {project.category}
                      </span>
                    </div>
                    <figcaption className="p-4">
                      <h4 className="font-serif text-base font-semibold leading-snug text-[#1C2620]">
                        {project.title}
                      </h4>
                      <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#C95D78]">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{project.location}</span>
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#526058]">{project.description}</p>
                    </figcaption>
                  </figure>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
