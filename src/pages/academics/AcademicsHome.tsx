import { useState } from 'react';
import {
  ArrowRight, Atom, Award, BarChart3, BookOpen, BriefcaseBusiness,
  Building2, Calculator, Code2, FlaskConical, GraduationCap, Sparkles, TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionPageLayout } from '@/components/layout/SectionPageLayout';
import { availableProgrammes, programmeTitle, type AvailableProgramme } from '@/data/institute';
import { courseDetails, enrichmentCourses } from '@/data/courseDetails';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const academicSection = { label: 'Academics', href: '/academics' };

const programmeMeta: Record<AvailableProgramme['id'], { icon: typeof Atom; tag: string; accent: string }> = {
  bsc: { icon: Atom, tag: 'Science & Research', accent: 'border-t-[#177249]' },
  bcom: { icon: Calculator, tag: 'Commerce & Finance', accent: 'border-t-[#ff8c00]' },
  bba: { icon: BriefcaseBusiness, tag: 'Business & Leadership', accent: 'border-t-[#177249]' },
  bca: { icon: Code2, tag: 'Computing & IT', accent: 'border-t-[#ff8c00]' },
  bda: { icon: TrendingUp, tag: 'New 2026–27 · Analytics', accent: 'border-t-[#ff8c00]' },
  mcom: { icon: BarChart3, tag: 'Postgraduate · CBCS', accent: 'border-t-[#153b2a]' },
};

