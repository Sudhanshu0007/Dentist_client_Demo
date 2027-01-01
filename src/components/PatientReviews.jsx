import { Star } from 'lucide-react';
import { clinicConfig } from '../data/clinicConfig';
import Reveal from './Reveal';

function StarRow({ count = 5, sizeClass = 'w-4 h-4' }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, idx) => (
        <Star
          key={idx}
          className={`${sizeClass} fill-sky-500 text-sky-500 shrink-0`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function PatientReviews() {
  const { reviewsSection, reviews } = clinicConfig;

  return (
    <section
      id="reviews"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#EAF3FF]"
    >
      {/* Ambient Blue Gradient Meshes */}
      <div
        className="pointer-events-none absolute -top-24 right-10 w-96 h-96 rounded-full bg-sky-200/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-16 w-96 h-96 rounded-full bg-blue-200/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-3">
              {reviewsSection.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight">
              {reviewsSection.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {reviewsSection.subtitle}
            </p>
          </div>

          <span className="inline-flex items-center self-start md:self-auto text-xs sm:text-sm font-semibold text-[#0B1F3A] bg-white/75 backdrop-blur-xl border border-white px-4 py-2 rounded-full shadow-[0_8px_24px_-8px_rgba(14,42,79,0.12)] shrink-0">
            {reviewsSection.summaryLabel}
          </span>
        </Reveal>

        {/* Frosted Ice Glass Review Cards */}
        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-3 md:pb-0">
          {reviews.map((review, idx) => (
            <Reveal
              key={review.id}
              delay={idx * 70}
              className="snap-start shrink-0 w-[85vw] max-w-[340px] md:w-auto md:max-w-none"
            >
              <article className="h-full bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-7 border border-white shadow-[0_12px_40px_-12px_rgba(14,42,79,0.12)] hover:shadow-[0_22px_48px_-16px_rgba(14,42,79,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <StarRow count={review.rating} sizeClass="w-3.5 h-3.5" />
                    <span className="text-xs text-slate-500">{review.date}</span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-sky-900/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 text-[#071930] font-heading font-bold text-xs flex items-center justify-center shrink-0">
                    {review.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-heading font-semibold text-sm text-[#0B1F3A] truncate">
                      {review.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{review.treatment}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="md:hidden text-center text-xs font-medium text-slate-500 mt-3">
          {reviewsSection.swipeHint}
        </p>
      </div>
    </section>
  );
}
