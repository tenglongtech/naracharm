import { ImageResponse } from 'next/og';
import { LotusMark } from '@/components/lotus-mark';

export const dynamic = 'force-static';

/**
 * 默认 OG 图 · 1200×630,品牌色 + 莲花 logo + 标语
 * 社交分享 (Facebook / Twitter / LinkedIn) 时展示
 */
export const alt = 'Nara Charm — Jewelry with Spirit';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #FBF8F2 0%, #F2EBDF 100%)',
          fontFamily: 'Georgia, serif',
          color: '#302822',
        }}
      >
        <LotusMark size={120} stroke="#803e32" />
        {/* 品牌名 */}
        <div
          style={{
            fontSize: 80,
            fontWeight: 600,
            marginTop: 32,
            letterSpacing: '-1px',
          }}
        >
          Nara Charm
        </div>
        {/* 金线 */}
        <div
          style={{
            width: 80,
            height: 2,
            background: '#d9b98b',
            marginTop: 24,
            marginBottom: 24,
          }}
        />
        {/* 标语 */}
        <div
          style={{
            fontSize: 28,
            fontStyle: 'italic',
            color: '#695b4f',
            letterSpacing: '2px',
          }}
        >
          Jewelry with Spirit
        </div>
        <div
          style={{
            fontSize: 18,
            color: '#695b4f',
            marginTop: 12,
            letterSpacing: '4px',
          }}
        >
          STORIES IN EVERY PIECE
        </div>
      </div>
    ),
    { ...size }
  );
}
