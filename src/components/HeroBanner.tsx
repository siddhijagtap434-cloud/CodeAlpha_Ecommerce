import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';
import { SafeImage } from './SafeImage';

export function HeroBanner() {
  return (
    <section className="max-w-7xl w-full mx-auto px-4 md:px-8 pt-6 md:pt-8">
      <div className="relative rounded-3xl overflow-hidden shadow-md bg-primary min-h-[460px] md:min-h-[540px] flex items-center">
        <SafeImage
          src={HERO_IMAGE}
          alt="Curated luxury coat, ceramic vessel, and wireless headphones on a cream stone pedestal"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/65 to-charcoal/15"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-xl px-6 py-12 md:px-14 md:py-16 flex flex-col items-start gap-5">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-warm-gold text-charcoal text-xs font-semibold tracking-wider uppercase">
            Discover More. Shop Better.
          </span>

          <h1 className="font-display text-[34px] leading-[40px] md:text-[52px] md:leading-[58px] tracking-[-0.02em] font-semibold text-on-primary text-balance">
            Timeless essentials for modern living.
          </h1>

          <p className="text-base leading-[26px] text-on-primary/90 max-w-prose">
            Explore thoughtfully crafted fashion, acoustic electronics, botanical skincare, and
            architectural homeware curated from independent makers.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#trending"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-warm-gold text-charcoal text-sm font-semibold hover:bg-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>

            <a
              href="#categories"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-surface-container-lowest/15 text-on-primary border border-on-primary/30 text-sm font-semibold hover:bg-surface-container-lowest/25 transition-colors duration-state-change whitespace-nowrap"
            >
              Browse Categories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
