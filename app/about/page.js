import ArchitectureBackdrop from '@/components/ArchitectureBackdrop';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { IMG } from '@/lib/images';
import { buildPageJsonLd } from '@/lib/schema';
import { buildPageMetadata, serializeJsonLd } from '@/lib/seo';
import { SITE } from '@/lib/site';

const TITLE = 'About Us — Smart Home Properties | Chennai Real Estate';
const DESCRIPTION =
  'Meet Smart Home Properties — a Chennai-based real estate and property development company serving residential and commercial property needs, plots, constructed houses and land development.';

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/about',
  image: IMG.aboutHero,
  imageAlt: 'Architectural travertine stone and glass facade detail',
  imageWidth: 1376,
  imageHeight: 768,
});

const jsonLd = buildPageJsonLd({
  path: '/about',
  name: TITLE,
  description: DESCRIPTION,
  type: 'AboutPage',
  breadcrumbLabel: 'About Us',
});

function InstagramIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
    </svg>
  );
}

const SOCIAL_CHANNELS = [
  {
    key: 'instagram',
    icon: <InstagramIcon />,
    iconStyle: {
      background: 'linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)',
    },
    text: '@smarthomeplannersandengineers',
  },
  {
    key: 'facebook',
    icon: <FacebookIcon />,
    iconStyle: { backgroundColor: '#1877F2' },
    text: 'Smart Home Planners Andengineers',
  },
  {
    key: 'linkedin',
    icon: <LinkedInIcon />,
    iconStyle: { backgroundColor: '#004182' },
    text: 'Smart Home Planners And Engineers',
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="relative min-h-screen flex flex-col overflow-x-hidden">
        <ArchitectureBackdrop variant="about" />
        <Header />

        <main className="relative z-10 flex-1">
          {/* A. About Hero */}
          <section className="relative min-h-[56vh] flex items-center bg-dark-surface text-dark-on-surface overflow-hidden">
            <img
              src={IMG.aboutHero}
              alt="Architectural travertine stone and glass facade detail"
              className="absolute inset-0 w-full h-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest via-dark-surface/75 to-dark-surface/50" />
            <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md md:px-gutter-xl pt-28 pb-section-md flex flex-col gap-gutter-md">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
                About Smart Home Properties
              </h1>
              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                A Chennai-based real estate and property development company dedicated to
                helping clients navigate residential, commercial, plot, and constructed
                house opportunities with clarity.
              </p>
            </div>
          </section>

          {/* B. Company Overview */}
          <section className="reveal-section py-section-lg bg-light-surface text-light-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md uppercase text-light-primary tracking-widest">
                  Company Overview
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Grounded Real Estate Expertise
                </h2>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Operating from Attanthangal, Chennai, Smart Home Properties supports every
                  residential and commercial property conversation. Our work spans buying and selling residential plots, buying and selling
                  constructed houses, commercial property opportunities, and land
                  development.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  We focus on straightforward communication, practical local knowledge, and
                  long-term value—helping individuals, families, and businesses make property
                  decisions they can stand behind.
                </p>
              </div>
            </div>
          </section>

          {/* C. Vision and Mission */}
          <section className="reveal-section py-section-lg bg-dark-surface text-dark-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl">
              <div className="max-w-4xl flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-accent">
                  OUR VISION / MISSION
                </h2>
                <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                  To be a trusted name in Chennai real estate by guiding customers through
                  residential and commercial property opportunities with clarity,
                  professionalism, and integrity. We support informed decisions about plots,
                  constructed homes, and land development, while contributing to thoughtful
                  property development that endures for generations.
                </p>
              </div>
            </div>
          </section>

          {/* D. Founder Section */}
          <section className="reveal-section py-section-lg bg-light-surface-container-low text-light-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-5">
                {/* Replace this placeholder with the founder's official portrait when available. */}
                <div className="aspect-[4/5] rounded-xl bg-light-surface-container border-2 border-dashed border-light-outline-variant flex flex-col items-center justify-center p-gutter-xl text-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-display-md text-light-outline"
                    aria-hidden="true"
                  >
                    person_outline
                  </span>
                  <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                    Founder Portrait Placeholder
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Reserved for official portrait photography
                  </span>
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <span className="font-label text-label-md uppercase text-light-primary tracking-widest">
                  Leadership
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                  [Founder]
                </h2>
                <p className="font-title text-title-md text-light-primary">
                  Founder, Smart Home Properties
                </p>
                <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                  Leading Smart Home Properties in Chennai real estate, guiding clients across
                  residential plots, constructed houses,
                  commercial spaces, and land development with personal accountability and
                  care.
                </p>
              </div>
            </div>
          </section>

          {/* E. Social Media and Contact Section */}
          <section className="reveal-section py-section-lg bg-light-surface text-light-on-surface">
            <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
              <span className="font-label text-label-md uppercase text-light-primary tracking-widest">
                Connect With Us
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Direct Contact &amp; Official Channels
              </h2>
              <a
                href={SITE.phoneHref}
                className="magnetic-btn inline-flex items-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-lg tabular-nums hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors duration-state-change"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  call
                </span>
                <span>{SITE.phoneDisplay}</span>
              </a>

              <div className="flex flex-wrap items-center justify-center gap-gutter-lg pt-gutter-sm">
                {SOCIAL_CHANNELS.map((channel) => (
                  <a
                    key={channel.key}
                    href={SITE.social[channel.key].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic-btn flex items-center gap-gutter-sm rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-sm hover:border-accent transition-transform duration-state-change"
                  >
                    <span
                      className="w-8 h-8 rounded-full text-white flex items-center justify-center shadow-sm"
                      style={channel.iconStyle}
                      aria-hidden="true"
                    >
                      {channel.icon}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface">
                      {channel.text}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
