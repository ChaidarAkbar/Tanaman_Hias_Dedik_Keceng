import { useMemo, useState } from 'react';
import { Flower2, Search, X } from 'lucide-react';
import { PLANT_CATEGORIES } from '../data/initialPlants';
import type { Plant, PlantCategory } from '../types';
import { Reveal } from './motion/Reveal';
import { PlantCard } from './PlantCard';

interface CatalogSectionProps {
  plants: Plant[];
  onViewDetail: (plant: Plant) => void;
  onOrderWhatsApp: (plant: Plant) => void;
}

export function CatalogSection({
  plants,
  onViewDetail,
  onOrderWhatsApp,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua' | PlantCategory
  >('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return plants.filter((plant) => {
      const matchesCategory =
        selectedCategory === 'Semua' || plant.category === selectedCategory;
      const matchesQuery =
        !q ||
        plant.name.toLowerCase().includes(q) ||
        plant.category.toLowerCase().includes(q) ||
        plant.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [plants, selectedCategory, searchQuery]);

  return (
    <section id="katalog" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9EBF0] px-3.5 py-1 text-xs font-semibold text-[#C95D78]">
              <Flower2 className="h-3.5 w-3.5" />
              Katalog Tanaman Hias
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1C2620] sm:text-4xl">
              Pilihan Tanaman Segar di Kios Ibu Nanik
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#526058] sm:text-base">
              Pilih tanaman favorit untuk halaman rumah maupun sudut kafe Anda.
              Stok diperbarui langsung oleh pemilik kios—klik{' '}
              <strong className="font-semibold text-[#1C2620]">
                Pesan via WA
              </strong>{' '}
              untuk konfirmasi cepat.
            </p>
          </div>

          <p className="text-sm font-medium text-[#526058]">
            Menampilkan{' '}
            <strong className="text-[#2B593F]">{filteredPlants.length}</strong>{' '}
            dari {plants.length} tanaman
          </p>
        </div>
        </Reveal>

        {/* Filter & Search Bar */}
        <Reveal delay={120}>
        <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-[#E3E0D6] bg-white p-4 shadow-2xs lg:flex-row lg:items-center lg:justify-between">
          {/* Category Chips */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter kategori tanaman"
          >
            {PLANT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#2B593F] text-white shadow-xs'
                      : 'bg-[#F7F6F1] text-[#1C2620]/80 hover:bg-[#EBF1EC] hover:text-[#2B593F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526058]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama tanaman..."
              aria-label="Cari berdasarkan nama tanaman"
              className="w-full rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] py-2.5 pl-10 pr-9 text-sm text-[#1C2620] placeholder:text-[#526058]/70 focus:border-[#2B593F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#526058] hover:bg-[#EBF1EC] hover:text-[#1C2620]"
                aria-label="Hapus pencarian"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
        </Reveal>

        {/* Grid */}
        {filteredPlants.length > 0 ? (
          <div key={selectedCategory} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPlants.map((plant, index) => (
              <Reveal
                key={plant.id}
                variant="flip"
                delay={(index % 3) * 110}
                className="h-full"
              >
                <PlantCard
                  plant={plant}
                  onViewDetail={onViewDetail}
                  onOrderWhatsApp={onOrderWhatsApp}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-[#D4DCD6] bg-white px-6 py-14 text-center">
            <p className="font-serif text-xl font-semibold text-[#1C2620]">
              Tanaman yang Anda cari belum ditemukan
            </p>
            <p className="mt-2 text-sm text-[#526058]">
              Coba ubah kata kunci pencarian atau pilih kategori{' '}
              <strong>Semua</strong> untuk melihat seluruh koleksi kios.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="mt-5 rounded-xl bg-[#2B593F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1F432F]"
            >
              Tampilkan Semua Tanaman
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
