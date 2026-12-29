'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IMG } from '@/lib/images';
import { NAV_LINKS } from '@/lib/site';

/**
 * Shared site header: brand lockup, primary navigation, theme toggle and
 * mobile navigation drawer.
 */
export default function Header() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sync the button's ARIA state with the theme applied by the inline head script.
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Allow closing the mobile drawer with Escape.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    const nextIsDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextIsDark);
    try {
      window.localStorage.setItem('shp-theme', nextIsDark ? 'dark' : 'light');
    } catch (error) {
      // Storage can be unavailable in private browsing; the toggle still works.
    }
    setIsDark(nextIsDark);
  };

  const isActive = (href) => pathname === href;

  return (
    <header
      id="site-header"
      className="fixed top-0 inset-x-0 z-50 transition-colors duration-state-change bg-dark-surface/90 backdrop-blur-md border-b border-dark-on-surface/10"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
        <Link
          href="/"
          className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
        >
          <img
            src={IMG.logo}
            alt="Smart Home Properties Emblem"
            className="w-11 h-11 object-contain"
            width="44"
            height="44"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-dark-on-surface tracking-wide leading-tight">
              SMART HOME
            </span>
            <span className="font-label text-label-sm text-dark-on-surface uppercase tracking-widest leading-tight">
              Properties
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'font-label text-label-lg text-accent border-b-2 border-accent py-1 transition-colors duration-state-change'
                    : 'font-label text-label-lg text-dark-on-surface hover:text-accent py-1 border-b-2 border-transparent hover:border-accent transition-colors duration-state-change'
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
          <button
            id="theme-toggle"
            type="button"
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-transparent text-dark-on-surface hover:text-accent transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <svg
              className="theme-icon-light w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
            <svg
              className="theme-icon-dark w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M20.5 15.4A8.5 8.5 0 0 1 8.6 3.5 8.5 8.5 0 1 0 20.5 15.4Z" />
            </svg>
          </button>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-dark-outline-variant text-dark-on-surface hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-accent px-gutter-md py-gutter-xs font-label text-label-sm text-dark-surface transition-colors hover:bg-accent-highlight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-gutter-lg sm:py-gutter-sm sm:text-label-md"
          >
            <span className="sm:hidden">Enquire</span>
            <span className="hidden sm:inline">Enquire Now</span>
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="lg:hidden bg-dark-surface-container border-t border-dark-outline-variant px-gutter-lg py-gutter-lg"
      >
        <nav
          aria-label="Mobile Navigation"
          className="flex flex-col gap-gutter-md"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
                className={
                  active
                    ? 'font-label text-label-lg text-accent py-gutter-xs'
                    : 'font-label text-label-lg text-dark-on-surface hover:text-accent py-gutter-xs'
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
