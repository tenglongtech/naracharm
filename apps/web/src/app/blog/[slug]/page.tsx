import Image from '@/components/storefront-image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader, SiteFooter } from '@/components/site-chrome';
import { Breadcrumb } from '@/components/breadcrumb';
import { StoreIcon } from '@/components/store-icon';
import { JournalList } from '@/components/journal-list';
import { ProductTile } from '@/components/product-tile';
import { articleImagePaths, editorialArt, type EditorialArt } from '@/lib/editorial-art';
import { absoluteUrl, extractKnowledgeEntities, serializeJsonLd, storeOrganization } from '@/lib/seo';
import { BLOG_ARTICLES, getArticleBySlug, getRelatedArticles, isPublishedGuide, formatBlogDate } from '@/lib/blog-data';
import { CATEGORIES } from '@/lib/categories';
import { CATEGORY_EDITORIAL } from '@/lib/category-editorial';
import { getJournalTopic } from '@/lib/journal-topics';
import { getActiveProducts, getAllCollections, getCollectionBySlug, getProductBySlug } from '@/lib/storefront';
import { getStoryBySlug } from '@/lib/stories-data';
import { designArticles } from '@/lib/studio-editorial';
import { productCard } from '@/lib/catalog';
import { pageMetadata } from '@/lib/page-metadata';
import { GuideImage } from './guide-image';
import styles from './guide.module.css';

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Article not found' };

  const path = `/blog/${slug}`;
  const { title, description } = article;
  if (!isPublishedGuide(article)) {
    return { ...pageMetadata({ title, description, path }), robots: { index: false, follow: true } };
  }

  const art = editorialArt(article) ?? getJournalTopic(article.category)?.cover;
  return pageMetadata({
    title, description, path,
    image: art ? { url: art.src, alt: art.alt } : undefined,
    article: { publishedTime: article.publishedAt, modifiedTime: article.updatedAt, authors: [article.author] },
  });
}

export function generateStaticParams() {
  return BLOG_ARTICLES.map(({ slug }) => ({ slug }));
}

const usefulPages: Record<string, string> = {
  '/shop': 'Shop jewelry',
  '/size-guide': 'Jewelry size guide',
  '/gift-guide': 'Find a jewelry gift',
  '/studio': 'Browse the design studio',
  '/shipping': 'Delivery information',
  '/stories': 'Stories behind the jewelry',
  '/blog/topic/care': 'Browse jewelry care guides',
  '/blog/topic/motifs': 'Browse motif and meaning guides',
  '/collections/bracelets': 'Browse bracelets',
  '/collections/necklaces': 'Browse necklaces',
  '/collections/earrings': 'Browse earrings',
  '/collections/phone-charms': 'Browse phone charms',
};

async function editorialLink(path: string | undefined) {
  if (!path) return undefined;
  if (usefulPages[path]) return { path, title: usefulPages[path] };
  if (path.startsWith('/blog/')) {
    const article = getArticleBySlug(path.slice('/blog/'.length));
    return article && isPublishedGuide(article) ? { path, title: article.title } : undefined;
  }
  if (path.startsWith('/products/')) {
    const piece = await getProductBySlug(path.slice('/products/'.length));
    return piece && (piece.availability !== 'preview' || designArticles[piece.slug]) ? { path, title: piece.name } : undefined;
  }
  if (path.startsWith('/stories/')) {
    const story = getStoryBySlug(path.slice('/stories/'.length));
    return story ? { path, title: story.title } : undefined;
  }
  if (!path.startsWith('/collections/')) return undefined;
  const collection = await getCollectionBySlug(path.slice('/collections/'.length));
  return collection ? { path, title: `Explore ${collection.name}` } : undefined;
}

