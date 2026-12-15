import type { CareGuide } from '../types';

export const CARE_GUIDES: CareGuide[] = [
  {
    id: 'care-bugenvil',
    plantType: 'Bugenvil',
    title: 'Cara Merawat Bugenvil agar Rajin Berbunga',
    summary:
      'Kunci bugenvil mekar rimbun adalah sinar matahari penuh, penyiraman tidak berlebihan, dan pemangkasan rutin.',
    sunlight: 'Matahari penuh minimal 6 jam/hari',
    watering: 'Siram saat permukaan tanah mulai kering',
    steps: [
      'Letakkan di tempat paling terbuka yang terkena matahari langsung pagi hingga sore. Jika terlalu teduh, bugenvil hanya subur daun tanpa bunga.',
      'Terapkan teknik stres air ringan saat ingin memancing bunga: kurangi penyiraman 3–4 hari hingga daun agak sedikit lemas, lalu siram kembali seperti biasa dan beri pupuk pembungaan.',
      'Pangkas ujung ranting tua setelah bunga rontok. Tunas muda yang tumbuh setelah pemangkasan akan membawa bakal bunga baru yang lebih rapat.',
      'Gunakan media tanam poros (campuran tanah taman, sekam bakar, dan kompos) agar air tidak menggenang di akar.',
    ],
    proTip:
      'Tips Ibu Nanik: Jangan terlalu sering memakai pupuk tinggi nitrogen (penumbuh daun) saat ingin bugenvil berbunga lebat.',
  },
  {
    id: 'care-bonsai',
    plantType: 'Bonsai',
    title: 'Panduan Dasar Merawat Bonsai untuk Pemula',
    summary:
      'Bonsai tidak serumit bayangan—cukup kenali kebutuhan air pot ceper, arah cahaya matahari, dan jadwal pangkas ringan.',
    sunlight: 'Matahari pagi–siang (4–6 jam)',
    watering: 'Setiap pagi merata hingga air keluar dari lubang pot',
    steps: [
      'Karena pot bonsai relatif ceper, media tanam lebih cepat mengering. Cek kelembapan tanah tiap pagi dengan menyentuh permukaan media.',
      'Siram perlahan menggunakan gembor halus agar media tidak tergerus dan seluruh akar mendapat air secara merata.',
      'Berikan pupuk lepas lambat (slow release) atau pupuk organik cair dosis ringan setiap 3–4 minggu sekali untuk menjaga daun tetap segar.',
      'Lakukan pemangkasan tunas liar yang keluar dari siluet bentuk pohon setiap 1–2 bulan, serta putar posisi pot tiap 2 minggu agar pertumbuhan daun seimbang.',
    ],
    proTip:
      'Tips Bapak: Jika ragu saat ingin memotong cabang utama atau mengganti media bonsai, Anda bisa foto pohonnya lalu konsultasikan via WhatsApp kami.',
  },
  {
    id: 'care-anggrek-tanah',
    plantType: 'Anggrek Tanah',
    title: 'Tips Merawat Anggrek Tanah di Pekarangan',
    summary:
      'Anggrek tanah (Spathoglottis) sangat bersahabat untuk taman rumah Malang asalkan medianya gembur dan tidak becek.',
    sunlight: 'Matahari pagi (3–5 jam) atau teduh terang',
    watering: '1 kali sehari pagi/sore, kurangi saat musim hujan',
    steps: [
      'Gunakan media tanam poros berupa campuran sekam bakar, pakis cacah atau cocopeat sedikit, dan tanah gembur agar akar mudah bernapas.',
      'Siram di pagi atau sore hari tepat pada bagian media tanam. Hindari membiarkan air menggenang di pangkal umbi agar tidak busuk.',
      'Buang tangkai bunga yang sudah benar-benar kering hingga pangkalnya untuk merangsang munculnya tangkai bunga baru.',
      'Berikan pupuk kompos tipis di sekeliling rumpun sebulan sekali agar warna bunga ungu atau kuning tetap cerah dan rumpun cepat beranak.',
    ],
    proTip:
      'Tips Ibu Nanik: Anggrek tanah makin cantik bila ditanam berkelompok 3–5 pot di tepi taman yang terkena matahari pagi.',
  },
  {
    id: 'care-adaptasi',
    plantType: 'Tanaman Baru',
    title: 'Tips Adaptasi Tanaman Baru Setelah Dibeli dari Pasar',
    summary:
      'Langkah sederhana di 7 hari pertama agar tanaman baru tidak stres saat berpindah lingkungan ke rumah Anda.',
    sunlight: 'Teduh terang 3–5 hari pertama',
    watering: 'Siram secukupnya segera setelah tiba di rumah',
    steps: [
      'Setelah sampai di rumah, letakkan tanaman di teras teduh yang tetap mendapat udara segar selama 3–5 hari agar akar beradaptasi dengan suhu baru.',
      'Jangan langsung membongkar media atau mengganti pot pada hari yang sama kecuali pot pecah. Biarkan tanaman tenang minimal 1 minggu terlebih dahulu.',
      'Cek kelembapan media; bila kering karena perjalanan, siram perlahan sampai air meresap rata ke seluruh akar.',
      'Setelah daun tampak segar dan tegak selama seminggu, pindahkan bertahap ke posisi tetapnya (panas penuh untuk bugenvil, atau sudut terang untuk monstera & palem).',
    ],
    proTip:
      'Tips Ibu Nanik: Wajar bila 1–2 daun tua menguning di minggu pertama. Cukup gunting daun tersebut, tanaman akan segera menumbuhkan tunas baru.',
  },
];
