import Link from 'next/link';
import ArchitectureBackdrop from '@/components/ArchitectureBackdrop';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export const metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <ArchitectureBackdrop variant="home" />
      <Header />

      <main className="relative z-10 flex-1 flex items-center justify-center bg-dark-surface text-dark-on-surface px-gutter-md pt-28 pb-section-lg">
        <div className="max-w-2xl w-full text-center flex flex-col items-center gap-gutter-md">
          <span className="font-label text-label-md uppercase text-accent tracking-widest">
            404 — Page Not Found
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
            This address doesn&apos;t lead to a property we know.
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            The page you are looking for may have moved. Explore our residential and
            commercial property categories, or contact our team in Red Hills or Kolathur, Chennai.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <Link
              href="/"
              className="magnetic-btn inline-flex items-center justify-center rounded-full bg-dark-primary text-dark-on-primary px-gutter-xl py-gutter-md font-label text-label-lg transition-transform duration-state-change hover:bg-accent-highlight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Back to Home</span>
            </Link>
            <Link
              href="/projects"
              className="magnetic-btn inline-flex items-center justify-center rounded-full border border-dark-outline text-dark-on-surface px-gutter-xl py-gutter-md font-label text-label-lg transition-colors duration-state-change hover:border-accent hover:text-accent-highlight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>View Our Projects</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