function RichParagraph({ text, catalogLinks }: { text: string; catalogLinks: ReadonlySet<string> }) {
  return <p>{text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((token, index) => {
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const path = href.split(/[?#]/, 1)[0].replace(/\/$/, '');
      if (/^\/(products|collections)\//.test(path) && !catalogLinks.has(path)) return <span key={index}>{label}</span>;
      return <Link key={index} href={href} className="font-medium text-brand underline underline-offset-4">{label}</Link>;
    }
    if (token.startsWith('**') && token.endsWith('**')) return <strong key={index}>{token.slice(2, -2)}</strong>;
    return <span key={index}>{token}</span>;
  })}</p>;
}

function ArticleImageCaption({ art }: { art: EditorialArt }) {
  if (!art.credit && !art.caption && !art.study) return null;
  return (
    <figcaption className="mt-2 text-[0.8125rem] leading-5 text-muted">
      {art.caption}
      {art.credit && <> <a href={art.credit.url} className="underline underline-offset-4">{art.credit.label}</a></>}
      {art.study && <> <Link href={art.study.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand underline underline-offset-4">{art.study.label} <StoreIcon name="arrow-up-right" size={16} className="shrink-0" /></Link></>}
    </figcaption>
  );
}

export default async function BlogArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const topic = getJournalTopic(article.category);
  const topicPath = topic ? `/blog/topic/${topic.slug}` : '/blog';
  const topicTitle = topic?.title ?? article.category;
  const breadcrumb = [{ label: 'The Nara Journal', href: '/blog' }, ...(topic ? [{ label: topicTitle, href: topicPath }] : [])];

  if (!isPublishedGuide(article)) {
    const suggestion = await editorialLink(article.editorialLink);
    return (
      <><SiteHeader /><main id="main" className="section-wrap">
        <Breadcrumb items={[...breadcrumb, { label: 'Archived guide' }]} />
        <h1 className="mt-8 font-display text-5xl">This guide has been retired.</h1>
        <p className="mt-4 max-w-xl leading-7 text-muted">{article.description}</p>
        <Link href={suggestion?.path ?? topicPath} className="shop-button mt-6">{suggestion?.title ?? `Browse ${topicTitle}`} <StoreIcon name="arrow-up-right" size={16} /></Link>
      </main><SiteFooter /></>
    );
  }

  const art = editorialArt(article);
  const images = articleImagePaths(article).map(absoluteUrl);
  const [suggested, products, collections] = await Promise.all([
    editorialLink(article.editorialLink),
    getActiveProducts(),
    getAllCollections(),
  ]);
  const productsBySlug = new Map(products.map((product) => [product.slug, product]));
  const catalogLinks = new Set([
    ...products.filter((piece) => piece.availability !== 'preview' || designArticles[piece.slug]).map(({ slug }) => `/products/${slug}`),
    ...collections.map(({ slug }) => `/collections/${slug}`),
    ...CATEGORIES.map(({ slug }) => `/collections/${slug}`),
  ]);
  const relatedProducts = article.relatedProducts.flatMap((slug) => {
    const product = productsBySlug.get(slug);
    return product && product.availability !== 'preview' ? [product] : [];
  });
  const relatedArticles = getRelatedArticles(slug, 3);
  const onwardLinks = [
    ...(suggested ? [suggested] : []),
    ...CATEGORIES.flatMap(({ slug: category, name }) => {
      const path = `/collections/${category}`;
      const matches = CATEGORY_EDITORIAL[category].guides.some(({ slug: guide }) => guide === slug);
      return matches && path !== suggested?.path ? [{ path, title: `Browse ${name.toLowerCase()}` }] : [];
    }),
  ];
  const entities = extractKnowledgeEntities([article.title, article.description, ...article.keywords].join(' '));
  const articleData = {
    '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.description,
    datePublished: article.publishedAt, dateModified: article.updatedAt,
    articleSection: article.category,
    ...(article.keywords.length ? { keywords: article.keywords.join(', ') } : {}),
    mainEntityOfPage: absoluteUrl(`/blog/${slug}`),
    author: { '@type': 'Organization', name: article.author, url: absoluteUrl('/about') },
    publisher: { '@id': storeOrganization['@id'] },
    ...(entities.length ? { about: entities } : {}),
    ...(images.length ? { image: images } : {}),
    ...(article.sources?.length ? { citation: article.sources.map(({ title, url }) => ({ '@type': 'CreativeWork', name: title, url })) } : {}),
  };
  const faqData = article.faq?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  } : null;

  const headingCounts = new Map<string, number>();
  const sections = article.content.map((section) => {
    const label = section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const base = `guide-section-${label || 'details'}`;
    const count = (headingCounts.get(base) ?? 0) + 1;
    headingCounts.set(base, count);
    return { ...section, id: count === 1 ? base : `${base}--${count}` };
  });
  const comparison = sections.find(({ table }) => table);
  const showContents = sections.length >= 5 || Boolean(comparison);
  const contents = [
    ...sections.map(({ id, heading }) => ({ id, heading })),
    ...(article.faq?.length ? [{ id: 'article-faq', heading: 'Frequently asked questions' }] : []),
    ...(article.sources?.length ? [{ id: 'article-sources', heading: 'Sources' }] : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleData) }} />
      {faqData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqData) }} />}
      <SiteHeader />
      <main id="main">
        <div className={styles.shell}><Breadcrumb items={[...breadcrumb, { label: article.title }]} hideCurrentOnMobile /></div>
        <article>
          <header className={`${styles.copy} ${styles.header}`}>
            <Link href={topicPath} className={styles.topic}>{topicTitle}</Link>
            <h1>{article.title}</h1>
            <p className={styles.answer}>{article.quickAnswer || article.description}</p>
            {comparison && <a href={`#${comparison.id}`} className={styles.jump}>
              Jump to the comparison <StoreIcon name="arrow-down" size={17} />
            </a>}
            <p className={styles.meta}>
              <span>By <Link href="/about" className="underline underline-offset-4">{article.author}</Link></span>
              <time dateTime={article.publishedAt}>{formatBlogDate(article.publishedAt)}</time>
              {article.updatedAt !== article.publishedAt && <span>Updated <time dateTime={article.updatedAt}>{formatBlogDate(article.updatedAt)}</time></span>}
              <span><StoreIcon name="clock" size={14} />{article.readingTime}</span>
            </p>
            {showContents && (
              <nav aria-labelledby="guide-contents-title" className={styles.contents}>
                <details>
                  <summary id="guide-contents-title">
                    <StoreIcon name="list" size={18} /> On this page <StoreIcon name="chevron-down" size={17} />
                  </summary>
                  <ul>
                    {contents.map(({ id, heading }) => (
                      <li key={id}><a href={`#${id}`}>{heading}</a></li>
                    ))}
                  </ul>
                </details>
              </nav>
            )}
          </header>
          {art && (
            <figure className={styles.cover}>
              <GuideImage src={art.src} alt={art.alt}>
                <span className="relative block aspect-[3/2] overflow-hidden bg-surface">
                  <Image src={art.src} alt={art.alt} fill preload sizes="(max-width: 942px) 92vw, 848px" className={art.credit ? 'object-contain' : 'object-cover'} />
                </span>
              </GuideImage>
              <ArticleImageCaption art={art} />
            </figure>
          )}
          <div className={`${styles.copy} ${styles.body} space-y-9`}>
            {article.keyTakeaways?.length ? (
              <aside aria-label="Key points" className="border-l-2 border-brand px-5 md:px-6">
                <ul className="list-disc space-y-1.5 pl-4 leading-7 text-ink/90">
                  {article.keyTakeaways.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </aside>
            ) : null}
            {sections.map((section) => (
              <section key={section.id}>
                <h2 id={section.id} tabIndex={-1} className="font-display text-2xl md:text-3xl">{section.heading}</h2>
                <div className="mt-3 space-y-3 leading-7 text-ink/90 md:text-lg md:leading-8">
                  {section.body.map((text, paragraph) => <RichParagraph key={paragraph} text={text} catalogLinks={catalogLinks} />)}
                </div>
                {section.table && (
                  <div className="mt-5">
                    <p className="mb-2 text-xs text-muted sm:hidden">Swipe across the table to compare columns.</p>
                    <div role="region" aria-label={section.table.caption ?? section.heading} tabIndex={0} className="overflow-x-auto border border-border bg-bg">
                      <table className="w-full min-w-[26rem] border-collapse text-left text-[0.8125rem] sm:text-sm">
                        {section.table.caption && <caption className="sr-only">{section.table.caption}</caption>}
                        <thead>
                          <tr className="border-b border-border bg-surface text-ink">
                            {section.table.headers.map((header) => (
                              <th key={header} scope="col" className="px-3.5 py-2.5 font-semibold">{header}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border text-muted">
                          {section.table.rows.map((row) => (
                            <tr key={row[0]}>
                              <th scope="row" className="px-3.5 py-2.5 align-top font-medium leading-5 text-ink">{row[0]}</th>
                              {row.slice(1).map((cell, cellIndex) => (
                                <td key={cellIndex} className="px-3.5 py-2.5 align-top leading-5">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
                {section.image && (
                  <figure className="mt-5 max-w-[460px]">
                    <GuideImage src={section.image.src} alt={section.image.alt}>
                      <Image
                        src={section.image.src} alt={section.image.alt} width={section.image.width} height={section.image.height}
                        sizes="(max-width: 540px) 90vw, 460px"
                        className="h-auto max-h-[34rem] w-full bg-surface object-contain"
                      />
                    </GuideImage>
                    <ArticleImageCaption art={section.image} />
                  </figure>
                )}
              </section>
            ))}
            {article.faq?.length ? (
              <section aria-labelledby="article-faq" className="border-t border-border pt-7">
                <h2 id="article-faq" tabIndex={-1} className="font-display text-2xl md:text-3xl">Frequently asked questions</h2>
                <dl className="mt-4 divide-y divide-border border-y border-border">
                  {article.faq.map(({ question, answer }) => (
                    <div key={question} className="py-4">
                      <dt className="font-display text-lg text-ink">{question}</dt>
                      <dd className="mt-1.5 text-sm leading-6 text-muted md:text-base md:leading-7">{answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}
            {article.sources?.length ? (
              <aside aria-labelledby="article-sources" className="border-y border-border py-5">
                <h2 id="article-sources" tabIndex={-1} className="font-display text-xl">Sources</h2>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-brand">
                  {article.sources.map(({ title, url }) => <li key={url}><a href={url} className="underline underline-offset-4">{title} <StoreIcon name="arrow-up-right" size={15} className="inline align-text-bottom" /></a></li>)}
                </ul>
              </aside>
            ) : null}
            <aside aria-label="About the author" className="border-t border-border pt-5 text-sm leading-6 text-muted">
              <p>
                Written by <Link href="/about" className="font-medium text-ink underline underline-offset-4">Nara Charm Studio</Link> — heritage-inspired jewelry design, natural stone curation, and practical fit &amp; care notes.{' '}
                <Link href="/our-craft" className="text-brand underline underline-offset-4">Read our craft notes <StoreIcon name="arrow-up-right" size={15} className="inline align-text-bottom" /></Link>
              </p>
            </aside>
            {onwardLinks.length > 0 && (
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                {onwardLinks.map(({ path, title }) => (
                  <Link key={path} href={path} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand underline underline-offset-4">
                    {title} <StoreIcon name="arrow-up-right" size={16} className="shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </article>
        {relatedProducts.length > 0 && (
          <section className="border-y border-border bg-surface">
            <div className="mx-auto max-w-5xl px-5 py-10">
              <h2 className="font-display text-3xl">Related jewelry</h2>
              <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
                {relatedProducts.map((product) => <ProductTile key={product.slug} product={productCard(product)} />)}
              </div>
            </div>
          </section>
        )}
        {relatedArticles.length > 0 && (
          <section className={`${styles.copy} py-10`}>
            <h2 className="mb-5 font-display text-3xl">Keep reading</h2>
            <JournalList articles={relatedArticles} />
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
