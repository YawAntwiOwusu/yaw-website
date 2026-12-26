/** Canonical site origin for metadata, OG tags, and share URLs. */
export const SITE_URL = "https://yawantwiowusu.com";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png?v=2`;
export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 630;

export const siteMetadataBase = new URL(`${SITE_URL}/`);

/** Absolute URL for a path or already-absolute URL (e.g. featured image for OG). */
export function absoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${path}`;
}

/** Short plain-text description for meta tags and share previews. */
export function noteMetaDescription(note: {
  excerpt?: string;
  title: string;
}): string {
  const raw = (note.excerpt ?? note.title).replace(/\s+/g, " ").trim();
  if (raw.length <= 160) return raw;
  return `${raw.slice(0, 157).trim()}…`;
}
