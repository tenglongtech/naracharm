import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import worker, { fetchRequest } from './worker.mjs';

const origin = 'https://naracharm.com';
const endpoint = origin + '/api/inquiries';
const schema = readFileSync(new URL('./schema.sql', import.meta.url), 'utf8');

function fixture() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(schema);
  const env = {
    INQUIRIES: {
      prepare(query) {
        return { bind: (...values) => () => {
          const statement = sqlite.prepare(query);
          return query.trimStart().startsWith('SELECT')
            ? { results: statement.all(...values) }
            : { meta: statement.run(...values) };
        } };
      },
      async batch(statements) {
        sqlite.exec('BEGIN');
        try {
          const results = statements.map((statement) => statement());
          sqlite.exec('COMMIT');
          return results;
        } catch (error) {
          sqlite.exec('ROLLBACK');
          throw error;
        }
      },
    },
    INQUIRY_RATE_SECRET: 'test-fixture-secret',
  };
  const records = () => sqlite.prepare('SELECT * FROM inquiries').all();
  return { env, records, sqlite };
}

const details = {
  topic: 'product',
  email: 'visitor@example.invalid',
  piece: 'Jade-tone pendant · 18 in',
  message: 'Could you confirm the length? 谢谢',
};

const guide = '/blog/choosing-openwork-earrings';
const design = '/products/ink-window-drops';
const product = '/products/turquoise-sky-bracelet';
const pages = new Map([[guide, 'guide'], [design, 'design'], [product, 'product']]);
function submit(env, fields = {}, headers = {}) {
  const body = new URLSearchParams({ ...details, id: crypto.randomUUID(), ...fields });
  return fetchRequest(new Request(endpoint, {
    method: 'POST',
    headers: { Origin: origin, 'CF-Connecting-IP': '192.0.2.10', ...headers },
    body,
  }), env, pages);
}

test('the dashboard view lists the newest unreviewed inquiries and removes a handled record', () => {
  const { sqlite } = fixture();
  const insert = sqlite.prepare(`
    INSERT INTO inquiries (id, received_at, reviewed_at, topic, email, piece, order_number, message)
    VALUES (?, ?, ?, 'product', 'visitor@example.invalid', 'Jade-tone pendant', '', 'Could you share a photo?')
  `);
  insert.run('first', '2026-11-19T10:00:00.000Z', null);
  insert.run('recent', '2026-11-19T13:00:00.000Z', null);
  insert.run('handled', '2026-11-19T14:00:00.000Z', '2026-11-19T15:00:00.000Z');
  const pending = sqlite.prepare('SELECT id, piece FROM pending_inquiries LIMIT 50');
  assert.deepEqual(pending.all().map(({ id, piece }) => [id, piece]), [
    ['recent', 'Jade-tone pendant'], ['first', 'Jade-tone pendant'],
  ]);

  sqlite.prepare('UPDATE inquiries SET reviewed_at = ? WHERE id = ?').run('2026-11-19T16:00:00.000Z', 'recent');
  assert.deepEqual(pending.all().map(({ id }) => id), ['first']);
});

test('accepts a valid inquiry and records the reply address and product context once', async () => {
  const { env, records } = fixture();
  const id = crypto.randomUUID();
  for (let attempt = 0; attempt < 2; attempt++) {
    const result = await submit(env, { id, order: 'ORDER-19' });
    assert.equal(result.status, 201);
    assert.deepEqual(await result.json(), { reference: id });
    assert.equal(result.headers.get('cache-control'), 'no-store');
  }
  assert.equal(records().length, 1);
  const [record] = records();
  for (const [key, value] of Object.entries(details)) assert.equal(record[key], value);
  assert.equal(record.order_number, 'ORDER-19');
  assert.equal(Object.values(record).includes('192.0.2.10'), false);
  assert.equal((await submit(env, { id, message: 'A different message' })).status, 409);
});

test('rejects bad topics, empty messages, oversized payloads and other origins without storing data', async () => {
  const { env, records } = fixture();
  for (const fields of [{ topic: 'unknown' }, { message: '   ' }, { email: 'wrong' }, { website: 'spam' }]) {
    assert.equal((await submit(env, fields)).status, 400);
  }
  assert.equal((await submit(env, { message: '界'.repeat(3000) })).status, 413);
  assert.equal((await submit(env, {}, { Origin: 'https://other.example' })).status, 403);
  assert.equal((await worker.fetch(new Request(endpoint), env)).status, 405);
  assert.deepEqual(records(), []);
});

