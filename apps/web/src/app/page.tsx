import { pageMetadata } from '@/lib/page-metadata';
import Link from 'next/link';
import Image from '@/components/storefront-image';
import { SiteHeader, SiteFooter } from '@/components/site-chrome';
import { ProductTile } from '@/components/product-tile';
import NewsletterSection from '@/components/newsletter-section';
import { getActiveProducts, getAllCollections } from '@/lib/storefront';
import { productCard } from '@/lib/catalog';
import { getArticleBySlug, isPublishedGuide } from '@/lib/blog-data';
import { COLLECTION_EDITORIALS } from '@/lib/collection-editorials';
import { CATEGORIES } from '@/lib/categories';
import { siteConfig } from '@/lib/site-config';
import { STUDIO_SERIES } from '@/lib/studio-designs';
import { serializeJsonLd } from '@/lib/seo';
import { freeShippingFromLabel, RETURN_WINDOW_DAYS, shippingDestinationsLabel } from '@/lib/store-policies';
import { StoreIcon } from '@/components/store-icon';
import { CampaignGallery } from '@/components/campaign-gallery';
import styles from './home.module.css';

const campaignImage = '/editorial/nara-worn-close.webp';
const campaignAlt = 'Red stone beads, a hammered silver pendant and a green drop earring worn with an ivory linen top';

export const metadata = pageMetadata({
  title: 'Nara Charm | Heritage-Inspired Jewelry & Phone Charms',
  description: 'Explore heritage-inspired jewelry designs and practical guides to bead sizes, stone treatments, openwork earrings and everyday care from Nara Charm.',
  path: '/',
  image: { url: campaignImage, width: 1536, height: 1024, alt: campaignAlt },
});

const looks = [
  { image: campaignImage, alt: campaignAlt },
  { image: '/editorial/nara-jade-study.webp', alt: 'A pale green lotus pendant beside round beads on green slate and ivory paper' },
  { image: '/editorial/nara-stone-and-silver.webp', alt: 'A short strand of warm red beads with a silver-colored pendant worn at the collarbone' },
];

const homeGuides = [
  {
    slug: 'choosing-openwork-earrings', question: 'How do openwork earrings look against dark hair?',
    image: '/products/redesigned/editorial-views/miao-filigree-drop-earrings-styling.webp',
  },
  {
    slug: 'natural-turquoise-vs-dyed-howlite-guide', question: 'Can you identify turquoise from a photo?',
    image: '/products/redesigned/editorial-views/turquoise-sky-bracelet-detail.webp',
  },
  {
    slug: 'bead-size-guide-6mm-vs-8mm-vs-10mm-bracelets', question: 'How do 6, 8 and 10 mm beads fit the same wrist?',
    image: '/products/redesigned/editorial-views/citrine-bracelet-abundance-styling.webp',
  },
];

const featuredPieces = [
  'caravan-fusion-necklace',
  'tibetan-amulet-925-bracelet',
  'miao-filigree-drop-earrings',
  'tai-silk-cord-phone-charm',
  'han-jade-lotus-pendant',
  'amethyst-earrings-silver',
  'lotus-jade-bracelet',
  'obsidian-guardian-charm',
];
const studioNotes: Record<string, { note: string; image: string }> = {
  'ink-silver': { note: 'Open wire silhouettes', image: 'ink-window-drops' },
  'steppe-lines': { note: 'Folded, braided and knotted cord', image: 'long-horizon-braid' },
  'jade-and-paper': { note: 'Celadon and softly cut curves', image: 'paper-moon-pendant' },
};
const studioEdits = STUDIO_SERIES.filter(({ slug }) => slug in studioNotes);

