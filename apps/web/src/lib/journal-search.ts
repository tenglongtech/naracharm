export type ReadingEntry = {
  href: string;
  title: string;
  description: string;
  label: string;
  keywords?: string;
};

const stopWords = new Set(['a', 'an', 'and', 'are', 'can', 'do', 'for', 'how', 'i', 'in', 'is', 'my', 'of', 'on', 'the', 'to', 'what', 'with', 'your']);

function words(text: string): string[] {
  return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().match(/\p{L}+|\p{N}+/gu) ?? [];
}

export function searchReading(entries: ReadingEntry[], query: string) {
  const terms = [...new Set(words(query).filter((word) => !stopWords.has(word)))];
  if (!terms.length) return [];

  return entries.flatMap((entry) => {
    const titleWords = words(entry.title);
    const searchWords = words([entry.description, entry.keywords, entry.label].join(' '));
    let score = 0;
    for (const term of terms) {
      if (titleWords.includes(term)) score += 5;
      else if (titleWords.some((word) => word.startsWith(term))) score += 3;
      else if (searchWords.some((word) => word.startsWith(term))) score += 1;
      else return [];
    }
    return [{ entry, score }];
  }).sort((a, b) => b.score - a.score).map(({ entry }) => entry);
}
