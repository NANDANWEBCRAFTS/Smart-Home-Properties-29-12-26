import ArchitectureBackdrop from '@/components/ArchitectureBackdrop';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import CountUpStats from '@/components/CountUpStats';
import ReviewsMarquee from '@/components/ReviewsMarquee';
import SocialLinks from '@/components/SocialLinks';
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

          {/* C. Track record */}
          <section className="reveal-section py-section-lg bg-light-surface-container-low text-light-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="max-w-3xl flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md uppercase text-light-primary tracking-widest">
                  Our Experience
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Experience Built Around People and Property
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  For more than a decade, our Chennai team has helped people navigate
                  residential and commercial property decisions, from plots and constructed
                  homes to land development.
                </p>
              </div>
              <CountUpStats
                stats={[
                  {
                    value: 10,
                    suffix: '+',
                    label: 'Years of experience',
                    detail: 'A decade of helping people navigate property decisions across Chennai.',
                  },
                  {
                    value: 150,
                    suffix: '+',
                    label: 'Projects completed',
                    detail: 'Residential, commercial, and land development work delivered for clients.',
                  },
                  {
                    value: 100,
                    suffix: '+',
                    label: 'Clients served',
                    detail: 'Individuals, families, and businesses supported through property decisions.',
                  },
                ]}
              />
            </div>
          </section>

          {/* D. Client feedback */}
          <section className="reveal-section py-section-lg bg-light-surface text-light-on-surface">
            <div className="flex flex-col gap-gutter-lg">
              <div className="max-w-7xl mx-auto w-full px-gutter-md md:px-gutter-xl">
                <span className="font-label text-label-md uppercase tracking-widest text-light-primary">
                  Client Testimonials
                </span>
                <h2 className="mt-gutter-sm font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  Conversations That Build Trust
                </h2>
                <p className="mt-gutter-xs font-body text-body-sm text-light-on-surface-variant">
                  Review cards are placeholders for approved customer feedback.
                </p>
              </div>
              <ReviewsMarquee />
            </div>
          </section>

          {/* E. Vision and Mission */}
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

          {/* F. Social Media and Contact Section */}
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

              <SocialLinks className="flex-wrap justify-center gap-gutter-md pt-gutter-sm" />
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
