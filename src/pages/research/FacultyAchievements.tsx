import { Award, CheckCircle2, GraduationCap, Presentation, Sparkles, UsersRound } from 'lucide-react';
import { ResearchIcon, ResearchLayout, ResearchSource, researchCard, researchHeading } from './ResearchLayout';
import { researchSources } from './researchSources';

const institutionalImpact = [
  {
    icon: Sparkles,
    title: 'Multi-Disciplinary Mentorship',
    detail: 'Faculty from Chemistry, Commerce, Botany, and Computer Science guide student projects, seminars, and paper writing.',
  },
  {
    icon: Award,
    title: 'State & International Recognition',
    detail: 'Faculty research and teaching excellence have been recognised at state, national, and international academic forums.',
  },
  {
    icon: Presentation,
    title: 'Academic Dissemination',
    detail: 'Active participation in conferences, invited talks, and peer-reviewed journal reviewing strengthens campus research culture.',
  },
];

const FacultyAchievements = () => (
  <ResearchLayout page="facultyAchievements" related={['publications', 'guides', 'activities']}>
    {/* 1. Clean Recognition Hero */}
    <section
      aria-labelledby="faculty-recognition"
      className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          <Award className="size-3.5" aria-hidden="true" />
          Academic Honours
        </span>
        <h2 id="faculty-recognition" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Faculty recognition in the college record
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-green-50/90 sm:text-base">
          The 2020–21 Annual Report records distinctions earned by faculty in Chemistry and Commerce. These highlights cover research, conference presentation and teaching excellence.
        </p>
        <div className="mt-6">
          <a
            href={researchSources.facultyAwards}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#e07b00]"
          >
            Annual Report 2020–21, section XV (PDF)
          </a>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
        <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Areas of Recognition</p>
        <ul className="space-y-2.5 text-sm text-green-50/95">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>State &amp; International Research Awards</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>Best Paper Presentation &amp; Teaching Distinctions</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>Research Cell Leadership &amp; Student Mentoring</span>
          </li>
        </ul>
      </div>
    </section>

    {/* 2. Awardee Spotlight Cards */}
    <section aria-label="Recognised faculty" className="reveal-on-scroll acad-reveal grid gap-6 md:grid-cols-2">
      <article className={`${researchCard} border-t-4 border-t-[#ff8c00]`}>
        <div className="flex items-center justify-between gap-3">
          <ResearchIcon icon={Award} />
          <span className="rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">Department of Chemistry</span>
        </div>
        <h3 className="mt-4 text-2xl font-bold text-[#153b2a]">Dr. Mylarappa M</h3>
        <ul className="mt-4 space-y-2.5 border-t border-[#e5ede7] pt-4 text-sm text-[#384c40]">
          <li className="flex items-center gap-2 rounded-xl bg-[#f8fbf8] p-3">
            <CheckCircle2 className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
            <span>Young Research Award</span>
          </li>
          <li className="flex items-center gap-2 rounded-xl bg-[#f8fbf8] p-3">
            <CheckCircle2 className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
            <span>Best paper presentation award</span>
          </li>
        </ul>
      </article>

      <article className={`${researchCard} border-t-4 border-t-[#ff8c00]`}>
        <div className="flex items-center justify-between gap-3">
          <ResearchIcon icon={GraduationCap} />
          <span className="rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">Department of Commerce</span>
        </div>
        <h3 className="mt-4 text-2xl font-bold text-[#153b2a]">Shobha Rani R</h3>
        <ul className="mt-4 space-y-2.5 border-t border-[#e5ede7] pt-4 text-sm text-[#384c40]">
          <li className="flex items-center gap-2 rounded-xl bg-[#f8fbf8] p-3">
            <CheckCircle2 className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
            <span>State-level best teacher award (2018)</span>
          </li>
          <li className="flex items-center gap-2 rounded-xl bg-[#f8fbf8] p-3">
            <CheckCircle2 className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
            <span>International-level best research scholar award</span>
          </li>
          <li className="flex items-center gap-2 rounded-xl bg-[#f8fbf8] p-3">
            <CheckCircle2 className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
            <span>Outstanding educator distinction at the 2019 South Indian Women’s Achievers Award</span>
          </li>
        </ul>
      </article>
    </section>

    {/* 3. Institutional Impact Pillars */}
    <section aria-labelledby="faculty-impact" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="faculty-impact" className={researchHeading}>How Faculty Research Enriches Student Learning</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {institutionalImpact.map(({ icon, title, detail }) => (
          <div key={title} className={`${researchCard} border-t-4 border-t-[#177249]`}>
            <ResearchIcon icon={icon} />
            <h3 className="mt-4 text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
          </div>
        ))}
      </div>
    </section>

    {/* 4. Contributions to Research at SJRC */}
    <section aria-labelledby="faculty-contributions" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
      <h2 id="faculty-contributions" className={`${researchHeading} mb-6`}>Contributions to research at SJRC</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <article className={researchCard}>
          <ResearchIcon icon={UsersRound} />
          <h3 className="mt-4 text-lg font-bold text-[#153b2a]">Research Cell coordination</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#43534a]">
            The 2021–22 committee record lists Dr. Mylarappa M as convener. It brought together faculty from multiple disciplines to support projects and student participation in research.
          </p>
          <div className="mt-4"><ResearchSource href={researchSources.cell}>Research Cell committee record</ResearchSource></div>
        </article>
        <article className={researchCard}>
          <ResearchIcon icon={Presentation} />
          <h3 className="mt-4 text-lg font-bold text-[#153b2a]">Student publication support</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#43534a]">
            The Chemistry department supported students in developing work for journal publication. The initiative is recorded in the Self-Study Report alongside the college’s efforts to expand research participation and build technical skills.
          </p>
          <div className="mt-4"><ResearchSource href={researchSources.selfStudy}>Self-Study Report, criterion 3 (PDF)</ResearchSource></div>
        </article>
      </div>
    </section>
  </ResearchLayout>
);

export default FacultyAchievements;
