'use client';

import Link from 'next/link';
import { useState, useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { CartIcon } from './cart-icon';
import { StoreIcon } from './store-icon';
import styles from './site-header.module.css';
import { LotusMark } from './lotus-mark';
import { subscribeToCart, getLocalCart } from '@/lib/cart-local';
import { freeShippingFromLabel, shippingDestinationsLabel } from '@/lib/store-policies';
import { catalogHashPrefix } from '@/lib/catalog-location';
import { siteConfig } from '@/lib/site-config';

const primaryLinks = [
  { href: '/shop', label: 'Shop All' },
  { href: '/collections/bracelets', label: 'Bracelets' },
  { href: '/collections/necklaces', label: 'Necklaces' },
  { href: '/collections/earrings', label: 'Earrings' },
  { href: '/collections/phone-charms', label: 'Phone Charms' },
  { href: '/collections', label: 'Collections' },
  { href: '/studio', label: 'Studio' },
  { href: '/blog', label: 'Journal' },
];

const mobileLinks = [
  { href: '/collections', label: 'Collections' },
  { href: '/studio', label: 'Studio' },
  { href: '/blog', label: 'The Nara Journal' },
  { href: '/our-craft', label: 'Our Craft' },
];

export function SiteHeaderClient({ categories }: { categories: ReactNode }) {
  const [cartCount, setCartCount] = useState(0);
  const menu = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  // 购物车数量来自 localStorage (client-only, 避免 SSR 不匹配)
  useEffect(() => {
    setCartCount(getLocalCart().itemCount);
    return subscribeToCart((cart) => setCartCount(cart.itemCount));
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1060px)');
    const closeOnDesktop = () => { if (desktop.matches) menu.current?.close(); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  const showCart = siteConfig.checkoutEnabled || cartCount > 0;
  const isActive = (href: string) => {
    if (href === '/collections') return pathname === '/collections';
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <>
      <a href="#main" onClick={(event) => {
        if (!window.location.hash.startsWith(catalogHashPrefix)) return;
        const main = document.getElementById('main');
        if (!main) return;
        event.preventDefault();
        if (!main.hasAttribute('tabindex')) main.tabIndex = -1;
        main.focus();
      }} className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[100] focus-visible:bg-bg focus-visible:p-4">Skip to content</a>
      <div className={styles.announcement}>
        <Link prefetch={false} href="/shipping">
          <StoreIcon name="truck" size={16} />
          {shippingDestinationsLabel} · Free from {freeShippingFromLabel}
        </Link>
      </div>
      <header className={styles.header}>
        <div className={styles.bar} data-cart={showCart || undefined}>
          <button type="button" className={styles.menuButton}
            aria-label="Open menu" aria-controls="mobile-navigation" aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}>
            <StoreIcon name="menu" size={22} />
          </button>
          <Link prefetch={false} href="/" className={styles.logo} aria-label="Nara Charm home">
            <LotusMark size={32} />
            <span>Nara Charm</span>
          </Link>
          <nav className={styles.primary} aria-label="Primary">
            {primaryLinks.map(({ href, label }) => (
              <Link key={href} prefetch={false} href={href}
                data-active={isActive(href) || undefined}
                aria-current={pathname === href ? 'page' : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <div className={styles.actions}>
            <Link prefetch={false} href="/search" aria-label="Search" onClick={(event) => {
              if (pathname !== '/search' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              const field = document.getElementById('catalog-search-input');
              if (!field) return;
              event.preventDefault();
              field.focus();
            }}><StoreIcon name="search" size={21} /></Link>
            {siteConfig.customerServicesEnabled ? (
              <Link prefetch={false} href="/account" aria-label="Account"><StoreIcon name="user" size={21} /></Link>
            ) : (
              <Link prefetch={false} href="/account/wishlist" aria-label="Wishlist"><StoreIcon name="heart" size={21} /></Link>
            )}
            {showCart && <CartIcon count={cartCount} />}
          </div>
        </div>
        <dialog ref={menu} id="mobile-navigation" className={styles.drawer}
          aria-label="Main menu" onClick={(event) => {
            if (event.target === event.currentTarget || (event.target instanceof Element && event.target.closest('a'))) {
              menu.current?.close();
            }
          }}>
          <div className={styles.drawerContent}>
            <div className={styles.drawerTop}>
              <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()}>
                <StoreIcon name="close" size={22} />
              </button>
              <Link href="/" prefetch={false} className={styles.logo}>
                <LotusMark size={28} /> Nara Charm
              </Link>
            </div>
            <nav aria-label="Mobile">
              <Link className={styles.drawerLink} href="/shop" prefetch={false}>Shop all jewelry<StoreIcon name="arrow-right" /></Link>
              <div className={styles.categories}>{categories}</div>
              {mobileLinks.map(({ href, label }) => (
                <Link key={href} prefetch={false} href={href} className={styles.drawerLink}
                  aria-current={pathname === href ? 'page' : undefined}>
                  {label}<StoreIcon name="chevron-right" size={17} />
                </Link>
              ))}
              <div className={styles.assistance}>
                <Link prefetch={false} href="/size-guide"><StoreIcon name="ruler" size={17} />Size guide</Link>
                <Link prefetch={false} href="/contact"><StoreIcon name="mail" size={17} />Contact us</Link>
              </div>
            </nav>
          </div>
        </dialog>
      </header>
    </>
  );
}
