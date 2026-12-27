import Image from '@/components/storefront-image';
import Link from 'next/link';
import { Breadcrumb } from './breadcrumb';
import { StoreIcon } from './store-icon';
import { getArticleBySlug, isPublishedGuide } from '@/lib/blog-data';
import { getProductsByCollection, type StorefrontProduct } from '@/lib/storefront';
import { getStudioCover, type STUDIO_SERIES } from '@/lib/studio-designs';
import { isExternalProductImage } from '@/lib/product-media';
import { priceLabel } from '@/lib/catalog';
import { catalogFragment, defaultCatalogFilters } from '@/lib/catalog-location';
import { CATEGORIES } from '@/lib/categories';
import { absoluteUrl, serializeJsonLd } from '@/lib/seo';
import { designArticles, seriesEditorial } from '@/lib/studio-editorial';
import { StudioDesignCloseups } from './studio-design-closeups';
import { siteConfig } from '@/lib/site-config';

function listingLabel(design: StorefrontProduct) {
  if (design.availability === 'preview') return 'Design preview';
  if (!siteConfig.checkoutEnabled) return 'Catalog piece';
  return design.stock > 0 ? priceLabel(design.basePriceCents) : 'Sold out';
}

export async function StudioSeriesPage({ series }: { series: (typeof STUDIO_SERIES)[number] }) {
  const designs = await getProductsByCollection(series.slug);
  const editorial = seriesEditorial[series.slug];
  const featured = designs.filter((design) => design.availability === 'preview' && designArticles[design.slug]);
  const cover = getStudioCover(series.slug, designs);
  const otherDesigns = designs.filter(({ slug }) => slug !== cover?.lead.slug);
  const gallery = otherDesigns.flatMap((item) => item.primaryImage ? [{ design: item, src: item.primaryImage }] : []);
  const studies = otherDesigns.filter(({ primaryImage }) => !primaryImage);
  const allIllustratedPreviews = gallery.every(({ design }) => design.availability === 'preview' && design.imageKind === 'illustration');
  const guide = getArticleBySlug(series.relatedGuide);
  const designTypes = new Set(designs.map(({ category }) => category));
  const orderedDesigns = [...(cover ? [cover.lead] : []), ...gallery.map(({ design }) => design), ...studies];
  const schema = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: series.name, description: editorial.summary, url: absoluteUrl(`/collections/${series.slug}`),
    ...(cover ? { image: absoluteUrl(cover.src) } : {}),
    mainEntity: {
      '@type': 'ItemList', numberOfItems: orderedDesigns.length,
      itemListElement: orderedDesigns.map((design, index) => ({
        '@type': 'ListItem', position: index + 1, name: design.name, url: absoluteUrl(`/products/${design.slug}`),
      })),
    },
  };

  return (
    <main id="main" className="store-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <Breadcrumb items={[{ label: 'Studio', href: '/studio' }, { label: series.name }]} />
      <section className="mt-3 grid gap-y-4 border-b border-border pb-4 md:mt-5 md:grid-cols-[1.25fr_1fr] md:gap-x-[5vw] md:pb-9">
        <div className="md:col-start-2 md:row-start-1 md:self-center">
          <p className="text-xs font-semibold tracking-wide text-brand">{series.heritage}</p>
          <h1 className="mt-2 font-display text-[clamp(2.65rem,6vw,5.75rem)] leading-none tracking-[-0.045em] text-balance">{series.name}</h1>
          <p className="mt-3 max-w-md text-[0.9375rem] leading-6 text-muted md:mt-5 md:text-base md:leading-7">{editorial.summary}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 md:mt-5">
            <a href={gallery.length ? '#compare-designs' : '#design-list'} className="inline-flex min-h-11 items-center gap-1.5 bg-brand px-3 text-[0.8125rem] font-semibold text-bg hover:bg-ink">
              Compare designs <StoreIcon name="arrow-down" size={15} />
            </a>
            {featured.length > 0 && (
              <a href="#design-close-ups" className="inline-flex min-h-11 items-center gap-1.5 text-[0.8125rem] font-semibold text-brand underline underline-offset-4">
                Design close-ups <StoreIcon name="arrow-down" size={15} />
              </a>
            )}
          </div>
        </div>
        {cover && (
          <figure className="md:col-start-1 md:row-start-1">
            <Link href={`/products/${cover.lead.slug}`} prefetch={false} className="group block">
              <div className={`relative overflow-hidden bg-surface ${cover.campaign ? 'aspect-[4/3] md:aspect-[1.48]' : 'aspect-square'}`}>
                <Image src={cover.src} alt={cover.alt} unoptimized={isExternalProductImage(cover.src)} fill preload sizes="(max-width: 767px) 95vw, (max-width: 1400px) 53vw, 700px" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
              </div>
              <div className="flex min-h-12 items-center gap-3 pt-2">
                <span className="font-display text-xl leading-tight group-hover:text-brand">{cover.lead.name}</span>
                <span className="ml-auto text-right text-xs text-muted">{listingLabel(cover.lead)}</span>
                <StoreIcon name="arrow-up-right" size={17} className="shrink-0 text-brand" />
              </div>
            </Link>
          </figure>
        )}
      </section>
      {featured.length > 0 && <StudioDesignCloseups designs={featured} />}
      {gallery.length > 0 && (
        <section id="compare-designs" tabIndex={-1} aria-labelledby="compare-designs-title" className="border-b border-border py-9 lg:py-14">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <h2 id="compare-designs-title" className="font-display text-3xl tracking-tight md:text-4xl">Pieces in the collection</h2>
              {allIllustratedPreviews && <p className="mt-2 text-xs text-muted">Upcoming studio pieces</p>}
            </div>
            <nav aria-label="Browse this collection by jewelry type" className="grid w-full grid-cols-2 gap-x-4 text-[0.8125rem] text-brand sm:flex sm:w-auto sm:flex-wrap sm:gap-x-5 sm:text-sm">
              {CATEGORIES.filter(({ productType }) => designTypes.has(productType)).map(({ slug, productType, name }) => (
                <Link key={slug} href={`/shop${catalogFragment({
                  filters: { ...defaultCatalogFilters, collection: series.slug, category: productType }, pages: 1,
                })}`} prefetch={false} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap hover:underline hover:underline-offset-4">
                  <StoreIcon name={slug} size={20} />{name}
                </Link>
              ))}
            </nav>
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-9 md:mt-7 md:gap-x-6 lg:gap-y-12" aria-label="Design gallery">
            {gallery.map(({ design, src }) => (
              <li key={design.slug}>
                <Link href={`/products/${design.slug}`} prefetch={false}
                  className="group block">
                  <div className="relative aspect-square overflow-hidden bg-surface">
                    <Image src={src} alt="" unoptimized={isExternalProductImage(src)} fill sizes="(max-width: 639px) 44vw, (max-width: 1392px) 31vw, 420px" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2 pt-3">
                      <h3 className="font-display text-lg leading-tight group-hover:text-brand sm:text-2xl">{design.name}</h3>
                      <StoreIcon name="arrow-up-right" size={17} className="hidden shrink-0 text-brand sm:block" />
                    </div>
                    <p className="mt-1.5 text-[0.8125rem] leading-5 text-muted sm:text-sm sm:leading-6">{design.description}</p>
                    {!allIllustratedPreviews && (
                      <p className="mt-2 text-xs text-brand">
                        {listingLabel(design)}
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section id="design-list" tabIndex={-1} className="grid items-start gap-8 py-9 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:py-14">
        <div>
          <h2 className="font-display text-3xl tracking-tight md:text-4xl">Design notes</h2>
          <p className="mt-4 max-w-prose text-sm leading-7 text-muted">{series.designNotes}</p>
          {guide && isPublishedGuide(guide) && <Link className="mt-4 inline-flex min-h-11 items-center text-sm text-brand underline underline-offset-4" href={`/blog/${guide.slug}`} prefetch={false}><StoreIcon name="book" size={18} className="mr-2 shrink-0" />{guide.title}</Link>}
        </div>
        <div className="space-y-4">
          <h3 className="font-display text-2xl">What to look for</h3>
          <p className="max-w-prose leading-7">{editorial.detail}</p>
          <h3 className="font-display text-2xl">How to style it</h3>
          <p className="max-w-prose leading-7">{editorial.styling}</p>
        </div>
        {studies.length > 0 && (
          <div>
            <h2 className="font-display text-3xl tracking-tight md:text-4xl">More pieces in the collection</h2>
            <ul className="mt-4 grid border-t border-border" aria-label="Design descriptions">
              {studies.map((design) => (
                <li key={design.slug} className="border-b border-border">
                  <Link href={`/products/${design.slug}`} prefetch={false} className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 py-4">
                    <h3 className="font-display text-xl leading-snug group-hover:text-brand sm:text-2xl">{design.name}</h3>
                    <StoreIcon name="arrow-up-right" size={17} className="mt-1 text-brand" />
                    <p className="col-start-1 mt-2 max-w-prose text-sm leading-6 text-muted">{design.description}</p>
                    <p className="col-start-1 mt-1.5 text-xs font-medium text-brand">{listingLabel(design)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="lg:col-span-2">
          <Link className="inline-flex min-h-11 items-center text-sm text-brand underline underline-offset-4" href="/studio" prefetch={false}>All studio collections <StoreIcon name="arrow-up-right" size={16} className="ml-2" /></Link>
        </div>
      </section>
    </main>
  );
}
