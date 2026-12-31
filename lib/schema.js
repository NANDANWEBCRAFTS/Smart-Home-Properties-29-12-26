import { IMG } from './images';
import { SERVICES, SITE, SITE_URL } from './site';

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Site-wide structured data rendered once in the root layout:
 * RealEstateAgent / LocalBusiness + WebSite.
 */
export function buildSiteJsonLd() {
  const socialUrls = Object.values(SITE.social).map((item) => item.url);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['RealEstateAgent', 'LocalBusiness'],
        '@id': ORG_ID,
        name: SITE.name,
        alternateName: 'Smart Home Planners and Engineers',
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}${IMG.logo}`,
        },
        image: `${SITE_URL}${IMG.heroVilla}`,
        description: SITE.description,
        telephone: SITE.phoneE164,
        address: SITE.offices.map(({ address }) => ({
          '@type': 'PostalAddress',
          streetAddress: address.streetAddress,
          addressLocality: address.locality,
          addressRegion: address.region,
          postalCode: address.postalCode,
          addressCountry: address.country,
        })),
        geo: SITE.offices
          .filter((office) => office.geo)
          .map(({ geo }) => ({
            '@type': 'GeoCoordinates',
            latitude: geo.latitude,
            longitude: geo.longitude,
          })),
        hasMap: SITE.offices.map((office) => office.mapsUrl),
        areaServed: [
          { '@type': 'City', name: 'Chennai' },
          { '@type': 'State', name: 'Tamil Nadu' },
        ],
        knowsAbout: SERVICES,
        sameAs: socialUrls,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE.phoneE164,
          contactType: 'customer service',
          areaServed: 'IN',
          availableLanguage: ['English', 'Tamil'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: SITE.name,
        description: SITE.description,
        inLanguage: 'en-IN',
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

/**
 * Per-page structured data: WebPage (+ BreadcrumbList for inner pages).
 *
 * @param {object} options
 * @param {string} options.path        Route path beginning with "/".
 * @param {string} options.name        Page name.
 * @param {string} options.description Page description.
 * @param {'WebPage'|'AboutPage'|'CollectionPage'|'ContactPage'} [options.type]
 * @param {string} [options.breadcrumbLabel] Label used in the breadcrumb trail.
 */
export function buildPageJsonLd({
  path,
  name,
  description,
  type = 'WebPage',
  breadcrumbLabel,
}) {
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  /** @type {Record<string, unknown>[]} */
  const graph = [
    {
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
    },
  ];

  if (path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: breadcrumbLabel || name,
          item: url,
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
