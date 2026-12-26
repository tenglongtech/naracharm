'use client';

import { useRef, useState, type ReactNode } from 'react';
import { StoreIcon } from './store-icon';
import styles from '../app/home.module.css';

export function CampaignGallery({ children }: { children: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);

  function step(direction: number) {
    setActive((index) => (index + direction + children.length) % children.length);
  }

  return (
    <div className={styles.campaign} aria-label="Jewelry lookbook" role="group"
      onTouchStart={(event) => {
        const touch = event.touches[0];
        start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchEnd={(event) => {
        if (!start.current) return;
        const dx = event.changedTouches[0].clientX - start.current.x;
        const dy = event.changedTouches[0].clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}>
      <div className={styles.campaignPhoto} key={active} aria-live="polite">
        {children[active]}
      </div>
      <div className={styles.galleryControls}>
        <button aria-label="Previous look" onClick={() => step(-1)} type="button">
          <StoreIcon name="arrow-left" />
        </button>
        <span className={styles.position} role="status" aria-atomic="true">
          <span className="sr-only">Look {active + 1} of {children.length}</span>
          {children.map((_, index) => <span key={index} data-current={index === active} />)}
        </span>
        <button aria-label="Next look" onClick={() => step(1)} type="button">
          <StoreIcon name="arrow-right" />
        </button>
      </div>
    </div>
  );
}
