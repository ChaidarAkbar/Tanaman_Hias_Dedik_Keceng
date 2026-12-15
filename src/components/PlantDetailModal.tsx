import { useEffect } from 'react';
import {
  Droplets,
  MapPin,
  MessageCircle,
  Ruler,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import type { Plant } from '../types';
import { formatRupiah } from '../utils/format';
import { SmartImage } from './SmartImage';

interface PlantDetailModalProps {
  plant: Plant | null;
  onClose: () => void;
  onOrderWhatsApp: (plant: Plant) => void;
}

export function PlantDetailModal({
  plant,
  onClose,
  onOrderWhatsApp,
}: PlantDetailModalProps) {
  useEffect(() => {
    if (!plant) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [plant, onClose]);

  if (!plant) return null;

  const isAvailable = plant.status === 'Tersedia';

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-[#1C2620]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1C2620] shadow-md transition-colors hover:bg-[#F7F6F1]"
          aria-label="Tutup detail produk"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBF1EC]">
          <SmartImage
            src={plant.imageUrl}
            alt={plant.name}
            fallbackLabel={plant.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                isAvailable
                  ? 'bg-[#2B593F] text-white'
                  : 'bg-[#FDF3E7] text-[#B76E22]'
              }`}
            >
              {plant.status}
            </span>
            {plant.isBestSeller && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F9EBF0] px-3 py-1 text-xs font-semibold text-[#C95D78] shadow-sm">
                <Sparkles className="h-3 w-3" />
                Terlaris
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-lg bg-[#EBF1EC] px-2.5 py-1 text-xs font-semibold text-[#2B593F]">
                {plant.category}
              </span>
              <h3
                id="detail-modal-title"
                className="mt-2 font-serif text-2xl font-semibold text-[#1C2620] sm:text-3xl"
              >
                {plant.name}
              </h3>
            </div>
            <div className="text-left sm:text-right">
              <span className="block text-xs text-[#526058]">Harga</span>
              <span className="font-serif text-2xl font-bold text-[#2B593F]">
                {formatRupiah(plant.price)}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#526058] sm:text-base">
            {plant.fullDescription}
          </p>

          {/* Care Specs */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E3E0D6] bg-[#F7F6F1] p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2B593F]">
                <Ruler className="h-4 w-4" />
                <span>Ukuran Pot</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#1C2620]">
                {plant.potSize}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E3E0D6] bg-[#F7F6F1] p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2B593F]">
                <Sun className="h-4 w-4" />
                <span>Sinar Matahari</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#1C2620]">
                {plant.sunlight}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E3E0D6] bg-[#F7F6F1] p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2B593F]">
                <Droplets className="h-4 w-4" />
                <span>Penyiraman</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#1C2620]">
                {plant.wateringTip}
              </p>
            </div>
          </div>

          {/* Delivery Policy Note */}
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-[#FDF3E7] p-3.5 text-xs leading-relaxed text-[#7C4710]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B76E22]" />
            <span>{BUSINESS_INFO.deliveryPolicyNote}</span>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#D4DCD6] px-5 py-3 text-sm font-semibold text-[#1C2620] hover:bg-[#F7F6F1]"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOrderWhatsApp(plant);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2B593F] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1F432F]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Pesan via WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
