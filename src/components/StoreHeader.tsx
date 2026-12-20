import { useState, useRef, useEffect } from 'react';
import {
  X,
  Menu,
  Search,
  User,
  Heart,
  ShoppingBag,
} from 'lucide-react';
import { ShopEaseLogo } from './ShopEaseLogo';
import { SafeImage } from './SafeImage';
import type { Product, UserProfile } from '../data/catalog';

interface StoreHeaderProps {
  showAnnouncement: boolean;
  onDismissAnnouncement: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  cartCount: number;
  wishlistCount: number;
  user: UserProfile | null;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

export function StoreHeader({
  showAnnouncement,
  onDismissAnnouncement,
  searchQuery,
  onSearchChange,
  products,
  onSelectProduct,
  cartCount,
  wishlistCount,
  user,
  onOpenAccount,
  onOpenWishlist,
  onOpenCart,
}: StoreHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const trimmed = searchQuery.trim().toLowerCase();
  const matchingProducts = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <>
      {showAnnouncement && (
        <div className="bg-primary text-on-primary px-4 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="hidden sm:block w-6" aria-hidden="true" />
            <p className="text-center text-xs font-semibold tracking-wide text-on-primary leading-4">
              Complimentary express shipping on orders over $150 · Use code{' '}
              <span className="font-mono text-warm-gold">EASE20</span> for 20% off
            </p>
            <button
              type="button"
              onClick={onDismissAnnouncement}
              aria-label="Dismiss announcement"
              className="text-on-primary/80 hover:text-on-primary transition-colors duration-state-change flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold rounded"
            >
              <X className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Toggle + Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <a
              href="#top"
              className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold rounded-md whitespace-nowrap shrink-0"
            >
              <ShopEaseLogo />
              <span className="font-display text-xl font-semibold text-on-surface tracking-tight leading-none">
                ShopEase
              </span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            <a
              href="#categories"
              className="text-sm font-semibold text-on-surface hover:text-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Categories
            </a>
            <a
              href="#trending"
              className="text-sm font-semibold text-on-surface hover:text-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Trending
            </a>
            <a
              href="#bestsellers"
              className="text-sm font-semibold text-on-surface hover:text-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Best Sellers
            </a>
            <a
              href="#offers"
              className="text-sm font-semibold text-on-surface hover:text-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Special Offers
            </a>
          </nav>

          {/* Search Bar + Account + Wishlist + Cart */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div ref={searchBoxRef} className="hidden md:block relative w-60 xl:w-72">
              <Search
                className="w-[18px] h-[18px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-low text-on-surface border border-outline-variant placeholder:text-on-surface-variant focus:bg-surface-container-lowest focus:border-primary focus:ring-2 focus:ring-warm-gold/30 focus:outline-none text-sm"
              />

              {searchFocused && trimmed.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-lg overflow-hidden z-50">
                  {matchingProducts.length === 0 ? (
                    <div className="px-4 py-6 text-center text-sm text-on-surface-variant">
                      No products found for &ldquo;{searchQuery}&rdquo;
                    </div>
                  ) : (
                    <ul className="max-h-80 overflow-y-auto divide-y divide-outline-variant/60">
                      {matchingProducts.map((p) => (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectProduct(p);
                              setSearchFocused(false);
                            }}
                            className="w-full flex items-center gap-3 px-3.5 py-2.5 text-left hover:bg-surface-container-low transition-colors cursor-pointer"
                          >
                            <div className="w-11 h-11 rounded-md overflow-hidden bg-surface-container-low shrink-0">
                              <SafeImage
                                src={p.image}
                                alt={p.alt}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-on-surface truncate">
                                {p.name}
                              </p>
                              <p className="text-xs text-on-surface-variant">
                                {p.category} ·{' '}
                                <span className="tabular-nums font-medium text-on-surface">
                                  ${p.price.toFixed(2)}
                                </span>
                              </p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenAccount}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-on-surface hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold"
            >
              <User className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="text-sm font-semibold">
                {user ? user.name.split(' ')[0] : 'Login / Register'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`View wishlist (${wishlistCount} items)`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low hover:text-secondary transition-colors duration-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold"
            >
              <Heart className="w-[18px] h-[18px]" />
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-secondary text-on-secondary text-[11px] font-semibold tabular-nums leading-none"
              >
                {wishlistCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart (${cartCount} items)`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low hover:text-secondary transition-colors duration-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-warm-gold text-charcoal text-[11px] font-semibold tabular-nums leading-none"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search & Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-4 py-4 flex flex-col gap-4">
            <div className="relative">
              <Search
                className="w-[18px] h-[18px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-surface-container-low text-on-surface border border-outline-variant placeholder:text-on-surface-variant text-sm focus:outline-none focus:border-primary"
              />
            </div>
            {trimmed.length > 0 && matchingProducts.length > 0 && (
              <ul className="divide-y divide-outline-variant/60 border border-outline-variant rounded-lg overflow-hidden">
                {matchingProducts.slice(0, 4).map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProduct(p);
                        setMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-left text-sm hover:bg-surface-container-low"
                    >
                      <span className="font-medium text-on-surface truncate pr-2">
                        {p.name}
                      </span>
                      <span className="tabular-nums text-on-surface-variant shrink-0">
                        ${p.price.toFixed(2)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <nav className="flex flex-col gap-1">
              <a
                href="#categories"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-semibold text-on-surface"
              >
                Categories
              </a>
              <a
                href="#trending"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-semibold text-on-surface"
              >
                Trending
              </a>
              <a
                href="#bestsellers"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-semibold text-on-surface"
              >
                Best Sellers
              </a>
              <a
                href="#offers"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-semibold text-on-surface"
              >
                Special Offers
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="py-2 text-left text-sm font-semibold text-secondary"
              >
                {user ? `Account (${user.name})` : 'Login / Register'}
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
