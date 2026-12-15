import type { Plant, PlantCategory, PresetPhoto } from '../types';

export const PLANT_CATEGORIES: ('Semua' | PlantCategory)[] = [
  'Semua',
  'Bugenvil',
  'Bonsai',
  'Anggrek Tanah',
  'Tanaman Kafe & Dekorasi',
];

export const PRESET_PHOTOS: PresetPhoto[] = [
  {
    label: 'Bugenvil Variegata Pink Fanta',
    category: 'Bugenvil',
    url: '/images/bugenvil-variegata.jpg',
  },
  {
    label: 'Bugenvil Singapura Merah Muda',
    category: 'Bugenvil',
    url: '/images/bugenvil-singapura.jpg',
  },
  {
    label: 'Bonsai Serut Gaya Berliku',
    category: 'Bonsai',
    url: '/images/bonsai-serut.jpg',
  },
  {
    label: 'Bonsai Beringin Kimeng',
    category: 'Bonsai',
    url: '/images/bonsai-kimeng.jpg',
  },
  {
    label: 'Bonsai Santigi Mini',
    category: 'Bonsai',
    url: '/images/bonsai-santigi.jpg',
  },
  {
    label: 'Anggrek Tanah Ungu',
    category: 'Anggrek Tanah',
    url: '/images/anggrek-ungu.jpg',
  },
  {
    label: 'Anggrek Tanah Kuning Cerah',
    category: 'Anggrek Tanah',
    url: '/images/anggrek-kuning.jpg',
  },
  {
    label: 'Bibit Krokot Pot Mini',
    category: 'Tanaman Kafe & Dekorasi',
    url: 'https://images.unsplash.com/photo-1548606704-a0d13ff18241?auto=format&fit=crop&w=900&q=80',
  },
  {
    label: 'Monstera Deliciosa Kafe',
    category: 'Tanaman Kafe & Dekorasi',
    url: '/images/monstera-kafe.jpg',
  },
  {
    label: 'Palem Kuning Pot Terakota',
    category: 'Tanaman Kafe & Dekorasi',
    url: '/images/palem-kuning.jpg',
  },
];

