import { Clock, Flower2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { BougainvilleaSprig } from './motion/BougainvilleaSprig';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-[#224732] bg-[#1C2620] text-[#EBF1EC]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-6 w-56 opacity-20 sm:w-72"
      >
        <div className="animate-sway" style={{ transformOrigin: '8% 96%' }}>
          <BougainvilleaSprig tone="magenta" />
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2B593F] text-white">
                <Flower2 className="h-5 w-5 text-[#F9EBF0]" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-white">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-[#B7C7BD]">
                  Milik {BUSINESS_INFO.ownerShop} & Keluarga
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C8D4CD]">
              Katalog digital tanaman hias segar dan layanan jasa taman
              panggilan dari Pasar Bunga Splendid, Kota Malang. Melayani ambil
              langsung di toko dan antar wilayah Kota Malang.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-3 text-sm md:col-span-4">
            <h3 className="font-serif text-base font-semibold text-white">
              Kunjungi Kios Kami
            </h3>
            <p className="flex items-start gap-2.5 text-[#C8D4CD]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C95D78]" />
              <span>{BUSINESS_INFO.addressFull}</span>
            </p>
            <p className="flex items-center gap-2.5 text-[#C8D4CD]">
              <Clock className="h-4 w-4 shrink-0 text-[#A8E6BF]" />
              <span>{BUSINESS_INFO.hours}</span>
            </p>
            <p className="flex items-center gap-2.5 text-[#C8D4CD]">
              <Phone className="h-4 w-4 shrink-0 text-[#A8E6BF]" />
              <span>WhatsApp Demo: {BUSINESS_INFO.whatsappDisplay}</span>
            </p>
          </div>

          {/* Quick Info */}
          <div className="space-y-3 text-sm md:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">
              Akses Pemilik Kios
            </h3>
            <p className="text-xs leading-relaxed text-[#C8D4CD]">
              Prototipe web demo interaktif untuk presentasi proposal MKU
              Pancasila & implementasi MKU Kewarganegaraan.
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Buka Panel Admin Ibu Nanik</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#9AAEA2] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} — Pasar Bunga
            Splendid, Kota Malang.
          </p>
          <p>Hanya melayani Ambil di Toko & Antar Wilayah Kota Malang.</p>
        </div>
      </div>
    </footer>
  );
}
