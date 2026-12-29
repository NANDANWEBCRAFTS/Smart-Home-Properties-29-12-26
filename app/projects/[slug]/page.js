import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArchitectureBackdrop from '@/components/ArchitectureBackdrop';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import {
  PROJECTS,
  PROJECT_DETAIL_FIELDS,
  PROJECT_DETAIL_PLACEHOLDERS,
  findProject,
} from '@/lib/projects';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return { title: 'Project Details | Smart Home Properties' };
  return {
    title: `${project.title} | Smart Home Properties`,
    description: project.description || project.text,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();
  const details = { ...PROJECT_DETAIL_PLACEHOLDERS, ...project.details };
  const description = project.description || project.text;

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-dark-surface text-dark-on-surface">
      <ArchitectureBackdrop variant="projects" />
      <Header />
      <main className="relative z-10 flex-1">
        <section className="relative flex min-h-[42vh] items-end overflow-hidden bg-dark-surface pb-section-md pt-28 text-dark-on-surface">
          <img src={project.image} alt={project.alt} className="absolute inset-0 h-full w-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/90 via-dark-surface/55 to-dark-surface/30" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-gutter-md md:px-gutter-xl">
            <p className="font-label text-label-md uppercase tracking-widest text-accent">{project.category} project · {project.status[0].toUpperCase() + project.status.slice(1)}</p>
            <h1 className="mt-gutter-sm font-display text-display-lg-mobile text-dark-on-surface md:text-display-lg">{project.title}</h1>
            <p className="mt-gutter-sm max-w-prose font-body text-body-lg text-dark-on-surface-variant">{description}</p>
          </div>
        </section>

        <section className="bg-light-surface py-section-lg text-light-on-surface">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-gutter-xl px-gutter-md md:px-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-md lg:col-span-7">
              <span className="font-label text-label-md uppercase tracking-widest text-light-primary">Project overview</span>
              <h2 className="font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">Details for {project.title}</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">{description}</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">Project status and specifications are sample placeholders and should be updated with confirmed information.</p>
              <Link href={`/contact?property=${encodeURIComponent(project.title)}`} className="mt-gutter-sm inline-flex self-start rounded-full bg-light-primary px-gutter-xl py-gutter-md font-label text-label-md text-light-on-primary transition-colors hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                Enquire about this project
              </Link>
            </div>
            <dl className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:col-span-5">
              {[
                ['Status', project.status[0].toUpperCase() + project.status.slice(1)],
                ['Total units', project.totalUnits],
                ['Saleable area', project.saleableArea],
                ['Floors', project.floors],
                ['Location', project.location],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-light-outline-variant/60 pb-gutter-md">
                  <dt className="font-label text-label-sm uppercase tracking-wider text-light-primary">{label}</dt>
                  <dd className="mt-gutter-xs font-body text-body-md text-light-on-surface">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mx-auto mt-section-lg max-w-7xl px-gutter-md md:px-gutter-xl">
            <div className="mb-gutter-xl max-w-3xl">
              <span className="font-label text-label-md uppercase tracking-widest text-light-primary">Detailed information</span>
              <h2 className="mt-gutter-sm font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">Everything to know about this project</h2>
              <p className="mt-gutter-xs font-body text-body-sm text-light-on-surface-variant">These are sample fields. Project-specific values can be supplied by the backend when available.</p>
            </div>
            <dl className="grid grid-cols-1 gap-x-section-sm gap-y-gutter-xl md:grid-cols-2">
              {PROJECT_DETAIL_FIELDS.map((field) => (
                <div key={field.key} className="border-b border-light-outline-variant/60 pb-gutter-lg">
                  <dt className="font-headline text-headline-sm text-light-on-surface">{field.label}</dt>
                  <dd className="mt-gutter-sm font-body text-body-md leading-relaxed text-light-on-surface-variant">{details[field.key]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mx-auto mt-section-md max-w-7xl px-gutter-md md:px-gutter-xl">
            <Link href="/projects" className="font-label text-label-md text-light-primary hover:underline">← Back to all projects</Link>
          </div>
        </section>
      </main>
      <Footer tone="dark" />
    </div>
  );
}