export default async function HomePage() {
  const [catalog, collections] = await Promise.all([getActiveProducts(), getAllCollections()]);
  const products = catalog.filter((product) => product.availability !== 'preview' && (!siteConfig.checkoutEnabled || product.stock > 0));
  const collectionSlugs = new Set(collections.map(({ slug }) => slug));
  const collectionFeatures = COLLECTION_EDITORIALS.filter(({ slug }) => collectionSlugs.has(slug));
  const markedFeatured = products.filter((product) => product.isFeatured);
  const curated = featuredPieces.flatMap((slug) => products.filter((product) => product.slug === slug));
  const featured = [...new Set([...curated, ...markedFeatured, ...products])].slice(0, 8);
  const guides = homeGuides.flatMap(({ slug, question, image }) => {
    const article = getArticleBySlug(slug);
    return article && isPublishedGuide(article) ? [{ article, question, image }] : [];
  });
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.brand,
    url: siteConfig.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.url.replace(/\/$/, '')}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(website) }} />
      <SiteHeader />
      <main id="main" className={styles.home}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Heritage-inspired jewelry</p>
            <h1 id="home-title" className={styles.heroTitle}>Rooted in craft. <em>Worn close.</em></h1>
            <p className={styles.heroDescription}>Explore silverwork, carved stone and woven cord through our collections and illustrated jewelry guides.</p>
            <div className={styles.heroLinks}>
              <Link prefetch={false} href="/blog" className={styles.primaryLink}><StoreIcon name="book" size={18} /> Explore the guides</Link>
              <Link prefetch={false} href="/collections" className={styles.textLink}>View collections <StoreIcon name="arrow-right" size={17} /></Link>
            </div>
          </div>
          <CampaignGallery>
            {looks.map(({ image, alt }, index) => (
              <Image key={image} src={image} alt={alt} fill preload={index === 0} loading={index === 0 ? undefined : 'eager'}
                sizes="(max-width: 799px) 100vw, 60vw" className={styles.campaignImage} />
            ))}
          </CampaignGallery>
        </section>

        {guides.length > 0 && (
          <section className={`${styles.shell} ${styles.journalSection}`} aria-labelledby="home-journal">
            <div className={styles.sectionHeading}>
              <h2 id="home-journal">The Nara Journal</h2>
              <Link prefetch={false} href="/blog" className={styles.textLink}>All guides <StoreIcon name="arrow-right" size={17} /></Link>
            </div>
            <ul className={styles.guideList}>
              {guides.map(({ article, question, image }) => (
                <li key={article.slug}>
                  <Link prefetch={false} href={`/blog/${article.slug}`} className={styles.guideLink}>
                    <div className={styles.guideThumb}><Image src={image} alt="" fill sizes="(max-width: 699px) 32vw, (max-width: 1440px) 30vw, 412px" /></div>
                    <div className={styles.guideCopy}>
                      <div className={styles.guideMeta}>
                        <span>{article.category}</span>
                        <span><StoreIcon name="clock" size={14} />{article.readingTime}</span>
                      </div>
                      <h3>{question}</h3>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {siteConfig.checkoutEnabled && <section className={styles.trustBar} aria-label="Studio assurances">
          <ul className={`${styles.shell} ${styles.trustList}`}>
            <li>
              <strong>Small-batch craft</strong>
              <span>Worked silver, natural stone &amp; braided cord</span>
            </li>
            <li>
              <strong>{shippingDestinationsLabel}</strong>
              <span>Free standard shipping from {freeShippingFromLabel}</span>
            </li>
            <li>
              <strong>Gift-ready packaging</strong>
              <span>Protective pouch included with every order</span>
            </li>
            <li>
              <strong>{RETURN_WINDOW_DAYS}-day returns</strong>
              <span>Straightforward returns on eligible pieces</span>
            </li>
          </ul>
        </section>}

        <section className={styles.shop} aria-labelledby="home-shop">
          <div className={`${styles.shell} ${styles.section}`}>
            <div className={styles.sectionHeading}>
              <h2 id="home-shop">Featured jewelry</h2>
              <Link prefetch={false} href="/shop" className={styles.textLink}>Shop all <StoreIcon name="arrow-right" size={17} /></Link>
            </div>
            <nav aria-label="Shop by category" className={styles.categoryNav}>
              {CATEGORIES.map(({ slug, name }) => <Link prefetch={false} key={slug} href={`/collections/${slug}`}><StoreIcon name={slug} size={23} />{name}</Link>)}
            </nav>
            {featured.length > 0 && (
              <div className={styles.products}>
                {featured.map((product) => <ProductTile key={product.slug} product={productCard(product)} />)}
              </div>
            )}
          </div>
        </section>

        {collectionFeatures.length > 0 && <section className={`${styles.shell} ${styles.section} ${styles.collections}`} aria-labelledby="home-collections">
          <div className={styles.sectionHeading}>
            <h2 id="home-collections">Collections</h2>
            <Link prefetch={false} href="/collections" className={styles.textLink}>View all <StoreIcon name="arrow-right" size={17} /></Link>
          </div>
          <ul className={styles.collectionGrid}>
            {collectionFeatures.map(({ slug, title, note, image }, index) => (
              <li key={slug}>
                <Link prefetch={false} href={`/collections/${slug}`} className={styles.collectionLink}>
                  <div className={styles.collectionImage}>
                    <Image src={image} alt="" fill sizes={collectionFeatures.length === 1
                      ? '(max-width: 1440px) 90vw, 1280px'
                      : index === 0
                        ? '(max-width: 767px) 92vw, (max-width: 1440px) 51vw, 724px'
                        : '(max-width: 767px) 46vw, (max-width: 1440px) 23vw, 295px'} />
                  </div>
                  <div className={styles.collectionCopy}>
                    <h3>{title}</h3>
                    <p>{note}</p>
                    <StoreIcon name="arrow-up-right" size={17} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>}

        <section className={styles.studio}>
          <div className={`${styles.shell} ${styles.studioLayout}`}>
            <figure className={styles.studioFigure}>
              <div className={styles.studioFrame}>
                <Image src="/editorial/cord-and-silver.webp" alt="Coiled crimson braided silk cord, a hammered sterling silver lotus bead, a turquoise cabochon and brass tweezers on cotton paper" fill sizes="(max-width: 767px) 100vw, (max-width: 1450px) 54vw, 740px" className="object-cover" />
              </div>
            </figure>
            <div className={styles.studioCopy}>
              <h2>Inside the studio</h2>
              <p>See how a curl of wire, a folded cord or the edge of a leaf becomes a piece of jewelry.</p>
              <ul className={styles.studioEdits}>
                {studioEdits.map(({ slug, name }) => (
                  <li key={slug}>
                    <Link prefetch={false} href={`/collections/${slug}`}>
                      <Image src={`/products/studio/${studioNotes[slug].image}.webp`} alt="" width={60} height={60} sizes="60px" />
                      <span className={styles.editName}>{name}</span>
                      <span className={styles.editNote}>{studioNotes[slug].note}</span>
                      <StoreIcon name="arrow-up-right" size={17} />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link prefetch={false} href="/studio" className={styles.textLink}>All studio collections <StoreIcon name="arrow-right" size={17} /></Link>
            </div>
          </div>
        </section>

        <div className={styles.help}>
          <nav aria-label="Shopping help" className={`${styles.shell} ${styles.helpLinks}`}>
            <Link prefetch={false} href="/gift-guide"><StoreIcon name="gift" size={23} />Choose a jewelry gift <StoreIcon name="arrow-up-right" size={17} /></Link>
            <Link prefetch={false} href="/size-guide"><StoreIcon name="ruler" size={23} />Find your fit <StoreIcon name="arrow-up-right" size={17} /></Link>
            <Link prefetch={false} href="/shipping"><StoreIcon name="truck" size={23} />Check delivery options <StoreIcon name="arrow-up-right" size={17} /></Link>
          </nav>
        </div>
        <NewsletterSection />
      </main>
      <SiteFooter />
    </>
  );
}
