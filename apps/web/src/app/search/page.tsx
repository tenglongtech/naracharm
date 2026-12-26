import type { Metadata } from 'next';
import { SiteHeader, SiteFooter } from '@/components/site-chrome';
import { ProductCatalog } from '@/components/product-catalog';
import { getActiveProducts, getAllCollections } from '@/lib/storefront';
import { catalogEntry } from '@/lib/catalog';
import { BLOG_ARTICLES, isPublishedGuide } from '@/lib/blog-data';
import { JOURNAL_TOPICS } from '@/lib/journal-topics';
import { editorialArt } from '@/lib/editorial-art';
import { designArticles } from '@/lib/studio-editorial';
import type { ReadingEntry } from '@/lib/journal-search';
import styles from '../catalog-page.module.css';

export const metadata: Metadata = {
  title: 'Search Jewelry & Guides', robots: { index: false, follow: true }, alternates: { canonical: '/search' },
};

const readingIndex: ReadingEntry[] = [
  ...JOURNAL_TOPICS.map(({ slug, title, description, cover }) => ({
    href: `/blog/topic/${slug}`, title, description, label: 'Journal topic', image: cover.src,
  })),
  ...BLOG_ARTICLES.filter(isPublishedGuide).map(({ slug, title, description, category, keywords }) => ({
    href: `/blog/${slug}`, title, description, label: category, keywords: keywords.join(' '), image: editorialArt({ slug })?.src,
  })),
];

export default async function SearchPage() {
  const [products, collections] = await Promise.all([getActiveProducts(), getAllCollections()]);
  const pieces = products.map((product) => {
    const entry = catalogEntry(product);
    const study = product.availability === 'preview' && designArticles[product.slug];
    return study ? { ...entry, studyTitle: study.title } : entry;
  });
  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.page}>
        <header className={styles.intro}>
          <div className={`${styles.shell} ${styles.heading}`}>
            <h1>Search Nara Charm</h1>
          </div>
        </header>
        <div className={`${styles.shell} ${styles.catalog}`}>
          <ProductCatalog products={pieces} readingIndex={readingIndex} collections={collections.map(({ slug, name, kind }) => ({ slug, name, kind }))} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
