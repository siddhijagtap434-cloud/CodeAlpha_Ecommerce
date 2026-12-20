import { ShopEaseLogo } from './ShopEaseLogo';
import type { CategoryName } from '../data/catalog';

export type InfoModalType = 'shipping' | 'returns' | 'concierge' | 'privacy' | 'terms' | null;

interface StoreFooterProps {
  onSelectCategory: (category: CategoryName | 'All') => void;
  onOpenAccount: (tab?: 'profile' | 'orders') => void;
  onOpenCart: () => void;
  onOpenInfo: (info: Exclude<InfoModalType, null>) => void;
}

export function StoreFooter({
  onSelectCategory,
  onOpenAccount,
  onOpenCart,
  onOpenInfo,
}: StoreFooterProps) {
  function goToCategory(category: CategoryName) {
    onSelectCategory(category);
    const el = document.getElementById('bestsellers');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <footer className="bg-primary text-on-primary border-t border-primary-container">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <ShopEaseLogo inverted />
            <span className="font-display text-xl font-semibold text-on-primary">ShopEase</span>
          </div>
          <p className="text-sm leading-[22px] text-on-primary/80">
            Discover More. Shop Better. A curated international marketplace for enduring wardrobe,
            audio, beauty, and living essentials.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gold">
            Categories
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-on-primary/85">
            <li>
              <button
                type="button"
                onClick={() => goToCategory('Fashion')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Fashion
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => goToCategory('Electronics')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Electronics
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => goToCategory('Beauty')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Beauty
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => goToCategory('Home & Living')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Home &amp; Living
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => goToCategory('Accessories')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Accessories &amp; Footwear
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gold">
            Customer Care
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-on-primary/85">
            <li>
              <button
                type="button"
                onClick={() => onOpenInfo('shipping')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Shipping &amp; Delivery
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenInfo('returns')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Returns &amp; Exchanges
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenAccount('orders')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Track Your Order
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenInfo('concierge')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Concierge Support
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gold">
            Account &amp; Store
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-on-primary/85">
            <li>
              <button
                type="button"
                onClick={() => onOpenAccount('profile')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Login / Register
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenAccount('orders')}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Order History
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenCart}
                className="hover:text-warm-gold transition-colors cursor-pointer"
              >
                Shopping Cart
              </button>
            </li>
            <li>
              <a
                href="#offers"
                className="hover:text-warm-gold transition-colors"
              >
                Seasonal Offers
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-container px-4 md:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-on-primary/70">
          <span>© 2026 ShopEase International. All rights reserved.</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenInfo('privacy')}
              className="hover:text-warm-gold transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenInfo('terms')}
              className="hover:text-warm-gold transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
