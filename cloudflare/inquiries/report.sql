-- Run after the schema migration. Both periods contain 28 complete UTC dates.
-- Each query returns only aggregates. An empty period before instrumentation has unknown readership.
SELECT
  CASE WHEN day >= date('now', '-28 days') THEN 'last_28' ELSE 'previous_28' END AS period,
  outcome, sum(count) AS submissions
FROM inquiry_daily_counts
WHERE day >= date('now', '-56 days') AND day < date('now')
GROUP BY period, outcome
ORDER BY period, outcome;

SELECT
  CASE WHEN day >= date('now', '-28 days') THEN 'last_28' ELSE 'previous_28' END AS period,
  page, channel, event, destination, sum(count) AS total
FROM content_daily
WHERE day >= date('now', '-56 days') AND day < date('now')
GROUP BY period, page, channel, event, destination
ORDER BY period, page, total DESC;
