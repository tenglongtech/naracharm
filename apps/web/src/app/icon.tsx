import { ImageResponse } from 'next/og';
import { LotusMark } from '@/components/lotus-mark';

export const dynamic = 'force-static';

/**
 * Favicon · 32×32 莲花 logo (动态生成,无需额外图片资源)
 */
export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default async function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FBF8F2',
        }}
      >
        <LotusMark size={26} stroke="#803e32" />
      </div>
    ),
    { ...size }
  );
}
