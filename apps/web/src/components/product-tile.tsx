import { isExternalProductImage } from '@/lib/product-media';
import { siteConfig } from '@/lib/site-config';
import Link from 'next/link';
import Image from '@/components/storefront-image';
import { LotusMark } from './lotus-mark';
import { DesignPalette } from './design-palette';

export type ProductCard = {
  slug: string;
  href?: string;
  name: string;
  heritage: string;
  price: string | null;
  compareAt?: string | null;
  tag?: string | null;
  image?: string;
  isPreview?: boolean;
  isIllustration?: boolean;
  palette?: readonly [string, string, string];
};

export function ProductTile({
  product, sizes = '(max-width: 767px) 47vw, (max-width: 1392px) 24vw, 320px', heading: Heading = 'h3', prioritizeImage = false,
}: { product: ProductCard; sizes?: string; heading?: 'h3' | 'h4'; prioritizeImage?: boolean }) {
  const priceLabel = product.isPreview ? 'Planned price' : !siteConfig.checkoutEnabled ? 'Guide price' : null;
  const tag = product.tag === 'Sold out' && !siteConfig.checkoutEnabled ? null : product.tag;
  return (
    <Link href={product.href ?? `/products/${product.slug}`} prefetch={false} className="group flex min-w-0 flex-col items-start">
      <div className={`relative w-full overflow-hidden bg-surface ${product.palette && !product.image ? 'aspect-[4/1]' : product.isPreview ? 'aspect-square' : 'aspect-[4/5]'}`}>
        {product.image ? (
          <Image
            src={product.image}
            unoptimized={isExternalProductImage(product.image)}
            alt={product.name}
            fill
            sizes={sizes}
            loading={prioritizeImage ? 'eager' : undefined}
            fetchPriority={prioritizeImage ? 'high' : undefined}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
          />
        ) : product.palette ? (
          <DesignPalette palette={product.palette} />
        ) : (
          <div className="flex h-full items-center justify-center text-muted/40"><LotusMark className="h-12 w-12" /></div>
        )}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        {product.heritage}
        {tag && <span className="text-brand"> · {tag}</span>}
        {!tag && !product.image && !product.palette && ' · Photo pending'}
      </p>
      <Heading className="mt-1 font-display text-[1.075rem] font-[440] leading-[1.2] tracking-[-0.025em] text-balance transition-colors group-hover:text-brand group-focus-visible:text-brand md:text-xl">{product.name}</Heading>
      {product.price && (
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 text-sm tabular-nums">
          {priceLabel && <span className="text-xs text-muted">{priceLabel}</span>}
          <span>{product.price}</span>
          {siteConfig.checkoutEnabled && !product.isPreview && product.compareAt && <span className="text-muted line-through">{product.compareAt}</span>}
        </div>
      )}
    </Link>
  );
}
