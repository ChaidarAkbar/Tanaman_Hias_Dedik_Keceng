import type { Review } from '../types';

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Bu Ratna Wijaya',
    roleOrArea: 'Ibu Rumah Tangga • Klojen, Malang',
    rating: 5,
    comment:
      'Sudah dua kali beli bugenvil variegata di kios Ibu Nanik. Tanamannya segar, rimbun, dan Ibu Nanik sabar sekali menjelaskan cara merawat supaya cepat berbunga. Sekarang katalognya bisa dilihat dari HP, jadi makin praktis sebelum datang ke Splendid.',
    dateLabel: '2 minggu lalu',
  },
  {
    id: 'rev-2',
    name: 'Mas Dimas Pratama',
    roleOrArea: 'Pemilik Kedai Kopi • Lowokwaru, Malang',
    rating: 5,
    comment:
      'Pesan 6 pot monstera dan palem kuning sekaligus pakai jasa penataan sudut outdoor kafe dari Bapak. Pengerjaannya rapi, tanamannya sehat-sehat, dan pengantarannya aman sampai lokasi tanpa ada daun patah.',
    dateLabel: '1 bulan lalu',
  },
  {
    id: 'rev-3',
    name: 'Pak Hendro Santoso',
    roleOrArea: 'Penghobi Bonsai • Blimbing, Malang',
    rating: 5,
    comment:
      'Bonsai serut di Dedik Keceng karakternya bagus dan harganya masih sangat masuk akal untuk kualitas rawatan lama. Enak juga karena bisa cek stok dan tanya-tanya lewat WhatsApp dulu sebelum mampir.',
    dateLabel: '1 bulan lalu',
  },
  {
    id: 'rev-4',
    name: 'Mbak Nadia Kusuma',
    roleOrArea: 'Keluarga Muda • Sukun, Malang',
    rating: 4,
    comment:
      'Beli anggrek tanah ungu dan beberapa pot krokot mini untuk teras rumah baru. Dikirim pagi-pagi masih segar semua, plus dikasih tips adaptasi tanaman baru. Sangat ramah pelayanannya!',
    dateLabel: '2 bulan lalu',
  },
];
