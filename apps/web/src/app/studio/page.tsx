import { pageMetadata } from '@/lib/page-metadata';
import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/components/site-chrome';
import { StoreIcon } from '@/components/store-icon';
import { StudioCollectionGrid } from '@/components/studio-collections';

export const metadata = pageMetadata({
  title: 'Studio Collections and Jewelry Design Previews',
  description: 'See new Nara Charm jewelry designs in progress, from offset silver outlines and woven cords to celadon pendants and lotus shapes.',
  path: '/studio',
  image: { url: '/editorial/studio-campaign.webp', alt: 'Pale celadon crescent over a cream pendant in the Nara Charm studio' },
});

export default function StudioPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="store-shell py-8 md:py-14">
        <div className="mb-6 grid items-end gap-3 lg:mb-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <h1 className="font-display text-[clamp(2.6rem,6.5vw,5.75rem)] leading-none tracking-[-0.045em] text-balance">Inside the <em className="text-brand">studio</em></h1>
          <p className="max-w-lg text-[0.9375rem] leading-6 text-muted md:text-base md:leading-7">Look closely at a silver wire frame, a braid turning back on itself or a pale crescent over a paper-colored disc. See how each detail shapes a collection.</p>
        </div>
        <section id="studio-collections">
          <h2 className="sr-only">Studio collections</h2>
          <StudioCollectionGrid editorial />
          <div className="mt-8 grid gap-x-8 border-t border-border pt-4 text-sm text-brand sm:mt-12 sm:flex sm:flex-wrap sm:pt-6">
            <Link href="/collections/studio-edit" className="inline-flex min-h-11 items-center justify-between gap-2 hover:underline hover:underline-offset-4">Browse the first Studio Edit <StoreIcon name="arrow-up-right" size={16} /></Link>
            <Link href="/shop" className="inline-flex min-h-11 items-center justify-between gap-2 hover:underline hover:underline-offset-4">Shop jewelry <StoreIcon name="arrow-up-right" size={16} /></Link>
            <Link href="/blog/topic/materials" className="inline-flex min-h-11 items-center justify-between gap-2 hover:underline hover:underline-offset-4">Read about materials and finishes <StoreIcon name="arrow-up-right" size={16} /></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
