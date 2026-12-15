# Web Demo Interaktif — Usaha Tanaman Hias Dedik Keceng (Ibu Nanik)

Prototipe web katalog digital ramah ponsel & panel admin sederhana untuk **Usaha Tanaman Hias Dedik Keceng** di **Pasar Bunga Splendid, Kel. Kauman, Kec. Klojen, Kota Malang**. Disiapkan untuk live demo presentasi proposal MKU Pancasila (tahap implementasi penuh pada MKU Kewarganegaraan).

## Fitur Utama
1. **Beranda & Profil Kios + Google Maps**: Hero hangat bernuansa Botanical Calm Green & Soft Bougainvillea Pink, jam operasional (06.30–17.00 WIB), kebijakan khusus wilayah Kota Malang, serta peta lokasi Pasar Bunga Splendid.
2. **Katalog Tanaman Interaktif**: 10 produk awal realistis (Bugenvil, Bonsai, Anggrek Tanah, Tanaman Kafe & Dekorasi), filter kategori, pencarian real-time, dan modal detail perawatan.
3. **Pemesanan WhatsApp Otomatis (`[dari website]`)**: Modal konfirmasi dengan pilihan *Ambil Langsung di Toko* atau *Antar Wilayah Kota Malang*, catatan kesegaran tanaman, dan pratinjau pesan otomatis bertanda `[dari website]`.
4. **Jasa Taman & Galeri Hasil Karya**: 3 layanan utama oleh suami Ibu Nanik, galeri proyek taman di Kota Malang, serta modal penjadwalan survei via WhatsApp.
5. **Panduan Perawatan Pascabeli**: Accordion praktis untuk Bugenvil, Bonsai, Anggrek Tanah, dan adaptasi tanaman baru.
6. **Ulasan Pelanggan (`localStorage`)**: 4 ulasan autentik + form *Tulis Ulasan* yang langsung tersimpan di peramban.
7. **Panel Admin Sederhana untuk Ibu Nanik (`/admin`)**: Login 1-klik atau PIN Demo (`1234`), sakelar status 1-klik (`Tersedia` ↔ `Tanyakan Ketersediaan`), tambah/edit/hapus tanaman, pilihan foto bawaan maupun URL custom, serta tombol **Reset Data Demo**.

## Efek Visual & Animasi (Biar Profil Toko Terasa Hidup)
- **Scene 3D Hero**: foto kios di dalam bingkai yang miring mengikuti kursor (di HP bergerak pelan dengan sendirinya), ranting bugenvil SVG yang **menyembul keluar dari bingkai**, lencana jam buka & rating yang melayang di kedalaman berbeda.
- **Kelopak bugenvil 3D berjatuhan**: dua lapisan (belakang tajam, depan besar & blur) untuk efek kedalaman.
- **Semburan kelopak** saat menekan tombol utama (Lihat Katalog, Pesan via WA, Konsultasi, Kirim Ulasan, Simpan di Admin).
- **Angka statistik menghitung naik**, **pita berjalan bersilang** hijau–pink, **kartu produk & galeri miring 3D** dengan kilau cahaya, animasi muncul saat digulir, accordion perawatan yang mulus, garis progres baca di atas, menu aktif otomatis, dan **tombol WhatsApp melayang**.
- Semua animasi otomatis dimatikan bila perangkat mengaktifkan mode *Kurangi Gerakan* (aksesibilitas).

## Cara Menjalankan di Lokal
```bash
npm install
npm run dev
```
Lalu buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`).

## Tips Mengambil Screenshot 16:10 untuk Presentasi
1. Buka `http://localhost:5173` di Google Chrome / Edge.
2. Tekan `F12` → aktifkan **Toggle Device Toolbar** (`Ctrl + Shift + M`).
3. Pilih **Responsive** dan atur ukuran layar ke **`1440 x 900`** (rasio 16:10) atau **`1280 x 800`**.
4. Klik ikon titik tiga di pojok kanan atas bar Device Toolbar → pilih **Capture screenshot** (untuk tampilan Hero 16:10) atau **Capture full size screenshot**.
5. Untuk bukti tampilan ramah ponsel, ubah ukuran ke **`390 x 844`** (iPhone 14) dan ambil screenshot halaman Katalog serta Panel Admin Ibu Nanik.
