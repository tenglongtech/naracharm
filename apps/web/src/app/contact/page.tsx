import { pageMetadata } from '@/lib/page-metadata';
import { Suspense } from 'react';
import Image from '@/components/storefront-image';
import { SiteHeader, SiteFooter } from '@/components/site-chrome';
import { ContactComposer } from '@/components/contact-composer';
import { siteConfig } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Contact Nara Charm',
  description: 'Ask Nara Charm about an order, the fit or materials of a piece, a studio design or a wholesale inquiry.',
  path: '/contact',
});

export default function ContactPage() {
  const { contactEmail, supportEmail } = siteConfig.company;
  return (
    <>
      <SiteHeader />
      <main id="main" data-inquiry-mode={siteConfig.inquiryFormEnabled ? 'online' : 'email'} className="store-shell grid max-w-[1100px] items-start gap-6 py-7 sm:py-12 md:grid-cols-[.9fr_1fr] md:gap-[6vw] lg:py-16">
        <header className="grid grid-cols-[1fr_22%] items-center gap-x-4 gap-y-3 md:block">
          <h1 className="font-display text-[clamp(2.1rem,7vw,4.5rem)] leading-tight tracking-[-.055em]">Get in touch</h1>
          <p className="col-span-2 max-w-md text-sm leading-6 text-pretty text-muted md:mt-4 md:text-base md:leading-7">Ask about a piece, its fit or materials, or an existing order. For delivery questions, please include your destination country.</p>
          {!siteConfig.inquiryFormEnabled && <div className="col-span-2 mt-3 flex flex-wrap gap-x-6 gap-y-3 text-sm text-brand">
            <a href={`mailto:${contactEmail}`} className="underline underline-offset-4">{contactEmail}</a>
            {supportEmail !== contactEmail && <a href={`mailto:${supportEmail}`} className="underline underline-offset-4">{supportEmail}</a>}
          </div>}
          <div className="relative col-start-2 row-start-1 aspect-[1.25] overflow-hidden md:mt-8 md:aspect-[1.45]">
            <Image src="/editorial/nara-craft-materials.webp" alt="" fill sizes="(max-width: 767px) 20vw, (max-width: 1200px) 40vw, 490px" className="object-cover" />
          </div>
        </header>
        <Suspense fallback={<p className="mt-5 text-sm text-muted">Loading inquiry form…</p>}>
          <ContactComposer email={contactEmail} supportEmail={supportEmail} submitOnline={siteConfig.inquiryFormEnabled} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
