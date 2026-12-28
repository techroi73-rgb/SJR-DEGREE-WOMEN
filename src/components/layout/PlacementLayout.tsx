import { useEffect, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { instituteName } from '@/data/institute';
import { placementPages, type PlacementPageKey } from '@/data/navigation/placementsMenuData';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SectionPageLayout } from './SectionPageLayout';

interface PlacementLayoutProps {
  page: PlacementPageKey;
  related: readonly PlacementPageKey[];
  children: ReactNode;
  customTitle?: string;
  subtitle?: string;
  breadcrumbPath?: string;
}

export const PlacementLayout = ({ page, related, children, customTitle, subtitle, breadcrumbPath }: PlacementLayoutProps) => {
  useScrollReveal();
  const defaultTitle = page === 'photos' ? 'Placement Photos' : placementPages[page].label;
  const title = customTitle || defaultTitle;
  const breadcrumb = breadcrumbPath || defaultTitle;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | ${instituteName}`;
    return () => { document.title = previousTitle; };
  }, [title]);

  return (
    <SectionPageLayout
      pageTitle={title}
      subtitle={subtitle}
      breadcrumbPath={breadcrumb}
      section={{ label: 'Placement', href: placementPages.overview.href }}
      brandedBreadcrumb
      showFloatingApply={false}
    >
      <div className="mx-auto max-w-7xl px-4 py-8 text-neutral-800 sm:px-6 sm:py-12 lg:px-8">
        <div className="space-y-12 sm:space-y-14">{children}</div>
        <nav aria-labelledby="placement-related-title" className="reveal-on-scroll acad-reveal mt-12 border-t border-[#177249]/20 pt-8 sm:mt-16">
          <h2 id="placement-related-title" className="mb-4 text-xl font-bold text-[#153b2a]">Explore Placements</h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {related.map(key => (
              <li key={key}>
                <Link to={placementPages[key].href} className="acad-card group flex h-full items-center justify-between gap-3 rounded-xl border border-[#d6e6dc] bg-[#f8fbf8] px-4 py-3.5 text-sm font-semibold text-[#177249] transition-colors hover:border-[#177249] hover:bg-[#edf5ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]">
                  {placementPages[key].label}
                  <ArrowRight className="size-4 shrink-0 text-[#ff8c00] motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </SectionPageLayout>
  );
};
