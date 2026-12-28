import {
  ArrowRight, Atom, BookOpen, BriefcaseBusiness, Calculator, ChartNoAxesCombined,
  Code2, Dumbbell, FlaskConical, Landmark, Languages, Leaf, NotebookPen, PawPrint, Sigma,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionPageLayout } from '@/components/layout/SectionPageLayout';
import { departmentDetails } from '@/data/departmentDetails';
import { departmentsDropdownData, type DepartmentSlug } from '@/data/navigation/departmentsMenuData';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const areaGroups: { title: string; area: 'sciences' | 'business' | 'humanities' | 'sports'; badge: string }[] = [
  { title: 'Sciences & Computing', area: 'sciences', badge: 'Labs & Research' },
  { title: 'Commerce & Management', area: 'business', badge: 'Accounting, BBA & PG' },
  { title: 'Humanities & Languages', area: 'humanities', badge: 'Literature, History & Economics' },
  { title: 'Physical Education & Sports', area: 'sports', badge: 'Fitness & Athletics' },
];

const deptIcons: Record<DepartmentSlug, typeof Atom> = {
  physics: Atom,
  chemistry: FlaskConical,
  mathematics: Sigma,
  botany: Leaf,
  zoology: PawPrint,
  'computer-science': Code2,
  english: NotebookPen,
  'kannada-optional-kannada': Languages,
  hindi: Languages,
  sanskrit: BookOpen,
  history: Landmark,
  economics: ChartNoAxesCombined,
  commerce: Calculator,
  'business-administration': BriefcaseBusiness,
  mcom: ChartNoAxesCombined,
  'physical-education': Dumbbell,
};

export default function DepartmentsOverview() {
  useScrollReveal();

  return (
    <SectionPageLayout
      section={{ label: 'Departments', href: '/departments' }}
      pageTitle="Academic Departments"
      breadcrumbPath="Overview"
      showFloatingApply={false}
    >
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <header className="about-animate-up max-w-3xl">
          <div className="mb-3 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
            16 Academic Departments Across Sciences, Commerce, Humanities &amp; Sports
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#43534a] sm:text-base">
            Select any department below to explore its laboratories, classroom galleries, faculty mentors, syllabus PDFs, and career pathways.
          </p>
        </header>

        {areaGroups.map(group => {
          const items = departmentsDropdownData.filter(d => departmentDetails[d.slug].area === group.area);
          return (
            <section key={group.area} className="reveal-on-scroll acad-reveal">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#d6e6dc] pb-3">
                <h3 className="text-xl font-bold text-[#153b2a] sm:text-2xl">{group.title}</h3>
                <span className="rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                  {group.badge}
                </span>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map(({ slug, label, href }) => {
                  const Icon = deptIcons[slug];
                  return (
                    <li key={slug}>
                      <Link
                        to={href}
                        className="acad-card group flex h-full items-start gap-3.5 rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-5 shadow-xs"
                      >
                        <span className="acad-icon grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                          <Icon size={19} aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-bold text-[#153b2a] group-hover:text-[#177249]">{label}</h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#43534a] sm:text-sm">
                            {departmentDetails[slug].intro}
                          </p>
                        </div>
                        <ArrowRight size={17} className="mt-1 shrink-0 text-[#177249] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </SectionPageLayout>
  );
}
