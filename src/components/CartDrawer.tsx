import { useState, useEffect, type FormEvent } from 'react';
import {
  X,
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
  CheckCircle2,
  Truck,
} from 'lucide-react';
import {
  COUPONS,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  type CartItem,
  type OrderRecord,
  type Product,
  type UserProfile,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: Product[];
  appliedCoupon: string | null;
  onApplyCoupon: (code: string | null) => void;
  onUpdateQty: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  user: UserProfile | null;
  onPlaceOrder: (order: Omit<OrderRecord, 'id' | 'date' | 'status'>) => OrderRecord;
  onOpenOrders: () => void;
}

export function CartDrawer({
  open,
  onClose,
  cart,
  products,
  appliedCoupon,
  onApplyCoupon,
  onUpdateQty,
  onRemoveItem,
  user,
  onPlaceOrder,
  onOpenOrders,
}: CartDrawerProps) {
  const [couponInput, setCouponInput] = useState(appliedCoupon ?? '');
  const [couponMessage, setCouponMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [shippingName, setShippingName] = useState(user?.name ?? '');
  const [shippingEmail, setShippingEmail] = useState(user?.email ?? '');
  const [shippingAddress, setShippingAddress] = useState(user?.address ?? '');
  const [shippingCity, setShippingCity] = useState(user?.city ?? '');
  const [postalCode, setPostalCode] = useState(user?.postalCode ?? '');
  const [paymentMethod, setPaymentMethod] = useState<'Card ending in 4242' | 'Cash on Delivery'>(
    'Card ending in 4242'
  );
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setStep('cart');
      setCheckoutError(null);
      if (user) {
        setShippingName((prev) => prev || user.name);
        setShippingEmail((prev) => prev || user.email);
        setShippingAddress((prev) => prev || user.address);
        setShippingCity((prev) => prev || user.city);
        setPostalCode((prev) => prev || user.postalCode);
      }
    }
  }, [open, user]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const enrichedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is CartItem & { product: Product } => x !== null);

  const subtotal = enrichedItems.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );
  const couponData = appliedCoupon ? COUPONS[appliedCoupon] : undefined;
  const discount = couponData ? subtotal * couponData.rate : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping =
    enrichedItems.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = discountedSubtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
  const shippingProgress = Math.min(100, (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  function handleCouponApply() {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      onApplyCoupon(null);
      setCouponMessage(null);
      return;
    }
    if (COUPONS[code]) {
      onApplyCoupon(code);
      setCouponMessage({
        text: `Coupon ${code} applied (${Math.round(COUPONS[code].rate * 100)}% off).`,
        ok: true,
      });
    } else {
      onApplyCoupon(null);
      setCouponMessage({
        text: 'Invalid code. Try EASE20 or WELCOME15.',
        ok: false,
      });
    }
  }

  function handleCheckoutSubmit(e: FormEvent) {
    e.preventDefault();
    if (
      !shippingName.trim() ||
      !shippingEmail.trim() ||
      !shippingAddress.trim() ||
      !shippingCity.trim() ||
      !postalCode.trim()
    ) {
      setCheckoutError('Please complete all required delivery details.');
      return;
    }
    setCheckoutError(null);
    const created = onPlaceOrder({
      items: enrichedItems.map((item) => ({
        name: item.product.name,
        variant: item.variant,
        qty: item.qty,
        price: item.product.price,
      })),
      subtotal,
      discount,
      shipping,
      total,
      shippingName: shippingName.trim(),
      shippingAddress: `${shippingAddress.trim()}, ${shippingCity.trim()} ${postalCode.trim()}`,
      paymentMethod,
    });
    setConfirmedOrder(created);
    setStep('confirmed');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-charcoal/50 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div className="w-full max-w-md bg-surface-container-lowest text-on-surface h-full flex flex-col shadow-xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart"
                className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="text-xl font-semibold text-on-surface">
              {step === 'cart'
                ? 'Shopping Cart'
                : step === 'checkout'
                  ? 'Express Checkout'
                  : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="w-9 h-9 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Step */}
        {step === 'cart' && (
          <>
            {enrichedItems.length > 0 && (
              <div className="px-6 py-3 bg-surface-container-low border-b border-outline-variant">
                <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-2">
                  <Truck className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                  {remainingForFreeShipping === 0 ? (
                    <span className="font-medium text-success">
                      You&rsquo;ve unlocked complimentary express shipping.
                    </span>
                  ) : (
                    <span>
                      Add{' '}
                      <span className="font-semibold text-on-surface tabular-nums">
                        ${remainingForFreeShipping.toFixed(2)}
                      </span>{' '}
                      more for complimentary express shipping.
                    </span>
                  )}
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                  <div
                    className="h-full bg-warm-gold rounded-full transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {enrichedItems.length === 0 ? (
                <div className="py-16 text-center flex flex-col items-center gap-3">
                  <ShoppingBag className="w-10 h-10 text-on-surface-variant/60" />
                  <p className="text-base font-semibold text-on-surface">Your cart is empty</p>
                  <p className="text-sm text-on-surface-variant max-w-[240px]">
                    Explore our curated departments to add timeless essentials to your bag.
                  </p>
                </div>
              ) : (
                enrichedItems.map((item) => (
                  <div
                    key={`${item.productId}-${item.variant}`}
                    className="flex items-center gap-3.5 p-3 rounded-2xl bg-surface-container-low border border-outline-variant"
                  >
                    <div className="w-16 h-20 rounded-xl overflow-hidden bg-surface-container shrink-0">
                      <SafeImage
                        src={item.product.image}
                        alt={item.product.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <span className="text-sm font-semibold text-on-surface leading-snug truncate">
                        {item.product.name}
                      </span>
                      <span className="text-xs text-on-surface-variant">{item.variant}</span>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-sm font-semibold text-on-surface tabular-nums">
                          ${(item.product.price * item.qty).toFixed(2)}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.variant, -1)}
                            aria-label={`Decrease quantity of ${item.product.name}`}
                            className="w-7 h-7 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center hover:border-primary cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.variant, 1)}
                            aria-label={`Increase quantity of ${item.product.name}`}
                            className="w-7 h-7 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center hover:border-primary cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.variant)}
                            aria-label={`Remove ${item.product.name}`}
                            className="w-7 h-7 rounded-lg text-on-surface-variant hover:text-error flex items-center justify-center cursor-pointer ml-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-outline-variant bg-surface-container-low flex flex-col gap-3.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon code (try EASE20)"
                  aria-label="Coupon code"
                  className="flex-1 px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant text-sm font-mono focus:outline-none focus:border-primary"
                />
                <button
                  type="button"
                  onClick={handleCouponApply}
                  className="px-4 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant text-xs font-semibold hover:border-primary cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {couponMessage && (
                <p
                  className={`text-xs font-medium ${
                    couponMessage.ok ? 'text-success' : 'text-error'
                  }`}
                >
                  {couponMessage.text}
                </p>
              )}
              {!couponMessage && appliedCoupon && COUPONS[appliedCoupon] && (
                <p className="text-xs font-medium text-success">
                  Active code <span className="font-mono">{appliedCoupon}</span> (
                  {Math.round(COUPONS[appliedCoupon].rate * 100)}% off)
                </p>
              )}

              <div className="flex flex-col gap-1.5 text-sm pt-1">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-on-surface">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-success">
                    <span>Discount ({appliedCoupon})</span>
                    <span className="tabular-nums">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Shipping</span>
                  <span className="tabular-nums font-medium text-on-surface">
                    {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant text-lg font-semibold text-on-surface">
                  <span>Total</span>
                  <span className="tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={enrichedItems.length === 0}
                onClick={() => setStep('checkout')}
                className="w-full py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}

        {/* Checkout Step */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface">Full Name</label>
                <input
                  type="text"
                  required
                  value={shippingName}
                  onChange={(e) => setShippingName(e.target.value)}
                  placeholder="Elena Vance"
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface">Email Address</label>
                <input
                  type="email"
                  required
                  value={shippingEmail}
                  onChange={(e) => setShippingEmail(e.target.value)}
                  placeholder="elena@example.com"
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface">Street Address</label>
                <input
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="418 Mercer St, Suite 4B"
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface">City</label>
                  <input
                    type="text"
                    required
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    placeholder="New York"
                    className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface">Postal Code</label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10012"
                    className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <span className="text-xs font-semibold text-on-surface">Payment Method</span>
                {(['Card ending in 4242', 'Cash on Delivery'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                      paymentMethod === method
                        ? 'border-primary bg-surface-container-low text-on-surface'
                        : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              {checkoutError && (
                <p role="alert" className="text-xs font-medium text-error">
                  {checkoutError}
                </p>
              )}
            </div>

            <div className="p-6 border-t border-outline-variant bg-surface-container-low flex flex-col gap-3">
              <div className="flex items-center justify-between text-base font-semibold text-on-surface">
                <span>Total Due</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-warm-gold text-charcoal text-sm font-semibold hover:bg-secondary-container transition-colors cursor-pointer"
              >
                Place Order
              </button>
            </div>
          </form>
        )}

        {/* Confirmed Step */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center text-center justify-center gap-4">
            <div className="w-14 h-14 rounded-full bg-success/10 text-success flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-2xl font-semibold text-on-surface">
                Order #{confirmedOrder.id} Confirmed
              </h3>
              <p className="text-sm text-on-surface-variant">
                Preparing shipment for {confirmedOrder.shippingName}.
              </p>
            </div>

            <div className="w-full text-left p-4 rounded-2xl bg-surface-container-low border border-outline-variant flex flex-col gap-2 text-sm mt-2">
              {confirmedOrder.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2">
                  <span className="text-on-surface truncate">
                    {item.qty}× {item.name}
                  </span>
                  <span className="tabular-nums font-medium shrink-0">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-2 mt-1 border-t border-outline-variant font-semibold">
                <span>Total Paid</span>
                <span className="tabular-nums">${confirmedOrder.total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-on-surface-variant pt-1">
                {confirmedOrder.shippingAddress} · {confirmedOrder.paymentMethod}
              </p>
            </div>

            <div className="w-full flex flex-col gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenOrders();
                }}
                className="w-full py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
              >
                View Order History
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-xl text-sm font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
