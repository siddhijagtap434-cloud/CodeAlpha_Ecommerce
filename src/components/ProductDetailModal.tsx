import { useState, useEffect } from 'react';
import { X, Star, Heart, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, variant: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? 'Standard');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/55 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface-container-lowest rounded-3xl shadow-xl border border-outline-variant grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:col-span-6 bg-surface-container-low aspect-[4/5] md:aspect-auto md:min-h-[480px]">
          <SafeImage
            src={product.image}
            alt={product.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-6 p-6 md:p-8 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs text-on-surface-variant">
              <span className="uppercase font-semibold tracking-wider text-secondary">
                {product.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 text-warm-gold fill-warm-gold" />
                {product.rating.toFixed(1)} ({product.reviews} reviews)
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold text-on-surface leading-tight">
              {product.name}
            </h2>

            <div className="flex items-center gap-3 pt-1">
              <span className="text-2xl font-semibold text-on-surface tabular-nums">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-on-surface-variant line-through tabular-nums">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              {product.badge && (
                <span className="text-xs font-semibold text-secondary">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm leading-[22px] text-on-surface-variant">
            {product.description}
          </p>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-on-surface">
              Select Option
            </span>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const active = selectedVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:border-primary'
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="flex flex-col gap-2 border-t border-outline-variant pt-4">
            {product.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2 text-xs text-on-surface-variant leading-5"
              >
                <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 mt-auto pt-3">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedVariant || product.variants[0]);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              <span>Add to Cart</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`w-12 h-12 rounded-xl border border-outline-variant flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                isWishlisted
                  ? 'text-secondary bg-secondary-container/40 border-secondary/40'
                  : 'text-on-surface hover:border-primary'
              }`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-secondary' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
