import { studioReference } from '@/lib/studio-reference';

export const dynamic = 'force-static';

export function GET() {
  return studioReference('index');
}
