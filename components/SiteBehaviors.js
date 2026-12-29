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

    // A single soft dot tracks the mouse pointer without leaving a trail.
    const cursorDot = document.querySelector('.cursor-dot');
    if (cursorDot && finePointer && !prefersReduced) {
      const handlePointerMove = (event) => {
        cursorDot.style.left = `${event.clientX}px`;
        cursorDot.style.top = `${event.clientY}px`;
        cursorDot.classList.add('is-active');
      };
      const hideCursorDot = () => cursorDot.classList.remove('is-active');

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', hideCursorDot);
      cleanups.push(() => {
        window.removeEventListener('pointermove', handlePointerMove);
        document.documentElement.removeEventListener('pointerleave', hideCursorDot);
        cursorDot.classList.remove('is-active');
      });
    }

    // Scroll the showcase deck while the pointer rests near either edge.
    const showcaseDeck = document.querySelector('.showcase-deck');
    if (showcaseDeck) {
      const showcaseCards = Array.from(showcaseDeck.querySelectorAll('.showcase-card'));
      const cardsPerCopy = showcaseCards.length / 3;
      let loopWidth = showcaseCards[cardsPerCopy]?.offsetLeft - showcaseCards[0]?.offsetLeft;
      if (loopWidth > 0) showcaseDeck.scrollLeft = loopWidth;

      let edgeFrame = null;
      const updateShowcaseEdges = () => {
        edgeFrame = null;
        const bounds = showcaseDeck.getBoundingClientRect();
        if (!bounds.width) return;
        const curveDepth = parseFloat(
          window.getComputedStyle(showcaseDeck).getPropertyValue('--curve-depth'),
        ) || 0;
        showcaseCards.forEach((card) => {
          const cardBounds = card.getBoundingClientRect();
          const center = cardBounds.left + cardBounds.width / 2;
          const across = Math.max(-1, Math.min(1, ((center - bounds.left) / bounds.width - 0.5) * 2));
          const curveY = curveDepth * (1 - Math.sqrt(Math.max(0, 1 - across * across)));
          const curveRotation = (Math.asin(across) / (Math.PI / 2)) * 13;
          const fadeDistance = cardBounds.width * 1.15;
          const edgeDistance = Math.min(center - bounds.left, bounds.right - center);
          const visibility = Math.max(0, Math.min(1, edgeDistance / fadeDistance));
          card.style.setProperty('--curve-y', `${curveY.toFixed(1)}px`);
          card.style.setProperty('--curve-rotation', `${curveRotation.toFixed(2)}deg`);
          card.style.setProperty('--edge-opacity', visibility.toFixed(3));
        });
      };
      const handleDeckScroll = () => {
        if (loopWidth > 0) {
          while (showcaseDeck.scrollLeft < loopWidth * 0.5) {
            showcaseDeck.scrollLeft += loopWidth;
          }
          while (showcaseDeck.scrollLeft > loopWidth * 1.5) {
            showcaseDeck.scrollLeft -= loopWidth;
          }
        }
        if (edgeFrame === null) edgeFrame = window.requestAnimationFrame(updateShowcaseEdges);
      };
      const handleDeckResize = () => {
        loopWidth = showcaseCards[cardsPerCopy]?.offsetLeft - showcaseCards[0]?.offsetLeft;
        if (loopWidth > 0) showcaseDeck.scrollLeft = loopWidth;
        handleDeckScroll();
      };
      updateShowcaseEdges();
      showcaseDeck.addEventListener('scroll', handleDeckScroll, { passive: true });
      window.addEventListener('resize', handleDeckResize);
      cleanups.push(() => {
        if (edgeFrame !== null) window.cancelAnimationFrame(edgeFrame);
        showcaseDeck.removeEventListener('scroll', handleDeckScroll);
        window.removeEventListener('resize', handleDeckResize);
      });

      let pointerX = null;
      let frame = null;
      const steerDeck = () => {
        if (pointerX === null) {
          frame = null;
          return;
        }
        const bounds = showcaseDeck.getBoundingClientRect();
        const position = (pointerX - bounds.left) / bounds.width;
        let distance = 0;
        if (position < 0.3) distance = -(1.5 + ((0.3 - position) / 0.3) * 0.95);
        if (position > 0.7) distance = 1.5 + ((position - 0.7) / 0.3) * 0.95;

        if (!distance) {
          frame = null;
          return;
        }
        const previousScroll = showcaseDeck.scrollLeft;
        showcaseDeck.scrollLeft += distance;
        if (showcaseDeck.scrollLeft === previousScroll) {
          frame = null;
          return;
        }
        frame = window.requestAnimationFrame(steerDeck);
      };
      const handleDeckMove = (event) => {
        pointerX = event.clientX;
        if (frame === null) frame = window.requestAnimationFrame(steerDeck);
      };
      const handleDeckLeave = () => {
        pointerX = null;
      };

      showcaseDeck.addEventListener('mousemove', handleDeckMove);
      showcaseDeck.addEventListener('mouseleave', handleDeckLeave);
      cleanups.push(() => {
        pointerX = null;
        if (frame !== null) window.cancelAnimationFrame(frame);
        showcaseDeck.removeEventListener('mousemove', handleDeckMove);
        showcaseDeck.removeEventListener('mouseleave', handleDeckLeave);
      });
    }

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
      const setFlipped = (flipped) => {
        const loopIndex = card.dataset.loopIndex;
        const relatedCards = loopIndex
          ? document.querySelectorAll(`.showcase-card[data-loop-index="${loopIndex}"]`)
          : [card];
        relatedCards.forEach((relatedCard) => {
          relatedCard.classList.toggle('is-flipped', flipped);
          const front = relatedCard.querySelector('.flip-face:not(.flip-back)');
          const back = relatedCard.querySelector('.flip-back');
          const backLink = back?.querySelector('a');
          if (front) front.setAttribute('aria-hidden', flipped ? 'true' : 'false');
          if (back) back.setAttribute('aria-hidden', flipped ? 'false' : 'true');
          if (backLink) {
            backLink.tabIndex = flipped && relatedCard.dataset.loopCopy === '1' ? 0 : -1;
          }
        });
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
