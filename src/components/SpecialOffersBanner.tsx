import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { PROMO_IMAGE } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface SpecialOffersBannerProps {
  onCopyCoupon: (code: string) => void;
  onShopOffers: () => void;
}

export function SpecialOffersBanner({
  onCopyCoupon,
  onShopOffers,
}: SpecialOffersBannerProps) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    onCopyCoupon('EASE20');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <section id="offers" className="max-w-7xl w-full mx-auto px-4 md:px-8 scroll-mt-24">
      <div className="rounded-3xl overflow-hidden bg-primary text-on-primary shadow-md grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center items-start gap-5">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-warm-gold text-charcoal text-xs font-semibold uppercase tracking-wider">
            Limited Seasonal Offer
          </span>
          <h2 className="font-display text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] tracking-[-0.015em] font-semibold text-on-primary text-balance">
            Save up to 30% on signature sets.
          </h2>
          <p className="text-base leading-[26px] text-on-primary/85 max-w-prose">
            Pair any two pieces across Fashion, Accessories, or Home &amp; Living and enjoy an
            instant 20% privilege with code <span className="font-mono text-warm-gold">EASE20</span>{' '}
            at checkout.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-warm-gold text-charcoal text-sm font-semibold hover:bg-secondary-container transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold whitespace-nowrap"
            >
              {copied ? (
                <Check className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Copy className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied: EASE20' : 'Copy Code: EASE20'}</span>
            </button>
            <button
              type="button"
              onClick={onShopOffers}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-on-primary/30 text-on-primary text-sm font-semibold hover:bg-surface-container-lowest/10 transition-colors duration-state-change cursor-pointer whitespace-nowrap"
            >
              Shop Offers
            </button>
          </div>
        </div>
        <div className="lg:col-span-6 min-h-[280px] lg:min-h-[380px]">
          <SafeImage
            src={PROMO_IMAGE}
            alt="Curated seasonal luxury essentials on a dark stone table"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
