import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BLOG_ARTICLES, isPublishedGuide } from '../src/lib/blog-data';
import { JOURNAL_TOPICS } from '../src/lib/journal-topics';
import { searchReading } from '../src/lib/journal-search';
import { catalogEntry, filterProducts } from '../src/lib/catalog';
import { defaultCatalogFilters } from '../src/lib/catalog-location';
import { STUDIO_PREVIEWS } from '../src/lib/studio-listings';
import { designArticles } from '../src/lib/studio-editorial';

const guides = BLOG_ARTICLES.filter(isPublishedGuide).map(({ title, slug, description, keywords, category }) => ({
  title, href: '/blog/' + slug, description, keywords: keywords.join(' '), label: category,
}));

test('full questions lead to the intended published guide', () => {
  for (const [query, slug] of [
    ['how to measure your wrist', 'bracelet-size-guide-how-to-measure'],
    ['dyed howlite', 'natural-turquoise-vs-dyed-howlite-guide'],
    ['openwork earrings', 'choosing-openwork-earrings'],
  ]) {
    assert.equal(searchReading(guides, query)[0]?.href, '/blog/' + slug);
  }
});

test('journal topics and design studies are findable by their subject', () => {
  const topics = JOURNAL_TOPICS.map(({ slug, title, description }) => ({ title, href: '/blog/topic/' + slug, description, label: 'Journal topic' }));
  assert.equal(searchReading(topics, 'materials and finishes')[0]?.href, '/blog/topic/materials');
  const designs = STUDIO_PREVIEWS.map((product) => ({ ...catalogEntry(product), studyTitle: designArticles[product.slug]?.title }));
  assert.ok(filterProducts(designs, { ...defaultCatalogFilters, query: 'openwork earrings' }).some(({ slug }) => slug === 'ink-window-drops'));
});
