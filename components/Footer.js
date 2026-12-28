import Link from 'next/link';
import { IMG } from '@/lib/images';
import { NAV_LINKS, SITE } from '@/lib/site';

/**
 * Shared site footer. `tone="dark"` is used on the Our Projects page, which
 * sits on the dark palette; all other pages use the default light-palette tone.
 */
const TONES = {
  light: {
    footer: 'bg-dark-surface/10 text-light-on-surface border-light-outline-variant/50',
    brand: 'text-light-on-surface',
    muted: 'text-light-on-surface-variant',
    label: 'text-light-primary',
    link: 'text-light-on-surface-variant hover:text-light-primary',
    phone: 'text-light-primary',
    divider: 'border-light-outline-variant/40',
  },
  dark: {
    footer: 'bg-dark-surface-container/30 text-dark-on-surface border-dark-outline-variant/40',
    brand: 'text-dark-on-surface',
    muted: 'text-dark-on-surface-variant',
    label: 'text-accent',
    link: 'text-dark-on-surface-variant hover:text-accent',
    phone: 'text-accent',
    divider: 'border-dark-outline-variant/50',
  },
};

function InstagramIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
    </svg>
  );
}

export default function Footer({ tone = 'light' }) {
  const t = TONES[tone] ?? TONES.light;
  const { instagram, facebook, linkedin } = SITE.social;
  const year = new Date().getFullYear();

  return (
    <footer
      className={`relative z-10 ${t.footer} backdrop-blur-sm border-t`}
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section-md grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <Link
            href="/"
            className="flex items-center gap-gutter-sm self-start rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <img
              src={IMG.logo}
              alt="Smart Home Properties Logo"
              className="w-10 h-10 object-contain"
              width="40"
              height="40"
              loading="lazy"
            />
            <span className={`font-headline text-title-lg ${t.brand}`}>
              SMART HOME PROPERTIES
            </span>
          </Link>
          <p className={`font-body text-body-sm ${t.muted} max-w-prose`}>
            {SITE.tagline}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className={`font-label text-label-md uppercase ${t.label}`}>
            Navigation
          </span>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-body text-body-sm ${t.link} self-start`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <span className={`font-label text-label-md uppercase ${t.label}`}>
            Contact &amp; Social
          </span>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`font-body text-body-sm ${t.link}`}
          >
            {SITE.address.full}
          </a>
          <a
            href={SITE.phoneHref}
            className={`font-label text-label-md ${t.phone} tabular-nums self-start`}
          >
            {SITE.phoneDisplay}
          </a>
          <div className="flex items-center gap-gutter-sm pt-gutter-xs">
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={instagram.ariaLabel}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform duration-state-change hover:scale-105 shadow-sm"
              style={{
                background:
                  'linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)',
              }}
            >
              <InstagramIcon />
            </a>
            <a
              href={facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={facebook.ariaLabel}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform duration-state-change hover:scale-105 shadow-sm"
              style={{ backgroundColor: '#1877F2' }}
            >
              <FacebookIcon />
            </a>
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={linkedin.ariaLabel}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform duration-state-change hover:scale-105 shadow-sm"
              style={{ backgroundColor: '#004182' }}
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </div>

      <div
        className={`border-t ${t.divider} py-gutter-md px-gutter-md flex flex-col sm:flex-row items-center justify-center gap-x-gutter-sm gap-y-gutter-xs text-center`}
      >
        <p className={`font-body text-body-sm ${t.muted}`}>
          © {year} Smart Home Properties. All Rights Reserved.
        </p>
        <span aria-hidden="true" className={`hidden sm:inline font-body text-body-sm ${t.muted}`}>
          ·
        </span>
        <p className={`font-body text-body-sm ${t.muted}`}>
          Designed by{' '}
          <a
            href={SITE.credit.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${t.link} underline underline-offset-4 decoration-accent`}
          >
            @nandanwebccrafts
          </a>
        </p>
      </div>
    </footer>
  );
}
