import Link from 'next/link';
import { IMG } from '@/lib/images';
import { NAV_LINKS, SITE } from '@/lib/site';
import SocialLinks from '@/components/SocialLinks';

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

export default function Footer({ tone = 'light' }) {
  const t = TONES[tone] ?? TONES.light;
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
          {SITE.offices.map((office) => (
            <div key={office.name} className="flex flex-col gap-gutter-xs">
              <span className={`font-label text-label-sm ${t.label}`}>
                {office.name}
              </span>
              <span className={`font-body text-body-sm ${t.link}`}>
                {office.address.full}
              </span>
            </div>
          ))}
          <a
            href={SITE.phoneHref}
            className={`font-label text-label-md ${t.phone} tabular-nums self-start`}
          >
            {SITE.phoneDisplay}
          </a>
          <SocialLinks tone={tone} className="flex-wrap pt-gutter-xs" />
        </div>
      </div>

      <div
        className={`border-t ${t.divider} py-gutter-md px-gutter-md flex flex-col sm:flex-row items-center justify-center gap-x-gutter-sm gap-y-gutter-xs text-center`}
      >
        <p className={`font-body text-body-sm ${t.muted}`}>
          © {year} Smart Home Properties. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
