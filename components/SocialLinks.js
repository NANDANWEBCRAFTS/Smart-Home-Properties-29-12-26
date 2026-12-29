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
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.25l-4.9-7.63L5.37 22H2.24l7.24-8.28L1.8 2h6.4l4.43 6.97L18.9 2Zm-1.1 17.86h1.73L7.28 4.03H5.42Z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.12A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
    </svg>
  ),
  threads: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18.3 8.1c-.9-2.8-3-4.3-6.1-4.3-4.5 0-7.2 3.1-7.2 8.2 0 5.1 2.7 8.2 7.2 8.2 3.7 0 6.1-2 6.1-5.1 0-2.8-1.8-4.5-4.8-4.5-2.4 0-3.9 1.2-3.9 3.1 0 1.6 1.1 2.6 2.8 2.6 2.7 0 4.2-2.3 3.8-5.8-.4-3.4-2.3-5.2-5.1-5.2" />
    </svg>
  ),
  snapchat: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2c-2.5 0-4.4 1.9-4.4 4.6 0 .8.1 1.7.2 2.6-.6.4-1.3.5-2 .2a1 1 0 0 0-1.2.5c-.2.5.1 1 .6 1.2l1 .4c-.6 1.5-1.8 2.6-3.6 3.3-.5.2-.7.6-.5 1.1.2.5.8.7 1.4.8.5.1.8.3 1 .8.2.5.6.7 1.1.6.6-.2 1.4-.4 2.1 0 .6.3 1.4 1.2 2.3 1.5.5.2 1.3.3 2 .3s1.5-.1 2-.3c.9-.3 1.7-1.2 2.3-1.5.7-.4 1.5-.2 2.1 0 .5.1.9-.1 1.1-.6.2-.5.5-.7 1-.8.6-.1 1.2-.3 1.4-.8.2-.5 0-.9-.5-1.1-1.8-.7-3-1.8-3.6-3.3l1-.4c.5-.2.8-.7.6-1.2a1 1 0 0 0-1.2-.5c-.7.3-1.4.2-2-.2.1-.9.2-1.8.2-2.6 0-2.7-1.9-4.6-4.4-4.6Z" />
    </svg>
  ),
};

export default function SocialLinks({ className = '', tone = 'light' }) {
  const textClass = tone === 'dark' ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant';
  const hoverClass = tone === 'dark' ? 'hover:text-accent' : 'hover:text-light-primary';
  return (
    <nav aria-label="Social media" className={`flex items-center gap-gutter-sm ${className}`}>
      {Object.entries(SITE.social).map(([key, social]) => (
        <a
          key={key}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.ariaLabel}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant ${textClass} transition-colors hover:border-accent ${hoverClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
        >
          <span className="h-4 w-4">{ICONS[key]}</span>
        </a>
      ))}
    </nav>
  );
}
