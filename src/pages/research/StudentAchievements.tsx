import { Award, BookOpen, CheckCircle2, CircuitBoard, Cpu, Medal, Network, Sparkles } from 'lucide-react';
import { ResearchIcon, ResearchLayout, ResearchSource, researchCard, researchHeading } from './ResearchLayout';
import { researchSources } from './researchSources';

const studentWorkCards = [
  {
    icon: CircuitBoard,
    title: 'Working prototypes',
    text: 'Computer Science students built a home-automation model, a vehicle prototype that used voice control and obstacle detection, and an Internet of Things attendance system.',
    href: researchSources.selfStudy,
    label: 'Self-Study Report, metric 3.2.1 (PDF)',
  },
  {
    icon: BookOpen,
    title: 'Student research papers',
    text: 'In Chemistry, the college reported two published papers and two more accepted for publication through an initiative to help students share their research in journals.',
    href: researchSources.selfStudy,
    label: 'Self-Study Report, metric 3.2.1 (PDF)',
  },
  {
    icon: Network,
    title: 'Computer network models',
    text: 'The model presentation held on 15 November 2025 recorded 57 participants, according to the college’s Mandatory Disclosures.',
    href: researchSources.disclosures,
    label: 'Mandatory Disclosures 2025–26, section 17 (PDF)',
  },
];

const prototypeHighlights = [
  {
    title: 'Home-Automation Model',
    domain: 'Computer Science · IoT',
    summary: 'Prototype demonstrating automated switching and device control built by undergraduate Computer Science students.',
  },
  {
    title: 'Voice-Controlled Obstacle Vehicle',
    domain: 'Embedded & Sensors',
    summary: 'Working vehicle model integrating voice commands with obstacle-detection sensing.',
  },
  {
    title: 'IoT Attendance System',
    domain: 'Applied Computing',
    summary: 'Student-built Internet of Things prototype automating classroom attendance recording.',
  },
];

const StudentAchievements = () => (
  <ResearchLayout page="studentAchievements" related={['activities', 'enrollment', 'guides']}>
    {/* 1. Clean Student Innovation Hero */}
    <section
      aria-labelledby="student-hero"
      className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Student Innovation &amp; Honours
        </span>
        <h2 id="student-hero" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Student work in research and technology
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
          The college’s Self-Study Report documents students building working models in Computer Science and contributing to journal papers in Chemistry. Its 2025–26 disclosures also record a student model presentation on computer networks.
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-3.5">
        {[
          { value: '57', label: 'Network Model Participants' },
          { value: '4', label: 'Chemistry Student Papers' },
          { value: '3+', label: 'IoT & Automation Models' },
          { value: '2021–22', label: 'Endowment Honours' },
        ].map(({ value, label }) => (
          <div key={label} className="acad-card rounded-2xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur-xs">
            <dd className="text-2xl font-extrabold tabular-nums text-[#ffcf80]">{value}</dd>
            <dt className="mt-1 text-xs font-medium text-green-50/90">{label}</dt>
          </div>
        ))}
      </dl>
    </section>

    {/* 2. Student Research & Technology Cards */}
    <section aria-labelledby="student-projects" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="student-projects" className={researchHeading}>Student Innovation &amp; Publications</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {studentWorkCards.map(({ icon, title, text, href, label }) => (
          <article key={title} className={`${researchCard} flex flex-col justify-between border-t-4 border-t-[#177249]`}>
            <div>
              <ResearchIcon icon={icon} />
              <h3 className="mt-4 text-lg font-bold text-[#153b2a]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{text}</p>
            </div>
            <div className="mt-4 border-t border-[#e5ede7] pt-3">
              <ResearchSource href={href}>{label}</ResearchSource>
            </div>
          </article>
        ))}
      </div>
    </section>

    {/* 3. Documented Working Prototypes Breakdown */}
    <section aria-labelledby="prototype-breakdown" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-white text-[#177249]">
          <Cpu className="size-5" aria-hidden="true" />
        </span>
        <h2 id="prototype-breakdown" className={researchHeading}>Documented Computer Science Prototypes</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {prototypeHighlights.map(({ title, domain, summary }) => (
          <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-5 shadow-xs">
            <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">{domain}</span>
            <h3 className="mt-3 text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{summary}</p>
          </div>
        ))}
      </div>
    </section>

    {/* 4. Student Publication & Exhibition Highlights */}
    <section aria-labelledby="student-publication-highlights" className="reveal-on-scroll acad-reveal grid gap-5 md:grid-cols-2">
      <div className={`${researchCard} border-l-4 border-l-[#177249]`}>
        <div className="flex items-center gap-3">
          <ResearchIcon icon={Award} />
          <h3 className="text-lg font-bold text-[#153b2a]">Chemistry Student Research Initiative</h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#43534a]">
          Under faculty mentorship in the Department of Chemistry, students co-authored research manuscripts resulting in two published journal articles and two additional accepted papers recorded in the NAAC Self-Study Report.
        </p>
        <ul className="mt-4 space-y-2 text-xs font-semibold text-[#177249]">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            <span>2 Published Research Papers</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            <span>2 Accepted Manuscripts</span>
          </li>
        </ul>
      </div>

      <div className={`${researchCard} border-l-4 border-l-[#ff8c00]`}>
        <div className="flex items-center gap-3">
          <ResearchIcon icon={Network} />
          <h3 className="text-lg font-bold text-[#153b2a]">Computer Network Model Exhibition</h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#43534a]">
          Held on 15 November 2025 with 57 student participants presenting network topology models, hardware demonstrations, and protocol explanations as documented in Mandatory Disclosures 2025–26.
        </p>
        <div className="mt-4">
          <ResearchSource href={researchSources.disclosures}>Mandatory Disclosures 2025–26, section 17 (PDF)</ResearchSource>
        </div>
      </div>
    </section>

    {/* 5. Academic Prizes */}
    <section
      aria-labelledby="student-prizes"
      className="reveal-on-scroll acad-reveal grid gap-6 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-xl sm:p-9 md:grid-cols-[0.9fr_1.1fr] md:gap-8"
    >
      <div className="self-center">
        <span className="inline-grid size-11 place-items-center rounded-xl bg-white/15 text-[#ffcf80]">
          <Medal className="size-5" aria-hidden="true" />
        </span>
        <h2 id="student-prizes" className="mt-4 text-2xl font-bold sm:text-3xl">Academic prizes</h2>
        <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
          Selected Commerce honours from the college’s 2021–22 endowment prize and scholarship record.
        </p>
        <a
          href={researchSources.studentPrizes}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#ff8c00] px-4 py-2 text-xs font-bold text-white hover:bg-[#e07b00]"
        >
          Endowment prizes and scholarships 2021–22 (PDF)
        </a>
      </div>
      <dl className="divide-y divide-white/15 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xs">
        <div className="p-5">
          <dt className="font-bold text-[#ffcf80]">Sanjay Aradhya</dt>
          <dd className="mt-1 text-sm leading-relaxed text-green-50/90">
            Recognised as the top-performing Commerce student in the endowment prize record.
          </dd>
        </div>
        <div className="p-5">
          <dt className="font-bold text-[#ffcf80]">Deenanivash and Nikita R</dt>
          <dd className="mt-1 text-sm leading-relaxed text-green-50/90">
            Named for the Dhananjaya Endowment, which recognises high achievement in third-year B.Com.
          </dd>
        </div>
      </dl>
    </section>
  </ResearchLayout>
);

export default StudentAchievements;
