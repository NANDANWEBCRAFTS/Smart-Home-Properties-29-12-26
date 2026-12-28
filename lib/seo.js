import { SITE, SITE_URL } from './site';

/**
 * Builds Next.js Metadata (title, description, canonical, Open Graph, Twitter)
 * for a single page. Relative URLs resolve against `metadataBase` (SITE_URL).
 *
 * @param {object} options
 * @param {string} options.title       Full document title for the page.
 * @param {string} options.description Meta description (~150-160 characters).
 * @param {string} options.path        Route path beginning with "/" (e.g. "/about").
 * @param {string} [options.image]     Absolute-from-root image path (e.g. "/images/hero_villa.jpg").
 * @param {string} [options.imageAlt]  Descriptive alt text for the share image.
 * @param {number} [options.imageWidth]
 * @param {number} [options.imageHeight]
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image = '/images/hero_villa.jpg',
  imageAlt = 'Smart Home Properties — Chennai real estate and property development',
  imageWidth = 1200,
  imageHeight = 896,
}) {
  const canonical = path === '/' ? '/' : path;
  const shareImage = {
    url: image,
    width: imageWidth,
    height: imageHeight,
    alt: imageAlt,
  };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      locale: 'en_IN',
      url: canonical,
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}

/**
 * Serialises JSON-LD safely for inline <script> tags.
 */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export { SITE_URL };
