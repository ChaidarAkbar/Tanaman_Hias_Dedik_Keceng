import { BUSINESS_INFO } from '../data/business';
import type { Plant } from '../types';

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/\s+/g, '');
}

export type DeliveryMethod = 'pickup' | 'delivery';

export function buildPlantOrderMessage(params: {
  plant: Plant;
  buyerName: string;
  method: DeliveryMethod;
  address: string;
}): string {
  const { plant, buyerName, method, address } = params;
  const formattedPrice = formatRupiah(plant.price);
  const introName = buyerName.trim() ? `saya ${buyerName.trim()} ` : 'saya ';
  const methodText =
    method === 'pickup'
      ? 'Ambil langsung di toko (Pasar Bunga Splendid)'
      : `Antar Wilayah Kota Malang${address.trim() ? ` - ${address.trim()}` : ''}`;

  return `Halo Ibu Nanik (Dedik Keceng), ${introName}ingin memesan *${plant.name}* (${formattedPrice}) [dari website]. Metode: ${methodText}. Apakah stoknya tersedia?`;
}

export function buildGardenConsultMessage(params: {
  senderName: string;
  serviceType: string;
  areaMalang: string;
  notes: string;
}): string {
  const { senderName, serviceType, areaMalang, notes } = params;
  const introName = senderName.trim() ? `saya ${senderName.trim()} ` : 'saya ';
  const areaPart = areaMalang.trim()
    ? ` Lokasi di area ${areaMalang.trim()}, Kota Malang.`
    : ' Lokasi di wilayah Kota Malang.';
  const notesPart = notes.trim() ? ` Catatan: ${notes.trim()}.` : '';

  return `Halo Ibu Nanik & Bapak (Dedik Keceng), ${introName}ingin berkonsultasi dan menjadwalkan survei untuk layanan *${serviceType}* [dari website].${areaPart}${notesPart} Mohon informasinya ya, terima kasih.`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
