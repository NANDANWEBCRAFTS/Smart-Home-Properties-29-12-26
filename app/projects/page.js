import Link from 'next/link';
import ArchitectureBackdrop from '@/components/ArchitectureBackdrop';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { IMG } from '@/lib/images';
import { buildPageJsonLd } from '@/lib/schema';
import { buildPageMetadata, serializeJsonLd } from '@/lib/seo';

const TITLE = 'Our Projects — Smart Home Properties | Residential & Commercial';
const DESCRIPTION =
  'Explore residential and commercial property categories from Smart Home Properties, Chennai — independent houses, villas, residential plots, land development, office spaces, retail buildings and business complexes.';

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/projects',
  image: IMG.visionArchitecture,
  imageAlt: 'Architectural limestone colonnade in warm sunlight',
  imageWidth: 1376,
  imageHeight: 768,
});

const jsonLd = buildPageJsonLd({
  path: '/projects',
  name: TITLE,
  description: DESCRIPTION,
  type: 'CollectionPage',
  breadcrumbLabel: 'Our Projects',
});

const RESIDENTIAL_CARDS = [
  {
    image: IMG.resVilla1,
    alt: 'Modern independent house exterior',
    title: 'Modern Independent Houses',
    text: 'Constructed homes designed for family comfort, natural light, and lasting structural quality.',
    cta: 'Enquire About Residential Homes',
  },
  {
    image: IMG.resVilla2,
    alt: 'Contemporary luxury villa architecture',
    title: 'Contemporary Villas',
    text: 'Spacious multi-level residences balancing contemporary architecture with peaceful neighbourhood living.',
    cta: 'Enquire About Villas',
  },
  {
    image: IMG.resPlot3,
    alt: 'Landscaped residential plot avenue',
    title: 'Residential Plots & Land',
    text: 'Well-positioned residential land parcels for buying, selling, and custom home development.',
    cta: 'Enquire About Plots',
  },
  {
    image: IMG.introResidence,
    alt: 'Modern residential building exterior',
    title: 'Custom Land Development',
    text: 'End-to-end guidance for residential land development in Chennai.',
    cta: 'Discuss Development',
  },
];

const COMMERCIAL_CARDS = [
  {
    image: IMG.commTower1,
    alt: 'Modern commercial office tower',
    title: 'Office Spaces',
    text: 'Contemporary commercial buildings tailored for corporate offices and professional teams.',
    cta: 'Enquire Commercial',
  },
  {
    image: IMG.commRetail2,
    alt: 'Boutique commercial retail plaza',
    title: 'Retail Buildings',
    text: 'High-visibility retail storefronts and mixed-use commercial spaces in growing corridors.',
    cta: 'Enquire Retail',
  },
  {
    image: IMG.commHub3,
    alt: 'Modern corporate business complex',
    title: 'Business Complexes',
    text: 'Commercial land and multi-tenant development opportunities across Chennai.',
    cta: 'Enquire Complexes',
  },
];

function ResidentialCard({ card, index }) {
  return (
    <article
      className="project-card magnetic-box smooth-card reveal-stagger group rounded-xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant hover:border-accent flex flex-col"
      style={{ transitionDelay: `${Math.min(index * 85, 340)}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-surface-container">
        <img
          src={card.image}
          alt={card.alt}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-image-reveal ease-image-reveal"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-state-change" />
      </div>
      <div className="p-gutter-xl flex-1 flex flex-col justify-between gap-gutter-md">
        <div>
          <h3 className="font-headline text-headline-md text-light-on-surface">
            {card.title}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
            {card.text}
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center font-label text-label-lg text-light-primary hover:text-accent transition-colors duration-state-change"
        >
          <span>{card.cta}</span>
        </Link>
      </div>
    </article>
  );
}

function CommercialCard({ card, index }) {
  return (
    <article
      className="project-card magnetic-box smooth-card reveal-stagger group rounded-xl overflow-hidden bg-dark-surface-container border border-dark-outline-variant hover:border-accent flex flex-col"
      style={{ transitionDelay: `${Math.min(index * 85, 340)}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={card.image}
          alt={card.alt}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-image-reveal ease-image-reveal"
          loading="lazy"
        />
      </div>
      <div className="p-gutter-xl flex-1 flex flex-col justify-between gap-gutter-md">
        <div>
          <h3 className="font-headline text-headline-md text-dark-on-surface">{card.title}</h3>
          <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-xs">
            {card.text}
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center font-label text-label-lg text-accent hover:text-accent-highlight transition-colors duration-state-change"
        >
          <span>{card.cta}</span>
        </Link>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* Stitch renders this page on the dark palette (bg-dark-surface) so the
          translucent dark-tone footer keeps light text over a dark backdrop. */}
      <div className="relative min-h-screen flex flex-col overflow-x-hidden bg-dark-surface text-dark-on-surface">
        <ArchitectureBackdrop variant="projects" />
        <Header />

        <main className="relative z-10 flex-1">
          {/* A. Projects Hero */}
          <section className="relative min-h-[54vh] flex items-center bg-dark-surface text-dark-on-surface overflow-hidden">
            <img
              src={IMG.visionArchitecture}
              alt="Architectural limestone colonnade in warm sunlight"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/70 to-dark-surface/50" />
            <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md md:px-gutter-xl pt-28 pb-section-md flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-accent tracking-widest">
                Property Portfolio
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
                Explore Our Properties
              </h1>
              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                Discover residential and commercial property opportunities with Smart Home
                Properties.
              </p>
              <p className="font-body text-body-sm text-dark-on-surface-variant max-w-prose">
                The photography below illustrates residential and commercial property
                categories.
              </p>
            </div>
          </section>

          {/* B. Residential Properties Section */}
          <section className="py-section-lg bg-light-surface text-light-on-surface">
            <div className="reveal-section max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  RESIDENTIAL PROPERTIES
                </h2>
              </div>

              <div className="gallery-grid grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                {RESIDENTIAL_CARDS.map((card, index) => (
                  <ResidentialCard key={card.title} card={card} index={index} />
                ))}
              </div>
            </div>
          </section>

          {/* C. Commercial Properties Section */}
          <section className="py-section-lg bg-dark-surface-container-low text-dark-on-surface">
            <div className="reveal-section max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-xs border-b border-dark-outline-variant pb-gutter-md">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                  COMMERCIAL PROPERTIES
                </h2>
              </div>

              <div className="gallery-grid grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                {COMMERCIAL_CARDS.map((card, index) => (
                  <CommercialCard key={card.title} card={card} index={index} />
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer tone="dark" />
      </div>
    </>
  );
}
