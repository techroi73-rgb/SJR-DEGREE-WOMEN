import { useEffect, useRef, useState } from 'react';
import {
  BookOpenCheck, CheckCircle2, Compass, FlaskConical,
  Lightbulb, Microscope, Presentation, Sparkles, Target, UsersRound,
} from 'lucide-react';
import { ResearchIcon, ResearchLayout, ResearchSource, researchCard, researchHeading } from './ResearchLayout';
import { researchSources } from './researchSources';

const activityCounts = [
  { year: '2017–18', count: 6 },
  { year: '2018–19', count: 4 },
  { year: '2019–20', count: 7 },
  { year: '2020–21', count: 15 },
  { year: '2021–22', count: 11 },
];
const largestCount = Math.max(...activityCounts.map(({ count }) => count));
const activityTotal = activityCounts.reduce((total, { count }) => total + count, 0);

const researchAreas = [
  {
    icon: FlaskConical,
    title: 'Faculty and student projects',
    text: 'The Research Cell encourages faculty and students to take up thematic projects together. A project can begin with a question from a course, a dataset worth investigating or a prototype that needs testing.',
  },
  {
    icon: Presentation,
    title: 'Workshops and seminars',
    text: 'The college’s research records cover sessions on research methods, intellectual property and entrepreneurship. These sessions connect the practical work of investigating a question with writing, presenting and protecting the results.',
  },
  {
    icon: UsersRound,
    title: 'Collaboration and dissemination',
    text: 'The cell promotes collaboration with other institutions and industry and encourages faculty to share completed work through journals, books and conferences.',
  },
];

const cellMandates = [
  {
    icon: Target,
    title: 'Interdisciplinary Inquiry',
    detail: 'Connects Science, Computer Science, Commerce, Management, and Humanities departments around shared thematic research.',
  },
  {
    icon: Lightbulb,
    title: 'IPR & Entrepreneurship Awareness',
    detail: 'Conducts dedicated workshops on research methodology, intellectual property rights, and innovation pathways.',
  },
  {
    icon: Sparkles,
    title: 'Student Research Participation',
    detail: 'Guides undergraduate and postgraduate students from problem formulation through working prototypes and journal papers.',
  },
];

const researchLifecycle = [
  {
    step: '01',
    icon: Compass,
    title: 'Problem Identification',
    description: 'Students and faculty frame focused questions from coursework, laboratory observations, or community and industry needs.',
  },
  {
    step: '02',
    icon: Microscope,
    title: 'Methodology & Investigation',
    description: 'Departments support literature review, experimental design, data collection, and prototype validation in campus labs.',
  },
  {
    step: '03',
    icon: BookOpenCheck,
    title: 'Documentation & Peer Review',
    description: 'Findings are structured into project reports, poster presentations, conference papers, or peer-reviewed manuscripts.',
  },
  {
    step: '04',
    icon: Presentation,
    title: 'Dissemination & Recognition',
    description: 'Completed work is shared through college seminars, UGC CARE journals, edited book chapters, and academic exhibitions.',
  },
];

