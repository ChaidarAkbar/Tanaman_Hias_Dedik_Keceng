import { useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Flower2,
  KeyRound,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { PLANT_CATEGORIES, PRESET_PHOTOS } from '../data/initialPlants';
import type { AvailabilityStatus, Plant, PlantCategory } from '../types';
import { formatRupiah } from '../utils/format';
import { burstFromElement } from '../utils/petalBurst';
import { SmartImage } from './SmartImage';

interface AdminPanelProps {
  plants: Plant[];
  onAddPlant: (plant: Omit<Plant, 'id'>) => void;
  onUpdatePlant: (id: string, updated: Partial<Omit<Plant, 'id'>>) => void;
  onToggleStatus: (id: string) => void;
  onDeletePlant: (id: string) => void;
  onResetDemoData: () => void;
  onBackToStore: () => void;
}

const EDITABLE_CATEGORIES: PlantCategory[] = PLANT_CATEGORIES.filter(
  (c): c is PlantCategory => c !== 'Semua',
);

interface PlantFormState {
  name: string;
  category: PlantCategory;
  price: string;
  status: AvailabilityStatus;
  imageUrl: string;
  shortDescription: string;
  potSize: string;
  sunlight: string;
  isBestSeller: boolean;
}

const EMPTY_FORM: PlantFormState = {
  name: '',
  category: 'Bugenvil',
  price: '45000',
  status: 'Tersedia',
  imageUrl: PRESET_PHOTOS[0].url,
  shortDescription: '',
  potSize: 'Pot diameter 22 cm',
  sunlight: 'Matahari pagi hingga penuh',
  isBestSeller: false,
};

export function AdminPanel({
  plants,
  onAddPlant,
  onUpdatePlant,
  onToggleStatus,
  onDeletePlant,
  onResetDemoData,
  onBackToStore,
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PlantFormState>(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const saveBtnRef = useRef<HTMLButtonElement>(null);

  const showFeedback = (msg: string) => {
    setFeedbackMsg(msg);
    window.setTimeout(() => setFeedbackMsg(''), 3500);
  };

  const stats = useMemo(() => {
    const available = plants.filter((p) => p.status === 'Tersedia').length;
    const askFirst = plants.length - available;
    return { total: plants.length, available, askFirst };
  }, [plants]);

  const filteredPlants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return plants;
    return plants.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [plants, searchQuery]);

  const handlePinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === BUSINESS_INFO.adminPin) {
      setIsAuthenticated(true);
      setPinError('');
    } else {
      setPinError('PIN belum sesuai. Untuk demo, masukkan 1234.');
    }
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEditForm = (plant: Plant) => {
    setEditingId(plant.id);
    setForm({
      name: plant.name,
      category: plant.category,
      price: String(plant.price),
      status: plant.status,
      imageUrl: plant.imageUrl,
      shortDescription: plant.shortDescription,
      potSize: plant.potSize,
      sunlight: plant.sunlight,
      isBestSeller: Boolean(plant.isBestSeller),
    });
    setFormOpen(true);
  };

  const handleSaveForm = (e: FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(
      1000,
      Number(form.price.replace(/[^\d]/g, '')) || 0,
    );
    if (!form.name.trim()) return;

    const payload: Omit<Plant, 'id'> = {
      name: form.name.trim(),
      category: form.category,
      price: numericPrice,
      status: form.status,
      isBestSeller: form.isBestSeller,
      imageUrl: form.imageUrl.trim() || PRESET_PHOTOS[0].url,
      shortDescription:
        form.shortDescription.trim() ||
        'Tanaman hias sehat pilihan langsung dari kios Ibu Nanik di Pasar Bunga Splendid Malang.',
      fullDescription:
        form.shortDescription.trim() ||
        'Tanaman hias sehat pilihan langsung dari kios Ibu Nanik di Pasar Bunga Splendid Malang. Siap diambil di toko atau diantar ke area Kota Malang.',
      potSize: form.potSize.trim() || 'Pot standar kios',
      sunlight: form.sunlight.trim() || 'Matahari pagi hingga teduh terang',
      wateringTip: 'Siram secukupnya di pagi atau sore hari.',
    };

    if (editingId) {
      onUpdatePlant(editingId, payload);
      showFeedback(`Perubahan "${payload.name}" berhasil disimpan.`);
    } else {
      onAddPlant(payload);
      showFeedback(`"${payload.name}" berhasil ditambahkan ke katalog.`);
    }

    burstFromElement(saveBtnRef.current);

    setFormOpen(false);
    setEditingId(null);
  };

  const handleReset = () => {
    const ok = window.confirm(
      'Kembalikan daftar tanaman dan ulasan ke data demo awal? Perubahan yang baru dibuat akan direset.',
    );
    if (!ok) return;
    onResetDemoData();
    showFeedback('Data demo berhasil dikembalikan ke kondisi awal.');
  };

  // --- LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <section className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-12">
        <div className="rounded-3xl border border-[#E3E0D6] bg-white p-7 shadow-lg shadow-[#1C2620]/5 sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBF1EC] text-[#2B593F]">
            <KeyRound className="h-7 w-7" />
          </div>

          <h1 className="mt-4 text-center font-serif text-2xl font-semibold text-[#1C2620] sm:text-3xl">
            Panel Admin Ibu Nanik
          </h1>
          <p className="mt-2 text-center text-sm text-[#526058]">
            Masuk untuk menambah tanaman baru, mengubah harga, atau mengganti
            status stok dengan mudah.
          </p>

          {/* One-click Demo Login */}
          <button
            type="button"
            onClick={() => setIsAuthenticated(true)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2B593F] px-5 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#1F432F]"
          >
            <Sparkles className="h-5 w-5" />
            <span>Masuk Mode Demo Ibu Nanik (1 Klik)</span>
          </button>

          <div className="my-5 flex items-center gap-3 text-xs text-[#526058]">
            <span className="h-px flex-1 bg-[#E3E0D6]" />
            <span>atau masukkan PIN</span>
            <span className="h-px flex-1 bg-[#E3E0D6]" />
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-3">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-sm font-semibold text-[#1C2620]"
              >
                PIN Pemilik Kios
              </label>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError('');
                }}
                placeholder="Masukkan 4 angka PIN"
                className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-3 text-center text-lg font-bold tracking-[0.35em] text-[#1C2620] focus:border-[#2B593F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
              />
            </div>

            {pinError && (
              <p className="text-center text-xs font-semibold text-[#C95D78]">
                {pinError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl border-2 border-[#2B593F] bg-white py-3 text-sm font-semibold text-[#2B593F] hover:bg-[#EBF1EC]"
            >
              Masuk dengan PIN
            </button>
          </form>

          {/* Visible Demo Credentials */}
          <div className="mt-5 rounded-2xl bg-[#F7F6F1] p-3.5 text-center text-xs text-[#526058]">
            <p className="font-semibold text-[#1C2620]">
              Info Demo Presentasi:
            </p>
            <p className="mt-0.5">
              PIN Demo: <strong className="text-[#2B593F]">1234</strong> — atau
              langsung klik tombol hijau di atas.
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToStore}
            className="mt-5 inline-flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-[#526058] hover:text-[#2B593F]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Halaman Toko</span>
          </button>
        </div>
      </section>
    );
  }

  // --- AUTHENTICATED DASHBOARD ---
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF1EC] px-3 py-1 text-xs font-semibold text-[#2B593F]">
            <Flower2 className="h-3.5 w-3.5" />
            Mode Kelola Kios • Ibu Nanik
          </span>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1C2620]">
            Kelola Daftar Tanaman
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4DCD6] bg-white px-4 py-2.5 text-sm font-semibold text-[#1C2620] hover:border-[#2B593F] hover:text-[#2B593F]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Lihat Halaman Pembeli</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7C9A9] bg-[#FDF3E7] px-3.5 py-2.5 text-xs font-semibold text-[#B76E22] hover:bg-[#FCE8D2] sm:text-sm"
            title="Kembalikan data tanaman & ulasan ke data awal demo"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Data Demo</span>
          </button>

          <button
            type="button"
            onClick={() => setIsAuthenticated(false)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F7F6F1] px-3.5 py-2.5 text-xs font-semibold text-[#526058] hover:bg-[#E3E0D6] hover:text-[#1C2620] sm:text-sm"
          >
            <LogOut className="h-4 w-4" />
            <span>Keluar</span>
          </button>
        </div>
      </div>

      {/* Simple 1-line guide for Ibu Nanik */}
      <div className="mt-5 rounded-2xl border border-[#C9DACF] bg-[#EBF1EC]/70 px-4 py-3.5 text-sm text-[#1F432F]">
        <strong>Panduan Singkat:</strong> Ketuk sakelar hijau/kuning di tiap
        tanaman untuk mengganti stok secara langsung, atau klik{' '}
        <strong>+ Tambah Tanaman Baru</strong>. Semua perubahan otomatis tampil
        di katalog pembeli.
      </div>

      {/* Feedback Toast */}
      {feedbackMsg && (
        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#2B593F] px-4 py-3 text-sm font-semibold text-white shadow-sm">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#A8E6BF]" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-[#E3E0D6] bg-white p-5 shadow-2xs">
          <p className="text-sm font-medium text-[#526058]">Total Tanaman</p>
          <p className="mt-1 font-serif text-3xl font-bold text-[#1C2620]">
            {stats.total}{' '}
            <span className="font-sans text-sm font-normal text-[#526058]">
              jenis
            </span>
          </p>
        </div>

        <div className="rounded-3xl border border-[#C9DACF] bg-white p-5 shadow-2xs">
          <p className="text-sm font-medium text-[#2B593F]">Produk Tersedia</p>
          <p className="mt-1 font-serif text-3xl font-bold text-[#2B593F]">
            {stats.available}{' '}
            <span className="font-sans text-sm font-normal text-[#526058]">
              siap jual
            </span>
          </p>
        </div>

        <div className="rounded-3xl border border-[#E7C9A9] bg-white p-5 shadow-2xs">
          <p className="text-sm font-medium text-[#B76E22]">Perlu Ditanyakan</p>
          <p className="mt-1 font-serif text-3xl font-bold text-[#B76E22]">
            {stats.askFirst}{' '}
            <span className="font-sans text-sm font-normal text-[#526058]">
              stok terbatas
            </span>
          </p>
        </div>
      </div>

      {/* Action Bar: Big Add Button + Search */}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2B593F] px-6 py-4 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#1F432F]"
        >
          <Plus className="h-5 w-5" />
          <span>+ Tambah Tanaman Baru</span>
        </button>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526058]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari tanaman di daftar..."
            className="w-full rounded-2xl border border-[#D4DCD6] bg-white py-3 pl-10 pr-4 text-sm text-[#1C2620] focus:border-[#2B593F] focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
          />
        </div>
      </div>

      {/* Product List (Large Beginner-Friendly Cards) */}
      <div className="mt-6 space-y-4">
        {filteredPlants.map((plant) => {
          const isAvailable = plant.status === 'Tersedia';
          const isConfirmingDelete = confirmDeleteId === plant.id;

          return (
            <div
              key={plant.id}
              className="flex flex-col gap-4 rounded-3xl border border-[#E3E0D6] bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:p-5"
            >
              {/* Thumbnail + Info */}
              <div className="flex flex-1 items-center gap-4">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#EBF1EC] sm:h-24 sm:w-24">
                  <SmartImage
                    src={plant.imageUrl}
                    alt={plant.name}
                    fallbackLabel={plant.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-[#EBF1EC] px-2.5 py-0.5 text-xs font-semibold text-[#2B593F]">
                      {plant.category}
                    </span>
                    {plant.isBestSeller && (
                      <span className="rounded-lg bg-[#F9EBF0] px-2 py-0.5 text-xs font-semibold text-[#C95D78]">
                        Terlaris
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1 font-serif text-lg font-semibold text-[#1C2620] sm:text-xl">
                    {plant.name}
                  </h2>
                  <p className="mt-0.5 text-base font-bold text-[#2B593F]">
                    {formatRupiah(plant.price)}
                  </p>
                </div>
              </div>

              {/* Quick Controls */}
              <div className="flex flex-col gap-2.5 border-t border-[#F0EEE7] pt-3 sm:w-auto sm:flex-row sm:items-center sm:border-t-0 sm:pt-0">
                {/* 1-Click Status Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    onToggleStatus(plant.id);
                    showFeedback(
                      `Status "${plant.name}" diubah menjadi ${
                        isAvailable ? 'Tanyakan Ketersediaan' : 'Tersedia'
                      }.`,
                    );
                  }}
                  className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-all ${
                    isAvailable
                      ? 'bg-[#2B593F] text-white hover:bg-[#1F432F]'
                      : 'bg-[#FDF3E7] text-[#B76E22] ring-1 ring-[#B76E22]/40 hover:bg-[#FCE8D2]'
                  }`}
                  title="Ketuk untuk mengganti status ketersediaan"
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isAvailable ? 'bg-[#A8E6BF]' : 'bg-[#B76E22]'
                    }`}
                  />
                  <span>
                    {isAvailable ? 'Tersedia' : 'Tanyakan Ketersediaan'}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2 sm:flex">
                  {/* Edit Button */}
                  <button
                    type="button"
                    onClick={() => openEditForm(plant)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-3 text-sm font-semibold text-[#1C2620] hover:border-[#2B593F] hover:bg-[#EBF1EC] hover:text-[#2B593F]"
                  >
                    <Pencil className="h-4 w-4" />
                    <span>Edit</span>
                  </button>

                  {/* Delete Button with gentle inline confirmation */}
                  {isConfirmingDelete ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onDeletePlant(plant.id);
                          setConfirmDeleteId(null);
                          showFeedback(`"${plant.name}" telah dihapus.`);
                        }}
                        className="rounded-2xl bg-[#C95D78] px-3.5 py-3 text-xs font-bold text-white hover:bg-[#B24A64]"
                      >
                        Ya, Hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-2xl border border-[#D4DCD6] px-3 py-3 text-xs font-semibold text-[#526058]"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(plant.id)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-[#F2D5DD] bg-[#F9EBF0] px-4 py-3 text-sm font-semibold text-[#C95D78] hover:bg-[#F3DAE3]"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {filteredPlants.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[#D4DCD6] bg-white p-10 text-center text-sm text-[#526058]">
            Tidak ada tanaman yang cocok dengan pencarian Anda.
          </div>
        )}
      </div>

      {/* Add / Edit Modal Form */}
      {formOpen && (
        <div
          className="fixed inset-0 z-[55] flex items-center justify-center bg-[#1C2620]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setFormOpen(false)}
        >
          <div
            className="animate-modal max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-serif text-2xl font-semibold text-[#1C2620]">
                {editingId ? 'Ubah Info Tanaman' : 'Tambah Tanaman Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F6F1] text-[#1C2620] hover:bg-[#EBF1EC]"
                aria-label="Tutup formulir"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="plant-name"
                  className="block text-sm font-bold text-[#1C2620]"
                >
                  Nama Tanaman <span className="text-[#C95D78]">*</span>
                </label>
                <input
                  id="plant-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Contoh: Bugenvil Putih Salju"
                  className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-3 text-base text-[#1C2620] focus:border-[#2B593F] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="plant-category"
                    className="block text-sm font-bold text-[#1C2620]"
                  >
                    Kategori
                  </label>
                  <select
                    id="plant-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target.value as PlantCategory,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-3 text-base text-[#1C2620] focus:border-[#2B593F] focus:bg-white focus:outline-none"
                  >
                    {EDITABLE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="plant-price"
                    className="block text-sm font-bold text-[#1C2620]"
                  >
                    Harga (Rupiah) <span className="text-[#C95D78]">*</span>
                  </label>
                  <input
                    id="plant-price"
                    type="number"
                    min={1000}
                    step={1000}
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, price: e.target.value }))
                    }
                    placeholder="45000"
                    className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-3 text-base text-[#1C2620] focus:border-[#2B593F] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-sm font-bold text-[#1C2620]">
                  Status Stok Saat Ini
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {(
                    [
                      'Tersedia',
                      'Tanyakan Ketersediaan',
                    ] as AvailabilityStatus[]
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, status: st }))
                      }
                      className={`rounded-xl border-2 px-3 py-3 text-sm font-bold transition-all ${
                        form.status === st
                          ? st === 'Tersedia'
                            ? 'border-[#2B593F] bg-[#EBF1EC] text-[#2B593F]'
                            : 'border-[#B76E22] bg-[#FDF3E7] text-[#B76E22]'
                          : 'border-[#E3E0D6] bg-white text-[#526058]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preset Photo Picker + Custom URL */}
              <div>
                <span className="block text-sm font-bold text-[#1C2620]">
                  Pilih Foto Bawaan (Ketuk Gambar)
                </span>
                <div className="mt-2 grid grid-cols-5 gap-2">
                  {PRESET_PHOTOS.map((preset) => {
                    const selected = form.imageUrl === preset.url;
                    return (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, imageUrl: preset.url }))
                        }
                        title={preset.label}
                        className={`overflow-hidden rounded-xl border-2 transition-all ${
                          selected
                            ? 'border-[#2B593F] ring-2 ring-[#2B593F]/30'
                            : 'border-transparent opacity-80 hover:opacity-100'
                        }`}
                      >
                        <div className="aspect-square w-full bg-[#EBF1EC]">
                          <SmartImage
                            src={preset.url}
                            alt={preset.label}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <label
                  htmlFor="plant-image-url"
                  className="mt-3 block text-xs font-semibold text-[#526058]"
                >
                  Atau tempel alamat tautan foto (URL) sendiri:
                </label>
                <input
                  id="plant-image-url"
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                  }
                  placeholder="https://images.unsplash.com/..."
                  className="mt-1 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-3.5 py-2.5 text-sm text-[#1C2620] focus:border-[#2B593F] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="plant-desc"
                  className="block text-sm font-bold text-[#1C2620]"
                >
                  Keterangan Singkat
                </label>
                <textarea
                  id="plant-desc"
                  rows={3}
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      shortDescription: e.target.value,
                    }))
                  }
                  placeholder="Contoh: Warna bunga cerah, sudah rimbun dalam pot, cocok untuk teras rumah."
                  className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-4 py-3 text-sm text-[#1C2620] focus:border-[#2B593F] focus:bg-white focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#F2D5DD] bg-[#F9EBF0]/60 p-3.5">
                <input
                  type="checkbox"
                  checked={form.isBestSeller}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      isBestSeller: e.target.checked,
                    }))
                  }
                  className="h-5 w-5 accent-[#C95D78]"
                />
                <span className="text-sm font-semibold text-[#1C2620]">
                  Tampilkan label <strong className="text-[#C95D78]">Terlaris</strong> di kartu produk
                </span>
              </label>

              <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="rounded-xl border border-[#D4DCD6] px-5 py-3.5 text-sm font-semibold text-[#1C2620] hover:bg-[#F7F6F1]"
                >
                  Batal
                </button>
                <button
                  ref={saveBtnRef}
                  type="submit"
                  className="rounded-xl bg-[#2B593F] px-7 py-3.5 text-base font-bold text-white shadow-sm hover:bg-[#1F432F]"
                >
                  {editingId ? 'Simpan Perubahan' : 'Simpan ke Katalog'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
