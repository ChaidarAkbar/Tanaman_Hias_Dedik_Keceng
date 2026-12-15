import {
  Clock,
  ExternalLink,
  HeartHandshake,
  MapPin,
  ShieldAlert,
  Store,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { Reveal } from './motion/Reveal';

export function ProfileLocation() {
  return (
    <section className="relative z-0 overflow-x-clip border-y border-[#E3E0D6] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Business Story & Policy Cards */}
          <Reveal variant="left" className="lg:col-span-6">
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF1EC] px-3.5 py-1 text-xs font-semibold text-[#2B593F]">
                <Store className="h-3.5 w-3.5" />
                Profil Kios & Lokasi
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1C2620] sm:text-4xl">
                Dikelola Sepenuh Hati oleh Keluarga Ibu Nanik
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#526058] sm:text-base">
                Berlokasi di sentra legendaris{' '}
                <strong className="font-semibold text-[#1C2620]">
                  Pasar Bunga Splendid, Kota Malang
                </strong>
                , Usaha Tanaman Hias <strong>Dedik Keceng</strong> memadukan
                pilihan tanaman hias sehat yang dirawat langsung oleh Ibu Nanik
                dengan keahlian pembuatan serta perawatan taman panggilan oleh
                suami beliau.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E3E0D6] bg-[#F7F6F1] p-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-2 text-[#2B593F]">
                  <Clock className="h-4 w-4" />
                  <h3 className="font-sans text-sm font-bold text-[#1C2620]">
                    Jam Operasional
                  </h3>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#2B593F]">
                  {BUSINESS_INFO.hours}
                </p>
                <p className="mt-1 text-xs text-[#526058]">
                  Datang pagi hari agar lebih leluasa memilih tanaman segar.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E3E0D6] bg-[#F7F6F1] p-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-2 text-[#2B593F]">
                  <MapPin className="animate-float h-4 w-4" />
                  <h3 className="font-sans text-sm font-bold text-[#1C2620]">
                    Alamat Kios
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#526058]">
                  {BUSINESS_INFO.addressFull}
                </p>
              </div>
            </div>

            {/* Highlighted Delivery Policy */}
            <div className="rounded-2xl border border-[#E7C9A9] bg-[#FDF3E7] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#B76E22] shadow-2xs">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold text-[#7C4710]">
                    Kebijakan Pengambilan & Pengantaran Tanaman Hidup
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#7C4710]/90 sm:text-sm">
                    Kami hanya melayani{' '}
                    <strong>Ambil di Toko (Pasar Bunga Splendid)</strong> atau{' '}
                    <strong>Antar Wilayah Kota Malang</strong>. Kami tidak
                    melayani pengiriman tanaman hidup ke luar kota demi menjaga
                    kesegaran tanaman agar pembeli tidak kecewa.
                  </p>
                </div>
              </div>
            </div>
          </div>
          </Reveal>

          {/* Right: Embedded Google Maps (kept transform-free so iframe stays behind sticky navbar) */}
          <div className="relative z-0 flex h-full flex-col overflow-hidden rounded-3xl border border-[#E3E0D6] bg-[#F7F6F1] shadow-xs lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#E3E0D6] bg-white px-5 py-3.5">
              <div className="flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-[#C95D78]" />
                <span className="text-sm font-semibold text-[#1C2620]">
                  Peta Lokasi Pasar Bunga Splendid, Malang
                </span>
              </div>
              <a
                href={BUSINESS_INFO.mapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B593F] hover:underline"
              >
                <span>Buka Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="relative min-h-[300px] flex-1 bg-[#EBF1EC]">
              <iframe
                title="Lokasi Pasar Bunga Splendid Kota Malang"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="h-full min-h-[300px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