const ResearchActivities = () => {
  const chartRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [displayTotal, setDisplayTotal] = useState(0);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 900;
    let raf = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayTotal(Math.round(eased * activityTotal));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <ResearchLayout page="activities" related={['enrollment', 'publications', 'studentAchievements']}>
      {/* 1. Clean Dark Emerald Research Hero */}
      <section
        aria-labelledby="rd-hero-heading"
        className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
            <FlaskConical className="size-3.5" aria-hidden="true" />
            Research &amp; Development Cell
          </span>
          <h2 id="rd-hero-heading" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            From a research question to a project
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
            The Research and Development Cell supports inquiry across departments and encourages faculty and students to work together. Its remit includes academic projects, publication and collaboration with external institutions.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={researchSources.cell}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#e07b00]"
            >
              College Research Cell
            </a>
          </div>
        </div>

        <dl className="grid gap-3">
          {[
            { value: '43', label: 'Workshops, Seminars & Conferences (2017–22)' },
            { value: '48', label: 'UGC CARE Listed Journal Papers' },
            { value: '23', label: 'Books, Chapters & Proceedings' },
          ].map(({ value, label }) => (
            <div key={label} className="acad-card flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5 backdrop-blur-xs">
              <dt className="text-xs font-medium text-green-50/90 sm:text-sm">{label}</dt>
              <dd className="text-2xl font-extrabold tabular-nums text-[#ffcf80]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 2. How the Research Cell Works */}
      <section aria-labelledby="research-areas" className="reveal-on-scroll acad-reveal">
        <div className="mb-6">
          <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
          <h2 id="research-areas" className={researchHeading}>How the Research Cell works</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {researchAreas.map(({ icon, title, text }) => (
            <article key={title} className={`${researchCard} border-t-4 border-t-[#177249]`}>
              <ResearchIcon icon={icon} />
              <h3 className="mt-4 text-lg font-bold text-[#153b2a]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Research Lifecycle Timeline Cards */}
      <section aria-labelledby="research-lifecycle" className="reveal-on-scroll acad-reveal">
        <div className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Structured Inquiry</p>
          <h2 id="research-lifecycle" className={researchHeading}>Four-Stage Research Lifecycle at SJRC</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {researchLifecycle.map(({ step, icon: Icon, title, description }) => (
            <article
              key={step}
              className="acad-card relative overflow-hidden rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-white p-6 shadow-xs"
            >
              <span aria-hidden="true" className="absolute right-4 top-3 text-4xl font-extrabold text-[#177249]/8">
                {step}
              </span>
              <span className="acad-icon mb-4 grid size-11 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold text-[#153b2a]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Cell Focus & Support Pillars */}
      <section aria-labelledby="cell-mandates" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Institutional Culture</p>
          <h2 id="cell-mandates" className={researchHeading}>Research Support &amp; Focus Areas</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {cellMandates.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
              <span className="acad-icon mb-3 grid size-11 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-4 text-sm text-[#153b2a]">
          <span className="inline-flex items-center gap-2 font-semibold">
            <CheckCircle2 className="size-4 text-[#177249]" aria-hidden="true" />
            Research Methodology Workshops
          </span>
          <span className="inline-flex items-center gap-2 font-semibold">
            <CheckCircle2 className="size-4 text-[#177249]" aria-hidden="true" />
            Intellectual Property &amp; Entrepreneurship Sessions
          </span>
        </div>
      </section>

      {/* 4B. Department-Wise Research Focus Areas */}
      <section aria-labelledby="dept-research-focus" className="reveal-on-scroll acad-reveal">
        <h2 id="dept-research-focus" className={`${researchHeading} mb-6`}>
          Departmental Research Focus Areas
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { dept: 'Chemistry & Materials', focus: 'Nanocomposites, photocatalysis, electrochemical sensing, and waste battery recovery.' },
            { dept: 'Botany & Life Sciences', focus: 'Plant biodiversity, ethnobotany, medicinal flora, and biotechnology applications.' },
            { dept: 'Computer Science', focus: 'IoT prototypes, home automation, computer networks, and applied software models.' },
            { dept: 'Commerce & Management', focus: 'Financial inclusion, banking services, MSME studies, and consumer analytics.' },
          ].map(({ dept, focus }) => (
            <div key={dept} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-5 shadow-xs">
              <h3 className="text-base font-bold text-[#153b2a]">{dept}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#43534a] sm:text-sm">{focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Animated Research Activity History */}
      <section
        ref={chartRef}
        aria-labelledby="research-activity-history"
        className="reveal-on-scroll acad-reveal grid gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-xl sm:p-9 md:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white/15 text-[#ffcf80] transition-transform duration-500 hover:scale-110">
            <BookOpenCheck className="size-5" aria-hidden="true" />
          </span>
          <h2 id="research-activity-history" className="mt-4 text-2xl font-bold sm:text-3xl">
            Research activity in the college record
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
            The college reported <strong className="tabular-nums text-[#ffcf80]">{inView ? displayTotal : activityTotal} workshops, seminars and conferences</strong> across academic years 2017–18 to 2021–22.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={researchSources.selfStudy}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#153b2a] transition-colors hover:bg-[#ffcf80]"
            >
              Self-Study Report, metric 3.2.2 (PDF)
            </a>
            <a
              href={researchSources.researchReport}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              Research Activities Report 2021–22 (PDF)
            </a>
          </div>
        </div>

        <ul className="space-y-2.5 self-center rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs sm:p-5" aria-label="Activities by academic year">
          {activityCounts.map(({ year, count }, idx) => (
            <li
              key={year}
              className="group grid grid-cols-[4.5rem_1fr_2rem] items-center gap-3 rounded-xl px-2.5 py-2 text-sm tabular-nums transition-colors hover:bg-white/10"
            >
              <span className="font-semibold text-green-50 transition-colors group-hover:text-[#ffcf80]">{year}</span>
              <span aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-white/20">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-[#ff8c00] to-[#ffcf80] transition-all duration-1000 ease-out group-hover:brightness-110"
                  style={{
                    width: inView ? `${(count / largestCount) * 100}%` : '0%',
                    transitionDelay: `${idx * 130}ms`,
                  }}
                />
              </span>
              <span
                className="text-right font-bold text-[#ffcf80] transition-all duration-500"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateX(0)' : 'translateX(6px)',
                  transitionDelay: `${idx * 130 + 250}ms`,
                }}
              >
                {count}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </ResearchLayout>
  );
};

export default ResearchActivities;
