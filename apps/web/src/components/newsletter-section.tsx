'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StoreIcon } from './store-icon';
import { addReadingEntry } from '@/lib/reading-metrics';
import { siteConfig } from '@/lib/site-config';

function makeUuidV4() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.floor(Math.random() * 16);
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [submissionId] = useState(() => makeUuidV4());

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || status === 'submitting') return;

    if (!siteConfig.inquiryFormEnabled) {
      setStatus('done');
      return;
    }

    setStatus('submitting');
    try {
      const body = new URLSearchParams({
        id: submissionId,
        topic: 'other',
        email: cleaned,
        message: 'Studio dispatch subscription request from storefront footer.',
      });
      addReadingEntry(body);
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (res.ok) {
        setStatus('done');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section aria-labelledby="newsletter-title" className="border-t border-border bg-surface text-ink">
      <div className="store-shell grid items-center gap-5 py-9 md:grid-cols-[1.15fr_1fr] md:gap-10 md:py-14">
        <div>
          <h2 id="newsletter-title" className="font-display text-3xl leading-tight tracking-tight md:text-4xl">
            Letters from the studio
          </h2>
          <p className="mt-2.5 max-w-lg text-sm leading-6 text-muted">
            New designs, notes on materials and practical tips for caring for your jewelry.
          </p>
        </div>

        <div>
          {status === 'done' ? (
            <div role="status" className="border border-border bg-bg px-5 py-4 text-sm leading-6 text-ink">
              <p className="font-medium text-brand">You’re on the studio list.</p>
              <p className="mt-1 text-muted">Thanks for signing up.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <div className="flex items-center gap-2 border-b border-muted focus-within:border-brand">
                <StoreIcon name="mail" size={19} className="shrink-0 text-muted" />
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Email address"
                  required
                  maxLength={254}
                  autoComplete="email"
                  className="min-h-12 min-w-0 flex-1 bg-transparent px-1 py-3 text-base text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-12 shrink-0 items-center gap-2 text-sm font-semibold text-brand hover:text-ink disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Joining…' : 'Join the list'} <StoreIcon name="arrow-right" size={18} />
                </button>
              </div>
              {status === 'error' ? (
                <p role="alert" className="text-xs text-brand">
                  Could not save right now. You can also reach us on the{' '}
                  <Link prefetch={false} href="/contact" className="underline underline-offset-4">contact page</Link>.
                </p>
              ) : (
                <p className="text-xs text-muted">
                  Occasional emails. See our{' '}
                  <Link prefetch={false} href="/privacy" className="underline underline-offset-4 hover:text-brand">privacy policy</Link>.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
