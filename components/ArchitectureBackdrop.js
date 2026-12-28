/**
 * "Live Wallpaper" — fixed, non-interactive 2D architectural house and
 * floor-plan line drawings that animate slowly behind the page content.
 * Each page uses a slightly different arrangement, as in the Stitch design.
 */

const DIAGRAMS = {
  home: [
    {
      position: 'absolute -right-20 top-20 w-[520px] h-[520px] text-accent opacity-90',
      lineClass: 'arch-line',
      d: 'M40 340 L40 160 L200 60 L360 160 L360 340 Z M100 340 L100 220 L170 220 L170 340 M220 200 L310 200 L310 280 L220 280 Z M20 340 L380 340 M70 160 L330 160 M265 200 L265 280 M220 240 L310 240',
    },
    {
      position: 'absolute -left-16 bottom-20 w-[460px] h-[460px] text-accent opacity-90',
      lineClass: 'arch-line arch-line-delay-1',
      d: 'M60 80 L340 80 L340 320 L60 320 Z M60 180 L220 180 M220 80 L220 320 M140 180 L140 320 M220 220 L340 220 M95 80 L95 140 M265 130 L315 130 L315 185 L265 185 Z M140 220 A35 35 0 0 1 175 255',
    },
    {
      position: 'hidden md:block absolute right-12 bottom-12 w-[380px] h-[380px] text-accent opacity-90',
      lineClass: 'arch-line arch-line-delay-2',
      d: 'M50 330 L350 330 M75 330 L75 190 L235 190 L235 330 M185 190 L185 100 L325 100 L325 330 M105 235 L165 235 L165 295 L105 295 Z M215 135 L295 135 L295 185 L215 185 Z M255 235 L300 235 L300 330 L255 330',
    },
  ],
  about: [
    {
      position: 'absolute -right-20 top-24 w-[500px] h-[500px] text-accent opacity-90',
      lineClass: 'arch-line',
      d: 'M60 340 L60 120 L200 50 L340 120 L340 340 Z M130 340 L130 210 L200 210 L200 340 M240 160 L300 160 L300 230 L240 230 Z M30 340 L370 340 M270 160 L270 230 M240 195 L300 195',
    },
    {
      position: 'absolute -left-16 bottom-20 w-[440px] h-[440px] text-accent opacity-90',
      lineClass: 'arch-line arch-line-delay-1',
      d: 'M60 80 L340 80 L340 320 L60 320 Z M60 180 L220 180 M220 80 L220 320 M140 180 L140 320 M220 220 L340 220 M95 80 L95 140 M140 220 A35 35 0 0 1 175 255',
    },
    {
      position: 'hidden md:block absolute right-12 bottom-12 w-[380px] h-[380px] text-accent opacity-90',
      lineClass: 'arch-line arch-line-delay-2',
      d: 'M50 330 L350 330 M75 330 L75 190 L235 190 L235 330 M185 190 L185 100 L325 100 L325 330 M105 235 L165 235 L165 295 L105 295 Z M215 135 L295 135 L295 185 L215 185 Z',
    },
  ],
  projects: [
    {
      position: 'absolute -left-20 top-28 w-[500px] h-[500px] text-accent opacity-90',
      lineClass: 'arch-line',
      d: 'M40 320 L360 320 M80 320 L80 120 L180 120 L180 320 M180 180 L320 180 L320 320 M110 160 L150 160 L150 220 L110 220 Z M220 215 L285 215 L285 275 L220 275 Z',
    },
    {
      position: 'absolute -right-20 top-36 w-[480px] h-[480px] text-accent opacity-90',
      lineClass: 'arch-line arch-line-delay-1',
      d: 'M40 340 L40 160 L200 60 L360 160 L360 340 Z M100 340 L100 220 L170 220 L170 340 M220 200 L310 200 L310 280 L220 280 Z M20 340 L380 340 M265 200 L265 280',
    },
    {
      position: 'hidden md:block absolute right-12 bottom-12 w-[400px] h-[400px] text-accent opacity-90',
      lineClass: 'arch-line arch-line-delay-2',
      d: 'M60 80 L340 80 L340 320 L60 320 Z M60 180 L220 180 M220 80 L220 320 M140 180 L140 320 M220 220 L340 220 M95 80 L95 140 M140 220 A35 35 0 0 1 175 255',
    },
  ],
  contact: [
    {
      position: 'absolute -right-20 bottom-16 w-[460px] h-[460px] text-accent opacity-90',
      lineClass: 'arch-line',
      d: 'M50 320 L50 140 L200 60 L350 140 L350 320 Z M120 320 L120 200 L280 200 L280 320 M20 320 L380 320 M200 200 L200 320',
    },
    {
      position: 'absolute -left-16 top-28 w-[440px] h-[440px] text-accent opacity-90',
      lineClass: 'arch-line arch-line-delay-1',
      d: 'M60 80 L340 80 L340 320 L60 320 Z M60 180 L220 180 M220 80 L220 320 M140 180 L140 320 M220 220 L340 220 M95 80 L95 140 M140 220 A35 35 0 0 1 175 255',
    },
    {
      position: 'hidden md:block absolute right-16 top-28 w-[360px] h-[360px] text-accent opacity-90',
      lineClass: 'arch-line arch-line-delay-2',
      d: 'M50 330 L350 330 M75 330 L75 190 L235 190 L235 330 M185 190 L185 100 L325 100 L325 330 M105 235 L165 235 L165 295 L105 295 Z M215 135 L295 135 L295 185 L215 185 Z',
    },
  ],
};

export default function ArchitectureBackdrop({ variant = 'home' }) {
  const diagrams = DIAGRAMS[variant] ?? DIAGRAMS.home;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {diagrams.map((diagram, index) => (
        <svg
          key={`${variant}-${index}`}
          className={diagram.position}
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            className={diagram.lineClass}
            d={diagram.d}
            stroke="currentColor"
            strokeWidth="1.25"
          />
        </svg>
      ))}
    </div>
  );
}
