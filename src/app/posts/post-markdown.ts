import { InjectionToken } from '@angular/core';

/** Optional synchronous source for server-side rendering and prerendering. */
export const POST_MARKDOWN_LOADER = new InjectionToken<(slug: string) => string | null>('POST_MARKDOWN_LOADER');

export interface PostDocument {
  title: string;
  date: string;
  dateLabel: string;
  author: string;
  draft: boolean;
  readingMinutes: number;
  body: string;
  cover?: string;
  coverSrcset?: string;
  coverAlt: string;
  coverTextColor?: 'white' | 'black';
}

/** Minimal front matter parser for the local Markdown posts. */
export function parsePostMarkdown(source: string): PostDocument {
  const frontMatter = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  const fields: Record<string, string> = {};
  if (frontMatter) {
    for (const line of frontMatter[1].split(/\r?\n/)) {
      const separator = line.indexOf(':');
      if (separator === -1) continue;
      const key = line.slice(0, separator).trim();
      const raw = line.slice(separator + 1).trim();
      fields[key] = raw.replace(/^(['"])(.*)\1$/, '$2');
    }
  }
  const body = (frontMatter ? source.slice(frontMatter[0].length) : source).trim();
  const words = body.split(/\s+/).filter(Boolean).length;
  const date = fields['date'] ?? '';
  return {
    title: fields['title'] ?? 'Untitled',
    date,
    dateLabel: formatPostDate(date),
    author: fields['author'] ?? 'Sébastien Barbier',
    draft: fields['draft'] === 'true',
    readingMinutes: Math.max(1, Math.ceil(words / 220)),
    body,
    cover: fields['cover'] || undefined,
    coverSrcset: fields['coverSrcset'] || undefined,
    coverAlt: fields['coverAlt'] ?? '',
    coverTextColor: fields['coverTextColor'] === 'white' ? 'white'
      : fields['coverTextColor'] === 'black' ? 'black' : undefined,
  };
}

export function formatPostDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
