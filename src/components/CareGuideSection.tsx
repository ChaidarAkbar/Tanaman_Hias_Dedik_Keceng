import { useState } from 'react';
import { BookOpen, ChevronDown, Droplets, Lightbulb, Sun } from 'lucide-react';
import { CARE_GUIDES } from '../data/careGuides';
import { Reveal } from './motion/Reveal';

export function CareGuideSection() {
  const [openId, setOpenId] = useState<string>(CARE_GUIDES[0].id);

  return (
    <section id="perawatan" className="relative scroll-mt-20 overflow-hidden py-16 sm:py-20">
      {/* Slow rotating sun glow behind the heading */}
      <div
        aria-hidden="true"
        className="animate-blob pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-[#FDF3E7] blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF1EC] px-3.5 py-1 text-xs font-semibold text-[#2B593F]">
            <BookOpen className="h-3.5 w-3.5" />
            Panduan Pascabeli
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1C2620] sm:text-4xl">
            Cara Mudah Merawat Tanaman di Rumah
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#526058] sm:text-base">
            Baru pertama kali memelihara tanaman hias? Berikut rangkuman tips
            praktis dari Ibu Nanik agar bugenvil rajin berbunga, bonsai tetap
            sehat, dan tanaman baru cepat beradaptasi.
          </p>
        </Reveal>

        <div className="mt-10 space-y-4">
          {CARE_GUIDES.map((guide, index) => {
            const isOpen = openId === guide.id;
            return (
              <Reveal key={guide.id} variant={index % 2 === 0 ? 'left' : 'right'} delay={index * 90}>
                <div
                  className={`overflow-hidden rounded-3xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#2B593F]/45 bg-white shadow-lg shadow-[#1C2620]/6'
                      : 'border-[#E3E0D6] bg-white/90 hover:-translate-y-0.5 hover:border-[#2B593F]/30 hover:shadow-md'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : guide.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                  >
                    <div className="flex items-start gap-3.5 sm:items-center">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-serif text-base font-bold transition-all duration-300 ${
                          isOpen ? 'rotate-[-8deg] scale-110 bg-[#2B593F] text-white' : 'bg-[#EBF1EC] text-[#2B593F]'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <div>
                        <span className="inline-block rounded-full bg-[#F9EBF0] px-2.5 py-0.5 text-[11px] font-semibold text-[#C95D78]">
                          {guide.plantType}
                        </span>
                        <h3 className="mt-1 font-serif text-lg font-semibold text-[#1C2620] sm:text-xl">
                          {guide.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#526058] sm:text-sm">{guide.summary}</p>
                      </div>
                    </div>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#2B593F] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-[#EBF1EC]' : 'bg-[#F7F6F1]'
                      }`}
                    >
                      <ChevronDown className="h-5 w-5" />
                    </span>
                  </button>

                  {/* Smooth height animation via grid rows */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`border-t border-[#F0EEE7] px-5 pb-6 pt-5 transition-opacity duration-500 sm:px-7 ${
                          isOpen ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <div className="flex flex-wrap gap-3">
                          <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#F7F6F1] px-3.5 py-2 text-xs font-semibold text-[#1C2620]">
                            <Sun className="animate-spin-slow h-4 w-4 text-[#B76E22]" />
                            <span>Cahaya: {guide.sunlight}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#F7F6F1] px-3.5 py-2 text-xs font-semibold text-[#1C2620]">
                            <Droplets className="animate-float h-4 w-4 text-[#2B593F]" />
                            <span>Siram: {guide.watering}</span>
                          </span>
                        </div>

                        <ol className="mt-5 space-y-3">
                          {guide.steps.map((step, i) => (
                            <li
                              key={step}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#1C2620]"
                            >
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EBF1EC] text-xs font-bold text-[#2B593F]">
                                {i + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>

                        <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#EBF1EC]/75 p-4 text-xs leading-relaxed text-[#1F432F] sm:text-sm">
                          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#2B593F]" />
                          <p className="font-medium">{guide.proTip}</p>
                        </div>
                      </div>
                    </div>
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
