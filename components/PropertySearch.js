'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PROJECT_STATUSES } from '@/lib/projects';

const fieldClass =
  'w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-accent/40';

export function PropertySearchForm({ compact = false }) {
  return (
    <form
      action="/projects"
      method="get"
      className={`property-search relative z-10 grid grid-cols-1 gap-gutter-md rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-lg sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto] ${compact ? 'mt-gutter-lg' : ''}`}
      aria-label="Search projects"
    >
      <label className="flex flex-col gap-gutter-xs font-label text-label-sm text-light-on-surface">
        Location
        <input className={fieldClass} type="search" name="location" placeholder="City or neighbourhood" />
      </label>
      <label className="flex flex-col gap-gutter-xs font-label text-label-sm text-light-on-surface">
        Property
        <select className={fieldClass} name="property" defaultValue="">
          <option value="">All property types</option>
          <option value="residential">Residential</option>
          <option value="commercial">Commercial</option>
          <option value="land">Plots &amp; land</option>
        </select>
      </label>
      <label className="flex flex-col gap-gutter-xs font-label text-label-sm text-light-on-surface">
        Status
        <select className={fieldClass} name="status" defaultValue="all">
          {PROJECT_STATUSES.map((status) => (
            <option key={status.value} value={status.value}>{status.label}</option>
          ))}
        </select>
      </label>
      <button
        className="self-end rounded-full bg-light-primary px-gutter-xl py-gutter-sm font-label text-label-md text-light-on-primary transition-colors hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        type="submit"
      >
        Search
      </button>
    </form>
  );
}

export function ProjectExplorer({ projects }) {
  const [filters, setFilters] = useState({ location: '', property: '', status: 'all' });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setFilters({
      location: params.get('location') || '',
      property: params.get('property') || '',
      status: params.get('status') || 'all',
    });
  }, []);

  const updateFilter = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };
  const normalizedLocation = filters.location.trim().toLowerCase();
  const filteredProjects = projects.filter((project) => {
    const searchable = `${project.title} ${project.text} ${project.location} ${project.category} Chennai Tamil Nadu`.toLowerCase();
    const landCategory = /plot|land|development/i.test(`${project.title} ${project.text}`);
    const propertyMatches =
      !filters.property ||
      (filters.property === 'land' ? landCategory : project.category.toLowerCase() === filters.property);
    return (
      (!normalizedLocation || searchable.includes(normalizedLocation)) &&
      propertyMatches &&
      (filters.status === 'all' || project.status === filters.status)
    );
  });

  return (
    <section className="py-section-lg bg-light-surface text-light-on-surface">
      <div className="reveal-section max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Find a Project
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Search by location, property type, or project status.
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Sample project statuses and details are placeholders pending verified information.
          </p>
        </div>
        <form action="/projects" method="get" className="property-search relative z-10 grid grid-cols-1 gap-gutter-md rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-lg sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto]" aria-label="Filter projects">
          <label className="flex flex-col gap-gutter-xs font-label text-label-sm text-light-on-surface">Location
            <input className={fieldClass} type="search" name="location" value={filters.location} onChange={updateFilter} placeholder="City or neighbourhood" />
          </label>
          <label className="flex flex-col gap-gutter-xs font-label text-label-sm text-light-on-surface">Property
            <select className={fieldClass} name="property" value={filters.property} onChange={updateFilter}>
              <option value="">All property types</option><option value="residential">Residential</option><option value="commercial">Commercial</option><option value="land">Plots &amp; land</option>
            </select>
          </label>
          <label className="flex flex-col gap-gutter-xs font-label text-label-sm text-light-on-surface">Status
            <select className={fieldClass} name="status" value={filters.status} onChange={updateFilter}>
              {PROJECT_STATUSES.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}
            </select>
          </label>
          <button className="self-end rounded-full bg-light-primary px-gutter-xl py-gutter-sm font-label text-label-md text-light-on-primary transition-colors hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" type="submit">Search</button>
        </form>
        <p className="font-label text-label-md text-light-on-surface-variant" aria-live="polite">
          {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} found
        </p>
        {filteredProjects.length ? (
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article key={project.slug} className="project-card magnetic-box smooth-card overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest">
                <Link href={`/projects/${project.slug}`} className="group flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  <div className="relative aspect-[4/3] overflow-hidden bg-dark-surface-container">
                    <img src={project.image} alt={project.alt} className="h-full w-full object-cover transition-transform duration-image-reveal ease-image-reveal group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="flex flex-1 flex-col gap-gutter-md p-gutter-xl">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">{project.category}</span>
                      <span className="rounded-full border border-light-outline-variant px-gutter-sm py-1 font-label text-label-sm text-light-on-surface">{project.status[0].toUpperCase() + project.status.slice(1)}</span>
                    </div>
                    <div>
                      <h3 className="font-headline text-headline-md text-light-on-surface">{project.title}</h3>
                      <p className="mt-gutter-xs font-body text-body-md text-light-on-surface-variant">{project.text}</p>
                    </div>
                    <dl className="grid grid-cols-2 gap-x-gutter-md gap-y-gutter-sm border-t border-light-outline-variant/50 pt-gutter-md font-body text-body-sm">
                      <div><dt className="text-light-on-surface-variant">Total units</dt><dd className="text-light-on-surface">{project.totalUnits}</dd></div>
                      <div><dt className="text-light-on-surface-variant">Saleable area</dt><dd className="text-light-on-surface">{project.saleableArea}</dd></div>
                      <div><dt className="text-light-on-surface-variant">Floors</dt><dd className="text-light-on-surface">{project.floors}</dd></div>
                      <div><dt className="text-light-on-surface-variant">Location</dt><dd className="text-light-on-surface">{project.location}</dd></div>
                    </dl>
                    <span className="mt-auto inline-flex items-center font-label text-label-lg text-light-primary transition-colors group-hover:text-accent">View project details →</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-gutter-xl text-center font-body text-body-md text-light-on-surface-variant">No projects match those filters. Try another status, location, or property type.</p>
        )}
      </div>
    </section>
  );
}
