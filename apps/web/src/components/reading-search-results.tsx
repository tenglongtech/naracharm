import Link from 'next/link';
import type { ReadingEntry } from '@/lib/journal-search';
import styles from './product-catalog.module.css';

function ReadingLinks({ entries }: { entries: ReadingEntry[] }) {
  return <ul className={styles.readingList}>{entries.map((entry) => (
    <li key={entry.href}>
      <Link prefetch={false} href={entry.href}>
        <span className={styles.readingLabel}>{entry.label}</span>
        <strong>{entry.title} <span aria-hidden="true">↗</span></strong>
        <span>{entry.description}</span>
      </Link>
    </li>
  ))}</ul>;
}

export function ReadingSearchResults({ matches, topics, query }: {
  matches: ReadingEntry[];
  topics: ReadingEntry[];
  query: string;
}) {
  if (!query || !matches.length) {
    return (
      <nav aria-label="Journal topics" className={styles.searchTopics}>
        <Link prefetch={false} href="/blog">Browse the journal</Link>
        {topics.map(({ href, title }) => <Link prefetch={false} key={href} href={href}>{title}</Link>)}
      </nav>
    );
  }
  const firstResults = 4;
  return (
    <section aria-labelledby="reading-results-title" className={styles.readingResults}>
      <h2 id="reading-results-title">Guides &amp; topics</h2>
      <ReadingLinks entries={matches.slice(0, firstResults)} />
      {matches.length > firstResults && (
        <details key={query} className={styles.moreReading}>
          <summary>Show {matches.length - firstResults} more {matches.length - firstResults === 1 ? 'result' : 'results'}</summary>
          <ReadingLinks entries={matches.slice(firstResults)} />
        </details>
      )}
    </section>
  );
}
