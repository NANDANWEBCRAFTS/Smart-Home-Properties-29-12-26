import { Commissioner, Crimson_Pro, Source_Code_Pro } from 'next/font/google';
import './globals.css';
import SiteBehaviors from '@/components/SiteBehaviors';
import WhatsAppButton from '@/components/WhatsAppButton';
import { buildSiteJsonLd } from '@/lib/schema';
import { serializeJsonLd } from '@/lib/seo';
import { SITE, SITE_URL } from '@/lib/site';

const crimsonPro = Crimson_Pro({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-crimson-pro',
  display: 'swap',
});

const commissioner = Commissioner({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-commissioner',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

/**
 * Starts in dark mode unless the visitor has explicitly saved light mode.
 * Applies the choice before first paint to avoid a theme flash.
 */
// Adds `js` (enables scroll-reveal initial states and proves scripting is on)
// and restores the saved colour theme before first paint.
const THEME_INIT_SCRIPT = `document.documentElement.classList.add('js','dark');try{if(localStorage.getItem('shp-theme')==='light'){document.documentElement.classList.remove('dark');}}catch(e){}`;

const HOME_TITLE =
  'Home — Smart Home Properties | Chennai Real Estate & Property Development';
const HOME_DESCRIPTION =
  'Smart Home Properties offers residential and commercial property services, plots, constructed houses and land development across Chennai, Tamil Nadu.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: '%s | Smart Home Properties',
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE.name,
  authors: [{ name: 'nandanwebcrafts', url: 'https://nandanwebcrafts.in' }],
  creator: 'nandanwebcrafts',
  publisher: SITE.name,
  category: 'Real Estate',
  keywords: [
    'Smart Home Properties',
    'Chennai real estate',
    'property development Chennai',
    'residential plots Chennai',
    'constructed houses Chennai',
    'commercial properties Chennai',
    'land development Tamil Nadu',
    'buy sell plots Attanthangal',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_IN',
    url: '/',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: '/images/hero_villa.jpg',
        width: 1376,
        height: 768,
        alt: 'Contemporary architectural residential villa in Chennai at golden hour',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: '/images/hero_villa.jpg',
        alt: 'Contemporary architectural residential villa in Chennai at golden hour',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF7F2' },
    { media: '(prefers-color-scheme: dark)', color: '#0F0F10' },
  ],
};

export default function RootLayout({ children }) {
  const siteJsonLd = buildSiteJsonLd();

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`scroll-smooth ${crimsonPro.variable} ${commissioner.variable} ${sourceCodePro.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd) }}
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-accent selection:text-dark-on-primary">
        {/* Subtle ambient live background (adapts to light/dark theme in CSS) */}
        <div className="ambient-backdrop" aria-hidden="true">
          <span className="ambient-orb ambient-orb-1" />
          <span className="ambient-orb ambient-orb-2" />
          <span className="ambient-orb ambient-orb-3" />
        </div>
        {children}
        <WhatsAppButton />
        <SiteBehaviors />
      </body>
    </html>
  );
}
