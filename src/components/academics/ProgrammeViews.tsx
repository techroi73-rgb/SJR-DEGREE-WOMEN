import { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Atom, Award, BarChart3, BookOpen, BriefcaseBusiness,
  Calculator, CheckCircle2, Code2, Cpu, Database, FileText, FlaskConical,
  GraduationCap, Layers, LineChart, Microscope, ShieldCheck, Sparkles, Target, TrendingUp, Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CourseDetails } from '@/data/courseDetails';
import type { AvailableProgramme } from '@/data/institute';

export interface ProgrammeViewProps {
  programme: AvailableProgramme;
  course: CourseDetails;
}

interface KeyFeatureItem {
  icon: typeof BookOpen;
  title: string;
  detail: string;
}

interface ProgrammeKeyFeaturesMeta {
  subtitle: string;
  features: KeyFeatureItem[];
}

const programmeFeaturesById: Record<AvailableProgramme['id'], ProgrammeKeyFeaturesMeta> = {
  bsc: {
    subtitle: 'Science, Laboratory & Research Highlights',
    features: [
      { icon: Atom, title: '4 Triple-Subject Combinations', detail: 'PMCS, CBZ, CBBt, and CBMB pathways across physical, life, and computing sciences.' },
      { icon: Microscope, title: 'Dedicated Science Laboratories', detail: 'Hands-on practicals in Physics, Chemistry, Botany, Zoology, Biotechnology & Microbiology.' },
      { icon: Cpu, title: 'Wi-Fi Computer Science Lab', detail: 'Integrated programming, computational problem-solving, and digital project work.' },
      { icon: FlaskConical, title: 'Research & Project Readiness', detail: 'Faculty-guided experiments, poster presentations, and higher-study preparation (M.Sc / MCA).' },
    ],
  },
  bcom: {
    subtitle: 'Commerce, Accounting & Finance Highlights',
    features: [
      { icon: Calculator, title: 'Core Accounting & Taxation', detail: 'Strong foundation in financial accounting, corporate law, cost accounting, income tax & GST.' },
      { icon: BriefcaseBusiness, title: 'Tally Prime & BFSI Readiness', detail: 'Practical exposure through Tally Prime with GST, Advanced Excel, and BFSI sector training.' },
      { icon: TrendingUp, title: 'Professional Exam Foundation', detail: 'Structured academic grounding for CA, CS, CMA, M.Com, and MBA pathways.' },
      { icon: Users, title: 'DISHA Placement Support', detail: 'Mock interviews, soft-skills workshops, and campus drives with commerce & corporate recruiters.' },
    ],
  },
  bba: {
    subtitle: 'Management, Leadership & Enterprise Highlights',
    features: [
      { icon: BriefcaseBusiness, title: 'Core Management Disciplines', detail: 'Focused learning across Marketing, Human Resources, Finance, and Operations Management.' },
      { icon: Users, title: 'Case Studies & Presentations', detail: 'Interactive seminars, business case workshops, and team leadership exercises.' },
      { icon: Award, title: 'Employability & Soft Skills', detail: 'Communication, aptitude, and workplace readiness training with KSDC & industry mentors.' },
      { icon: GraduationCap, title: 'Corporate & MBA Progression', detail: 'Prepares graduates for management trainee roles, entrepreneurship, and MBA admissions.' },
    ],
  },
  bca: {
    subtitle: 'Computing, Programming & IT Highlights',
    features: [
      { icon: Code2, title: 'Full-Stack & Core Programming', detail: 'Practical coding in C, C++, Java, Python, web technologies, and database management.' },
      { icon: Cpu, title: 'Wi-Fi Enabled Computer Labs', detail: 'Dedicated computing laboratories for hands-on coding, software projects, and lab assessments.' },
      { icon: Layers, title: 'Project & Prototype Building', detail: 'Student teams design, test, and demonstrate working software applications.' },
      { icon: TrendingUp, title: 'IT Campus Recruitment Drives', detail: 'Placement preparation and campus drives with IT recruiters such as Q-Spiders Campus Connect.' },
    ],
  },
  bda: {
    subtitle: 'Commerce & Business Data Analytics Highlights',
    features: [
      { icon: LineChart, title: 'Commerce + Data Analytics Blend', detail: 'Combines financial accounting and business management with modern data analytics.' },
      { icon: Database, title: 'Spreadsheet & BI Modelling', detail: 'Hands-on training in Advanced Excel, statistical decision-making, and business intelligence.' },
      { icon: Cpu, title: 'Analytics Lab Practice', detail: 'Guided computer lab sessions analysing real-world retail, finance, and operational datasets.' },
      { icon: BriefcaseBusiness, title: 'High-Demand Analytics Careers', detail: 'Prepares graduates for Business Data Analyst, MIS Executive, and Financial Analyst roles.' },
    ],
  },
  mcom: {
    subtitle: 'Postgraduate Commerce & Research Highlights',
    features: [
      { icon: GraduationCap, title: '4-Semester CBCS Curriculum', detail: 'Advanced postgraduate study in corporate finance, taxation, and strategic management.' },
      { icon: BookOpen, title: 'Research Methodology & Projects', detail: 'Dissertation work, research paper writing, and departmental academic seminars.' },
      { icon: ShieldCheck, title: 'NET / KSET & Academic Rigour', detail: 'Prepares postgraduates for college teaching, doctoral research, and senior finance roles.' },
      { icon: Sparkles, title: 'Central Library & E-Resources', detail: 'Access to 30,000+ books, EASYLIB catalogue, journals, and British Council Library resources.' },
    ],
  },
};