export default function AcademicsHome({ level }: { level?: 'undergraduate' | 'postgraduate' }) {
  useScrollReveal();
  const [filter, setFilter] = useState<'all' | 'undergraduate' | 'postgraduate'>(level ?? 'all');

  const title =
    level === 'undergraduate'
      ? 'Undergraduate Programmes'
      : level === 'postgraduate'
        ? 'Postgraduate Programmes'
        : 'Academic Programmes';

  const programmes = availableProgrammes.filter(programme => {
    const targetLevel = level ?? (filter === 'all' ? undefined : filter);
    return !targetLevel || courseDetails[programme.id].level === targetLevel;
  });

  return (
    <SectionPageLayout section={academicSection} pageTitle={title} breadcrumbPath={level ? title : 'All Programmes'}>
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Featured Academic Hub Hero */}
        <section className="about-animate-up grid items-stretch gap-8 rounded-3xl border border-[#d6e6dc] bg-gradient-to-br from-[#f6fbf7] via-white to-[#fff9f1] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#177249]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#177249]">
                <GraduationCap size={14} aria-hidden="true" />
                Dr. Manmohansingh Bengaluru City University
              </span>
              <h2 className="mt-4 text-2xl font-bold leading-tight text-[#153b2a] sm:text-3xl lg:text-4xl">
                Future-Ready Programmes Rooted in Academic Excellence
              </h2>
              <p className="mt-3 leading-relaxed text-[#43534a]">
                Explore undergraduate and postgraduate degree programmes designed to blend strong disciplinary foundations,
                hands-on laboratory and business training, and career-oriented skill certifications.
              </p>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { value: '6', label: 'Degree Programmes' },
                { value: '11', label: 'Laboratories' },
                { value: '22', label: 'Classrooms' },
                { value: '1986', label: 'Est. Legacy' },
              ].map(({ value, label }) => (
                <div key={label} className="rounded-xl border border-[#d6e6dc] bg-white p-3 text-center shadow-2xs">
                  <dt className="text-[11px] font-medium text-[#52645a]">{label}</dt>
                  <dd className="mt-0.5 text-xl font-bold text-[#177249]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-md sm:p-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">SJR College for Women · Rajajinagar</p>
              <h3 className="mt-1 text-2xl font-bold">Key Features</h3>
              <ul className="mt-5 space-y-3.5">
                {[
                  {
                    icon: Award,
                    title: 'NAAC Accredited & BCU Affiliated',
                    detail: 'Recognised under UGC Sections 2(f) & 12(B) with 4th Cycle NAAC accreditation.',
                  },
                  {
                    icon: FlaskConical,
                    title: '11 Specialized Labs & ICT Classrooms',
                    detail: 'Dedicated Science, Computing, and 22 well-ventilated technology-enabled classrooms.',
                  },
                  {
                    icon: Sparkles,
                    title: 'Skill & Enrichment Certifications',
                    detail: 'Tally Prime with GST, Advanced Excel, Python, BFSI & KSDC employability training.',
                  },
                  {
                    icon: BriefcaseBusiness,
                    title: 'DISHA Placement & Career Guidance',
                    detail: 'Mock interviews, soft-skills coaching, and campus recruitment drives for graduates.',
                  },
                ].map(({ icon: Icon, title: featureTitle, detail }) => (
                  <li key={featureTitle} className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/10 p-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#ff8c00]/20 text-[#ffcf80]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{featureTitle}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-green-50/90">{detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Degree Programmes Grid with Level Tabs */}
        <section aria-label={title}>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-[#153b2a] sm:text-3xl">Degree Programmes</h2>
            </div>

            {!level && (
              <div className="inline-flex rounded-full border border-[#d6e6dc] bg-[#f8fbf8] p-1" role="tablist" aria-label="Filter programmes by level">
                {(['all', 'undergraduate', 'postgraduate'] as const).map(tab => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab}
                    onClick={() => setFilter(tab)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold capitalize transition-colors ${
                      filter === tab ? 'bg-[#177249] text-white shadow-xs' : 'text-[#177249] hover:bg-white'
                    }`}
                  >
                    {tab === 'all' ? 'All' : tab}
                  </button>
                ))}
              </div>
            )}
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((programme, idx) => {
              const details = courseDetails[programme.id];
              const meta = programmeMeta[programme.id];
              const Icon = meta.icon;
              return (
                <li key={programme.id} className={`about-animate-up about-stagger-${(idx % 6) + 1}`}>
                  <Link
                    to={programme.href}
                    className={`acad-card group flex h-full flex-col rounded-2xl border border-[#d6e6dc] border-t-4 ${meta.accent} bg-white p-6 shadow-xs`}
                  >
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="acad-icon grid size-12 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#ff8c00]/15 px-3 py-1 text-[11px] font-bold text-[#9a4a00]">
                        {meta.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#153b2a]">{programme.name}</h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-[#177249]">
                      {programmeTitle(programme)}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#43534a]">{details.summary}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#e8efe9] pt-4 text-xs font-semibold text-[#177249]">
                      <span className="capitalize">{details.level}</span>
                      <span className="inline-flex items-center gap-1.5 group-hover:underline">
                        Explore Programme <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Enrichment & Add-On Courses */}
        {!level && (
          <section className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#f7faf7] p-6 sm:p-10">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#ff8c00]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#9a4a00]">
                  <Sparkles size={13} aria-hidden="true" />
                  Skill &amp; Career Readiness
                </div>
                <h2 className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
                  Enrichment &amp; Add-On Programmes
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#43534a]">
                  Value-added certifications and employability training designed to complement university degree study.
                </p>
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {enrichmentCourses.map(item => (
                <li
                  key={item.title}
                  className="acad-card flex h-full flex-col rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#177249] bg-white p-5 shadow-2xs"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff8c00]">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-[#153b2a]">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#43534a]">{item.description}</p>
                  {item.partner && (
                    <p className="mt-3 rounded-lg bg-[#edf5ef] px-3 py-1.5 text-xs font-semibold text-[#177249]">
                      Partner: {item.partner}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Academic Support Ecosystem */}
        <section className="reveal-on-scroll acad-reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: BookOpen, title: 'Central Library', desc: '30,000+ books, 12,000 titles & British Council Library.', href: '/infrastructure/library' },
            { icon: FlaskConical, title: '11 Laboratories', desc: 'Dedicated Science, Computer, Business & Language labs.', href: '/departments' },
            { icon: Award, title: 'Disha Placements', desc: 'Campus recruitment drives & pre-placement workshops.', href: '/placements' },
            { icon: Building2, title: 'Admissions', desc: 'Apply online or view eligibility and schedules.', href: '/admissions/online-application' },
          ].map(({ icon: Icon, title: cardTitle, desc, href }) => (
            <Link
              key={cardTitle}
              to={href}
              className="acad-card group rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-2xs"
            >
              <span className="acad-icon grid size-10 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                <Icon size={19} aria-hidden="true" />
              </span>
              <h3 className="mt-3 font-bold text-[#153b2a] group-hover:text-[#177249]">{cardTitle}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#52645a]">{desc}</p>
            </Link>
          ))}
        </section>
      </div>
    </SectionPageLayout>
  );
}
