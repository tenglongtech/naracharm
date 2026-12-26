import Link from 'next/link';
import { SiteHeaderClient } from './site-chrome-client';
import Image from './storefront-image';
import { StoreIcon } from './store-icon';
import { LotusMark } from './lotus-mark';
import { siteConfig } from '@/lib/site-config';

const socialConfig = siteConfig.social;

// 重新导出 LotusMark 以保持向后兼容 (历史 import 路径)
export { LotusMark };

/**
 * 全站 Header (静态,无 DB 依赖)
 * 购物车徽标由 client 组件从 localStorage 读取。
 */
export function SiteHeader() {
  const categories = [
    { slug: 'bracelets', label: 'Bracelets', image: 'lotus-jade-bracelet-styling' },
    { slug: 'necklaces', label: 'Necklaces', image: 'han-jade-lotus-pendant-styling' },
    { slug: 'earrings', label: 'Earrings', image: 'miao-filigree-drop-earrings-editorial' },
    { slug: 'phone-charms', label: 'Phone Charms', image: 'cinnabar-cord-charm-styling' },
  ];
  return <SiteHeaderClient categories={categories.map(({ slug, label, image }) => (
    <Link key={slug} prefetch={false} href={`/collections/${slug}`}>
      <Image src={`/products/redesigned/editorial-views/${image}.webp`} alt="" width={160} height={104} sizes="160px" />
      {label}
    </Link>
  ))} />;
}

/** 全站 Footer (server, 纯静态) */
export function SiteFooter() {
  return (
    <footer className="bg-pine text-bg [&_a:focus-visible]:outline-bg">
      <div className="mx-auto grid w-[min(100%-2*var(--site-gutter),1280px)] grid-cols-2 gap-x-5 gap-y-8 py-10 lg:grid-cols-[1.35fr_1fr_1fr_1.2fr] lg:gap-12 lg:py-16">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2">
            <LotusMark className="h-7 w-7 text-gold" />
            <span className="font-display text-2xl">Nara Charm</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-bg/70">
            Jewelry, phone charms and notes on the craft behind them.
          </p>
          <div className="mt-4 flex gap-3.5 text-bg/75 empty:hidden">
            {socialConfig.instagram && (
              <a href={`https://instagram.com/${socialConfig.instagram}`} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex min-h-9 min-w-9 items-center justify-center transition-colors hover:text-gold">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
              </a>
            )}
            {socialConfig.tiktok && (
              <a href={`https://tiktok.com/@${socialConfig.tiktok}`} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="inline-flex min-h-9 min-w-9 items-center justify-center transition-colors hover:text-gold">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
              </a>
            )}
            {socialConfig.youtube && (
              <a href={`https://youtube.com/@${socialConfig.youtube}`} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="inline-flex min-h-9 min-w-9 items-center justify-center transition-colors hover:text-gold">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5" /><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" stroke="none" /></svg>
              </a>
            )}
            {socialConfig.pinterest && (
              <a href={`https://pinterest.com/${socialConfig.pinterest}`} target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="inline-flex min-h-9 min-w-9 items-center justify-center transition-colors hover:text-gold">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9.5" /><path d="M9.5 19.5 11.5 13m0 0a3.5 3.5 0 1 1 3.7 1.3c-1.4.4-2.7-.2-3.2-1.3" /></svg>
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl tracking-tight text-bg">Shop</h3>
          <ul className="mt-3 space-y-1 text-sm leading-7 text-bg/80">
            <li><Link prefetch={false} href="/shop" className="hover:text-bg">Shop All Jewelry</Link></li>
            <li><Link prefetch={false} href="/collections" className="hover:text-bg">All Collections</Link></li>
            <li><Link prefetch={false} href="/studio" className="hover:text-bg">Studio Collections</Link></li>
            <li><Link prefetch={false} href="/best-sellers" className="hover:text-bg">Featured Jewelry</Link></li>
            <li><Link prefetch={false} href="/collections/phone-charms" className="hover:text-bg">Phone Charms</Link></li>
            <li><Link prefetch={false} href="/collections/necklaces" className="hover:text-bg">Necklaces</Link></li>
            <li><Link prefetch={false} href="/collections/bracelets" className="hover:text-bg">Bracelets</Link></li>
            <li><Link prefetch={false} href="/collections/earrings" className="hover:text-bg">Earrings</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl tracking-tight text-bg">Discover</h3>
          <ul className="mt-3 space-y-1 text-sm leading-7 text-bg/80">
            <li><Link prefetch={false} href="/blog" className="hover:text-bg">The Nara Journal</Link></li>
            <li><Link prefetch={false} href="/our-craft" className="hover:text-bg">Our Craft</Link></li>
            <li><Link prefetch={false} href="/stories" className="hover:text-bg">Stories</Link></li>
            <li><Link prefetch={false} href="/about" className="hover:text-bg">About Us</Link></li>
            <li><Link prefetch={false} href="/gift-guide" className="hover:text-bg">Gift Guide</Link></li>
            <li><Link prefetch={false} href="/wholesale" className="hover:text-bg">Wholesale</Link></li>
            <li><Link prefetch={false} href="/stockists" className="hover:text-bg">Stockists</Link></li>
          </ul>
        </div>

        <div className="col-span-2 border-t border-bg/20 pt-6 lg:col-span-1 lg:border-0 lg:pt-0">
          <h3 className="font-display text-xl tracking-tight text-bg">Need help?</h3>
          <p className="mt-4 text-sm leading-7 text-bg/75">Ask about fit, materials or a particular design.</p>
          <Link prefetch={false} href="/contact" className="mt-5 inline-flex min-h-11 items-center border-b border-gold text-sm text-gold">Get in touch <StoreIcon className="ml-2" name="arrow-up-right" size={15} /></Link>
          <div className="mt-5 flex flex-wrap justify-start gap-x-4 gap-y-1 text-xs leading-7 text-bg/80">
            <Link prefetch={false} href="/faq" className="hover:text-bg">FAQ</Link>
            <Link prefetch={false} href="/contact" className="hover:text-bg">Contact</Link>
            <Link prefetch={false} href="/size-guide" className="hover:text-bg">Size Guide</Link>
            <Link prefetch={false} href="/shipping" className="hover:text-bg">Shipping</Link>
            {siteConfig.customerServicesEnabled && <Link prefetch={false} href="/order-status" className="hover:text-bg">Track an order</Link>}
            <Link prefetch={false} href="/returns" className="hover:text-bg">Returns</Link>
            <Link prefetch={false} href="/privacy" className="hover:text-bg">Privacy</Link>
            <Link prefetch={false} href="/terms" className="hover:text-bg">Terms</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-bg/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-bg/70">
          © {new Date().getFullYear()} Nara Charm. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
