import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function packageContentWorker(output, source, catalogFile) {
  const [template, xml, catalog] = await Promise.all(
    [source, join(output, 'sitemap.xml'), catalogFile].map((file) => readFile(file, 'utf8')),
  );
  const catalogPaths = new Set(JSON.parse(catalog).map(({ slug }) => '/products/' + slug));
  const pages = [];
  for (const [, absolute] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(absolute).pathname;
    let kind;
    if (['/blog', '/studio', '/stories', '/size-guide', '/gift-guide', '/our-craft'].includes(path)) kind = 'hub';
    else if (path.startsWith('/blog/topic/')) kind = 'topic';
    else if (path.startsWith('/blog/')) kind = 'guide';
    else if (path.startsWith('/stories/')) kind = 'story';
    else if (path.startsWith('/collections/')) kind = 'series';
    else if (path.startsWith('/products/')) kind = catalogPaths.has(path) ? 'product' : 'design';
    if (kind) pages.push([path, kind]);
  }
  const marker = '/* RELEASE_CONTENT_PATHS */';
  if (!pages.length || !template.includes(marker)) throw new Error('Missing content measurement manifest');
  await Promise.all([
    writeFile(join(output, '_worker.js'), template.replace(marker, JSON.stringify(pages))),
    writeFile(join(output, '_routes.json'), JSON.stringify({ version: 1, include: ['/api/inquiries', '/api/content-metrics'], exclude: [] }) + '\n'),
  ]);
}
