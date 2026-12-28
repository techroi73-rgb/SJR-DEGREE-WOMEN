import { ArrowRight, BookOpen, CheckCircle2, ClipboardList, FlaskConical, GraduationCap, MessagesSquare, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ResearchIcon, ResearchLayout, ResearchSource, researchCard, researchHeading, researchLink } from './ResearchLayout';
import { researchSources } from './researchSources';

const projectSteps = [
  {
    icon: Search,
    title: 'Define a focused question',
    text: 'Start with a course topic and identify something you can investigate in the time available. Use a short literature search to see what has already been established and where your project can contribute.',
  },
  {
    icon: MessagesSquare,
    title: 'Discuss it with your department',
    text: 'Share the question, proposed methods and intended outcome with a faculty member. Ask about supervision, access to equipment or data, and the deadlines that apply to your programme.',
  },
  {
    icon: ClipboardList,
    title: 'Agree on scope and approvals',
    text: 'Confirm the project plan with your mentor. Before starting, check any requirements for data permissions, participant consent, laboratory access or project registration.',
  },
];

const resourceCards = [
  {
    icon: FlaskConical,
    title: 'Departmental Laboratories',
    detail: 'Access to Physics, Chemistry, Botany, Biotechnology, Zoology, and Computer Science labs for experimental projects.',
  },
  {
    icon: BookOpen,
    title: 'Central Library & Journals',
    detail: 'Reference textbooks, periodicals, and digital databases supporting literature reviews and academic citations.',
  },
  {
    icon: GraduationCap,
    title: 'University Ph.D. Alignment',
    detail: 'Guidance on locating Bengaluru City University research centres, entrance notifications, and supervisor eligibility.',
  },
];

const ResearchEnrollment = () => (
  <ResearchLayout page="enrollment" related={['guides', 'activities', 'studentAchievements']}>
    {/* 1. Clean Enrollment Hero */}
    <section
      aria-labelledby="enrollment-hero"
      className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          <GraduationCap className="size-3.5" aria-hidden="true" />
          Research Pathways
        </span>
        <h2 id="enrollment-hero" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Research Enrollment &amp; Project Pathways
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
          Whether you are an undergraduate or postgraduate student starting a departmental project, or an aspiring doctoral researcher exploring Ph.D. admissions under Bengaluru City University, use this guide to plan your next step.
        </p>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
        <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Before You Start</p>
        <ul className="space-y-2 text-sm text-green-50/95">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>Identify a faculty mentor in your department</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>Review BCU Ph.D. &amp; Research Centre circulars</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>Confirm data, ethics, and lab access approvals</span>
          </li>
        </ul>
      </div>
    </section>

    {/* 2. Choose the Right Research Pathway */}
    <section aria-labelledby="enrollment-pathways" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
      <h2 id="enrollment-pathways" className={`${researchHeading} mb-6`}>Choose the right research pathway</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <article className={`${researchCard} flex flex-col justify-between border-t-4 border-t-[#177249]`}>
          <div>
            <ResearchIcon icon={ClipboardList} />
            <h3 className="mt-4 text-xl font-bold text-[#153b2a]">Student projects at SJRC</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">
              If you are enrolled at SJRC and want to pursue a course project or an independent study, start with your department. Confirm how the work fits your programme and what supervision and resources are available for your topic.
            </p>
          </div>
          <Link to="/departments" className={`mt-5 text-sm ${researchLink}`}>
            Browse academic departments <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </article>
        <article className={`${researchCard} flex flex-col justify-between border-t-4 border-t-[#ff8c00]`}>
          <div>
            <ResearchIcon icon={GraduationCap} />
            <h3 className="mt-4 text-xl font-bold text-[#153b2a]">Doctoral applications</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">
              For Ph.D. study, consult Bengaluru City University’s current admission notice for eligibility, application dates and selection procedures. Ask the university which research centres and supervisors are recognised for your discipline and intake.
            </p>
          </div>
          <div className="mt-5">
            <ResearchSource href={researchSources.universityPhd}>Bengaluru City University Ph.D. notices</ResearchSource>
          </div>
        </article>
      </div>
    </section>

    {/* 3. Institutional Resources for Projects */}
    <section aria-labelledby="research-resources" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="research-resources" className={researchHeading}>Campus Resources Supporting Student Research</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {resourceCards.map(({ icon, title, detail }) => (
          <article key={title} className={`${researchCard} border-l-4 border-l-[#177249]`}>
            <ResearchIcon icon={icon} />
            <h3 className="mt-4 text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
          </article>
        ))}
      </div>
    </section>

    {/* 4. Prepare for Your First Project Discussion */}
    <section aria-labelledby="project-preparation" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="project-preparation" className={researchHeading}>Prepare for your first project discussion</h2>
      </div>
      <ol className="grid gap-5 md:grid-cols-3">
        {projectSteps.map(({ icon, title, text }, index) => (
          <li key={title} className={`${researchCard} border-t-4 border-t-[#ff8c00]`}>
            <div className="flex items-center justify-between gap-2">
              <ResearchIcon icon={icon} />
              <span className="text-xl font-extrabold text-[#ff8c00]">0{index + 1}</span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{text}</p>
          </li>
        ))}
      </ol>
      <Link to="/contact" className={`mt-6 text-sm ${researchLink}`}>
        Contact the college about research projects <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </Link>
    </section>

    {/* 5. Programme-Level Research Comparison */}
    <section aria-labelledby="level-comparison" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#f8fbf8] p-6 sm:p-9">
      <h2 id="level-comparison" className={`${researchHeading} mb-6`}>
        Research Scope by Academic Level
      </h2>
      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            level: 'Undergraduate (UG)',
            scope: 'Mini-projects, laboratory investigations, working models, and poster presentations guided by course faculty.',
          },
          {
            level: 'Postgraduate (M.Com)',
            scope: 'Semester dissertations, empirical field surveys, financial case analyses, and viva-voce defence.',
          },
          {
            level: 'Doctoral (Ph.D.)',
            scope: 'University-governed doctoral research at recognised Bengaluru City University centres with approved guides.',
          },
        ].map(({ level, scope }) => (
          <div key={level} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
            <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">{level}</span>
            <p className="mt-3 text-sm leading-relaxed text-[#43534a]">{scope}</p>
          </div>
        ))}
      </div>
    </section>
  </ResearchLayout>
);

export default ResearchEnrollment;
