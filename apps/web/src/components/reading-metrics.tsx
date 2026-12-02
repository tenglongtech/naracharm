'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { publicReadingPath, readingChannel, readingEnabled, updateReadingEntry } from '@/lib/reading-metrics';

function send(event: 'view' | 'click', page: string, channel: string, destination = '') {
  void fetch('/api/content-metrics', {
    method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
    body: new URLSearchParams({ event, page, destination, channel }),
  }).catch(() => {});
}

export function ReadingMetrics() {
  const pathname = usePathname();
  const current = useRef<{ path: string; channel: string; viewed: boolean; clicks: Set<string> } | null>(null);

  useEffect(() => {
    if (!pathname || !readingEnabled()) return;
    const path = pathname.replace(/\/$/, '') || '/';
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
    if (!canonical || window.location.origin !== new URL(canonical).origin) return;
    const newPage = current.current?.path !== path;
    if (newPage) {
      const channel = current.current ? 'internal' : readingChannel(document.referrer, window.location.origin);
      current.current = { path, channel, viewed: false, clicks: new Set() };
    }
    const state = current.current!;
    const eligible = publicReadingPath(path) && new URL(canonical).pathname === path &&
      !document.querySelector('meta[name="robots"]')?.getAttribute('content')?.includes('noindex') &&
      (!path.startsWith('/products/') || Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
        .some((script) => script.textContent.includes('"VisualArtwork"')));

    const view = () => {
      if (document.visibilityState !== 'visible' || state.viewed) return;
      state.viewed = true;
      state.channel = updateReadingEntry(eligible ? path : null, state.channel);
      if (eligible) send('view', path, state.channel);
    };
    const click = (event: MouseEvent) => {
      if (!eligible || !event.isTrusted || event.defaultPrevented || (event.button !== 0 && event.button !== 1)) return;
      const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('main a[href]') : null;
      if (!anchor) return;
      const url = new URL(anchor.href);
      const destination = url.pathname.replace(/\/$/, '');
      if (url.origin !== window.location.origin || !publicReadingPath(destination) || destination === path || state.clicks.has(destination)) return;
      state.clicks.add(destination);
      send('click', path, state.channel, destination);
    };
    view();
    document.addEventListener('visibilitychange', view);
    // Capture before Next Link handles a navigation and calls preventDefault.
    document.addEventListener('click', click, true);
    document.addEventListener('auxclick', click, true);
    return () => {
      document.removeEventListener('visibilitychange', view);
      document.removeEventListener('click', click, true);
      document.removeEventListener('auxclick', click, true);
    };
  }, [pathname]);

  return null;
}
