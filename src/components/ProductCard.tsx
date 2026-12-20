import { Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, variant: string) => void;
  onOpenDetail: (product: Product) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onOpenDetail,
}: ProductCardProps) {
  const isBestSellerBadge = product.badge === 'Best Seller';

  return (
    <article className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant hover:-translate-y-1 hover:shadow-md transition-all duration-card-hover ease-card-hover flex flex-col h-full">
      <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          aria-label={`View details for ${product.name}`}
          className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-warm-gold"
        >
          <SafeImage
            src={product.image}
            alt={product.alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-card-hover"
          />
        </button>

        {product.badge && (
          <span
            className={`absolute top-3 left-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold pointer-events-none ${
              isBestSellerBadge
                ? 'bg-primary text-on-primary'
                : 'bg-secondary-container text-on-secondary-container'
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleWishlist(product)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold ${
            isWishlisted ? 'text-secondary' : 'text-on-surface hover:text-secondary'
          }`}
        >
          <Heart className={`w-[18px] h-[18px] ${isWishlisted ? 'fill-secondary' : ''}`} />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-secondary">
            {product.category}
          </span>
          <div className="flex items-center gap-1 text-on-surface-variant shrink-0">
            <Star className="w-4 h-4 text-warm-gold fill-warm-gold" aria-hidden="true" />
            <span className="text-xs tabular-nums">
              {product.rating.toFixed(1)} ({product.reviews})
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="text-base font-semibold text-on-surface leading-6 group-hover:text-secondary transition-colors">
            {product.name}
          </h3>
        </button>

        <div className="flex items-center gap-2 mt-auto pt-2">
          <span className="text-base font-semibold text-on-surface tabular-nums">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-on-surface-variant line-through tabular-nums">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      <div className="px-4 pb-4">
        <button
          type="button"
          onClick={() => onAddToCart(product, product.variants[0])}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold"
        >
          <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
          <span>Add to Cart</span>
        </button>
      </div>
    </article>
  );
}
