import { pageMetadata } from '@/lib/page-metadata';
import Link from 'next/link';
import Image from '@/components/storefront-image';
import { StoreIcon } from '@/components/store-icon';
import { SiteHeader, SiteFooter } from '@/components/site-chrome';
import { getArticleBySlug, getArticlesByCategory, isPublishedGuide } from '@/lib/blog-data';
import { editorialArt } from '@/lib/editorial-art';
import { JOURNAL_TOPICS } from '@/lib/journal-topics';
import { absoluteUrl, serializeJsonLd } from '@/lib/seo';
import styles from './journal-index.module.css';

const lead = getArticleBySlug('how-to-layer-necklaces-and-bracelets');
const leadArt = lead && editorialArt(lead);

const startingGuides = [
  { slug: 'tibetan-silver-vs-925-sterling-silver', label: 'Tibetan silver vs 925 sterling' },
  { slug: 'natural-turquoise-vs-dyed-howlite-guide', label: 'Natural turquoise vs dyed howlite' },
  { slug: 'bracelet-size-guide-how-to-measure', label: 'Measure your wrist' },
  { slug: 'meaningful-handmade-jewelry-gifts-under-100', label: 'Handmade gifts under $100' },
  { slug: 'everyday-jewelry-care-storage', label: 'Care for everyday jewelry' },
].filter(({ slug }) => {
  const article = getArticleBySlug(slug);
  return article && isPublishedGuide(article);
});

export const metadata = pageMetadata({
  title: 'The Nara Journal | Jewelry Guides and Ideas',
  description: 'Find practical jewelry guides for checking fit, layering pieces, caring for stone and cord, and choosing gifts.',
  path: '/blog',
  image: leadArt ? { url: leadArt.src, alt: leadArt.alt } : undefined,
});

export default function BlogPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'The Nara Journal',
    url: absoluteUrl('/blog'),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: JOURNAL_TOPICS.map(({ slug, title }, index) => ({
        '@type': 'ListItem', position: index + 1, name: title, url: absoluteUrl(`/blog/topic/${slug}`),
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <SiteHeader />
      <main id="main" className={styles.index}>
        <header className={styles.hero}>
          <div className={`${styles.shell} ${styles.spread}`}>
            <div className={styles.intro}>
              <h1>The Nara <em>Journal.</em></h1>
              <p>Practical guides to fit, care and wearing jewelry, with a closer look at the materials and motifs behind each piece.</p>
              <a className={styles.topicJump} href="#journal-topics">Browse topics <StoreIcon name="arrow-down" size={17} /></a>
            </div>
            <nav aria-label="Common jewelry questions" className={styles.quickLinks}>
              <ul>
                {startingGuides.map(({ slug, label }) => (
                  <li key={slug}>
                    <Link href={`/blog/${slug}`}>{label} <StoreIcon name="arrow-up-right" size={16} /></Link>
                  </li>
                ))}
              </ul>
            </nav>
            {lead && isPublishedGuide(lead) && (
              <article className={styles.lead}>
                <Link href={`/blog/${lead.slug}`}>
                  {leadArt && (
                    <div className={styles.leadImage}>
                      <Image src={leadArt.src} alt={leadArt.alt} fill preload sizes="(max-width: 799px) 91vw, (max-width: 1439px) 50vw, 680px" />
                    </div>
                  )}
                  <div className={styles.leadCopy}>
                    <p>{lead.category} <StoreIcon name="clock" size={14} /> {lead.readingTime}</p>
                    <h2>{lead.title}</h2>
                    <StoreIcon name="arrow-up-right" size={19} />
                  </div>
                </Link>
              </article>
            )}
          </div>
        </header>

        <section id="journal-topics" className={`${styles.shell} ${styles.topics}`} aria-labelledby="topics-title" tabIndex={-1}>
          <h2 id="topics-title">Browse by topic</h2>
          <ul className={styles.topicList}>
            {JOURNAL_TOPICS.map((topic) => {
              const guides = getArticlesByCategory(topic.category);
              const featured = guides.find(({ slug }) => slug === topic.featured && slug !== lead?.slug);
              return (
                <li key={topic.slug} className={styles.topic}>
                  <Link href={`/blog/topic/${topic.slug}`} className={styles.topicLink}>
                    <div className={styles.topicImage}>
                      <Image src={topic.cover.src} alt="" fill sizes="(max-width: 639px) 27vw, (max-width: 959px) 22vw, (max-width: 1439px) 15vw, 194px" />
                    </div>
                    <div className={styles.topicCopy}>
                      <h3>{topic.title}</h3>
                      <p>{topic.description}</p>
                      <span>{guides.length} {guides.length === 1 ? 'guide' : 'guides'}</span>
                    </div>
                    <StoreIcon name="arrow-up-right" size={19} />
                  </Link>
                  {featured && <Link href={`/blog/${featured.slug}`} className={styles.topicGuide}>{featured.title}</Link>}
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
