'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Progressive client-side interactions ported from the Stitch build:
 *  - scroll-reveal sections (IntersectionObserver adds `.is-visible`)
 *  - magnetic buttons that lean toward the pointer on fine-pointer devices
 *  - magnetic cards/boxes that tilt and drift slightly toward the pointer
 *  - 3D flip cards on the home page gallery (click, Enter or Space to flip)
 *
 * Re-runs whenever the route changes so newly rendered pages are wired up,
 * and cleans up every listener/observer on unmount or navigation.
 */
export default function SiteBehaviors() {
  const pathname = usePathname();

  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll('.reveal-section'));
    let observer;

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            } else {
              entry.target.classList.remove('is-visible');
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const cleanups = [];
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    // Magnetic buttons
    if (!prefersReduced && finePointer) {
      document.querySelectorAll('.magnetic-btn').forEach((btn) => {
        const handleMove = (event) => {
          const rect = btn.getBoundingClientRect();
          const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
          const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
          btn.style.transitionDuration = '140ms';
          btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        };
        const handleLeave = () => {
          btn.style.transitionDuration = '450ms';
          btn.style.transform = '';
        };
        btn.addEventListener('mousemove', handleMove);
        btn.addEventListener('mouseleave', handleLeave);
        cleanups.push(() => {
          btn.removeEventListener('mousemove', handleMove);
          btn.removeEventListener('mouseleave', handleLeave);
        });
      });

      // Magnetic boxes / cards: subtle 3D tilt + drift that follows the cursor,
      // plus a soft spotlight sheen driven by --mx / --my (see globals.css).
      document.querySelectorAll('.magnetic-box').forEach((box) => {
        const originalDelay = box.style.transitionDelay;
        let restRect = null;
        let restoreTimer = null;

        const handleEnter = () => {
          window.clearTimeout(restoreTimer);
          restRect = box.getBoundingClientRect();
          box.style.transitionDelay = '0ms';
        };
        const handleMove = (event) => {
          if (!restRect || !restRect.width || !restRect.height) return;
          const px = (event.clientX - restRect.left) / restRect.width;
          const py = (event.clientY - restRect.top) / restRect.height;
          const dx = Math.max(-1, Math.min(1, (px - 0.5) * 2));
          const dy = Math.max(-1, Math.min(1, (py - 0.5) * 2));
          const tilt = 7.5;
          const shiftX = dx * 12;
          const shiftY = dy * 10 - 5;
          box.style.transitionDuration = '120ms';
          box.style.transform = `perspective(900px) translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 8px) rotateX(${(-dy * tilt).toFixed(2)}deg) rotateY(${(dx * tilt).toFixed(2)}deg)`;
          box.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          box.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        };
        const handleLeave = () => {
          box.style.transitionDuration = '600ms';
          box.style.transform = '';
          restRect = null;
          restoreTimer = window.setTimeout(() => {
            box.style.transitionDelay = originalDelay;
          }, 650);
        };

        box.addEventListener('mouseenter', handleEnter);
        box.addEventListener('mousemove', handleMove);
        box.addEventListener('mouseleave', handleLeave);
        cleanups.push(() => {
          window.clearTimeout(restoreTimer);
          box.removeEventListener('mouseenter', handleEnter);
          box.removeEventListener('mousemove', handleMove);
          box.removeEventListener('mouseleave', handleLeave);
        });
      });
    }

    // Flip cards
    document.querySelectorAll('.flip-card').forEach((card) => {
      const front = card.querySelector('.flip-face:not(.flip-back)');
      const back = card.querySelector('.flip-back');
      const backLink = back ? back.querySelector('a') : null;

      const setFlipped = (flipped) => {
        card.classList.toggle('is-flipped', flipped);
        // Expose only the visible face to assistive tech, and make the CTA
        // link tabbable only while the back face is showing.
        if (front) front.setAttribute('aria-hidden', flipped ? 'true' : 'false');
        if (back) back.setAttribute('aria-hidden', flipped ? 'false' : 'true');
        if (backLink) backLink.tabIndex = flipped ? 0 : -1;
      };

      const handleClick = (event) => {
        // Let links inside the flipped face navigate without toggling the card.
        if (event.target.closest('a')) return;
        setFlipped(!card.classList.contains('is-flipped'));
      };
      const handleKeyDown = (event) => {
        if (event.target !== card) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setFlipped(!card.classList.contains('is-flipped'));
        }
      };

      card.addEventListener('click', handleClick);
      card.addEventListener('keydown', handleKeyDown);
      cleanups.push(() => {
        card.removeEventListener('click', handleClick);
        card.removeEventListener('keydown', handleKeyDown);
      });
    });

    return () => {
      if (observer) observer.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}
