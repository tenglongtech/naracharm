import Link from 'next/link';
import Image from './storefront-image';
import { StoreIcon } from './store-icon';
import type { ReadingEntry } from '@/lib/journal-search';
import styles from './product-catalog.module.css';

function ReadingLinks({ entries }: { entries: (ReadingEntry & { image?: string })[] }) {
  return <ul className={styles.readingList}>{entries.map((entry) => (
    <li key={entry.href}>
      <Link prefetch={false} href={entry.href}>
        {entry.image && (
          <span className={styles.readingPhoto}><Image src={entry.image} alt="" fill sizes="(max-width: 639px) 76px, 104px" /></span>
        )}
        <span className={styles.readingCopy}>
          <span className={styles.readingLabel}>{entry.label}</span>
          <strong>{entry.title}</strong>
          <span>{entry.description}</span>
        </span>
        <StoreIcon name="arrow-up-right" size={17} />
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
        <Link prefetch={false} href="/blog"><StoreIcon name="book" size={17} />Browse the journal</Link>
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
