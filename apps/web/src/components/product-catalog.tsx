'use client';

import { Suspense, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CATALOG_MATERIALS, filterProducts, productCardForSearch, type CatalogFilters, type CatalogProduct } from '@/lib/catalog';
import {
  catalogFragment, catalogHashPrefix, catalogPageSize, catalogQueryLimit, defaultCatalogFilters, parseCatalogLocation, type CatalogView,
} from '@/lib/catalog-location';
import { CATEGORIES } from '@/lib/categories';
import { siteConfig } from '@/lib/site-config';
import { ProductTile } from './product-tile';
import { searchReading, type ReadingEntry } from '@/lib/journal-search';
import { ReadingSearchResults } from './reading-search-results';
import { StoreIcon } from './store-icon';
import styles from './product-catalog.module.css';

const locationChanged = 'naracharm:catalog-location';

function notifyCatalogLocation() {
  window.dispatchEvent(new Event(locationChanged));
}

function subscribeCatalogLocation(notify: () => void) {
  window.addEventListener('popstate', notify);
  window.addEventListener('hashchange', notify);
  window.addEventListener(locationChanged, notify);
  return () => {
    window.removeEventListener('popstate', notify);
    window.removeEventListener('hashchange', notify);
    window.removeEventListener(locationChanged, notify);
  };
}

function catalogLocation() {
  return window.location.search + window.location.hash;
}

function initialLocation() {
  return '';
}

function CatalogLocationObserver() {
  const params = useSearchParams();
  useEffect(() => {
    notifyCatalogLocation();
  }, [params]);
  return null;
}

function writeCatalogLocation(view: CatalogView, mode: 'pushState' | 'replaceState', defaultCatalogOnly = false) {
  const url = new URL(window.location.href);
  const fragment = catalogFragment(view, defaultCatalogOnly);
  if (fragment || url.hash.startsWith(catalogHashPrefix)) url.hash = fragment;
  if (url.searchParams.has('q')) url.searchParams.delete('q');
  if (url.href === window.location.href) return false;

  window.history[mode](null, '', url);
  notifyCatalogLocation();
  return true;
}

const availabilityOptions = ([
  { value: 'catalog', label: 'Catalog pieces' },
  { value: 'stock', label: 'In stock' },
  { value: 'all', label: 'All pieces' },
  { value: 'preview', label: 'Studio previews' },
] as const).filter(({ value }) => siteConfig.checkoutEnabled || value !== 'stock');

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Lowest price' },
  { value: 'price-desc', label: 'Highest price' },
] as const;

type Props = {
  products: CatalogProduct[];
  collections: { slug: string; name: string; kind?: 'studio' }[];
  defaultView?: 'catalog' | 'all';
  readingIndex?: ReadingEntry[];
};

