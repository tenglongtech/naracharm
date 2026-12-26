'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { StoreIcon } from '@/components/store-icon';
import styles from './guide.module.css';

export function GuideImage({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useLayoutEffect(() => {
    const frame = viewport.current;
    if (!frame || !zoomed) return;
    frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
    frame.scrollTop = (frame.scrollHeight - frame.clientHeight) / 2;
  }, [zoomed]);

  function enlarge() {
    viewer.current?.showModal();
    setOpen(true);
  }

  return (
    <>
      <button type="button" className={styles.enlarge} aria-haspopup="dialog" aria-label={`Enlarge image: ${alt}`} onClick={enlarge}>
        {children}
        <span><StoreIcon name="expand" size={18} /></span>
      </button>
      <dialog ref={viewer} className={styles.viewer} aria-label="Image viewer" onClose={() => {
        setOpen(false);
        setZoomed(false);
      }}>
        <div className={styles.toolbar}>
          <button type="button" onClick={() => setZoomed(!zoomed)}>
            <StoreIcon name={zoomed ? 'minus' : 'plus'} size={18} />
            {zoomed ? 'Fit image' : 'Zoom in'}
          </button>
          <button type="button" onClick={() => viewer.current?.close()}><StoreIcon name="close" size={18} />Close</button>
        </div>
        <div ref={viewport} className={styles.pan} tabIndex={0} role="region" aria-label="Enlarged image">
          {open && (
            <div className={styles.preview} data-zoomed={zoomed}>
              <Image src={src} alt={alt} fill loading="eager" unoptimized className="object-contain" />
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
