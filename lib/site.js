/**
 * Shared site-wide data for Smart Home Properties.
 * Single source of truth for contact details, navigation and brand copy.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://smarthomeproperties.in'
).replace(/\/+$/, '');

export const SITE = {
  name: 'Smart Home Properties',
  shortName: 'Smart Home Properties',
  wordmark: 'SMART HOME PROPERTIES',
  tagline:
    'Residential and commercial properties, buying and selling plots, constructed houses, and land development in Chennai, Tamil Nadu.',
  description:
    'Smart Home Properties is a Chennai-based real estate and property development company serving residential and commercial property needs, plots, constructed houses and land development.',
  phoneDisplay: '+91 824 855 4031',
  phoneHref: 'tel:+918248554031',
  phoneE164: '+918248554031',
  address: {
    streetAddress: 'D, 15th, Perumal Adi Padham, 5/511, Bharathi Cross St',
    locality: 'Attanthangal, Chennai',
    region: 'Tamil Nadu',
    postalCode: '600052',
    country: 'IN',
    full: 'D, 15th, Perumal Adi Padham, 5/511, Bharathi Cross St, Attanthangal, Chennai, Tamil Nadu 600052, India',
  },
  geo: {
    latitude: 13.195606,
    longitude: 80.15296,
  },
  mapsUrl:
    'https://www.google.com/maps?ll=13.195606,80.15296&z=15&t=h&hl=en&gl=IN&mapclient=embed&cid=8233187211740927819',
  mapsEmbedUrl:
    'https://www.google.com/maps?ll=13.195606,80.15296&z=15&t=h&hl=en&gl=IN&mapclient=embed&cid=8233187211740927819&output=embed',
  social: {
    instagram: {
      url: 'https://instagram.com/smarthomeplannersandengineers',
      handle: '@smarthomeplannersandengineers',
      label: 'Instagram @smarthomeplannersandengineers',
      ariaLabel: 'Instagram @smarthomeplannersandengineers',
    },
    facebook: {
      url: 'https://facebook.com',
      handle: 'Smart Home Planners Andengineers',
      label: 'Facebook Smart Home Planners Andengineers',
      ariaLabel: 'Facebook Smart Home Planners Andengineers',
    },
    linkedin: {
      url: 'https://linkedin.com',
      handle: 'Smart Home Planners And Engineers',
      label: 'LinkedIn Smart Home Planners And Engineers',
      ariaLabel: 'LinkedIn Smart Home Planners And Engineers',
    },
    x: {
      url: 'https://x.com',
      handle: '@smarthomeproperties',
      label: 'Smart Home Properties on X',
      ariaLabel: 'Visit Smart Home Properties on X',
    },
    youtube: {
      url: 'https://youtube.com',
      handle: 'Smart Home Properties',
      label: 'Smart Home Properties on YouTube',
      ariaLabel: 'Visit Smart Home Properties on YouTube',
    },
    threads: {
      url: 'https://threads.net',
      handle: '@smarthomeproperties',
      label: 'Smart Home Properties on Threads',
      ariaLabel: 'Visit Smart Home Properties on Threads',
    },
    snapchat: {
      url: 'https://www.snapchat.com',
      handle: 'Smart Home Properties',
      label: 'Smart Home Properties on Snapchat',
      ariaLabel: 'Visit Smart Home Properties on Snapchat',
    },
  },
};

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/projects', label: 'Our Projects' },
  { href: '/contact', label: 'Contact Us' },
];

export const SERVICES = [
  'Residential properties',
  'Commercial properties',
  'Buying and selling plots',
  'Constructed houses',
  'Land development',
];
