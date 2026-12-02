const maxBody = 24 * 1024;
const limit = 6;
const topics = new Set(['product', 'studio', 'order', 'returns', 'wholesale', 'stockists', 'privacy', 'other']);
const uuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const emailAddress = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

function json(status, body, headers = {}) {
  return Response.json(body, { status, headers: {
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  } });
}

async function readFields(request) {
  if (Number(request.headers.get('Content-Length')) > maxBody) return null;
  const reader = request.body?.getReader();
  if (!reader) return new URLSearchParams();
  const decoder = new TextDecoder();
  let length = 0;
  let body = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return new URLSearchParams(body + decoder.decode());
    length += value.byteLength;
    if (length > maxBody) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, { stream: true });
  }
}

async function clientKey(secret, bucket, ip) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const hash = await crypto.subtle.sign('HMAC', key, encoder.encode(bucket + ':' + ip));
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

const channels = new Set(['search', 'ai', 'referral', 'direct', 'internal']);
const readingKinds = new Set(['guide', 'topic', 'story', 'series', 'design', 'hub']);
const newsletterMessage = 'Studio dispatch subscription request from storefront footer.';

function privacySignal(request) {
  return request.headers.get('DNT') === '1' || request.headers.get('Sec-GPC') === '1';
}

function aggregate(db, event, page, destination, channel, condition = '1', values = []) {
  return db.prepare(`
    INSERT INTO content_daily (day, event, page, destination, channel, count)
    SELECT date('now'), ?, ?, ?, ?, 1 WHERE ${condition}
    ON CONFLICT (day, event, page, destination, channel) DO UPDATE SET count = count + 1
  `).bind(event, page, destination, channel, ...values);
}

async function recordReading(request, env, field, pages) {
  const page = field('page');
  const destination = field('destination');
  const channel = field('channel');
  const event = field('event');
  if (!readingKinds.has(pages.get(page)) || !channels.has(channel)) return json(400, { error: 'invalid' });
  const targetKind = pages.get(destination);
  const click = event === 'click' && targetKind && destination !== page;
  if (!click && !(event === 'view' && !destination)) return json(400, { error: 'invalid' });
  const ip = request.headers.get('CF-Connecting-IP');
  const db = env.INQUIRIES;
  if (!db || !env.INQUIRY_RATE_SECRET || !ip) return json(503, { error: 'unavailable' });
  const bucket = Math.floor(Date.now() / 3_600_000);
  const client = await clientKey(env.INQUIRY_RATE_SECRET, 'reading:' + bucket, ip);
  const allowed = 240;
  await db.batch([
    db.prepare('DELETE FROM inquiry_rate WHERE bucket < ?').bind(bucket),
    db.prepare(`
      INSERT INTO inquiry_rate (bucket, client_key, submissions) VALUES (?, ?, 1)
      ON CONFLICT (bucket, client_key) DO UPDATE SET submissions = submissions + 1
      WHERE submissions <= ?
    `).bind(bucket, client, allowed),
    aggregate(db, click ? 'click_' + targetKind : 'view', page, destination, channel,
      'EXISTS (SELECT 1 FROM inquiry_rate WHERE bucket = ? AND client_key = ? AND submissions <= ?)',
      [bucket, client, allowed]),
  ]);
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}

