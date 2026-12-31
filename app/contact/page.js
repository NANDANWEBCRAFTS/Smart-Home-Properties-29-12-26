import ArchitectureBackdrop from '@/components/ArchitectureBackdrop';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import SocialLinks from '@/components/SocialLinks';
import { IMG } from '@/lib/images';
import { buildPageJsonLd } from '@/lib/schema';
import { buildPageMetadata, serializeJsonLd } from '@/lib/seo';
import { SITE } from '@/lib/site';

const TITLE = 'Contact Us — Smart Home Properties | Chennai Real Estate';
const DESCRIPTION =
  'Contact Smart Home Properties at our Red Hills and Kolathur offices in Chennai to enquire about residential plots, constructed houses, commercial properties and land development.';

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/contact',
  image: IMG.contactStudio,
  imageAlt: 'Smart Home Properties architectural consultation studio',
  imageWidth: 1200,
  imageHeight: 896,
});

const jsonLd = buildPageJsonLd({
  path: '/contact',
  name: TITLE,
  description: DESCRIPTION,
  type: 'ContactPage',
  breadcrumbLabel: 'Contact Us',
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="relative min-h-screen flex flex-col overflow-x-hidden">
        <ArchitectureBackdrop variant="contact" />
        <Header />

        <main className="relative z-10 flex-1">
          {/* A. Contact Hero */}
          <section className="pt-28 pb-section-md bg-dark-surface text-dark-on-surface border-b border-dark-outline-variant">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-md">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
                Let&apos;s Find the Right Property for You.
              </h1>
              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                Whether you are exploring residential plots, constructed houses, or
                commercial properties in Chennai, reach out to Smart Home Properties to
                start a conversation.
              </p>
            </div>
          </section>

          {/* B. Interactive Map and Enquiry Form */}
          <section className="reveal-section py-section-lg bg-light-surface text-light-on-surface">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
                <div className="relative min-h-[320px] overflow-hidden rounded-xl border border-light-outline-variant bg-dark-surface-container">
                  <iframe
                    title={`${SITE.primaryOffice.name} map`}
                    src={SITE.primaryOffice.mapsEmbedUrl}
                    className="absolute inset-0 h-full w-full border-0"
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
                <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-headline text-headline-sm text-light-on-surface">
                    Our Offices
                  </h2>
                  {SITE.offices.map((office) => (
                    <div key={office.name} className="flex flex-col gap-gutter-xs">
                      <h3 className="font-label text-label-md text-light-on-surface">
                        {office.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {office.address.full}
                      </p>
                    </div>
                  ))}
                </div>
                <SocialLinks />
              </div>

              <div className="lg:col-span-7 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl">
                <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-xs">
                  Send an Enquiry
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mb-gutter-lg">
                  Share your property requirements below. All fields marked are validated
                  before submission.
                </p>

                <ContactForm />
              </div>
            </div>
          </section>

          {/* D. Contact Closing Section */}
          <section className="reveal-section py-section-md bg-dark-surface text-dark-on-surface text-center">
            <div className="max-w-3xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col items-center gap-gutter-md">
              <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface">
                Your Next Property Decision Starts Here.
              </h2>
              <a
                href={SITE.phoneHref}
                className="magnetic-btn inline-flex items-center gap-gutter-sm rounded-full bg-dark-primary text-dark-on-primary px-gutter-xl py-gutter-md font-label text-label-lg tabular-nums hover:bg-accent-highlight transition-colors duration-state-change"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  call
                </span>
                <span>Call {SITE.phoneDisplay}</span>
              </a>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
