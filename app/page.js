import Link from 'next/link';
import ArchitectureBackdrop from '@/components/ArchitectureBackdrop';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import SocialLinks from '@/components/SocialLinks';
import { IMG } from '@/lib/images';
import { buildPageJsonLd } from '@/lib/schema';
import { buildPageMetadata, serializeJsonLd } from '@/lib/seo';
import { SITE } from '@/lib/site';

const TITLE =
  'Home — Smart Home Properties | Chennai Real Estate & Property Development';
const DESCRIPTION =
  'Smart Home Properties offers residential and commercial property services, plots, constructed houses and land development across Chennai, Tamil Nadu.';

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/',
  image: IMG.heroVilla,
  imageAlt: 'Contemporary architectural residential villa in Chennai at golden hour',
  imageWidth: 1376,
  imageHeight: 768,
});

const jsonLd = buildPageJsonLd({
  path: '/',
  name: TITLE,
  description: DESCRIPTION,
  type: 'WebPage',
});

const PILLARS = [
  {
    icon: 'workspace_premium',
    title: 'Local Property Guidance',
    text: 'Practical real estate guidance in Chennai, helping clients evaluate locations and opportunities with confidence.',
  },
  {
    icon: 'domain',
    title: 'Residential & Commercial Solutions',
    text: 'Tailored property guidance whether you are looking for a family home, a retail storefront, or a commercial space.',
  },
  {
    icon: 'map',
    title: 'Plot Buying & Selling Assistance',
    text: 'Dedicated support for buyers and sellers navigating residential plots and land development opportunities.',
  },
  {
    icon: 'home_work',
    title: 'Constructed Property Opportunities',
    text: 'Assistance in buying and selling ready-to-move constructed houses and built commercial spaces.',
  },
  {
    icon: 'handshake',
    title: 'Customer-Focused Approach',
    text: 'Every property conversation begins by listening to your requirements, timeline, and priorities—ensuring clarity at every step.',
    wide: true,
  },
];

