'use client';

import { useEffect, useRef, useState } from 'react';

function CountUpValue({ value, suffix = '' }) {
  const nodeRef = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return undefined;
    if (!('IntersectionObserver' in window)) {
      setCount(value);
      return undefined;
    }

    let frameId;
    const startCounting = () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        setCount(value);
        return;
      }

      const startedAt = performance.now();
      const duration = 1300;
      const tick = (now) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - (1 - progress) ** 3;
        setCount(Math.round(value * eased));
        if (progress < 1) frameId = window.requestAnimationFrame(tick);
      };
      frameId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCounting();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [value]);

  return <span ref={nodeRef} aria-label={`${value}${suffix}`}>{count}{suffix}</span>;
}

export default function CountUpStats({ stats }) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="grid grid-cols-[minmax(6.5rem,0.45fr)_1fr] items-center gap-gutter-lg border-b border-light-outline-variant/50 pb-gutter-lg last:border-b-0 last:pb-0 md:grid-cols-[minmax(12rem,0.55fr)_1fr] md:gap-gutter-xl"
        >
          <p className="font-display text-[clamp(3rem,7vw,6.25rem)] leading-none tracking-tight text-light-primary tabular-nums">
            <CountUpValue value={stat.value} suffix={stat.suffix} />
          </p>
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface">{stat.label}</h3>
            {stat.detail ? <p className="max-w-prose font-body text-body-md text-light-on-surface-variant">{stat.detail}</p> : null}
          </div>
        </article>
      ))}
    </div>
  );
}
