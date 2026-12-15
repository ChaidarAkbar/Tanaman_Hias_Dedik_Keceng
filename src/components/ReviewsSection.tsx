import { useRef, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  MessageSquareHeart,
  Send,
  Star,
} from 'lucide-react';
import type { Review } from '../types';
import { burstFromElement } from '../utils/petalBurst';
import { Reveal } from './motion/Reveal';

interface ReviewsSectionProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'dateLabel'>) => void;
}

export function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  const [name, setName] = useState('');
  const [roleOrArea, setRoleOrArea] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const submitRef = useRef<HTMLButtonElement>(null);

  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((acc, item) => acc + item.rating, 0) / reviews.length
        ).toFixed(1)
      : '5.0';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    onAddReview({
      name: name.trim(),
      roleOrArea: roleOrArea.trim() || 'Pelanggan • Kota Malang',
      rating,
      comment: comment.trim(),
    });
    burstFromElement(submitRef.current);

    setName('');
    setRoleOrArea('');
    setRating(5);
    setComment('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <section
      id="ulasan"
      className="scroll-mt-20 border-t border-[#E3E0D6] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Reviews List */}
          <div className="lg:col-span-7">
            <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9EBF0] px-3.5 py-1 text-xs font-semibold text-[#C95D78]">
              <MessageSquareHeart className="h-3.5 w-3.5" />
              Ulasan Pelanggan
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1C2620] sm:text-4xl">
              Cerita Keluarga & Pemilik Kafe di Malang
            </h2>

            {/* Rating Summary Pill */}
            <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#E3E0D6] bg-[#F7F6F1] px-4 py-2.5">
              <div className="flex items-center gap-1 text-[#C95D78]">
                <Star className="h-5 w-5 fill-[#C95D78]" />
                <span className="font-serif text-xl font-bold text-[#1C2620]">
                  {avgRating}
                </span>
              </div>
              <span className="h-4 w-px bg-[#D4DCD6]" />
              <span className="text-xs font-medium text-[#526058] sm:text-sm">
                Berdasarkan <strong className="text-[#1C2620]">{reviews.length}</strong>{' '}
                ulasan pelanggan
              </span>
            </div>
            </Reveal>

            {/* Cards */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {reviews.map((review, index) => (
                <Reveal
                  key={review.id}
                  variant="up"
                  delay={(index % 2) * 120}
                  className="h-full"
                >
                <article
                  className={`flex h-full flex-col rounded-3xl border border-[#E3E0D6] bg-[#F7F6F1] p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-[#1C2620]/6 ${
                    review.dateLabel === 'Baru saja'
                      ? 'animate-pop-in ring-2 ring-[#C95D78]/35'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`Rating ${review.rating} dari 5 bintang`}
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= review.rating
                              ? 'fill-[#C95D78] text-[#C95D78]'
                              : 'text-[#D4DCD6]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-[#526058]">
                      {review.dateLabel}
                    </span>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#1C2620]">
                    &ldquo;{review.comment}&rdquo;
                  </p>

                  <div className="mt-4 border-t border-[#E3E0D6] pt-3">
                    <p className="text-sm font-bold text-[#1C2620]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#526058]">
                      {review.roleOrArea}
                    </p>
                  </div>
                </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Write a Review Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#D4DFD7] bg-[#F7F6F1] p-6 shadow-xs sm:p-7">
              <Reveal variant="right">
              <h3 className="font-serif text-2xl font-semibold text-[#1C2620]">
                Tulis Ulasan Anda
              </h3>
              <p className="mt-1.5 text-sm text-[#526058]">
                Pernah berbelanja tanaman di kios Ibu Nanik atau memakai jasa
                taman Dedik Keceng? Bagikan pengalaman Anda di sini.
              </p>

              {submittedNotice && (
                <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#EBF1EC] px-4 py-3 text-sm font-semibold text-[#2B593F]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>Terima kasih! Ulasan Anda langsung ditampilkan.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-sm font-semibold text-[#1C2620]"
                  >
                    Nama Anda <span className="text-[#C95D78]">*</span>
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Ibu Dewi"
                    className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-white px-4 py-3 text-sm text-[#1C2620] placeholder:text-[#526058]/70 focus:border-[#2B593F] focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-area"
                    className="block text-sm font-semibold text-[#1C2620]"
                  >
                    Area / Keterangan{' '}
                    <span className="font-normal text-[#526058]">
                      (opsional)
                    </span>
                  </label>
                  <input
                    id="review-area"
                    type="text"
                    value={roleOrArea}
                    onChange={(e) => setRoleOrArea(e.target.value)}
                    placeholder="Contoh: Ibu Rumah Tangga • Klojen, Malang"
                    className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-white px-4 py-3 text-sm text-[#1C2620] placeholder:text-[#526058]/70 focus:border-[#2B593F] focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
                  />
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#1C2620]">
                    Penilaian (1 – 5 Bintang)
                  </span>
                  <div className="mt-2 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const filled = star <= (hoverRating || rating);
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          aria-label={`Beri ${star} bintang`}
                          className="rounded-lg p-1 transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-7 w-7 ${
                              filled
                                ? 'fill-[#C95D78] text-[#C95D78]'
                                : 'text-[#C8D0CB]'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-sm font-semibold text-[#2B593F]">
                      {rating} / 5
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-comment"
                    className="block text-sm font-semibold text-[#1C2620]"
                  >
                    Komentar Anda <span className="text-[#C95D78]">*</span>
                  </label>
                  <textarea
                    id="review-comment"
                    required
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Ceritakan kondisi tanaman, pelayanan, atau hasil pengerjaan tamannya..."
                    className="mt-1.5 w-full rounded-xl border border-[#D4DCD6] bg-white px-4 py-3 text-sm text-[#1C2620] placeholder:text-[#526058]/70 focus:border-[#2B593F] focus:outline-none focus:ring-2 focus:ring-[#2B593F]/15"
                  />
                </div>

                <button
                  ref={submitRef}
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2B593F] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#2B593F]/20 transition-all hover:-translate-y-0.5 hover:bg-[#1F432F] active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" />
                  <span>Kirim Ulasan</span>
                </button>
              </form>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
