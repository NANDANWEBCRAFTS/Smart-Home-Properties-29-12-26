import ArchitectureBackdrop from '@/components/ArchitectureBackdrop';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { IMG } from '@/lib/images';
import { ProjectExplorer } from '@/components/PropertySearch';
import { PROJECTS } from '@/lib/projects';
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

          {/* B. Searchable property categories */}
          <ProjectExplorer projects={PROJECTS} />
        </main>

        <Footer tone="dark" />
      </div>
    </>
  );
}
