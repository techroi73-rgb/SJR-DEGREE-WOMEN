import { useEffect, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionPageLayout } from '@/components/layout/SectionPageLayout';
import { instituteName } from '@/data/institute';
import { researchPages, type ResearchPageKey } from '@/data/navigation/researchMenuData';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export const researchHeading = 'text-2xl font-bold leading-tight text-[#153b2a] sm:text-3xl';
export const researchCard = 'acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs';
export const researchLink =
  'inline-flex max-w-full items-center gap-2 rounded-sm font-bold text-[#177249] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#177249]';

interface ResearchLayoutProps {
  page: ResearchPageKey;
  related: readonly ResearchPageKey[];
  children: ReactNode;
}

export const ResearchLayout = ({ page, related, children }: ResearchLayoutProps) => {
  useScrollReveal();
  const title = researchPages[page].label;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | ${instituteName}`;
    return () => { document.title = previousTitle; };
  }, [title]);

  return (
    <SectionPageLayout
      pageTitle={title}
      breadcrumbPath={title}
      section={{ label: 'Research', href: researchPages.activities.href }}
      brandedBreadcrumb
      showFloatingApply={false}
    >
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 text-neutral-800 sm:space-y-14 sm:px-6 sm:py-12 lg:px-8">
        {children}
        <nav aria-labelledby="research-related-title" className="reveal-on-scroll acad-reveal border-t border-[#177249]/20 pt-8">
          <h2 id="research-related-title" className="mb-4 text-xl font-bold text-[#153b2a]">Explore Research</h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {related.map(key => (
              <li key={key}>
                <Link
                  to={researchPages[key].href}
                  className="acad-card group flex h-full items-center justify-between gap-2 rounded-xl border border-[#d6e6dc] bg-[#f8fbf8] px-4 py-3.5 text-sm font-semibold text-[#177249] transition-colors hover:border-[#177249] hover:bg-[#edf5ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#177249]"
                >
                  {researchPages[key].label}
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

export const ResearchIntro = ({ title, image, alt, children }: { title: string; image?: string; alt?: string; children: ReactNode }) => (
  <section
    aria-label={title}
    className={`about-animate-up overflow-hidden rounded-3xl border border-[#d6e6dc] bg-gradient-to-br from-[#f6fbf7] via-white to-[#fffaf2] shadow-sm ${
      image ? 'grid md:grid-cols-[1.05fr_0.95fr]' : ''
    }`}
  >
    <div className="flex flex-col justify-center gap-4 p-6 sm:p-9 lg:p-11">
      <div className="h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
      <h2 className={researchHeading}>{title}</h2>
      <div className="space-y-3 leading-relaxed text-[#43534a]">{children}</div>
    </div>
    {image && (
      <div className="group relative aspect-[16/10] overflow-hidden bg-[#177249]/10 md:aspect-auto md:min-h-72">
        <img src={image} alt={alt ?? ''} className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
    )}
  </section>
);

export const ResearchIcon = ({ icon: Icon }: { icon: LucideIcon }) => (
  <span className="acad-icon inline-grid size-12 shrink-0 place-items-center rounded-xl border-b-2 border-[#ff8c00] bg-[#edf5ef] text-[#177249]" aria-hidden="true">
    <Icon className="size-5" />
  </span>
);

export const ResearchSource = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`${researchLink} text-sm`}>
    <span>{children}</span>
    <ArrowUpRight className="size-4 shrink-0 text-[#ff8c00]" aria-hidden="true" />
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);