const sectionHeading = 'text-2xl font-bold tracking-tight text-[#153b2a] sm:text-3xl';
const specIcons = [Calculator, BookOpen, TrendingUp, FileText, Layers, BarChart3, BriefcaseBusiness, Database];
const whyIcons = [CheckCircle2, BookOpen, Target, Users, GraduationCap, BriefcaseBusiness];

/** Unified layout used across all Academics programme pages so every page follows the exact same section order and format. */
export function UnifiedProgrammeView({ programme, course }: ProgrammeViewProps) {
  const keyFeaturesMeta = programmeFeaturesById[programme.id];

  const [activeCode, setActiveCode] = useState(course.combinations?.[0]?.code ?? '');
  const activeCombo = course.combinations?.find(c => c.code === activeCode) ?? course.combinations?.[0];

  const specializations = course.specializations ?? [];
  const whyChooseSjr = course.whyChooseSjr ?? [];
  const careerOpportunities = course.careerOpportunities ?? [];

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* 1. Overview — Consistent Split Card on Every Academics Page */}
      <section
        aria-labelledby="programme-overview"
        className="about-animate-up grid items-stretch gap-8 rounded-3xl border border-[#d6e6dc] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2"
      >
        <div className="flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-1 w-10 rounded-full bg-[#ff8c00]" aria-hidden="true" />
              <h2 id="programme-overview" className="text-3xl font-bold leading-tight text-[#153b2a] sm:text-4xl">
                Overview
              </h2>
            </div>
            <p className="mt-4 leading-relaxed text-[#43534a]">{course.introduction}</p>
            <p className="mt-3 leading-relaxed text-[#43534a]">{course.overview}</p>

            {course.skills.length > 0 && (
              <div className="mt-5 rounded-2xl border border-[#d6e6dc] bg-[#f8fbf8] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#177249]">
                  Core Competencies &amp; Focus Areas
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {course.skills.map(skill => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#d6e6dc] bg-white px-3 py-1 text-xs font-semibold text-[#153b2a]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-4 rounded-xl border-l-4 border-l-[#ff8c00] bg-[#fff9f1] px-4 py-2.5 text-xs leading-relaxed text-[#43534a] sm:text-sm">
              <strong className="text-[#153b2a]">Career &amp; Progression:</strong> {course.careers}
            </p>
          </div>

          <dl className="grid gap-3 rounded-2xl border border-[#d6e6dc] bg-[#f8fbf8] p-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-[11px] font-bold uppercase text-[#177249]">Eligibility</dt>
              <dd className="mt-0.5 font-medium text-[#153b2a]">{course.eligibility}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase text-[#177249]">Affiliation</dt>
              <dd className="mt-0.5 font-medium text-[#153b2a]">{course.affiliation}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase text-[#177249]">Level</dt>
              <dd className="mt-0.5 font-medium capitalize text-[#153b2a]">{course.level} Programme</dd>
            </div>
          </dl>
        </div>

        {/* Right: Dark Green Key Features Panel */}
        <div className="flex flex-col justify-between rounded-2xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-md sm:p-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">{keyFeaturesMeta.subtitle}</p>
            <h3 className="mt-1 text-2xl font-bold">Key Features</h3>
            <ul className="mt-5 space-y-3.5">
              {keyFeaturesMeta.features.map(({ icon: Icon, title, detail }) => (
                <li key={title} className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/10 p-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#ff8c00]/20 text-[#ffcf80]">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-green-50/90">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Subject Combinations (rendered inside Overview when present so all course pages have the exact same sections) */}
        {course.combinations && course.combinations.length > 0 && (
          <div className="lg:col-span-2 border-t border-[#e5ede7] pt-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-[#153b2a]">Subject Combinations</h3>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label={`${programme.name} combinations`}>
                {course.combinations.map(combo => (
                  <button
                    key={combo.code}
                    type="button"
                    role="tab"
                    aria-selected={activeCode === combo.code}
                    onClick={() => setActiveCode(combo.code)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                      activeCode === combo.code
                        ? 'bg-[#177249] text-white shadow-sm'
                        : 'border border-[#177249]/25 bg-white text-[#177249] hover:border-[#177249]'
                    }`}
                  >
                    {combo.code}
                  </button>
                ))}
              </div>
            </div>

            {activeCombo && (
              <div className="grid gap-5 rounded-2xl border border-[#d6e6dc] bg-[#f8fbf8] p-5 md:grid-cols-[1.4fr_1fr]">
                <div>
                  <span className="inline-block rounded-full bg-[#ff8c00]/15 px-3 py-1 text-xs font-bold text-[#9a4a00]">
                    {activeCombo.code}
                  </span>
                  <h4 className="mt-2.5 text-xl font-bold text-[#153b2a]">{activeCombo.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{activeCombo.description}</p>
                </div>
                {activeCombo.labs && (
                  <div className="rounded-xl border border-[#d6e6dc] bg-white p-4">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#177249]">
                      <FlaskConical size={15} aria-hidden="true" />
                      Dedicated Laboratories
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm font-medium text-[#153b2a]">
                      {activeCombo.labs.map(lab => (
                        <li key={lab} className="flex items-center gap-2">
                          <CheckCircle2 size={15} className="shrink-0 text-[#ff8c00]" aria-hidden="true" />
                          {lab}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 2. Curriculum & Key Learning Areas — Consistent 2x2 Numbered Cards */}
      <section aria-labelledby="curriculum-pillars" className="reveal-on-scroll acad-reveal">
        <div className="mb-6">
          <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
          <h2 id="curriculum-pillars" className={sectionHeading}>Curriculum &amp; Key Learning Areas</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {course.learning.map(({ title, description }, idx) => (
            <div
              key={title}
              className="acad-card flex gap-4 rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs"
            >
              <span className="acad-icon grid size-12 shrink-0 place-items-center rounded-xl bg-[#edf5ef] text-sm font-extrabold text-[#177249]">
                0{idx + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Core Skills & Programme Highlights — Consistent 2-Column Split */}
      <section aria-labelledby="core-skills" className="reveal-on-scroll acad-reveal grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-3xl bg-[#153b2a] p-6 text-white shadow-md sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Student Competencies</p>
          <h2 id="core-skills" className="mt-2 text-2xl font-bold">Core Skills Developed</h2>
          <ul className="mt-5 space-y-3 text-sm text-green-50/90">
            {course.skills.map(skill => (
              <li key={skill} className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                {skill}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-white/15 pt-4 text-xs leading-relaxed text-green-100/85">
            <strong className="text-[#ffcf80]">Duration &amp; Scheme: </strong>
            {course.durationNote}
          </p>
        </div>

        <div className="space-y-4">
          <div className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-white p-6 shadow-xs">
            <h3 className="text-lg font-bold text-[#153b2a]">Career Scope &amp; Progression</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{course.careers}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {course.benefits.map(({ title, description }) => (
              <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-[#f8fbf8] p-5">
                <h3 className="font-bold text-[#177249]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Course Specializations — 3-Column Horizontal Cards with Circular Green Icon Badges */}
      <section aria-labelledby="course-specializations" className="reveal-on-scroll acad-reveal">
        <h2 id="course-specializations" className="mb-8 text-center text-2xl font-bold tracking-tight text-[#153b2a] sm:text-3xl">
          Course Specializations
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specializations.map((item, idx) => {
            const Icon = specIcons[idx % specIcons.length];
            return (
              <li
                key={item.title}
                className="acad-card flex items-start gap-4 rounded-xl border border-neutral-200 bg-white p-5 shadow-xs"
              >
                <span className="acad-icon grid size-12 shrink-0 place-items-center rounded-full bg-[#177249] text-white shadow-2xs">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-bold leading-snug text-[#153b2a]">{item.title}</h3>
                  {item.description && (
                    <p className="mt-1 text-xs leading-relaxed text-[#52645a] sm:text-sm">{item.description}</p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 5. Why Choose <Programme> at SJR College for Women? — 3-Column Icon Bullets */}
      <section aria-labelledby="why-choose-sjr" className="reveal-on-scroll acad-reveal border-y border-[#e5ede7] bg-white py-10">
        <h2 id="why-choose-sjr" className="mb-8 text-center text-2xl font-bold tracking-tight text-[#153b2a] sm:text-3xl">
          Why Choose {programme.name} at SJR College for Women?
        </h2>
        <ul className="mx-auto grid max-w-6xl gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseSjr.map((item, idx) => {
            const Icon = whyIcons[idx % whyIcons.length];
            return (
              <li key={item.title} className="flex items-start gap-3">
                <Icon size={20} className="mt-0.5 shrink-0 text-[#177249]" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#384c40]">{item.title}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 6. Career Opportunities — 4-Column Role Cards */}
      <section aria-labelledby="career-opportunities" className="reveal-on-scroll acad-reveal rounded-3xl bg-[#f7faf8] px-5 py-10 sm:px-8">
        <h2 id="career-opportunities" className="mb-8 text-center text-2xl font-bold tracking-tight text-[#153b2a] sm:text-3xl">
          Career Opportunities
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {careerOpportunities.map(item => (
            <li
              key={item.title}
              className="acad-card flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-4 shadow-2xs"
            >
              <BriefcaseBusiness size={18} className="shrink-0 text-[#177249]" aria-hidden="true" />
              <span className="text-sm font-medium text-[#153b2a]">{item.title}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. University Syllabus & Official Resources + Apply Banner */}
      <div className="space-y-8">
        <section className="reveal-on-scroll acad-reveal rounded-2xl border border-[#d6e6dc] bg-[#f8fbf8] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-[#177249]/10 text-[#177249]">
                <FileText size={20} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-[#153b2a]">University Syllabus &amp; Official Resources</h2>
                <p className="text-xs text-[#52645a]">Reference links and curriculum documentation for {programme.name}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {course.syllabi.map(({ label, href }) => {
                const isInternal = href.startsWith('/');
                return isInternal && !href.endsWith('.pdf') ? (
                  <Link
                    key={href}
                    to={href}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#177249]/25 bg-white px-4 py-2 text-xs font-bold text-[#177249] shadow-2xs transition-colors hover:border-[#177249] hover:bg-[#edf5ef]"
                  >
                    {label}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                ) : (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#177249]/25 bg-white px-4 py-2 text-xs font-bold text-[#177249] shadow-2xs transition-colors hover:border-[#177249] hover:bg-[#edf5ef]"
                  >
                    {label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="reveal-on-scroll acad-reveal flex flex-wrap items-center justify-between gap-5 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-r from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-lg sm:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Admissions Open · Rajajinagar Campus</p>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">Apply for {programme.name}</h2>
            <p className="mt-1 text-sm text-green-50/90">
              Start your online application or contact the college office for eligibility and combination guidance.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/admissions/online-application"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#e07b00]"
            >
              Apply Now <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
            >
              Enquire Now
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export const BScView = UnifiedProgrammeView;
export const BComView = UnifiedProgrammeView;
export const BBAView = UnifiedProgrammeView;
export const BCAView = UnifiedProgrammeView;
export const BDAView = UnifiedProgrammeView;
export const MComView = UnifiedProgrammeView;
