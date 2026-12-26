import { pageMetadata } from '@/lib/page-metadata';
import Link from 'next/link';
import Image from '@/components/storefront-image';
import { StoreIcon } from '@/components/store-icon';
import { SiteHeader, SiteFooter } from '@/components/site-chrome';
import { ProductCatalog } from '@/components/product-catalog';
import { getActiveProducts, getAllCollections } from '@/lib/storefront';
import { catalogEntry } from '@/lib/catalog';
import { CATEGORIES } from '@/lib/categories';
import { CATEGORY_EDITORIAL } from '@/lib/category-editorial';
import { siteConfig } from '@/lib/site-config';
import styles from '../catalog-page.module.css';

export const metadata = pageMetadata({
  title: 'Shop Bracelets, Necklaces, Earrings & Phone Charms',
  description: 'Find bracelets, necklaces, earrings and phone charms by collection, category and material. Browse current catalog pieces and designs from the Nara Charm studio.',
  path: '/shop',
  image: { url: '/editorial/nara-collection-still-life.webp', alt: 'Jewelry still life with red stone beads, an engraved silver lotus bead and natural linen' },
});

export default async function ShopPage() {
  const [products, collections] = await Promise.all([getActiveProducts(), getAllCollections()]);
  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.page}>
        <header className={styles.intro}>
          <div className={styles.shell}>
            <div className={styles.heading}>
              <h1>Shop jewelry</h1>
              <p>{siteConfig.checkoutEnabled
                ? 'Find pieces ready to order, or explore new designs in the studio.'
                : 'Ask about a piece in the catalog or browse designs in progress in the studio.'}</p>
            </div>
            <nav aria-label="Shop by category" className={styles.categories}>
              {CATEGORIES.map(({ slug, name }) => (
                <Link prefetch={false} key={slug} href={`/collections/${slug}`}>
                  <span className={styles.categoryPhoto}>
                    <Image src={CATEGORY_EDITORIAL[slug].image.src} alt="" fill sizes="(max-width: 479px) 21vw, (max-width: 767px) 19vw, 96px" />
                  </span>
                  {name}
                  <StoreIcon name="arrow-up-right" size={17} />
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <div className={`${styles.shell} ${styles.catalog}`}>
          <ProductCatalog
            products={products.map(catalogEntry)}
            collections={collections.map(({ slug, name, kind }) => ({ slug, name, kind }))}
            defaultView="catalog"
          />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
