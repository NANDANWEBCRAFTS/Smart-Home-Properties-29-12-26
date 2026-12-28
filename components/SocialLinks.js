import { SITE } from '@/lib/site';

const ICONS = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
    </svg>
  ),
};

export default function SocialLinks({ className = '' }) {
  return (
    <nav aria-label="Social media" className={`flex items-center gap-gutter-sm ${className}`}>
      {Object.entries(SITE.social).map(([key, social]) => (
        <a
          key={key}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.ariaLabel}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant text-light-on-surface-variant transition-colors hover:border-accent hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="h-4 w-4">{ICONS[key]}</span>
        </a>
      ))}
    </nav>
  );
}
