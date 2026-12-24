
import { useState, useEffect, useRef, useMemo } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { fetchProducts } from './api';
import {
  PRODUCTS,
  INITIAL_CART,
  INITIAL_WISHLIST,
  INITIAL_ORDERS,
  type CartItem,
  type CategoryName,
  type OrderRecord,
  type Product,
  type UserProfile,
} from './data/catalog';
import { StoreHeader } from './components/StoreHeader';
import { HeroBanner } from './components/HeroBanner';
import { FeaturedCategories } from './components/FeaturedCategories';
import { ProductCard } from './components/ProductCard';
import { SpecialOffersBanner } from './components/SpecialOffersBanner';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NewsletterSection } from './components/NewsletterSection';
import { StoreFooter, type InfoModalType } from './components/StoreFooter';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AccountModal } from './components/AccountModal';
import { InfoModal } from './components/InfoModal';

type CatalogFilter = 'All' | 'Offers' | CategoryName;

const FILTER_TABS: { label: string; value: CatalogFilter }[] = [
  { label: 'All', value: 'All' },
  { label: 'Electronics', value: 'Electronics' },
  { label: 'Beauty', value: 'Beauty' },
  { label: 'Home & Living', value: 'Home & Living' },
  { label: 'Footwear', value: 'Footwear' },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<CatalogFilter>('All');

  // Products from MongoDB backend
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productError, setProductError] = useState('');

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchProducts();
        setProducts(data);
        setProductError('');
      } catch (error) {
        console.error('Product loading error:', error);
        setProductError('Unable to load products from the server.');
      } finally {
        setLoadingProducts(false);
      }
    }

    loadProducts();
  }, []);

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage('shopease_cart_v1', INITIAL_CART)
  );

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage('shopease_wishlist_v1', INITIAL_WISHLIST)
  );

  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage('shopease_orders_v1', INITIAL_ORDERS)
  );

  const [user, setUser] = useState<UserProfile | null>(() =>
    readStorage<UserProfile | null>('shopease_user_v1', null)
  );

  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(() =>
    readStorage<string | null>('shopease_coupon_v1', null)
  );

  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() =>
    readStorage<string | null>('shopease_newsletter_v1', null)
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountTab, setAccountTab] = useState<'profile' | 'orders'>('profile');
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('shopease_cart_v1', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem('shopease_wishlist_v1', JSON.stringify(wishlistIds));
    } catch {}
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('shopease_orders_v1', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem('shopease_user_v1', JSON.stringify(user));
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      window.localStorage.setItem('shopease_coupon_v1', JSON.stringify(appliedCoupon));
    } catch {}
  }, [appliedCoupon]);

  useEffect(() => {
    try {
      window.localStorage.setItem('shopease_newsletter_v1', JSON.stringify(subscribedEmail));
    } catch {}
  }, [subscribedEmail]);

  function showToast(msg: string) {
    setToastMessage(msg);

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }

  function handleAddToCart(product: Product, variant: string) {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.variant === variant
      );

      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.variant === variant
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { productId: product.id, variant, qty: 1 }];
    });

    showToast(`${product.name} added to cart`);
  }

  function handleUpdateQty(productId: string, variant: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variant === variant
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function handleRemoveFromCart(productId: string, variant: string) {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variant === variant)
      )
    );
  }

  function handleToggleWishlist(product: Product) {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);

      if (exists) {
        showToast('Removed from wishlist');
        return prev.filter((id) => id !== product.id);
      }

      showToast('Saved to wishlist');
      return [...prev, product.id];
    });
  }

  function handleCopyCoupon(code: string) {
    setAppliedCoupon(code);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }

    showToast(`Coupon ${code} copied & applied to cart`);
  }

  function handleShopOffers() {
    setActiveFilter('Offers');

    const el = document.getElementById('bestsellers');

    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handlePlaceOrder(
    draft: Omit<OrderRecord, 'id' | 'date' | 'status'>
  ): OrderRecord {
    const nextNum = 1043 + orders.length;

    const newOrder: OrderRecord = {
      ...draft,
      id: `SE-2026-${nextNum}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Preparing Shipment',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setAppliedCoupon(null);

    showToast(`Order #${newOrder.id} confirmed`);

    return newOrder;
  }

  function handleOpenAccount(
    tab: 'profile' | 'orders' = 'profile'
  ) {
    setAccountTab(tab);
    setAccountOpen(true);
  }

  function handleSubscribe(email: string) {
    setSubscribedEmail(email);
    setAppliedCoupon((prev) => prev ?? 'WELCOME15');

    showToast('Welcome! Code WELCOME15 applied to your account');
  }

  // Display the first four MongoDB products in Trending Products
  const trendingProducts = useMemo(
    () => products.slice(0, 4),
    [products]
  );

  // Display MongoDB products according to the selected category
  const filteredCatalog = useMemo(() => {
    if (activeFilter === 'All') {
      return products.slice(0, 8);
    }

    if (activeFilter === 'Offers') {
      return products.filter((p) => Boolean(p.originalPrice));
    }

    return products.filter((p) => p.category === activeFilter);
  }, [activeFilter, products]);

  const totalCartCount = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const isCustomFilter =
    activeFilter === 'Fashion' ||
    activeFilter === 'Accessories' ||
    activeFilter === 'Offers';

  return (
    <div id="top" className="min-h-screen flex flex-col bg-cream text-on-surface">
      <StoreHeader
        showAnnouncement={showAnnouncement}
        onDismissAnnouncement={() => setShowAnnouncement(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        products={products}
        onSelectProduct={setSelectedProduct}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        user={user}
        onOpenAccount={() => handleOpenAccount('profile')}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1 flex flex-col gap-16 pb-16">
        <HeroBanner />

        <FeaturedCategories
          onSelectCategory={(cat) => setActiveFilter(cat)}
        />

        <section
          id="trending"
          className="max-w-7xl w-full mx-auto px-4 md:px-8 flex flex-col gap-8 scroll-mt-24"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Most Wanted This Week
              </span>

              <h2 className="font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[40px] tracking-[-0.01em] font-semibold text-on-surface">
                Trending Products
              </h2>
            </div>

            <p className="text-sm text-on-surface-variant">
              Selected by our editorial buyers
            </p>
          </div>

          {loadingProducts && <p>Loading products...</p>}

          {productError && (
            <p className="text-red-600">{productError}</p>
          )}

          {!loadingProducts && !productError && products.length === 0 && (
            <p>No products available.</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {trendingProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onOpenDetail={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        <SpecialOffersBanner
          onCopyCoupon={handleCopyCoupon}
          onShopOffers={handleShopOffers}
        />

        <section
          id="bestsellers"
          className="max-w-7xl w-full mx-auto px-4 md:px-8 flex flex-col gap-8 scroll-mt-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                {activeFilter === 'Offers'
                  ? 'Limited Time Savings'
                  : activeFilter === 'All'
                    ? 'Customer Favorites'
                    : 'Department Selection'}
              </span>

              <h2 className="font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[40px] tracking-[-0.01em] font-semibold text-on-surface">
                {activeFilter === 'Offers'
                  ? 'Seasonal Offers'
                  : activeFilter === 'All'
                    ? 'Best Sellers'
                    : activeFilter}
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter best sellers by category"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.value;

                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.value)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              {isCustomFilter && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={true}
                  onClick={() => setActiveFilter('All')}
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-warm-gold text-charcoal cursor-pointer whitespace-nowrap"
                >
                  {activeFilter === 'Offers' ? 'Offers' : activeFilter} ×
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {filteredCatalog.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onOpenDetail={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        <TestimonialsSection />

        <NewsletterSection
          subscribedEmail={subscribedEmail}
          onSubscribe={handleSubscribe}
        />
      </main>

      <StoreFooter
        onSelectCategory={(cat) => setActiveFilter(cat)}
        onOpenAccount={handleOpenAccount}
        onOpenCart={() => setCartOpen(true)}
        onOpenInfo={(info) => setInfoModal(info)}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        products={products}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={setAppliedCoupon}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveFromCart}
        user={user}
        onPlaceOrder={handlePlaceOrder}
        onOpenOrders={() => handleOpenAccount('orders')}
      />

      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlistIds}
        products={products}
        onRemove={handleToggleWishlist}
        onMoveToCart={(product) => {
          handleAddToCart(product, product.variants[0]);
          setWishlistIds((prev) =>
            prev.filter((id) => id !== product.id)
          );
        }}
        onOpenDetail={setSelectedProduct}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        isWishlisted={
          selectedProduct
            ? wishlistIds.includes(selectedProduct.id)
            : false
        }
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <AccountModal
        open={accountOpen}
        initialTab={accountTab}
        onClose={() => setAccountOpen(false)}
        user={user}
        orders={orders}
        onSignIn={(profile) => {
          setUser(profile);
          showToast(`Signed in as ${profile.name}`);
        }}
        onSignOut={() => {
          setUser(null);
          showToast('Signed out');
        }}
      />

      <InfoModal
        type={infoModal}
        onClose={() => setInfoModal(null)}
        onSendSupport={() =>
          showToast('Message sent — our concierge will reply shortly')
        }
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-primary text-on-primary shadow-lg flex items-center gap-2.5"
        >
          <CheckCircle2
            className="w-[18px] h-[18px] text-warm-gold shrink-0"
            aria-hidden="true"
          />

          <span className="text-xs font-semibold">
            {toastMessage}
          </span>
        </div>
      )}
    </div>
  );
}
