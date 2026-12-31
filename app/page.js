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
    image: IMG.farmLands,
    imageAlt: 'Green paddy fields in a rural landscape in Karnataka, India',
    frontLabel: 'Land',
    frontTitle: 'Farm Lands',
    backTitle: 'Farm Lands',
    backText: 'Explore agricultural land opportunities for cultivation and long-term ownership.',
    cta: 'Explore Land',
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
  {
    image: IMG.resVilla2,
    imageAlt: 'Contemporary family villa surrounded by landscaped greenery',
    frontLabel: 'Residential',
    frontTitle: 'Contemporary Villas',
    backTitle: 'Contemporary Villas',
    backText:
      'Explore modern homes designed around comfortable family living and considered architecture.',
    cta: 'Explore Residential',
  },
  {
    image: IMG.commHub3,
    imageAlt: 'Modern commercial hub with contemporary glass architecture',
    frontLabel: 'Commercial',
    frontTitle: 'Business Hubs',
    backTitle: 'Business Hubs',
    backText:
      'Discover commercial spaces suited to growing teams, services, and business communities.',
    cta: 'Explore Commercial',
  },
  {
    image: IMG.aboutHero,
    imageAlt: 'Modern residential architecture framed by landscaped greenery',
    frontLabel: 'Residential',
    frontTitle: 'Landscaped Residences',
    backTitle: 'Landscaped Residences',
    backText:
      'Consider homes that pair contemporary architecture with welcoming outdoor spaces.',
    cta: 'Explore Residential',
  },
  {
    image: IMG.visionArchitecture,
    imageAlt: 'Contemporary architectural concept with a sculpted modern facade',
    frontLabel: 'Architecture',
    frontTitle: 'Modern Design',
    backTitle: 'Modern Design',
    backText:
      'Explore architectural ideas focused on practical spaces and a distinctive modern character.',
    cta: 'Explore Projects',
  },
  {
    image: IMG.introResidence,
    imageAlt: 'Independent residential home with a contemporary exterior',
    frontLabel: 'Residential',
    frontTitle: 'Independent Homes',
    backTitle: 'Independent Homes',
    backText:
      'Find residential opportunities with the privacy and flexibility of independent living.',
    cta: 'Explore Residential',
  },
  {
    image: IMG.contactStudio,
    imageAlt: 'Bright contemporary interior with professional workspace details',
    frontLabel: 'Commercial',
    frontTitle: 'Workspaces',
    backTitle: 'Commercial Workspaces',
    backText:
      'Browse workspace opportunities designed for focused work and growing businesses.',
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
            <div className="hero-image-rotator" aria-hidden="true">
              <img
                src={IMG.heroVilla}
                alt=""
                className="hero-image hero-image-1"
                fetchPriority="high"
              />
              <img
                src={IMG.resVilla2}
                alt=""
                className="hero-image hero-image-2"
                loading="lazy"
              />
              <img
                src={IMG.commHub3}
                alt=""
                className="hero-image hero-image-3"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-dark-surface-container-lowest/95 via-dark-surface/80 to-dark-surface/40" />

            <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md md:px-gutter-xl pt-28 pb-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-10 flex flex-col gap-gutter-lg">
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
                  based in Red Hills and Kolathur, Chennai. We work closely with individuals, families,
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

              <ul className="grid grid-cols-1 gap-x-section-sm md:grid-cols-2">
                {PILLARS.map((pillar) => (
                  <li
                    key={pillar.title}
                    className={`flex items-start gap-gutter-md border-b border-light-outline-variant/50 py-gutter-lg${pillar.wide ? ' md:col-span-2' : ''}`}
                  >
                    <span className="material-symbols-outlined mt-1 text-title-lg text-light-primary" aria-hidden="true">
                      {pillar.icon}
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-lg text-light-on-surface">{pillar.title}</h3>
                      <p className="max-w-prose font-body text-body-md text-light-on-surface-variant">{pillar.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* E. Featured Property Imagery (Grayscale-to-Colour Hover + 3D Flip) */}
          <section className="reveal-section py-section-lg bg-dark-surface text-dark-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                    Residential, Commercial &amp; Farm Land
                  </h2>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    Browse representative residential, commercial, and agricultural land
                    imagery. Move across the deck to browse, or tap a card for details.
                  </p>
                </div>
                <Link
                  href="/projects"
                  className="magnetic-btn inline-flex items-center font-label text-label-lg text-accent hover:text-accent-highlight"
                >
                  <span>Explore Projects</span>
                </Link>
              </div>

              <div className="showcase-deck">
                {[0, 1, 2].flatMap((copyIndex) => SHOWCASE_CARDS.map((card, cardIndex) => (
                  <div
                    key={`${copyIndex}-${card.frontTitle}`}
                    className="showcase-card flip-card perspective-1000 h-80 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    tabIndex={copyIndex === 1 ? 0 : -1}
                    role="group"
                    aria-roledescription="flip card"
                    aria-label={`${card.frontTitle} — press Enter or Space to reveal ${card.backTitle} details`}
                    aria-hidden={copyIndex !== 1}
                    data-loop-copy={copyIndex}
                    data-loop-index={cardIndex + 1}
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
                )))}
              </div>
            </div>
          </section>

          {/* F. Location & Google Maps Section */}
          <section className="reveal-section py-section-lg bg-light-surface text-light-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-light-primary tracking-widest">
                  Visit Our Offices
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  Red Hills &amp; Kolathur, Chennai
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
                <div className="magnetic-box lg:col-span-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-md">
                    <span className="font-label text-label-md uppercase text-light-primary">
                      SMART HOME PROPERTIES
                    </span>
                    {SITE.offices.map((office) => (
                      <div key={office.name} className="flex flex-col gap-gutter-xs">
                        <h3 className="font-label text-label-md text-light-on-surface">
                          {office.name}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface text-pretty">
                          {office.address.full}
                        </p>
                      </div>
                    ))}
                    <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {SITE.phoneDisplay}
                    </p>
                    <SocialLinks />
                  </div>
                </div>

                <div className="magnetic-box lg:col-span-7 relative min-h-[340px] rounded-xl overflow-hidden border border-light-outline-variant bg-dark-surface-container">
                  <iframe
                    title={`${SITE.primaryOffice.name} map`}
                    src={SITE.primaryOffice.mapsEmbedUrl}
                    className="w-full h-full min-h-[340px] border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <a
                    href={SITE.primaryOffice.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute left-gutter-sm top-gutter-sm z-10 rounded-md bg-light-surface-container-lowest px-gutter-sm py-gutter-xs font-label text-label-sm text-light-primary shadow-md hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    View on Google Maps
                  </a>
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