test('limits repeated submissions and returns a service error when D1 is unavailable', async () => {
  const { env, records, sqlite } = fixture();
  for (let i = 0; i < 6; i++) assert.equal((await submit(env)).status, 201);
  assert.equal((await submit(env)).status, 429);
  assert.equal(records().length, 6);
  assert.equal((await submit(env, {}, { 'CF-Connecting-IP': '192.0.2.20' })).status, 201);
  sqlite.exec('DROP TABLE inquiries');
  assert.equal((await submit(env)).status, 503);
  assert.equal((await submit({})).status, 503);
});

function reportEvent(env, fields = {}, headers = {}) {
  return fetchRequest(new Request(origin + '/api/content-metrics', {
    method: 'POST', headers: { Origin: origin, 'CF-Connecting-IP': '192.0.2.20', ...headers },
    body: new URLSearchParams({ page: guide, event: 'view', channel: 'search', ...fields }),
  }), env, pages);
}

test('aggregates canonical reading paths and separates the analytics rate limit from inquiry slots', async () => {
  const { env, sqlite } = fixture();
  assert.equal((await reportEvent(env)).status, 204);
  assert.equal((await reportEvent(env, { event: 'click', destination: design })).status, 204);
  for (const invalid of [{ channel: 'person@example.invalid' }, { page: '/blog/private-person' },
    { page: guide + '?query=test' }, { event: 'click', destination: '/checkout' }, { event: 'newsletter' }]) {
    assert.equal((await reportEvent(env, invalid)).status, 400);
  }
  assert.equal((await reportEvent(env, {}, { 'Sec-GPC': '1' })).status, 204);
  assert.equal((await reportEvent(env, {}, { Origin: 'https://wrong.example' })).status, 403);
  sqlite.prepare('UPDATE inquiry_rate SET submissions = 240').run();
  await reportEvent(env);
  assert.deepEqual(sqlite.prepare('SELECT event, count FROM content_daily ORDER BY event').all().map(row => [...Object.values(row)]), [
    ['click_design', 1], ['view', 1],
  ]);
  assert.equal((await submit(env, {}, { 'CF-Connecting-IP': '192.0.2.20' })).status, 201);
});

test('classifies real submissions and attributes at most once to the first reading page', async () => {
  const { env, sqlite } = fixture();
  sqlite.exec(schema); // A rerun is safe on an initialized database.
  const fields = { reading: guide, readingChannel: 'ai', id: crypto.randomUUID(), topic: 'studio' };
  for (let i = 0; i < 2; i++) assert.equal((await submit(env, fields)).status, 201);
  assert.equal((await submit(env, { ...fields, message: 'Conflict' })).status, 409);
  assert.equal((await submit(env, { topic: 'other', message: 'Studio dispatch subscription request from storefront footer.',
    reading: guide, readingChannel: 'ai' })).status, 201);
  assert.equal((await submit(env, { ...fields, topic: 'product', id: crypto.randomUUID() }, { DNT: '1' })).status, 201);
  const rows = sqlite.prepare('SELECT event, count FROM content_daily ORDER BY event').all();
  assert.deepEqual(rows.map(row => [row.event, row.count]), [['design_inquiry', 1], ['newsletter', 1]]);
  assert.deepEqual(sqlite.prepare('SELECT outcome, count FROM inquiry_daily_counts ORDER BY outcome').all().map(row => [row.outcome, row.count]),
    [['design_inquiry', 1], ['newsletter', 1], ['product_inquiry', 1]]);
  sqlite.exec('DROP TABLE content_daily');
  assert.equal((await submit(env, { reading: guide, readingChannel: 'ai' })).status, 201);
});


test('attributes successful inquiries only to published destinations of the selected topic', async () => {
  const { env, sqlite } = fixture();
  const base = { reading: guide, readingChannel: 'search' };
  const designSubmission = { ...base, topic: 'studio', piecePath: design, id: crypto.randomUUID() };
  for (let retry = 0; retry < 2; retry++) assert.equal((await submit(env, designSubmission)).status, 201);
  assert.equal((await submit(env, { topic: 'product', piecePath: product, readingChannel: 'direct' })).status, 201);
  assert.equal((await submit(env, { ...base, topic: 'studio', piecePath: product })).status, 201);
  assert.equal((await submit(env, { ...base, topic: 'product', piecePath: product + '?private=1' })).status, 201);
  assert.equal((await submit(env, { topic: 'studio', piece: 'Ink Window Drops' })).status, 201);
  assert.equal((await submit(env, { ...base, topic: 'studio', piecePath: design }, { 'Sec-GPC': '1' })).status, 201);
  assert.deepEqual(sqlite.prepare('SELECT event,page,destination,channel,count FROM content_daily ORDER BY event,page,destination').all()
    .map((row) => Object.values(row)), [
    ['design_inquiry', guide, '', 'search', 1],
    ['design_inquiry', guide, design, 'search', 1],
    ['product_inquiry', '', product, 'direct', 1],
    ['product_inquiry', guide, '', 'search', 1],
  ]);
});
