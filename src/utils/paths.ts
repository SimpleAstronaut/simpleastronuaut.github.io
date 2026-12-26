/**
 * Prepends Astro's configured BASE_URL to internal paths so links and assets
 * work identically whether deployed at root (/) or a repo subpath (/repo-name/).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (!path || path === '/') {
    return normalizedBase;
  }
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

/**
 * Formats a Date into an international academic/industry style (e.g., "Dec 26, 2026").
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/**
 * Estimates reading time for English, Chinese, or mixed technical Markdown posts.
 */
export function estimateReadingTime(rawBody: string | undefined): string {
  if (!rawBody) return '1 min read';
  const stripped = rawBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_~\-\[\]()]/g, ' ');

  const cjkChars = (stripped.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
  const latinWords = stripped
    .replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = Math.max(1, Math.ceil(cjkChars / 320 + latinWords / 220));
  return `${minutes} min read`;
}
