import Link from 'next/link';
import Image from '@/components/storefront-image';
import { isExternalProductImage } from '@/lib/product-media';
import { StoreIcon } from './store-icon';

type Design = { slug: string; name: string; primaryImage?: string | null; image?: string };

export function StudioDesignCloseups({ designs }: { designs: Design[] }) {
  return (
    <section id="design-close-ups" aria-labelledby="design-close-ups-title" tabIndex={-1}
      className="grid items-center gap-4 border-b border-border py-6 lg:grid-cols-[1fr_3fr] lg:py-8">
      <h2 id="design-close-ups-title" className="font-display text-2xl tracking-tight md:text-3xl">Design close-ups</h2>
      <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
        {designs.map(({ slug, name, primaryImage, image }) => {
          const src = primaryImage ?? image;
          return (
            <li key={slug}>
              <Link href={`/products/${slug}`} prefetch={false} className="group flex min-h-11 items-center gap-4 text-sm hover:text-brand sm:text-base">
                {src && (
                  <div className="relative size-16 shrink-0 overflow-hidden bg-surface sm:size-20">
                    <Image src={src} alt="" fill sizes="110px" unoptimized={isExternalProductImage(src)} className="scale-[1.35] object-cover" />
                  </div>
                )}
                {name}
                <StoreIcon name="chevron-right" size={17} className="ml-auto shrink-0 text-brand" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
