import type { MouseEvent } from 'react';
import { Eye, MessageCircle, Sparkles } from 'lucide-react';
import type { Plant } from '../types';
import { formatRupiah } from '../utils/format';
import { burstFromEvent } from '../utils/petalBurst';
import { TiltCard } from './motion/TiltCard';
import { SmartImage } from './SmartImage';

interface PlantCardProps {
  plant: Plant;
  onViewDetail: (plant: Plant) => void;
  onOrderWhatsApp: (plant: Plant) => void;
}

export function PlantCard({
  plant,
  onViewDetail,
  onOrderWhatsApp,
}: PlantCardProps) {
  const isAvailable = plant.status === 'Tersedia';

  return (
    <TiltCard className="h-full">
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E3E0D6] bg-white shadow-2xs transition-shadow duration-300 hover:border-[#C5D5CA] hover:shadow-xl hover:shadow-[#1C2620]/8">
      {/* Photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBF1EC]">
        <SmartImage
          src={plant.imageUrl}
          alt={plant.name}
          fallbackLabel={plant.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-xs backdrop-blur-sm ${
              isAvailable
                ? 'bg-[#2B593F]/95 text-white'
                : 'bg-[#FDF3E7]/95 text-[#B76E22] ring-1 ring-[#B76E22]/30'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isAvailable ? 'bg-[#A8E6BF]' : 'bg-[#B76E22]'
              }`}
            />
            {plant.status}
          </span>

          {plant.isBestSeller && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F9EBF0]/95 px-2.5 py-1 text-xs font-semibold text-[#C95D78] shadow-xs ring-1 ring-[#C95D78]/25">
              <Sparkles className="animate-spin-slow h-3 w-3" />
              Terlaris
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-block rounded-lg bg-[#EBF1EC] px-2.5 py-1 text-[11px] font-semibold text-[#2B593F]">
            {plant.category}
          </span>
        </div>

        <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-[#1C2620]">
          {plant.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#526058]">
          {plant.shortDescription}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between border-t border-[#F0EEE7] pt-3.5">
            <span className="text-xs font-medium text-[#526058]">Harga</span>
            <span className="font-serif text-xl font-bold text-[#2B593F]">
              {formatRupiah(plant.price)}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetail(plant)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D4DCD6] bg-[#F7F6F1] px-3 py-2.5 text-sm font-semibold text-[#1C2620] transition-colors hover:border-[#2B593F] hover:bg-[#EBF1EC] hover:text-[#2B593F]"
            >
              <Eye className="h-4 w-4" />
              <span>Lihat Detail</span>
            </button>

            <button
              type="button"
              onClick={(e: MouseEvent<HTMLButtonElement>) => {
                burstFromEvent(e);
                onOrderWhatsApp(plant);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2B593F] px-3 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#1F432F] active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Pesan via WA</span>
            </button>
          </div>
        </div>
      </div>
    </article>
    </TiltCard>
  );
}
