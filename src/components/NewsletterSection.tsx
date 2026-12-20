import { useState, type FormEvent } from 'react';

interface NewsletterSectionProps {
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
}

export function NewsletterSection({
  subscribedEmail,
  onSubscribe,
}: NewsletterSectionProps) {
  const [email, setEmail] = useState(subscribedEmail ?? '');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    onSubscribe(trimmed);
  }

  return (
    <section className="max-w-7xl w-full mx-auto px-4 md:px-8">
      <div className="rounded-3xl bg-surface-container-low border border-outline-variant p-8 md:p-12 flex flex-col items-center text-center gap-6">
        <div className="flex flex-col gap-2 max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
            Private Access
          </span>
          <h2 className="font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[40px] tracking-[-0.01em] font-semibold text-on-surface">
            Join the ShopEase Edit
          </h2>
          <p className="text-sm leading-[22px] text-on-surface-variant">
            Receive early access to seasonal capsules, restock alerts, and an instant 15% welcome
            privilege on your first order.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md flex flex-col sm:flex-row gap-3"
          noValidate
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email address"
            aria-label="Email address for newsletter"
            className="flex-1 px-4 py-3 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-warm-gold/30 focus:outline-none text-sm"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold"
          >
            Subscribe
          </button>
        </form>

        {error && (
          <p role="alert" className="text-xs font-medium text-error">
            {error}
          </p>
        )}

        {!error && subscribedEmail && (
          <p role="status" className="text-xs font-medium text-success">
            Welcome to ShopEase! Use code{' '}
            <span className="font-mono font-semibold">WELCOME15</span> at checkout for 15% off.
          </p>
        )}
      </div>
    </section>
  );
}
