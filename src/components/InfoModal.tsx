import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { InfoModalType } from './StoreFooter';

const INFO_CONTENT: Record<
  Exclude<InfoModalType, null>,
  { title: string; subtitle: string; body: string[] }
> = {
  shipping: {
    title: 'Shipping & Delivery',
    subtitle: 'International courier service from our partner ateliers',
    body: [
      'Orders over $150 qualify automatically for complimentary express shipping (2–4 business days).',
      'Standard tracked delivery below $150 is a flat $12 fee, dispatched within 24 hours on weekdays.',
      'All garments and ceramics arrive wrapped in acid-free linen tissue and recyclable protective boxing.',
    ],
  },
  returns: {
    title: 'Returns & Exchanges',
    subtitle: '30-day complimentary returns',
    body: [
      'Unworn items and unopened beauty formulations may be returned or exchanged within 30 days of delivery.',
      'Exchanges for alternate sizes or finishes are prioritized and dispatched as soon as your return is scanned.',
      'Refunds are credited to the original payment method within 3–5 business days of inspection.',
    ],
  },
  concierge: {
    title: 'Concierge Support',
    subtitle: 'Dedicated client advisors · Response within 2 hours',
    body: [
      'Need sizing guidance, gift wrapping notes, or an address update? Reach out using the form below.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Updated December 2026',
    body: [
      'ShopEase respects your privacy. This storefront saves your shopping cart, wishlist, and order preferences locally in your browser.',
      'We never sell or share personal contact details with third-party advertisers.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'ShopEase International',
    body: [
      'All prices are displayed in USD. Promotional codes such as EASE20 and WELCOME15 cannot be combined on the same order.',
      'Availability and lead times are confirmed prior to dispatch.',
    ],
  },
};

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
  onSendSupport: (message: string) => void;
}

export function InfoModal({ type, onClose, onSendSupport }: InfoModalProps) {
  const [message, setMessage] = useState('');

  useEffect(() => {
    setMessage('');
  }, [type]);

  useEffect(() => {
    if (!type) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;

  const content = INFO_CONTENT[type];

  function handleSupportSubmit(e: FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    onSendSupport(message.trim());
    setMessage('');
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/55 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
    >
      <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl shadow-xl border border-outline-variant p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-on-surface">
              {content.title}
            </h2>
            <p className="text-xs text-on-surface-variant mt-0.5">{content.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3 text-sm leading-[22px] text-on-surface-variant">
          {content.body.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {type === 'concierge' && (
          <form onSubmit={handleSupportSubmit} className="flex flex-col gap-3 pt-1">
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can our concierge team assist you today?"
              className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-primary resize-none"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
