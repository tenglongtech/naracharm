import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader, SiteFooter } from '@/components/site-chrome';
import { Breadcrumb } from '@/components/breadcrumb';
import { StoreIcon } from '@/components/store-icon';
import { GuideThumbnail, JournalList } from '@/components/journal-list';
import Image from '@/components/storefront-image';
import { getArticlesByCategory } from '@/lib/blog-data';
import { editorialArt } from '@/lib/editorial-art';
import { JOURNAL_TOPICS } from '@/lib/journal-topics';
import { pageMetadata } from '@/lib/page-metadata';

type Params = { params: Promise<{ topic: string }> };

const tasksByTopic: Record<string, { heading: string; guides: { slug: string; label: string }[] }> = {
  care: {
    heading: 'Care by task',
    guides: [
      { slug: 'beaded-jewelry-care-guide', label: 'Check a beaded bracelet' },
      { slug: 'how-to-clean-crystal-jewelry-safe-methods', label: 'Choose the right cleaner' },
      { slug: 'summer-solstice-crystal-guide', label: 'Care after sun, sand or swimming' },
    ],
  },
  materials: {
    heading: 'Read a material description',
    guides: [
      { slug: 'natural-turquoise-vs-dyed-howlite-guide', label: 'Compare turquoise and dyed howlite' },
      { slug: 'how-to-read-stone-treatment-language', label: 'Check a stone treatment' },
      { slug: 'matte-vs-polished-beads', label: 'Compare matte and polished finishes' },
    ],
  },
  fit: {
    heading: 'Find the right proportions',
    guides: [
      { slug: 'bead-size-guide-6mm-vs-8mm-vs-10mm-bracelets', label: 'Compare bead sizes on your wrist' },
      { slug: 'necklace-length-paper-test', label: 'Test a necklace length' },
      { slug: 'reading-earring-drop-length', label: 'Measure an earring drop' },
    ],
  },
};

export function generateStaticParams() {
  return JOURNAL_TOPICS.map(({ slug }) => ({ topic: slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { topic } = await params;
  const entry = JOURNAL_TOPICS.find(({ slug }) => slug === topic);
  if (!entry) return { title: 'Journal topic not found' };
  const featured = getArticlesByCategory(entry.category).find(({ slug }) => slug === entry.featured);
  const art = (featured && editorialArt(featured)) ?? entry.cover;
  return pageMetadata({
    title: entry.title, description: entry.description, path: `/blog/topic/${topic}`,
    image: { url: art.src, alt: art.alt },
  });
}

export default async function TopicPage({ params }: Params) {
  const { topic } = await params;
  const entry = JOURNAL_TOPICS.find(({ slug }) => slug === topic);
  if (!entry) notFound();
  const articles = getArticlesByCategory(entry.category);
  const featured = articles.find(({ slug }) => slug === entry.featured);
  const art = (featured && editorialArt(featured)) ?? entry.cover;
  const taskGroup = tasksByTopic[topic];
  const tasks = (taskGroup?.guides ?? []).flatMap(({ slug, label }) => {
    const article = articles.find((guide) => guide.slug === slug);
    return article ? [{ article, label }] : [];
  });
  const more = articles.filter(({ slug }) => slug !== featured?.slug && !tasks.some(({ article }) => article.slug === slug));

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto w-[min(calc(100%-2*var(--site-gutter)),1040px)] pb-12 md:pb-16">
        <Breadcrumb items={[{ label: 'The Nara Journal', href: '/blog' }, { label: entry.title }]} />
        <header className="py-7 md:py-11">
          <h1 className="text-[clamp(2.35rem,6vw,4.5rem)] leading-[1.04] font-normal tracking-[-0.045em] text-balance">{entry.title}</h1>
          <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-muted md:text-base">{entry.description}</p>
        </header>
        {featured && (
          <article>
            <Link href={`/blog/${featured.slug}`} className="group grid items-center gap-4 sm:grid-cols-[1.08fr_1fr] sm:gap-7 lg:gap-12">
              <div className="relative aspect-[1.65] overflow-hidden bg-surface sm:aspect-[1.35] lg:aspect-[1.5]">
                <Image src={art.src} alt={art.alt} fill preload sizes="(max-width: 639px) 92vw, (max-width: 1160px) 46vw, 520px" className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
              </div>
              <div>
                <div className="flex items-baseline gap-3">
                  <h2 className="text-[clamp(1.625rem,3vw,2.625rem)] leading-[1.12] font-normal tracking-[-0.035em] text-pretty group-hover:text-brand">{featured.title}</h2>
                  <StoreIcon name="arrow-up-right" className="shrink-0 text-brand" />
                </div>
                <p className="mt-3 max-w-prose text-sm leading-6 text-muted md:text-base">{featured.description}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-muted"><StoreIcon name="clock" size={14} />{featured.readingTime}</p>
              </div>
            </Link>
          </article>
        )}
        {tasks.length > 0 && (
          <section aria-labelledby="topic-tasks-title" className="mt-9 border-t border-border pt-7 md:mt-12 md:pt-9">
            <h2 id="topic-tasks-title" className="mb-5 text-[clamp(1.75rem,3.25vw,2.5rem)] leading-tight font-normal tracking-tight">{taskGroup.heading}</h2>
            <ul className="grid gap-5 md:grid-cols-3 md:gap-7">
              {tasks.map(({ article, label }) => (
                <li key={article.slug}>
                  <Link href={`/blog/${article.slug}`} className="group flex items-start gap-4 md:block">
                    <GuideThumbnail article={article} className="aspect-square w-[27%] shrink-0 md:mb-4 md:aspect-[1.65] md:w-full" sizes="(max-width: 767px) 25vw, (max-width: 1160px) 29vw, 330px" />
                    <div>
                      <h3 className="text-xl leading-tight font-normal tracking-tight text-pretty group-hover:text-brand md:text-2xl">{label}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{article.description}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="mt-10 md:mt-14">
          <h2 className="mb-5 text-[clamp(1.75rem,3.25vw,2.5rem)] leading-tight font-normal tracking-tight">{featured ? 'More guides' : 'Guides'}</h2>
          <JournalList articles={more} />
        </section>
        <nav aria-label="Other journal topics" className="mt-7 flex flex-wrap gap-x-6 text-sm text-brand">
          {JOURNAL_TOPICS.filter(({ slug }) => slug !== topic).map(({ slug, title }) => (
            <Link key={slug} href={`/blog/topic/${slug}`} className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:underline">{title} <StoreIcon name="arrow-up-right" size={15} /></Link>
          ))}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
