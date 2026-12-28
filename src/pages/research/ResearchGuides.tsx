import { ArrowRight, BookOpenCheck, CheckCircle2, FileCheck2, NotebookPen, UserRoundCheck, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ResearchIcon, ResearchLayout, ResearchSource, researchCard, researchHeading, researchLink } from './ResearchLayout';
import { researchSources } from './researchSources';

const mentoringStages = [
  {
    icon: NotebookPen,
    title: 'Scope the work',
    text: 'Bring a one-page outline with the question, the work already published on it, the evidence you need and the time you have. A mentor can help narrow the topic and choose a workable approach.',
  },
  {
    icon: UserRoundCheck,
    title: 'Review progress',
    text: 'Agree on milestones and the format for progress updates. Keep a record of methods, sources and decisions so your mentor can give specific feedback on the evidence and analysis.',
  },
  {
    icon: FileCheck2,
    title: 'Prepare the final submission',
    text: 'Review the argument, check that the conclusions follow from the evidence and confirm citations, acknowledgements and any permissions before submitting or presenting the work.',
  },
];

const mentoringCommitments = [
  {
    role: 'Role of the Faculty Mentor',
    items: [
      'Help refine the research question and methodology',
      'Advise on laboratory safety, data ethics, and academic citations',
      'Review milestone drafts and prepare students for viva or presentations',
    ],
  },
  {
    role: 'Role of the Student Researcher',
    items: [
      'Maintain a systematic log of experiments, readings, and findings',
      'Meet agreed milestone deadlines and incorporate mentor feedback',
      'Ensure originality, accurate referencing, and academic integrity',
    ],
  },
];

const ResearchGuides = () => (
  <ResearchLayout page="guides" related={['enrollment', 'activities', 'facultyAchievements']}>
    {/* 1. Clean Mentorship Hero */}
    <section
      aria-labelledby="guides-hero"
      className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          <UsersRound className="size-3.5" aria-hidden="true" />
          Faculty Mentorship
        </span>
        <h2 id="guides-hero" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Find guidance for your research project
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
          For a course project or independent study, ask your department to connect you with a faculty mentor whose expertise fits your topic. The Research Cell brings together staff from different disciplines and can help you identify the right department for a cross-disciplinary question.
        </p>
        <div className="mt-6">
          <a
            href={researchSources.cell}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#e07b00]"
          >
            Research Cell and committee information
          </a>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
        <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">What to Bring to Your Mentor</p>
        <ul className="space-y-2 text-sm text-green-50/95">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>A concise one-page topic outline</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>Initial literature references &amp; data needs</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>Target timeline &amp; departmental milestones</span>
          </li>
        </ul>
      </div>
    </section>

    {/* 2. Mentoring Stages */}
    <section aria-labelledby="mentoring-stages" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="mentoring-stages" className={researchHeading}>Working with a faculty mentor</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {mentoringStages.map(({ icon, title, text }, idx) => (
          <article key={title} className={`${researchCard} border-t-4 border-t-[#177249]`}>
            <div className="flex items-center justify-between gap-2">
              <ResearchIcon icon={icon} />
              <span className="rounded-full bg-[#edf5ef] px-2.5 py-0.5 text-xs font-bold text-[#177249]">Stage 0{idx + 1}</span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{text}</p>
          </article>
        ))}
      </div>
    </section>

    {/* 3. Mentor & Student Expectations */}
    <section aria-labelledby="mentoring-commitments" className="reveal-on-scroll acad-reveal">
      <div className="mb-6 flex items-center gap-3">
        <ResearchIcon icon={BookOpenCheck} />
        <h2 id="mentoring-commitments" className={researchHeading}>Shared Mentoring Commitments</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {mentoringCommitments.map(({ role, items }) => (
          <article key={role} className={`${researchCard} border-l-4 border-l-[#ff8c00]`}>
            <h3 className="text-lg font-bold text-[#153b2a]">{role}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#384c40]">
              {items.map(item => (
                <li key={item} className="flex items-start gap-2.5 rounded-xl bg-[#f8fbf8] p-3">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>

    {/* 4. Recognised Supervisors */}
    <section
      aria-labelledby="recognised-supervisors"
      className="reveal-on-scroll acad-reveal grid items-center gap-6 rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#eff6f1] p-6 sm:p-9 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div>
        <h2 id="recognised-supervisors" className={researchHeading}>University-recognised doctoral supervisors</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-[#43534a]">
          Ph.D. supervision requires formal university recognition. Check Bengaluru City University’s research-centre and admission notices, and confirm the supervisor’s recognised subject area and availability with the university before applying.
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <li><ResearchSource href={researchSources.universityCentres}>University research centre notices</ResearchSource></li>
          <li>
            <Link to="/contact" className={researchLink}>
              Contact SJRC about project mentoring <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </div>
      <div className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-xs">
        <p className="text-xs font-bold uppercase tracking-wider text-[#9a4a00]">Verification Checklist</p>
        <ul className="mt-3 space-y-2 text-sm text-[#384c40]">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
            <span>Confirm university recognition of the research centre</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
            <span>Verify supervisor subject area &amp; seat availability</span>
          </li>
        </ul>
      </div>
    </section>

    {/* 5. Research Proposal / Synopsis Structure */}
    <section aria-labelledby="synopsis-structure" className="reveal-on-scroll acad-reveal">
      <h2 id="synopsis-structure" className={`${researchHeading} mb-6`}>
        Recommended One-Page Synopsis Structure
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { part: '1. Title & Objective', detail: 'Clear working title and 2–3 measurable questions the study aims to answer.' },
          { part: '2. Literature Context', detail: 'Brief summary of existing studies and the specific gap your project addresses.' },
          { part: '3. Methodology & Tools', detail: 'Laboratory equipment, datasets, survey instruments, or software required.' },
          { part: '4. Timeline & Outcome', detail: 'Weekly milestones and expected deliverable (report, prototype, or paper).' },
        ].map(({ part, detail }) => (
          <div key={part} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-5 shadow-xs">
            <h3 className="text-base font-bold text-[#153b2a]">{part}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#43534a] sm:text-sm">{detail}</p>
          </div>
        ))}
      </div>
    </section>
  </ResearchLayout>
);

export default ResearchGuides;
