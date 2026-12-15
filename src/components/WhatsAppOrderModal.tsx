import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Info,
  MapPin,
  MessageCircle,
  Store,
  Truck,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import type { Plant } from '../types';
import {
  buildPlantOrderMessage,
  buildWhatsAppUrl,
  formatRupiah,
  type DeliveryMethod,
} from '../utils/format';
import { burstFromEvent } from '../utils/petalBurst';

interface WhatsAppOrderModalProps {
  plant: Plant | null;
  onClose: () => void;
}

export function WhatsAppOrderModal({
  plant,
  onClose,
}: WhatsAppOrderModalProps) {
  const [buyerName, setBuyerName] = useState('');
  const [method, setMethod] = useState<DeliveryMethod>('pickup');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (!plant) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [plant, onClose]);

  if (!plant) return null;

  const previewMessage = buildPlantOrderMessage({
    plant,
    buyerName,
    method,
    address,
  });
  const waUrl = buildWhatsAppUrl(previewMessage);

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-[#1C2620]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF1EC] px-3 py-1 text-xs font-semibold text-[#2B593F]">
              <MessageCircle className="h-3.5 w-3.5" />
              Konfirmasi Pesanan WhatsApp
            </span>
            <h3
              id="wa-modal-title"
              className="mt-2 font-serif text-2xl font-semibold text-[#1C2620]"
            >
              Pesan ke Ibu Nanik
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F6F1] text-[#1C2620] hover:bg-[#EBF1EC]"
            aria-label="Tutup jendela pesan WhatsApp"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Selected Plant Summary */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#E3E0D6] bg-[#F7F6F1] p-3.5">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#526058]">
              Tanaman dipilih
            </p>
            <p className="truncate font-serif text-base font-semibold text-[#1C2620]">
              {plant.name}
            </p>
          </div>
          <span className="shrink-0 font-serif text-lg font-bold text-[#2B593F]">
            {formatRupiah(plant.price)}
          </span>
        </div>

        {/* Form Fields */}
        <div className="mt-5 space-y-4">
          {/* Buyer Name */}
          <div>
            <label
              htmlFor="wa-buyer-name"
              className="block text-sm font-semibold text-[#1C2620]"
            >
              Nama Anda{' '}
              <span className="font-normal text-[#526058]">(opsional)</span>
            </label>
            <input
              id="wa-buyer-name"
              type="text"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              placeholder="Contoh: Bu Sari / Mas Andi"
              className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-2.5 text-sm text-[#1C2620] placeholder:text-[#526058]/70 focus:border-[#2B593F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
            />
          </div>

          {/* Delivery Method Radio */}
          <div>
            <span className="block text-sm font-semibold text-[#1C2620]">
              Pilih Metode Pengambilan
            </span>
            <div className="mt-2 grid gap-2.5">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                  method === 'pickup'
                    ? 'border-[#2B593F] bg-[#EBF1EC]/70 ring-1 ring-[#2B593F]'
                    : 'border-[#E3E0D6] bg-white hover:border-[#2B593F]/40'
                }`}
              >
                <input
                  type="radio"
                  name="delivery-method"
                  value="pickup"
                  checked={method === 'pickup'}
                  onChange={() => setMethod('pickup')}
                  className="mt-1 h-4 w-4 accent-[#2B593F]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#1C2620]">
                    <Store className="h-4 w-4 text-[#2B593F]" />
                    <span>Ambil Langsung di Toko</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#526058]">
                    Pasar Bunga Splendid, Kota Malang (Buka tiap hari
                    06.30–17.00 WIB)
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                  method === 'delivery'
                    ? 'border-[#2B593F] bg-[#EBF1EC]/70 ring-1 ring-[#2B593F]'
                    : 'border-[#E3E0D6] bg-white hover:border-[#2B593F]/40'
                }`}
              >
                <input
                  type="radio"
                  name="delivery-method"
                  value="delivery"
                  checked={method === 'delivery'}
                  onChange={() => setMethod('delivery')}
                  className="mt-1 h-4 w-4 accent-[#2B593F]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#1C2620]">
                    <Truck className="h-4 w-4 text-[#2B593F]" />
                    <span>Antar Wilayah Kota Malang</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#526058]">
                    Diantar langsung agar pot & daun tetap segar sampai tujuan
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Conditional Address for Kota Malang Delivery */}
          {method === 'delivery' && (
            <div>
              <label
                htmlFor="wa-malang-address"
                className="flex items-center gap-1.5 text-sm font-semibold text-[#1C2620]"
              >
                <MapPin className="h-4 w-4 text-[#2B593F]" />
                <span>Alamat Singkat di Kota Malang</span>
              </label>
              <input
                id="wa-malang-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Contoh: Jl. Soekarno Hatta No. 12, Lowokwaru"
                className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-2.5 text-sm text-[#1C2620] placeholder:text-[#526058]/70 focus:border-[#2B593F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
              />
            </div>
          )}

          {/* Soft Policy Notice */}
          <div className="flex items-start gap-2.5 rounded-2xl border border-[#E7C9A9] bg-[#FDF3E7] p-3.5 text-xs leading-relaxed text-[#7C4710]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B76E22]" />
            <p>{BUSINESS_INFO.deliveryPolicyNote}</p>
          </div>

          {/* Live WhatsApp Message Preview */}
          <div className="rounded-2xl border border-[#C9DACF] bg-[#EBF1EC]/55 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B593F]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Pratinjau Pesan WhatsApp Otomatis
              </span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#2B593F]">
                Ada penanda [dari website]
              </span>
            </div>
            <p className="mt-2 whitespace-pre-wrap rounded-xl bg-white p-3 text-xs leading-relaxed text-[#1C2620] shadow-2xs">
              {previewMessage}
            </p>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#D4DCD6] px-5 py-3 text-sm font-semibold text-[#1C2620] hover:bg-[#F7F6F1]"
          >
            Batal
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              burstFromEvent(e);
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2B593F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1F432F]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Lanjut ke WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" />
          </a>
        </div>
      </div>
    </div>
  );
}
