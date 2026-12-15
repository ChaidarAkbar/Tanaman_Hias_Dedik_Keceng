import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Trees,
  X,
} from 'lucide-react';
import {
  buildGardenConsultMessage,
  buildWhatsAppUrl,
} from '../utils/format';
import { burstFromEvent } from '../utils/petalBurst';

interface GardenConsultModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  'Pembuatan Taman Rumah & Kafe',
  'Jasa Penanaman & Penataan Pot',
  'Perawatan Taman Berkala',
];

export function GardenConsultModal({
  isOpen,
  initialService,
  onClose,
}: GardenConsultModalProps) {
  const [senderName, setSenderName] = useState('');
  const [serviceType, setServiceType] = useState(
    initialService || SERVICE_OPTIONS[0],
  );
  const [areaMalang, setAreaMalang] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialService) {
      setServiceType(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const previewMessage = buildGardenConsultMessage({
    senderName,
    serviceType,
    areaMalang,
    notes,
  });
  const waUrl = buildWhatsAppUrl(previewMessage);

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-[#1C2620]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="garden-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF1EC] px-3 py-1 text-xs font-semibold text-[#2B593F]">
              <Trees className="h-3.5 w-3.5" />
              Jasa Taman Keluarga Dedik Keceng
            </span>
            <h3
              id="garden-modal-title"
              className="mt-2 font-serif text-2xl font-semibold text-[#1C2620]"
            >
              Jadwalkan Survei & Konsultasi
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F6F1] text-[#1C2620] hover:bg-[#EBF1EC]"
            aria-label="Tutup jendela konsultasi jasa taman"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-2 text-sm text-[#526058]">
          Dikerjakan langsung oleh suami Ibu Nanik untuk area rumah tinggal
          maupun kafe di wilayah Kota Malang.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="garden-name"
              className="block text-sm font-semibold text-[#1C2620]"
            >
              Nama Anda{' '}
              <span className="font-normal text-[#526058]">(opsional)</span>
            </label>
            <input
              id="garden-name"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Contoh: Pak Budi / Pemilik Kafe Senja"
              className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-2.5 text-sm text-[#1C2620] placeholder:text-[#526058]/70 focus:border-[#2B593F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
            />
          </div>

          <div>
            <label
              htmlFor="garden-service-select"
              className="block text-sm font-semibold text-[#1C2620]"
            >
              Jenis Layanan yang Dibutuhkan
            </label>
            <select
              id="garden-service-select"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-2.5 text-sm text-[#1C2620] focus:border-[#2B593F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="garden-area"
              className="flex items-center gap-1.5 text-sm font-semibold text-[#1C2620]"
            >
              <MapPin className="h-4 w-4 text-[#2B593F]" />
              <span>Kecamatan / Area di Kota Malang</span>
            </label>
            <input
              id="garden-area"
              type="text"
              value={areaMalang}
              onChange={(e) => setAreaMalang(e.target.value)}
              placeholder="Contoh: Blimbing, Klojen, Lowokwaru, Sukun"
              className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-2.5 text-sm text-[#1C2620] placeholder:text-[#526058]/70 focus:border-[#2B593F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
            />
          </div>

          <div>
            <label
              htmlFor="garden-notes"
              className="block text-sm font-semibold text-[#1C2620]"
            >
              Gambaran Singkat Lahan / Kebutuhan{' '}
              <span className="font-normal text-[#526058]">(opsional)</span>
            </label>
            <textarea
              id="garden-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Halaman depan sekitar 3x4 meter, ingin nuansa tropis dengan bugenvil"
              className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-2.5 text-sm text-[#1C2620] placeholder:text-[#526058]/70 focus:border-[#2B593F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
            />
          </div>

          <div className="rounded-2xl border border-[#C9DACF] bg-[#EBF1EC]/55 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B593F]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Pratinjau Pesan WhatsApp
              </span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#2B593F]">
                Ada penanda [dari website]
              </span>
            </div>
            <p className="mt-2 whitespace-pre-wrap rounded-xl bg-white p-3 text-xs leading-relaxed text-[#1C2620]">
              {previewMessage}
            </p>
          </div>
        </div>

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
            <span>Kirim & Jadwalkan via WA</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" />
          </a>
        </div>
      </div>
    </div>
  );
}
