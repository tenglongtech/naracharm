import Image from '@/components/storefront-image';
import Link from 'next/link';
import { COLLECTION_DESIGNS, STUDIO_SERIES } from '@/lib/studio-designs';
import { StoreIcon } from './store-icon';

export const originalStudioEdit = {
  slug: 'studio-edit',
  name: 'Original Studio Edit',
  description: 'Fine chains, openwork earrings and narrow braided cords from the first studio collection.',
};

const studioFeatures = ['jade-and-paper', 'ink-silver'];
const editorialSeries = [
  ...studioFeatures.flatMap((slug) => STUDIO_SERIES.filter((item) => item.slug === slug)),
  ...STUDIO_SERIES.filter(({ slug }) => !studioFeatures.includes(slug)),
];

export function StudioCollectionGrid({ limit, editorial = false }: { limit?: number; editorial?: boolean }) {
  const seriesList = (editorial ? editorialSeries : [...STUDIO_SERIES, originalStudioEdit]).slice(0, limit);
  return (
    <ul className={`grid gap-x-6 gap-y-5 sm:grid-cols-2 sm:gap-y-9 lg:gap-x-8 lg:gap-y-11 ${editorial ? 'lg:grid-cols-12' : 'lg:grid-cols-3'}`}>
      {seriesList.map((series, index) => {
        const lead = COLLECTION_DESIGNS.find((design) => design.collectionSlug === series.slug);
        const wide = editorial && index === 0;
        const cover = wide ? '/editorial/studio-campaign.webp'
          : series.slug === originalStudioEdit.slug ? '/products/redesigned/warm-light-pendant-bezel-profile.webp'
          : lead?.primaryImage;
        const layout = editorial ? (wide ? 'lg:col-span-7' : index === 1 ? 'lg:col-span-5' : 'lg:col-span-4') : '';
        const sizes = wide ? '(max-width: 639px) 90vw, (max-width: 1023px) 44vw, (max-width: 1439px) 53vw, 734px'
          : editorial && index === 1 ? '(max-width: 639px) 30vw, (max-width: 1023px) 44vw, (max-width: 1439px) 38vw, 515px'
          : '(max-width: 639px) 30vw, (max-width: 1023px) 44vw, (max-width: 1439px) 30vw, 410px';
        return (
          <li key={series.slug} className={`min-w-0 ${layout}`}>
            <Link href={`/collections/${series.slug}`} prefetch={false}
              className={`group ${wide ? 'block' : 'grid grid-cols-[30%_1fr] items-center gap-4 sm:block'}`}>
              <div className={`relative overflow-hidden bg-surface ${wide ? 'aspect-[3/2] sm:aspect-square lg:aspect-[1.42]' : 'aspect-square'}`}>
                {cover && <Image src={cover} alt={lead?.name ?? 'Warm Light Pendant'} fill preload={wide} sizes={sizes}
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />}
              </div>
              <div className={wide ? 'pt-4' : 'sm:pt-4'}>
                <div className="flex items-center justify-between gap-1.5">
                  <h3 className="font-display text-[1.35rem] leading-tight tracking-tight group-hover:text-brand sm:text-[1.65rem]">{series.name}</h3>
                  <StoreIcon name="arrow-up-right" size={17} className="shrink-0 text-brand" />
                </div>
                <p className="mt-1.5 max-w-[58ch] text-[0.8125rem] leading-5 text-muted sm:text-sm sm:leading-6">{series.description}</p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
