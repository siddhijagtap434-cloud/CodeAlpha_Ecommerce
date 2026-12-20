import { useState, useEffect, type FormEvent } from 'react';
import { X, Package, LogOut } from 'lucide-react';
import type { OrderRecord, UserProfile } from '../data/catalog';

interface AccountModalProps {
  open: boolean;
  initialTab: 'profile' | 'orders';
  onClose: () => void;
  user: UserProfile | null;
  orders: OrderRecord[];
  onSignIn: (profile: UserProfile) => void;
  onSignOut: () => void;
}

export function AccountModal({
  open,
  initialTab,
  onClose,
  user,
  orders,
  onSignIn,
  onSignOut,
}: AccountModalProps) {
  const [tab, setTab] = useState<'profile' | 'orders'>(initialTab);
  const [name, setName] = useState(user?.name ?? 'Elena Vance');
  const [email, setEmail] = useState(user?.email ?? 'elena.vance@example.com');
  const [address, setAddress] = useState(user?.address ?? '418 Mercer St, Suite 4B');
  const [city, setCity] = useState(user?.city ?? 'New York');
  const [postalCode, setPostalCode] = useState(user?.postalCode ?? '10012');

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSignIn({
      name: name.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/55 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Account and Orders"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface-container-lowest rounded-3xl shadow-xl border border-outline-variant">
        <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-on-surface">
            {user ? `Welcome, ${user.name.split(' ')[0]}` : 'ShopEase Account'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account dialog"
            className="w-9 h-9 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4 flex items-center gap-2 border-b border-outline-variant">
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`pb-3 px-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              tab === 'profile'
                ? 'border-primary text-on-surface'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {user ? 'Profile & Address' : 'Sign In / Register'}
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`pb-3 px-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              tab === 'orders'
                ? 'border-primary text-on-surface'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Orders ({orders.length})
          </button>
        </div>

        {tab === 'profile' ? (
          <form onSubmit={handleSave} className="p-6 flex flex-col gap-4">
            <p className="text-xs text-on-surface-variant">
              {user
                ? 'Manage your default shipping details saved locally on this device.'
                : 'Enter your details below to create a local ShopEase profile for faster checkout.'}
            </p>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-on-surface">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-on-surface">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-on-surface">Default Street Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface">Postal Code</label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
              >
                {user ? 'Save Changes' : 'Continue to ShopEase'}
              </button>
              {user && (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-outline-variant text-sm font-semibold text-on-surface-variant hover:text-error hover:border-error/40 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </form>
        ) : (
          <div className="p-6 flex flex-col gap-4">
            {orders.length === 0 ? (
              <div className="py-10 text-center flex flex-col items-center gap-2 text-on-surface-variant">
                <Package className="w-8 h-8 opacity-60" />
                <p className="text-sm font-medium text-on-surface">No orders yet</p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-on-surface">
                      #{order.id}
                    </span>
                    <span className="text-xs font-semibold text-success">{order.status}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    {order.date} · {order.paymentMethod}
                  </p>
                  <div className="border-t border-outline-variant pt-2 mt-1 flex flex-col gap-1 text-sm">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between gap-2">
                        <span className="truncate">
                          {item.qty}× {item.name}
                        </span>
                        <span className="tabular-nums shrink-0">
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-outline-variant text-sm font-semibold">
                    <span>Total</span>
                    <span className="tabular-nums">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
