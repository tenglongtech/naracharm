CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY NOT NULL,
  received_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  reviewed_at TEXT,
  topic TEXT NOT NULL,
  email TEXT NOT NULL,
  piece TEXT NOT NULL,
  order_number TEXT NOT NULL,
  message TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS inquiries_review_queue ON inquiries(reviewed_at, received_at DESC);

CREATE VIEW IF NOT EXISTS pending_inquiries AS
SELECT id, received_at, topic, email, piece, order_number, message
FROM inquiries
WHERE reviewed_at IS NULL
ORDER BY received_at DESC, id DESC;

CREATE TABLE IF NOT EXISTS inquiry_rate (
  bucket INTEGER NOT NULL,
  client_key TEXT NOT NULL,
  submissions INTEGER NOT NULL,
  PRIMARY KEY (bucket, client_key)
);

-- Only public paths from the release manifest and coarse counters enter this table.
CREATE TABLE IF NOT EXISTS content_daily (
  day TEXT NOT NULL,
  event TEXT NOT NULL,
  page TEXT NOT NULL,
  destination TEXT NOT NULL,
  channel TEXT NOT NULL,
  count INTEGER NOT NULL CHECK (count > 0),
  PRIMARY KEY (day, event, page, destination, channel)
) WITHOUT ROWID;

-- Successful submissions, including those collected before content measurement began.
CREATE VIEW IF NOT EXISTS inquiry_daily_counts AS
SELECT substr(received_at, 1, 10) AS day,
  CASE
    WHEN topic = 'other' AND message = 'Studio dispatch subscription request from storefront footer.' THEN 'newsletter'
    WHEN topic = 'studio' THEN 'design_inquiry'
    WHEN topic = 'product' THEN 'product_inquiry'
    ELSE 'other_inquiry'
  END AS outcome,
  count(*) AS count
FROM inquiries GROUP BY day, outcome;
