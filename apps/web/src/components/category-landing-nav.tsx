import Link from 'next/link';
import { CATEGORIES, type CategorySlug } from '@/lib/categories';
import { StoreIcon } from './store-icon';
import styles from './category-landing.module.css';

export function CategoryNavigation({ current }: { current?: CategorySlug }) {
  return (
    <nav aria-label="Shop by category" className={styles.categoryBar}>
      <ul className={styles.shell}>
        {CATEGORIES.map(({ slug, name }) => (
          <li key={slug}>
            <Link prefetch={false} href={`/collections/${slug}`} aria-current={current === slug ? 'page' : undefined}>
              <StoreIcon name={slug} size={23} />
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
