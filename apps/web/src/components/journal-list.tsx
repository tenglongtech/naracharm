import Link from 'next/link';
import Image from '@/components/storefront-image';
import { StoreIcon } from '@/components/store-icon';
import type { BlogArticle } from '@/lib/blog-data';
import { editorialArt } from '@/lib/editorial-art';

// Use close-ups in compact lists so diagrams and their labels remain legible in the guide.
const thumbnails: Partial<Record<string, string>> = {
  'natural-turquoise-vs-dyed-howlite-guide': '/editorial/turquoise-geodil-2384.webp',
  'bead-size-guide-6mm-vs-8mm-vs-10mm-bracelets': '/products/redesigned/editorial-views/amethyst-peace-bracelet-detail.webp',
  'choosing-openwork-earrings': '/products/studio/ink-window-drops.webp',
  'how-to-read-stone-treatment-language': '/products/redesigned/editorial-views/turquoise-sky-bracelet-detail.webp',
  'matte-vs-polished-beads': '/products/redesigned/editorial-views/hematite-bracelet-mens-detail.webp',
  'how-to-clean-crystal-jewelry-safe-methods': '/editorial/care.webp',
  'summer-solstice-crystal-guide': '/editorial/amethyst-daylight.webp',
  'how-to-read-a-bracelet-closure': '/products/redesigned/editorial-views/mongolian-road-knot-cord-detail.webp',
  'miao-silver-filigree-tradition': '/editorial/nara-filigree-study.webp',
  'how-to-choose-a-lotus-design': '/editorial/nara-jade-study.webp',
  'phone-charm-trend-2026': '/editorial/nara-silk-loop-study.webp',
  'prevent-necklace-tangles': '/editorial/layering.webp',
  'small-pendants-for-button-downs': '/products/redesigned/warm-light-pendant-linen-neckline.webp',
  'what-jade-tone-means': '/products/redesigned/editorial-views/han-jade-lotus-pendant-detail.webp',
  'how-to-choose-turquoise-color-jewelry': '/products/redesigned/editorial-views/turquoise-sky-bracelet-styling.webp',
  'meaningful-gift-note-for-jewelry': '/editorial/gifting.webp',
};

export function GuideThumbnail({ article, className, sizes }: { article: BlogArticle; className: string; sizes: string }) {
  const image = thumbnails[article.slug] ?? editorialArt(article)?.src;
  if (!image) return null;
  return (
    <span className={`relative block overflow-hidden bg-surface ${className}`}>
      <Image src={image} alt="" fill sizes={sizes} className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
    </span>
  );
}

export function JournalList({ articles }: { articles: BlogArticle[] }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {articles.map((article) => (
        <li key={article.slug}>
          <Link prefetch={false} href={`/blog/${article.slug}`} className="group flex items-start gap-3.5 py-5 sm:items-center sm:gap-6 sm:py-6">
            <GuideThumbnail article={article} className="aspect-square w-[23%] max-w-32 shrink-0 sm:aspect-[6/5]" sizes="(max-width: 639px) 21vw, 128px" />
            <div className="min-w-0 flex-1">
              <h3 className="text-xl leading-tight font-normal tracking-tight text-pretty group-hover:text-brand sm:text-2xl">{article.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{article.description}</p>
              <span className="mt-2 flex items-center gap-1.5 text-xs text-muted"><StoreIcon name="clock" size={14} />{article.readingTime}</span>
            </div>
            <StoreIcon name="arrow-up-right" className="hidden shrink-0 text-brand sm:block" size={18} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