// The packager supplies only canonical reading and catalog URLs from this release.
export async function fetchRequest(request, env, pages) {
  const url = new URL(request.url);
  const readingRequest = url.pathname === '/api/content-metrics';
  if (!readingRequest && url.pathname !== '/api/inquiries') return env.ASSETS.fetch(request);
  if (request.method !== 'POST') return json(405, { error: 'method' }, { Allow: 'POST' });
  if (request.headers.get('Origin') !== url.origin || (env.INQUIRY_ORIGIN && env.INQUIRY_ORIGIN !== url.origin)) {
    return json(403, { error: 'origin' });
  }
  if (request.headers.get('Content-Type')?.split(';', 1)[0] !== 'application/x-www-form-urlencoded') {
    return json(415, { error: 'content-type' });
  }

  let form;
  try {
    form = await readFields(request);
  } catch {
    return json(400, { error: 'invalid' });
  }
  if (!form) return json(413, { error: 'size' });

  const field = (name) => form.get(name)?.trim() ?? '';
  if (readingRequest) {
    if (privacySignal(request)) return new Response(null, { status: 204 });
    try { return await recordReading(request, env, field, pages); }
    catch { return json(503, { error: 'unavailable' }); }
  }
  const id = field('id');
  const topic = field('topic');
  const email = field('email');
  const piece = field('piece');
  const order = field('order');
  const message = field('message');
  if (!uuidV4.test(id) || !topics.has(topic) || !emailAddress.test(email) || email.length > 254 ||
      piece.length > 140 || order.length > 60 || !message || message.length > 1400 || field('website')) {
    return json(400, { error: 'invalid' });
  }

  const db = env.INQUIRIES;
  const ip = request.headers.get('CF-Connecting-IP');
  if (!db || !env.INQUIRY_RATE_SECRET || !ip) return json(503, { error: 'unavailable' });
  try {
    const hour = 3600;
    const timestamp = Math.floor(Date.now() / 1000);
    const bucket = Math.floor(timestamp / hour);
    const client = await clientKey(env.INQUIRY_RATE_SECRET, bucket, ip);

    // D1 runs the batch in one transaction. A retry does not use another submission slot.
    const source = field('reading');
    const channel = field('readingChannel');
    const outcome = topic === 'studio' ? 'design_inquiry' : topic === 'product' ? 'product_inquiry'
      : topic === 'other' && message === newsletterMessage ? 'newsletter' : null;
    const expectedKind = topic === 'studio' ? 'design' : topic === 'product' ? 'product' : null;
    const piecePath = field('piecePath');
    const destination = expectedKind && pages.get(piecePath) === expectedKind ? piecePath : '';
    const entry = readingKinds.has(pages.get(source)) && channels.has(channel) ? source : '';
    const attributed = !privacySignal(request) && outcome && (entry || destination);
    const statements = [
      db.prepare('DELETE FROM inquiry_rate WHERE bucket < ?').bind(bucket),
      db.prepare(`
        INSERT INTO inquiry_rate (bucket, client_key, submissions)
        SELECT ?, ?, 1 WHERE NOT EXISTS (SELECT 1 FROM inquiries WHERE id = ?)
        ON CONFLICT (bucket, client_key) DO UPDATE SET submissions = submissions + 1
        WHERE submissions <= ?
      `).bind(bucket, client, id, limit),
      db.prepare(`
        INSERT INTO inquiries (id, topic, email, piece, order_number, message)
        SELECT ?, ?, ?, ?, ?, ?
        WHERE EXISTS (SELECT 1 FROM inquiry_rate WHERE bucket = ? AND client_key = ? AND submissions <= ?)
        ON CONFLICT (id) DO NOTHING
      `).bind(id, topic, email, piece, order, message, bucket, client, limit),
      db.prepare(`
        SELECT (topic = ? AND email = ? AND piece = ? AND order_number = ? AND message = ?) AS matches
        FROM inquiries WHERE id = ?
      `).bind(topic, email, piece, order, message, id),
    ];
    let results;
    if (attributed) {
      // changes() is the preceding conditional inquiry insert, in the same D1 transaction.
      const metric = aggregate(db, outcome, entry, destination, channels.has(channel) ? channel : 'unattributed', 'changes() = 1');
      try { results = await db.batch([...statements.slice(0, -1), metric, statements.at(-1)]); }
      catch { /* An optional counter must not prevent an inquiry from reaching the studio. */ }
    }
    results ??= await db.batch(statements);
    const stored = results.at(-1).results[0];
    if (stored?.matches === 1) return json(201, { reference: id });
    if (stored) return json(409, { error: 'conflict' });
    return json(429, { error: 'limit' }, { 'Retry-After': String(hour - timestamp % hour) });
  } catch {
    return json(503, { error: 'unavailable' });
  }
}

const contentPages = new Map(/* RELEASE_CONTENT_PATHS */);
export default { fetch: (request, env) => fetchRequest(request, env, contentPages) };
