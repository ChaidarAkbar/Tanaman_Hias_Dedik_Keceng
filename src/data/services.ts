import type { GardenPortfolioItem, GardenService } from '../types';

export const GARDEN_SERVICES: GardenService[] = [
  {
    id: 'pembuatan-taman',
    title: 'Pembuatan Taman Rumah & Kafe',
    subtitle: 'Dari lahan kosong hingga taman siap nikmati',
    description:
      'Dikerjakan langsung oleh suami Ibu Nanik beserta tim berpengalaman di Malang. Mulai dari taman minimalis depan rumah, taman tropis asri, hingga sudut hijau estetik untuk kafe.',
    highlights: [
      'Survei lokasi langsung ke area Kota Malang',
      'Pemilihan tanaman disesuaikan arah matahari & anggaran',
      'Pemasangan rumput, batu pijakan, dan media tanam subur',
    ],
    iconName: 'trees',
  },
  {
    id: 'penanaman-penataan-pot',
    title: 'Jasa Penanaman & Penataan Pot',
    subtitle: 'Rapi untuk teras, balkon, dan ruang usaha',
    description:
      'Sudah punya area teras atau sudut kafe namun bingung menatanya? Kami bantu memilihkan pot, media tanam poros, sekaligus menanam dan menata komposisinya di lokasi Anda.',
    highlights: [
      'Ganti media tanam & repotting tanaman besar',
      'Komposisi tanaman indoor & outdoor yang serasi',
      'Bisa sekalian kirim tanaman langsung dari kios Splendid',
    ],
    iconName: 'sprout',
  },
  {
    id: 'perawatan-berkala',
    title: 'Perawatan Taman Berkala',
    subtitle: 'Taman tetap hijau, rapi, dan rajin berbunga',
    description:
      'Layanan perawatan panggilan untuk rumah tinggal maupun kafe yang sibuk. Meliputi pemangkasan bentuk, pembersihan gulma, pemupukan, hingga peremajaan tanaman yang layu.',
    highlights: [
      'Pangkas rapi bugenvil, bonsai, dan tanaman pagar',
      'Pemupukan organik & penanganan hama ringan',
      'Bisa panggilan sekali datang atau jadwal bulanan',
    ],
    iconName: 'scissors',
  },
];

export const GARDEN_PORTFOLIO: GardenPortfolioItem[] = [
  {
    id: 'taman-blimbing',
    title: 'Taman Depan Rumah Minimalis',
    location: 'Blimbing, Kota Malang',
    category: 'Pembuatan Taman Rumah',
    description:
      'Penataan rumput gajah mini, batu pijakan alam, palem peneduh, serta aksen bugenvil merah muda agar halaman tetap cerah dan mudah dirawat.',
    imageUrl: '/images/taman-rumah-blimbing.jpg',
  },
  {
    id: 'kafe-suhat',
    title: 'Sudut Hijau Outdoor Kafe',
    location: 'Soekarno Hatta, Kota Malang',
    category: 'Dekorasi Kafe',
    description:
      'Kombinasi pot terakota berisi monstera, palem kuning, dan tanaman berbunga di sepanjang area duduk luar agar pengunjung merasa teduh dan betah.',
    imageUrl: '/images/taman-kafe-suhat.jpg',
  },
  {
    id: 'perawatan-lowokwaru',
    title: 'Peremajaan & Perawatan Taman Belakang',
    location: 'Lowokwaru, Kota Malang',
    category: 'Perawatan Berkala',
    description:
      'Pemangkasan semak, penggantian media tanam, serta penambahan deretan anggrek tanah ungu di tepi jalur koral halaman belakang.',
    imageUrl:
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'teras-klojen',
    title: 'Penataan Teras Bugenvil & Bonsai',
    location: 'Klojen, Kota Malang',
    category: 'Penataan Pot & Teras',
    description:
      'Penataan koleksi bonsai serut dan bugenvil variegata pada rak kayu teras rumah keluarga sehingga rapi, sejuk, dan tertata proporsional.',
    imageUrl: '/images/hero-nursery.jpg',
  },
];