export function ProductCatalog({ products, collections, defaultView = 'all', readingIndex }: Props) {
  const defaultCatalogOnly = defaultView === 'catalog';
  const location = useSyncExternalStore(subscribeCatalogLocation, catalogLocation, initialLocation);
  const [facetOpen, setFacetOpen] = useState(false);
  const [copyResult, setCopyResult] = useState<{ location: string; message: string } | null>(null);
  const editingQuery = useRef(false);
  const resultSummary = useRef<HTMLParagraphElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const firstAddedResult = useRef<number | null>(null);
  const facetsId = useId();
  const collectionSlugs = useMemo(() => new Set(collections.map(({ slug }) => slug)), [collections]);
  const studioSlugs = useMemo(() => new Set(collections.filter(({ kind }) => kind === 'studio').map(({ slug }) => slug)), [collections]);
  const maxPages = Math.max(1, Math.ceil(products.length / catalogPageSize));
  const { filters, pages } = useMemo(
    () => parseCatalogLocation(location, collectionSlugs, maxPages, siteConfig.checkoutEnabled, defaultCatalogOnly),
    [location, collectionSlugs, maxPages, defaultCatalogOnly],
  );
  const matches = useMemo(() => filterProducts(products, filters), [products, filters]);
  const query = filters.query.trim();
  const readingMatches = useMemo(() => readingIndex ? searchReading(readingIndex, query) : [], [readingIndex, query]);
  const topics = useMemo(() => readingIndex?.filter((entry) => entry.label === 'Journal topic') ?? [], [readingIndex]);
  const visible = matches.slice(0, pages * catalogPageSize);
  const availability = filters.inStock ? 'stock' : filters.catalogOnly ? 'catalog' : filters.previewsOnly ? 'preview' : 'all';
  const defaultAvailability = defaultCatalogOnly ? 'catalog' : 'all';
  const previews = matches.filter(({ availability }) => availability === 'preview').length;
  const listed = matches.length - previews;
  const resultCount = [
    listed > 0 && `${listed} catalog ${listed === 1 ? 'piece' : 'pieces'}`,
    previews > 0 && `${previews} studio ${previews === 1 ? 'preview' : 'previews'}`,
  ].filter(Boolean).join(' · ');
  const category = CATEGORIES.find(({ productType }) => productType === filters.category);
  const collection = collections.find(({ slug }) => slug === filters.collection);
  const material = CATALOG_MATERIALS.find(({ value }) => value === filters.material);
  const sort = sortOptions.find(({ value }) => value === filters.sort && value !== 'featured');
  const activeFacets = [
    ...(category ? [{ name: 'category', label: category.name, clear: { category: 'all' } }] : []),
    ...(collection ? [{ name: 'collection', label: collection.name, clear: { collection: 'all' } }] : []),
    ...(material ? [{ name: 'material', label: material.label, clear: { material: undefined } }] : []),
    ...(sort ? [{ name: 'sort', label: sort.label, clear: { sort: 'featured' as const } }] : []),
  ];
  const facetCount = activeFacets.length;
  const hasMatchingFilters = Boolean(filters.query.trim() || category || collection || material);
  const hasFilters = hasMatchingFilters || Boolean(sort) || availability !== defaultAvailability;

  useEffect(() => {
    const index = firstAddedResult.current;
    if (index === null || visible.length <= index) return;
    firstAddedResult.current = null;
    const product = results.current?.children.item(index);
    if (product instanceof HTMLElement) product.focus();
  }, [visible.length]);

  function update(next: Partial<CatalogFilters>) {
    const merged = { ...filters, ...next };
    if (next.collection && studioSlugs.has(next.collection) && merged.catalogOnly) {
      merged.catalogOnly = false;
    }
    writeCatalogLocation({ filters: merged, pages: 1 }, 'pushState', defaultCatalogOnly);
  }

  function updateQuery(query: string) {
    const changed = writeCatalogLocation(
      { filters: { ...filters, query }, pages: 1 },
      editingQuery.current ? 'replaceState' : 'pushState',
      defaultCatalogOnly,
    );
    if (changed) editingQuery.current = true;
  }

  function showMore() {
    firstAddedResult.current = visible.length;
    if (!writeCatalogLocation({ filters, pages: pages + 1 }, 'replaceState', defaultCatalogOnly)) firstAddedResult.current = null;
  }

  async function copyLink() {
    let message = 'Link copied.';
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      message = 'Copy the address from your browser.';
    }
    setCopyResult({ location, message });
  }

  const searchField = (
    <label className={styles.search}>
      {readingIndex ? 'Search guides, designs and jewelry' : <span className="sr-only">Search jewelry</span>}
      <span className={styles.searchBox}>
        <StoreIcon name="search" size={19} />
        <input
          id="catalog-search-input" type="search" value={filters.query} maxLength={catalogQueryLimit}
          onChange={(event) => updateQuery(event.target.value)}
          onBlur={() => { editingQuery.current = false; }}
          placeholder={readingIndex ? 'Try wrist size or dyed howlite' : 'Search jewelry or item code'}
        />
      </span>
    </label>
  );

  return (
    <section aria-label={readingIndex ? 'Site search' : 'Jewelry catalog'}>
      <Suspense fallback={null}><CatalogLocationObserver /></Suspense>
      {readingIndex && (
        <>
          <div className={styles.siteSearch}>{searchField}</div>
          {query && <p role="status" className={styles.searchSummary}>
            {readingMatches.length ? `${readingMatches.length} journal ${readingMatches.length === 1 ? 'result' : 'results'}` : 'No matching guides or topics'}
            {' · '}{resultCount || 'No matching pieces'}
          </p>}
          <ReadingSearchResults matches={readingMatches} query={query} topics={topics} />
          <h2 className={styles.piecesTitle}>Jewelry &amp; studio designs</h2>
        </>
      )}
      <div className={styles.tools}>
        {!readingIndex && searchField}
        <div role="group" aria-label="Catalog view" className={styles.availability}>
          {availabilityOptions.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={availability === value} onClick={() => update({ inStock: value === 'stock', catalogOnly: value === 'catalog', previewsOnly: value === 'preview' })}>{label}</button>
          ))}
        </div>

        <button type="button" className={styles.disclosure} aria-controls={facetsId} aria-expanded={facetOpen} onClick={() => setFacetOpen((open) => !open)}>
          <StoreIcon name="filter" size={18} />
          <span>Filters and sorting {facetCount ? '(' + facetCount + ')' : ''}</span>
          <StoreIcon name="chevron-down" size={17} />
        </button>
        <div id={facetsId} className={styles.facets} data-open={facetOpen}>
          <label>Category
            <select value={filters.category} onChange={(event) => update({ category: event.target.value })}>
              <option value="all">All categories</option>
              {CATEGORIES.map(({ slug, productType, name }) => <option key={slug} value={productType}>{name}</option>)}
            </select>
          </label>
          <label>Collection
            <select value={filters.collection} onChange={(event) => update({ collection: event.target.value })}>
              <option value="all">All collections</option>
              {collections.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
            </select>
          </label>
          <label>Material
            <select aria-label="Material" disabled={filters.previewsOnly} value={filters.material ?? ''} onChange={(event) => update({ material: event.target.value || undefined })}>
              <option value="">{filters.previewsOnly ? 'Available outside studio previews' : 'All materials'}</option>
              {CATALOG_MATERIALS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label>Sort by
            <select value={filters.sort} onChange={(event) => update({ sort: event.target.value as CatalogFilters['sort'] })}>
              {sortOptions.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <button type="button" className={styles.applyFilters} onClick={() => {
            setFacetOpen(false);
            requestAnimationFrame(() => {
              resultSummary.current?.focus({ preventScroll: true });
              resultSummary.current?.scrollIntoView({ block: 'start' });
            });
          }}>
            {matches.length ? `View ${matches.length} ${matches.length === 1 ? 'piece' : 'pieces'}` : 'Close filters'}
            <StoreIcon name="arrow-right" size={17} />
          </button>
        </div>
      </div>
      {facetCount > 0 && (
        <ul role="list" aria-label="Active filters" className={styles.activeFacets}>
          {activeFacets.map(({ name, label, clear }) => (
            <li key={name}>
              <button type="button" aria-label={`Remove ${name} filter (${label})`} onClick={() => {
                update(clear);
                resultSummary.current?.focus();
              }}>
                <span>{label}</span><StoreIcon name="close" size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className={styles.resultBar}>
        <p role={readingIndex && query ? undefined : 'status'} ref={resultSummary} tabIndex={-1} className={styles.resultSummary}>
          {resultCount || (readingIndex ? 'No matching pieces' : 'No results')}{matches.length > visible.length && <> · Showing {visible.length}</>}
        </p>
        <div className={styles.resultActions}>
          {(hasFilters || pages > 1) && <button type="button" onClick={copyLink}>Copy link</button>}
          {hasFilters && <button type="button" onClick={() => {
            writeCatalogLocation({ filters: { ...defaultCatalogFilters, ...(defaultCatalogOnly ? { catalogOnly: true } : {}) }, pages: 1 }, 'pushState', defaultCatalogOnly);
            resultSummary.current?.focus();
          }}>Clear filters</button>}
        </div>
        {copyResult?.location === location && <p role="status" className={styles.copyResult}>{copyResult.message}</p>}
      </div>
      {visible.length > 0 ? (
        <div ref={results} className={styles.results}>
          {visible.map((product, index) => (
            <ProductTile
              key={product.slug}
              product={productCardForSearch(product, filters.query)}
              sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, (max-width: 1392px) 23vw, 307px"
              prioritizeImage={index === 0}
            />
          ))}
        </div>
      ) : readingMatches.length ? null : (
        <div className={styles.empty}>
          <h2>{readingIndex && query ? 'No matching results' : 'No pieces match these filters'}</h2>
          <p>{hasMatchingFilters
            ? 'Clear your search and filters to see more pieces in this view.'
            : 'Try browsing all pieces.'}</p>
          <button type="button" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-brand underline underline-offset-4" onClick={() => {
            update(hasMatchingFilters
              ? { query: '', category: 'all', collection: 'all', material: undefined }
              : { inStock: false, catalogOnly: false, previewsOnly: false });
            resultSummary.current?.focus();
          }}>{hasMatchingFilters ? 'Clear search and filters in this view' : 'Browse all pieces'}</button>
        </div>
      )}
      {visible.length < matches.length && (
        <div className={styles.more}>
          <button type="button" className="shop-button" onClick={showMore}>Show more pieces <StoreIcon name="plus" size={17} /></button>
        </div>
      )}
      <div className={styles.footerLinks}>
        <Link href="/collections">Browse all collections <StoreIcon name="arrow-up-right" size={16} /></Link>
        <Link href="/studio">Explore studio designs <StoreIcon name="arrow-up-right" size={16} /></Link>
        <Link href="/size-guide">Jewelry size guide <StoreIcon name="ruler" size={17} /></Link>
      </div>
    </section>
  );
}