export const INITIAL_PLANTS: Plant[] = [
  {
    id: 'bugenvil-variegata-pink-fanta',
    name: 'Bugenvil Variegata Pink Fanta',
    category: 'Bugenvil',
    price: 45000,
    status: 'Tersedia',
    isBestSeller: true,
    imageUrl: '/images/bugenvil-variegata.jpg',
    shortDescription:
      'Daun belang hijau-krem berpadu bunga pink fanta cerah. Rajin berbunga dan tahan panas halaman rumah.',
    fullDescription:
      'Bugenvil Variegata Pink Fanta menjadi favorit pelanggan di Pasar Bunga Splendid karena warna daunnya tetap cantik bahkan saat belum mekar penuh. Cocok untuk pagar depan rumah, teras cerah, atau titik warna di halaman kafe Kota Malang.',
    potSize: 'Pot diameter 22 cm (tinggi ±45–55 cm)',
    sunlight: 'Matahari penuh (6+ jam per hari)',
    wateringTip: 'Siram secukupnya saat media mulai kering agar bunga lebat.',
  },
  {
    id: 'bugenvil-singapura-rimba-merah-muda',
    name: 'Bugenvil Singapura Rimba Merah Muda',
    category: 'Bugenvil',
    price: 65000,
    status: 'Tersedia',
    isBestSeller: true,
    imageUrl: '/images/bugenvil-singapura.jpg',
    shortDescription:
      'Tajuk rimbun membulat dengan bunga merah muda rapat. Sangat cantik diletakkan di depan teras.',
    fullDescription:
      'Varian Bugenvil Singapura dikenal memiliki percabangan pendek yang rapat dan rajin berbunga serempak. Tidak cepat menjalar liar sehingga rapi diletakkan di pot teras rumah minimalis maupun area duduk luar kafe.',
    potSize: 'Pot diameter 25 cm (tajuk rimbun ±50 cm)',
    sunlight: 'Matahari penuh (minimal 5–6 jam)',
    wateringTip: 'Siram pagi hari dan pangkas ringan setelah masa mekar selesai.',
  },
  {
    id: 'bonsai-serut-tegak-berliku',
    name: 'Bonsai Serut Gaya Tegak Berliku',
    category: 'Bonsai',
    price: 850000,
    status: 'Tersedia',
    imageUrl: '/images/bonsai-serut.jpg',
    shortDescription:
      'Batang putih kecokelatan berkarakter tua dengan liukan alami dan kanopi daun hijau halus yang sudah jadi.',
    fullDescription:
      'Bonsai Serut (Streblus asper) rawatan lama dengan gerak batang tegak berliku yang luwes. Sudah tertanam rapi di pot keramik ceper dan siap memperindah teras rumah, ruang tamu semi-outdoor, atau pajangan utama kafe.',
    potSize: 'Pot bonsai keramik 32 cm (tinggi ±42 cm)',
    sunlight: 'Matahari pagi hingga siang (4–6 jam)',
    wateringTip: 'Siram merata setiap pagi; jaga media tetap lembap namun poros.',
  },
  {
    id: 'bonsai-beringin-kimeng-dewasa',
    name: 'Bonsai Beringin Kimeng Dewasa',
    category: 'Bonsai',
    price: 1250000,
    status: 'Tanyakan Ketersediaan',
    imageUrl: '/images/bonsai-kimeng.jpg',
    shortDescription:
      'Koleksi bonsai dewasa berakar gantung kokoh dengan tajuk padat membulat. Tahan banting dan mudah dirawat.',
    fullDescription:
      'Bonsai Beringin Kimeng (Ficus microcarpa) kelas koleksi dengan akar sulur mapan dan kanopi daun rimbun sehat. Karena tiap pohon memiliki karakter unik, silakan tanyakan ketersediaan dan foto terbaru stok di kios Ibu Nanik.',
    potSize: 'Pot keramik glasir 40 cm (tinggi ±55 cm)',
    sunlight: 'Matahari penuh atau teduh terang',
    wateringTip: 'Siram 1 kali sehari dan semprot halus daunnya saat cuaca terik.',
  },
  {
    id: 'bonsai-santigi-mini-meja',
    name: 'Bonsai Santigi Mini Meja',
    category: 'Bonsai',
    price: 550000,
    status: 'Tersedia',
    imageUrl: '/images/bonsai-santigi.jpg',
    shortDescription:
      'Ukuran ringkas untuk meja teras atau rak taman. Batang gelap bertekstur tua dengan daun kecil mengilap.',
    fullDescription:
      'Bonsai Santigi ukuran mame/mini yang sangat pas bagi pemula maupun kolektor dengan ruang terbatas. Tampilan kayunya elegan dan tidak memakan tempat, cocok sebagai hadiah spesial ataupun hiasan meja teras.',
    potSize: 'Pot keramik mini 18 cm (tinggi ±24 cm)',
    sunlight: 'Matahari penuh (cahaya langsung 5+ jam)',
    wateringTip: 'Siram pagi dan sore jika cuaca panas karena pot berukuran ringkas.',
  },
  {
    id: 'anggrek-tanah-ungu',
    name: 'Anggrek Tanah Ungu (Spathoglottis)',
    category: 'Anggrek Tanah',
    price: 35000,
    status: 'Tersedia',
    isBestSeller: true,
    imageUrl: '/images/anggrek-ungu.jpg',
    shortDescription:
      'Anggrek taman yang mudah hidup di tanah maupun pot. Tangkai bunga ungu cerah mekar bergantian sepanjang tahun.',
    fullDescription:
      'Anggrek Tanah Ungu (Spathoglottis plicata) cocok ditanam di pinggir jalan setapak taman, halaman rumah, maupun pot teras. Perawatannya jauh lebih mudah dibanding anggrek tempel dan sangat cocok dengan iklim sejuk Kota Malang.',
    potSize: 'Polybag / pot diameter 18 cm (siap berbunga)',
    sunlight: 'Matahari pagi hingga teduh terang',
    wateringTip: 'Siram pagi atau sore; gunakan media tanah poros campur sekam.',
  },
  {
    id: 'anggrek-tanah-kuning-cerah',
    name: 'Anggrek Tanah Kuning Cerah',
    category: 'Anggrek Tanah',
    price: 40000,
    status: 'Tanyakan Ketersediaan',
    imageUrl: '/images/anggrek-kuning.jpg',
    shortDescription:
      'Warna bunga kuning keemasan yang menyegarkan pekarangan. Cocok dikombinasikan dengan anggrek ungu.',
    fullDescription:
      'Varian anggrek tanah berkelopak kuning cerah yang membawa kesan hangat dan ceria di halaman rumah. Sering dipesan untuk lis taman depan rumah maupun hiasan jalur masuk kafe taman.',
    potSize: 'Pot diameter 18 cm (rumpun sehat 2–3 tunas)',
    sunlight: 'Matahari pagi langsung (3–5 jam)',
    wateringTip: 'Jaga media lembap tetapi tidak tergenang air.',
  },
  {
    id: 'bibit-krokot-pot-mini',
    name: 'Bibit Krokot / Tanaman Hias Kecil Pot Mini',
    category: 'Tanaman Kafe & Dekorasi',
    price: 10000,
    status: 'Tersedia',
    imageUrl:
      'https://images.unsplash.com/photo-1548606704-a0d13ff18241?auto=format&fit=crop&w=900&q=80',
    shortDescription:
      'Tanaman berbunga mungil warna-warni dalam pot mini. Ramah di kantong untuk meja belajar, balkon, atau kado.',
    fullDescription:
      'Pilihan ekonomis mulai Rp10.000 yang sangat disukai pelajar, ibu rumah tangga, dan pemilik kafe untuk mempermanis meja outdoor. Mudah diperbanyak dan cepat rimbun terkena sinar matahari pagi.',
    potSize: 'Pot mini diameter 10–12 cm',
    sunlight: 'Matahari pagi hingga penuh',
    wateringTip: 'Siram ringan setiap pagi; bunga mekar indah saat terkena matahari.',
  },
  {
    id: 'monstera-deliciosa-kafe',
    name: 'Monstera Deliciosa Dekorasi Kafe',
    category: 'Tanaman Kafe & Dekorasi',
    price: 95000,
    status: 'Tersedia',
    isBestSeller: true,
    imageUrl: '/images/monstera-kafe.jpg',
    shortDescription:
      'Daun hijau pekat berbelah estetik yang langsung menghidupkan sudut ruangan, ruang tamu, atau area duduk kafe.',
    fullDescription:
      'Monstera Deliciosa pilihan dengan daun sehat mengilap dan akar kuat. Sangat populer di kalangan pemilik kedai kopi dan rumah modern di Kota Malang karena tampilannya bersih, tropis, dan mudah dirawat di dalam ruangan terang.',
    potSize: 'Pot diameter 25 cm (tinggi ±55–65 cm)',
    sunlight: 'Cahaya tidak langsung / teduh terang (indoor)',
    wateringTip: 'Siram 2–3 kali seminggu; lap daun berkala agar tetap mengilap.',
  },
  {
    id: 'palem-kuning-terakota',
    name: 'Palem Kuning Indoor Pot Terakota',
    category: 'Tanaman Kafe & Dekorasi',
    price: 120000,
    status: 'Tersedia',
    imageUrl: '/images/palem-kuning.jpg',
    shortDescription:
      'Rumpun daun menjuntai lembut dalam pot terakota hangat. Memberi nuansa sejuk alami di sudut ruang keluarga.',
    fullDescription:
      'Palem Kuning dikenal membantu menyegarkan udara ruangan dan menciptakan suasana tropis yang menenangkan. Dipadukan dengan pot terakota bernuansa bumi sehingga siap langsung dipajang tanpa perlu ganti pot.',
    potSize: 'Pot terakota diameter 28 cm (tinggi ±90–110 cm)',
    sunlight: 'Teduh terang dekat jendela atau teras',
    wateringTip: 'Siram 2–3 kali seminggu; keluarkan ke teras 1x seminggu untuk cahaya pagi.',
  },
];
