const storageKey = 'nara-reading-entry';
const sessionMaxAge = 30 * 60 * 1000;
const channels = ['search', 'ai', 'direct', 'referral', 'internal'];
const hubs = new Set(['/blog', '/stories', '/studio', '/our-craft', '/size-guide', '/gift-guide']);
const contentPath = /^\/(?:blog\/(?:topic\/)?|stories\/|collections\/|products\/)[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function publicReadingPath(path: string) {
  return path.length <= 160 && (hubs.has(path) || contentPath.test(path));
}

export function readingEnabled() {
  const browser = navigator as Navigator & { globalPrivacyControl?: boolean };
  return !browser.globalPrivacyControl && browser.doNotTrack !== '1';
}

export function readingChannel(referrer: string, origin: string) {
  if (!referrer) return 'direct';
  try {
    const url = new URL(referrer);
    if (url.origin === origin) return 'internal';
    const host = url.hostname.toLowerCase();
    if (/^(?:www\.)?(?:chatgpt\.com|perplexity\.ai|claude\.ai|copilot\.microsoft\.com|gemini\.google\.com)$/.test(host)) return 'ai';
    if (/^(?:(?:www|search|m)\.)?(?:google\.(?:com|[a-z]{2}|(?:com|co)\.[a-z]{2})|bing\.com|duckduckgo\.com|search\.yahoo\.com|ecosia\.org|search\.brave\.com)$/.test(host)) return 'search';
    return 'referral';
  } catch { return 'direct'; }
}

type ReadingEntry = { page?: string; channel: string; until: number };

function storedEntry(): ReadingEntry | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null') as ReadingEntry | null;
    if (value && (value.page === undefined || (typeof value.page === 'string' && publicReadingPath(value.page))) && channels.includes(value.channel) && value.until > Date.now()) return value;
  } catch { /* Storage may be unavailable in a private session. */ }
  return null;
}

export function updateReadingEntry(page: string | null, channel: string) {
  try {
    if (!readingEnabled()) return channel;
    const existing = channel === 'internal' ? storedEntry() : null;
    const origin = existing?.channel ?? channel;
    const firstPage = existing?.page ?? page;
    const entry: ReadingEntry = { channel: origin, until: Date.now() + sessionMaxAge };
    if (firstPage) entry.page = firstPage;
    sessionStorage.setItem(storageKey, JSON.stringify(entry));
    // A pending external entry credits the first editorial view even when the homepage came first.
    return page && !existing?.page ? origin : channel;
  } catch { return channel; }
}

export function addReadingEntry(body: URLSearchParams, piecePath?: string | null) {
  if (!readingEnabled()) return;
  if (piecePath && piecePath.startsWith('/products/') && publicReadingPath(piecePath)) body.set('piecePath', piecePath);
  const entry = storedEntry();
  if (entry) {
    if (entry.page) body.set('reading', entry.page);
    body.set('readingChannel', entry.channel);
  }
}
