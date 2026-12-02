import { getArticleBySlug, getArticlesByCategory, isPublishedGuide } from './blog-data';
import { priceLabel } from './catalog';
import { CATEGORIES } from './categories';
import { JOURNAL_TOPICS } from './journal-topics';
import { materialDetail } from './product-copy';
import { siteConfig } from './site-config';
import {
  freeShippingFromLabel, RETURN_WINDOW_DAYS, shippingDestinationsLabel, shippingPreparationDays,
  shippingRegions, standardShippingLabel,
} from './store-policies';
import { getActiveProducts, getAllCollections } from './storefront';
import { designArticles } from './studio-editorial';
import { STORIES } from './stories-data';

const startingGuides = [
  'choosing-openwork-earrings',
  'bead-size-guide-6mm-vs-8mm-vs-10mm-bracelets',
  'natural-turquoise-vs-dyed-howlite-guide',
  'tibetan-silver-vs-925-sterling-silver',
  'red-cord-bracelet-meaning-which-wrist',
  'meaningful-handmade-jewelry-gifts-under-100',
];

function link(label: string, path: string) {
  const text = label.replace(/[\r\n]+/g, ' ').replace(/[\\\[\]]/g, '\\$&');
  return `[${text}](${new URL(path, siteConfig.url).href})`;
}

function entry(label: string, path: string, description?: string) {
  return `- ${link(label, path)}${description ? ` — ${description}` : ''}`;
}

export async function studioReference(edition: 'index' | 'full') {
  const brand = siteConfig.brand;
  const sections = [
    `# ${brand}`,
    'Design studies and practical guides to jewelry materials, fit, styling and care.',
    entry('Complete studio and catalog reference', '/llms-full.txt'),
    ['## Start with a guide', ...startingGuides.flatMap((slug) => {
      const article = getArticleBySlug(slug);
      return article && isPublishedGuide(article) ? [entry(article.title, `/blog/${slug}`, article.description)] : [];
    })].join('\n'),
    [
      '## Browse the studio',
      entry('The Nara Journal', '/blog'), entry('Design series', '/studio'),
      entry('Stories', '/stories'), entry('Our craft', '/our-craft'), entry('About the studio', '/about'),
      entry('All collections', '/collections'), entry('Catalog', '/shop'),
      ...CATEGORIES.map(({ name, slug }) => entry(name, `/collections/${slug}`)),
    ].join('\n'),
    [
      '## Fit, delivery and inquiries',
      entry('Jewelry size guide', '/size-guide'), entry('Gift guide', '/gift-guide'), entry('Frequently asked questions', '/faq'),
      entry('Shipping policy', '/shipping', `${shippingDestinationsLabel}. Standard delivery costs ${standardShippingLabel} USD, free from ${freeShippingFromLabel} USD. Preparation takes ${shippingPreparationDays.min}–${shippingPreparationDays.max} business days.`),
      entry('Returns and exceptions', '/returns', `Request an eligible return within ${RETURN_WINDOW_DAYS} days of delivery. See the policy for earring exceptions.`),
      entry('Contact the studio', '/contact', 'Ask about measurements, material details or availability for a particular piece.'),
      entry('Site map', '/sitemap.xml'),
    ].join('\n'),
  ];
  if (edition === 'full') {
    const [products, collections] = await Promise.all([getActiveProducts(), getAllCollections()]);
    const catalog = products.filter((piece) => piece.availability !== 'preview');
    const studies = products.filter((piece) => piece.availability === 'preview' && designArticles[piece.slug]);
    sections.push(
      [
        `## Catalog · ${catalog.length} pieces`,
        siteConfig.checkoutEnabled
          ? 'See each piece for current options and ordering information.'
          : 'Guide prices are in USD. Catalog specifications describe the design. Contact the studio to confirm materials, measurements and availability for a particular piece.',
        ...catalog.map((piece) => {
          const prices = piece.variants?.length ? piece.variants.map((v) => v.unitPriceCents) : [piece.basePriceCents];
          const lowest = Math.min(...prices);
          const highest = Math.max(...prices);
          const price = lowest > 0 ? `${priceLabel(lowest)}${highest > lowest ? `–${priceLabel(highest)}` : ''}` : undefined;
          const details = [piece.collectionName, piece.materials?.map(materialDetail).join(', '), price].filter(Boolean).join(' · ');
          return entry(piece.name, `/products/${piece.slug}`, details);
        }),
      ].join('\n'),
      ['## Collections and original design studies',
        ...collections.filter((item) => item.productCount > 0).map((item) => entry(item.name, `/collections/${item.slug}`)),
        ...studies.map((piece) => entry(piece.name, `/products/${piece.slug}`, piece.collectionName ?? undefined)),
      ].join('\n'),
      ['## Stories', ...STORIES.map((story) => entry(story.title, `/stories/${story.slug}`))].join('\n'),
      ...JOURNAL_TOPICS.map((topic) => [
        `## ${link(topic.title, `/blog/topic/${topic.slug}`)}`,
        ...getArticlesByCategory(topic.category).map((article) => entry(article.title, `/blog/${article.slug}`)),
      ].join('\n')),
      ['## Delivery destinations', ...shippingRegions.map((region) =>
        `- ${region.name} — ${region.countries.map(({ name }) => name).join(', ')}`,
      )].join('\n'),
    );
  }
  return new Response(sections.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