const SHOWCASE_CARDS = [
  {
    image: IMG.resVilla1,
    imageAlt: 'Independent contemporary residence sample',
    frontLabel: 'Residential',
    frontTitle: 'Independent Houses',
    backTitle: 'Constructed Homes',
    backText:
      'Guidance on buying and selling well-built independent residences across Chennai neighbourhoods.',
    cta: 'Explore Residential',
  },
  {
    image: IMG.resPlot3,
    imageAlt: 'Tree-lined residential plot development sample',
    frontLabel: 'Land',
    frontTitle: 'Residential Plots',
    backTitle: 'Plots & Land',
    backText: 'Assistance with buying, selling, and developing residential land parcels.',
    cta: 'Explore Residential',
  },
  {
    image: IMG.commTower1,
    imageAlt: 'Modern commercial office building sample',
    frontLabel: 'Commercial',
    frontTitle: 'Office Complexes',
    backTitle: 'Commercial Spaces',
    backText:
      'Commercial property opportunities suited for growing offices and business hubs.',
    cta: 'Explore Commercial',
  },
  {
    image: IMG.commRetail2,
    imageAlt: 'Contemporary retail plaza sample',
    frontLabel: 'Commercial',
    frontTitle: 'Retail & Mixed-Use',
    backTitle: 'Retail Developments',
    backText:
      'Accessible retail fronts and commercial development opportunities in Chennai.',
    cta: 'Explore Commercial',
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="relative min-h-screen flex flex-col overflow-x-hidden">
        <ArchitectureBackdrop variant="home" />
        <Header />

        <main className="relative z-10 flex-1">
          {/* A. Hero Section */}
          <section className="relative min-h-[88vh] flex items-center bg-dark-surface text-dark-on-surface overflow-hidden">
            <img
              src={IMG.heroVilla}
              alt="Contemporary architectural residential villa in Chennai at golden hour"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-dark-surface-container-lowest/95 via-dark-surface/80 to-dark-surface/40" />

            <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md md:px-gutter-xl pt-28 pb-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-10 flex flex-col gap-gutter-lg">
                <span className="font-label text-label-md uppercase text-accent tracking-widest">
                  Chennai Real Estate &amp; Property Development
                </span>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
                  Building Trust. Finding Homes. Shaping Tomorrow.
                </h1>
                <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                  Smart Home Properties guides homebuyers, investors, and families across
                  Chennai through residential and commercial properties, buying and selling
                  plots and constructed houses, and thoughtful land development.
                </p>
                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                  <Link
                    href="/projects"
                    className="magnetic-btn inline-flex items-center justify-center rounded-full bg-dark-primary text-dark-on-primary px-gutter-xl py-gutter-md font-label text-label-lg transition-transform duration-state-change hover:bg-accent-highlight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>Explore Our Projects</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="magnetic-btn inline-flex items-center justify-center rounded-full border border-dark-outline text-dark-on-surface px-gutter-xl py-gutter-md font-label text-label-lg transition-colors duration-state-change hover:border-accent hover:text-accent-highlight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>Contact Us</span>
                  </Link>
                </div>
              </div>

            </div>
          </section>

          {/* B. Company Introduction */}
          <section className="reveal-section py-section-lg bg-light-surface text-light-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-6">
                <div className="magnetic-box rounded-xl overflow-hidden border border-light-outline-variant">
                  <img
                    src={IMG.introResidence}
                    alt="Modern independent residential house exterior in warm daylight"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                <span className="font-label text-label-md uppercase text-light-primary tracking-widest">
                  Who We Are
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Established Real Estate Guidance Across Chennai
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Smart Home Properties is a real estate and property development company
                  based in Attanthangal, Chennai. We work closely with individuals, families,
                  and businesses to make every property
                  decision clear and dependable.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  From residential and commercial properties to buying and selling plots,
                  constructed houses, and land development, our focus remains grounded in
                  transparency, practical local insight, and attentive client service.
                </p>
                <div className="pt-gutter-sm">
                  <Link
                    href="/about"
                    className="magnetic-btn inline-flex items-center font-label text-label-lg text-light-primary hover:underline"
                  >
                    <span>Learn More About Us</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* C. Our Vision */}
          <section className="reveal-section relative py-section-lg bg-dark-surface text-dark-on-surface overflow-hidden">
            <img
              src={IMG.visionArchitecture}
              alt="Minimalist limestone architectural colonnade in golden sunlight"
              className="absolute inset-0 w-full h-full object-cover opacity-25"
              loading="lazy"
            />
            <div className="relative z-10 max-w-5xl mx-auto px-gutter-md md:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
              <span className="font-label text-label-md uppercase text-accent tracking-widest">
                Our Vision
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface text-balance">
                Thoughtful Property Decisions Built for Lasting Value
              </h2>
              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                We believe finding the right plot, constructed house, or commercial space
                should be informed, straightforward, and trustworthy. Our vision is to help
                people discover suitable properties, create enduring value through real
                estate, and contribute to responsible residential and commercial development
                across Chennai.
              </p>
            </div>
          </section>

          {/* D. Why Choose Us? */}
          <section className="reveal-section py-section-lg bg-light-surface-container-low text-light-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="max-w-2xl flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md uppercase text-light-primary tracking-widest">
                  Why Choose Us?
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Five Pillars of Dependable Property Service
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                {PILLARS.map((pillar, index) => (
                  <article
                    key={pillar.title}
                    className={`magnetic-box smooth-card reveal-stagger h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-accent/60 p-gutter-xl flex flex-col gap-gutter-md${
                      pillar.wide ? ' md:col-span-2 lg:col-span-2' : ''
                    }`}
                    style={{ transitionDelay: `${Math.min(index * 85, 340)}ms` }}
                  >
                    <span
                      className="material-symbols-outlined text-headline-md text-light-primary"
                      aria-hidden="true"
                    >
                      {pillar.icon}
                    </span>
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {pillar.title}
                    </h3>
                    <p
                      className={`font-body text-body-md text-light-on-surface-variant${
                        pillar.wide ? ' max-w-prose' : ''
                      }`}
                    >
                      {pillar.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* E. Featured Property Imagery (Grayscale-to-Colour Hover + 3D Flip) */}
          <section className="reveal-section py-section-lg bg-dark-surface text-dark-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md uppercase text-accent tracking-widest">
                    Architectural Showcase
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                    Residential &amp; Commercial Perspectives
                  </h2>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    Representative architectural imagery illustrating our residential and
                    commercial property focus. Hover the deck to align and colour the cards,
                    or tap a card for details.
                  </p>
                </div>
                <Link
                  href="/projects"
                  className="magnetic-btn inline-flex items-center font-label text-label-lg text-accent hover:text-accent-highlight"
                >
                  <span>View All Categories</span>
                </Link>
              </div>

              <div className="showcase-deck">
                {SHOWCASE_CARDS.map((card) => (
                  <div
                    key={card.frontTitle}
                    className="showcase-card flip-card perspective-1000 h-80 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    tabIndex={0}
                    role="group"
                    aria-roledescription="flip card"
                    aria-label={`${card.frontTitle} — press Enter or Space to reveal ${card.backTitle} details`}
                  >
                    <div className="flip-inner relative w-full h-full">
                      <div className="flip-face absolute inset-0 rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container group">
                        <img
                          src={card.image}
                          alt={card.imageAlt}
                          className="w-full h-full object-cover showcase-img"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest/90 via-transparent to-transparent" />
                        <div className="absolute bottom-gutter-md left-gutter-md right-gutter-md">
                          <span className="font-label text-label-sm uppercase text-accent">
                            {card.frontLabel}
                          </span>
                          <h3 className="font-headline text-headline-sm text-dark-on-surface">
                            {card.frontTitle}
                          </h3>
                        </div>
                      </div>
                      <div
                        className="flip-face flip-back absolute inset-0 rounded-lg border border-accent/60 bg-dark-surface-container p-gutter-lg flex flex-col justify-between"
                        aria-hidden="true"
                      >
                        <div>
                          <span className="font-label text-label-sm uppercase text-accent">
                            Property Type
                          </span>
                          <h3 className="font-headline text-headline-md text-dark-on-surface mt-gutter-xs">
                            {card.backTitle}
                          </h3>
                          <p className="font-body text-body-sm text-dark-on-surface-variant mt-gutter-sm">
                            {card.backText}
                          </p>
                        </div>
                        <Link
                          href="/projects"
                          className="inline-flex items-center gap-gutter-xs self-start rounded font-label text-label-md text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface-container"
                          tabIndex={-1}
                        >
                          <span>{card.cta}</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* F. Location & Google Maps Section */}
          <section className="reveal-section py-section-lg bg-light-surface text-light-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-light-primary tracking-widest">
                  Visit Our Office
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  Attanthangal, Chennai
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
                <div className="magnetic-box lg:col-span-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md uppercase text-light-primary">
                        SMART HOME PROPERTIES
                      </span>
                    </div>
                    <p className="font-body text-body-lg text-light-on-surface text-pretty">
                      {SITE.address.full}
                    </p>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {SITE.phoneDisplay}
                    </p>
                    <SocialLinks />
                  </div>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-dark-primary"
                  >
                    <span>View on Google Maps</span>
                  </a>
                </div>

                <div className="magnetic-box lg:col-span-7 relative min-h-[340px] rounded-xl overflow-hidden border border-light-outline-variant bg-dark-surface-container">
                  <iframe
                    title="Smart Home Properties Location on Google Maps"
                    src={SITE.mapsEmbedUrl}
                    className="w-full h-full min-h-[340px] border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
