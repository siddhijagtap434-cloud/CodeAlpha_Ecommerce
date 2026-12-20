import { useEffect } from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import type { Product } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  wishlistIds: string[];
  products: Product[];
  onRemove: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
  onOpenDetail: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  onClose,
  wishlistIds,
  products,
  onRemove,
  onMoveToCart,
  onOpenDetail,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const savedProducts = wishlistIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-charcoal/50 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Saved wishlist"
    >
      <div className="w-full max-w-md bg-surface-container-lowest text-on-surface h-full flex flex-col shadow-xl">
        <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between">
          <h2 className="text-xl font-semibold text-on-surface">
            Saved Wishlist ({savedProducts.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {savedProducts.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center gap-3">
              <Heart className="w-10 h-10 text-on-surface-variant/60" />
              <p className="text-base font-semibold text-on-surface">Your wishlist is empty</p>
              <p className="text-sm text-on-surface-variant max-w-[240px]">
                Tap the heart icon on any piece to save it here for later.
              </p>
            </div>
          ) : (
            savedProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-surface-container-low border border-outline-variant"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenDetail(product);
                  }}
                  className="w-16 h-20 rounded-xl overflow-hidden bg-surface-container shrink-0 cursor-pointer"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <span className="text-xs uppercase font-semibold text-secondary">
                    {product.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDetail(product);
                    }}
                    className="text-left text-sm font-semibold text-on-surface truncate hover:text-secondary cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <span className="text-sm font-semibold tabular-nums">
                    ${product.price.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-2 pt-1.5">
                    <button
                      type="button"
                      onClick={() => onMoveToCart(product)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(product)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="p-1.5 rounded-lg text-on-surface-variant hover:text-error cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
