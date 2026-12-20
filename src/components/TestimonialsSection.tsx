import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/catalog';

export function TestimonialsSection() {
  return (
    <section className="max-w-7xl w-full mx-auto px-4 md:px-8 flex flex-col gap-8">
      <div className="flex flex-col gap-1.5 text-center items-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
          Verified Reviews
        </span>
        <h2 className="font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[40px] tracking-[-0.01em] font-semibold text-on-surface">
          Loved by Shoppers Worldwide
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {TESTIMONIALS.map((review) => (
          <article
            key={review.id}
            className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant flex flex-col justify-between gap-4 h-full"
          >
            <div className="flex flex-col gap-3">
              <div
                className="flex items-center gap-0.5 text-warm-gold"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-[18px] h-[18px] fill-warm-gold text-warm-gold"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-sm leading-[22px] text-on-surface">{review.quote}</p>
            </div>
            <div className="flex flex-col gap-0.5 pt-3 border-t border-outline-variant">
              <h3 className="text-base font-semibold text-on-surface">{review.author}</h3>
              <p className="text-xs text-on-surface-variant">{review.location}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
