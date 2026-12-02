/**
 * Public site URL, used for canonical links, the sitemap and share previews.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://your-domain.com) once you have a domain.
 * On Vercel, the production URL is picked up automatically as a fallback.
 * With neither set, absolute URLs are simply left out rather than guessed.
 */
function normalise(raw: string | undefined): string | null {
  if (!raw) return null;
  const withProtocol = /^https?:\/\//.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return null;
  }
}

export const siteUrl: string | null =
  normalise(process.env.NEXT_PUBLIC_SITE_URL) ?? normalise(process.env.VERCEL_PROJECT_PRODUCTION_URL);
