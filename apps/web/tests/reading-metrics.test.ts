import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addReadingEntry, publicReadingPath, readingChannel, updateReadingEntry } from '../src/lib/reading-metrics';

const origin = 'https://naracharm.com';
const guide = '/blog/choosing-openwork-earrings';

test('classifies referral providers by host and rejects private/query paths', () => {
  assert.equal(readingChannel('', origin), 'direct');
  assert.equal(readingChannel('https://www.google.co.uk/search?q=test', origin), 'search');
  assert.equal(readingChannel('https://www.perplexity.ai/search/example', origin), 'ai');
  assert.equal(readingChannel('https://google.com.other.example/search', origin), 'referral');
  assert.equal(readingChannel(origin + '/studio', origin), 'internal');
  for (const path of ['/checkout', '/contact?message=example', guide + '?email=test', guide + '#section']) {
    assert.equal(publicReadingPath(path), false);
  }
  for (const path of [guide, '/blog/topic/care', '/products/ink-window-drops', '/size-guide']) {
    assert.ok(publicReadingPath(path));
  }
});

test('credits the first reading page, resets external entries, honors privacy and expires inactive tabs', (t) => {
  const memory = new Map<string, string>();
  const storage = { getItem: (key: string) => memory.get(key) ?? null,
    setItem: (key: string, value: string) => memory.set(key, value), removeItem: (key: string) => memory.delete(key) };
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage');
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: storage });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'sessionStorage', previous);
    else Reflect.deleteProperty(globalThis, 'sessionStorage');
  });
  const credit = () => {
    const body = new URLSearchParams();
    addReadingEntry(body);
    return body.get('reading');
  };
  // External search → homepage → catalog → guide → design → contact.
  updateReadingEntry(null, 'search');
  updateReadingEntry(null, 'internal');
  assert.equal(credit(), null);
  assert.equal(updateReadingEntry(guide, 'internal'), 'search');
  assert.equal(updateReadingEntry('/products/ink-window-drops', 'internal'), 'internal');
  const sourcedInquiry = new URLSearchParams();
  addReadingEntry(sourcedInquiry, '/products/ink-window-drops');
  assert.deepEqual(Object.fromEntries(sourcedInquiry), {
    reading: guide, readingChannel: 'search', piecePath: '/products/ink-window-drops',
  });
  const invalidTarget = new URLSearchParams();
  addReadingEntry(invalidTarget, '/products/ink-window-drops?email=test');
  assert.equal(invalidTarget.has('piecePath'), false);
  assert.equal(credit(), guide);
  t.mock.method(Date, 'now', () => Number.MAX_SAFE_INTEGER);
  assert.equal(credit(), null);
  t.mock.restoreAll();
  updateReadingEntry('/blog/topic/care', 'referral');
  assert.equal(credit(), '/blog/topic/care');
  updateReadingEntry(null, 'direct');
  assert.equal(credit(), null);

  const original = Object.getOwnPropertyDescriptor(navigator, 'globalPrivacyControl');
  Object.defineProperty(navigator, 'globalPrivacyControl', { configurable: true, value: true });
  try {
    updateReadingEntry(guide, 'search');
    assert.equal(credit(), null);
  } finally {
    if (original) Object.defineProperty(navigator, 'globalPrivacyControl', original);
    else Reflect.deleteProperty(navigator, 'globalPrivacyControl');
  }
});
