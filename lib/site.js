/**
 * Shared site-wide data for Smart Home Properties.
 * Single source of truth for contact details, navigation and brand copy.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://smarthomeproperties.in'
).replace(/\/+$/, '');

const OFFICES = [
  {
    name: 'Kolathur Office',
    address: {
      streetAddress: 'No. 40, Sakthivel Nagar, Balaji Nagar Main Road',
      locality: 'Kolathur, Chennai',
      region: 'Tamil Nadu',
      postalCode: '600099',
      country: 'IN',
      full: 'No. 40, Sakthivel Nagar, Balaji Nagar Main Road, Kolathur, Chennai - 600099, Tamil Nadu, India',
    },
    mapsUrl: 'https://www.google.com/maps?q=13.1219657,80.2240978&z=17&hl=en',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=13.1219657,80.2240978&z=17&hl=en&output=embed',
  },
  {
    name: 'Red Hills Office',
    address: {
      streetAddress: 'Shop No 1, No. 40 Avadi Main Road, Eswaran Nagar',
      locality: 'Red Hills',
      region: 'Tamil Nadu',
      postalCode: '600052',
      country: 'IN',
      full: 'Shop No 1, No. 40 Avadi Main Road, Eswaran Nagar, Red Hills - 600052',
    },
    geo: {
      latitude: 13.193642,
      longitude: 80.15627,
    },
    mapsUrl: 'https://www.google.com/maps?q=13.193642,80.15627&z=17&hl=en',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=13.193642,80.15627&z=17&hl=en&output=embed',
  },
];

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
  offices: OFFICES,
  primaryOffice: OFFICES[0],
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
