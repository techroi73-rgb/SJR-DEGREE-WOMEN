import { ArrowRight, CheckCircle2, FileCheck2, FilePlus2, FileSearch, Globe, LockKeyhole, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ResearchIcon, ResearchLayout, ResearchSource, researchCard, researchHeading, researchLink } from './ResearchLayout';
import { researchSources } from './researchSources';

const patentStages = [
  {
    icon: FilePlus2,
    title: 'Filed',
    text: 'An application has been submitted. The application number can be used to track later events in the registry.',
  },
  {
    icon: Globe,
    title: 'Published',
    text: 'Application details have been made public. The publication record identifies the application and its publication date.',
    href: researchSources.patentPublication,
    link: 'Patents Act, section 11A',
  },
  {
    icon: FileCheck2,
    title: 'Granted',
    text: 'The Patent Office has granted the patent. Check the grant number and date in the registry and verify its current legal status.',
    href: researchSources.patentGrant,
    link: 'Patents Act, section 43',
  },
];

const preDisclosureChecklist = [
  {
    title: 'Document Technical Novelty',
    detail: 'Maintain dated lab notebooks, prototype diagrams, and performance observations establishing how the invention works.',
  },
  {
    title: 'Record Contributor Credits',
    detail: 'Clearly identify all student and faculty inventors and confirm institutional or departmental project ownership.',
  },
  {
    title: 'Consult Prior to Publication',
    detail: 'Discuss IP filing options with your mentor and the Research Cell before conference presentations or journal submission.',
  },
];

const ResearchPatents = () => (
  <ResearchLayout page="patents" related={['activities', 'publications', 'guides']}>
    {/* 1. Clean Patent Search Hero */}
    <section
      aria-labelledby="patent-search"
      className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          <FileSearch className="size-3.5" aria-hidden="true" />
          Intellectual Property &amp; Registry
        </span>
        <h2 id="patent-search" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Find and verify a patent record
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
          Use the Indian Patent Office’s public search to look up published applications and grants. Search by application number where available, or by applicant, inventor or invention title. For a filing associated with SJRC, ask the college for the reference number so you can locate the exact record.
        </p>
        <a
          href={researchSources.patentSearch}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#e07b00]"
        >
          Indian Patent Office public search
        </a>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
        <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Registry Search Tips</p>
        <ul className="space-y-2 text-sm text-green-50/95">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>Search by exact application number when available</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>Filter by applicant, inventor name, or title keywords</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
            <span>Verify current legal status &amp; grant date in registry</span>
          </li>
        </ul>
      </div>
    </section>

    {/* 2. Reading a Patent's Status */}
    <section aria-labelledby="patent-stages" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="patent-stages" className={researchHeading}>Reading a patent’s status</h2>
      </div>
      <ol className="grid gap-5 md:grid-cols-3">
        {patentStages.map(({ icon, title, text, href, link }, idx) => (
          <li key={title} className={`${researchCard} flex flex-col justify-between border-t-4 border-t-[#ff8c00]`}>
            <div>
              <div className="flex items-center justify-between gap-2">
                <ResearchIcon icon={icon} />
                <span className="text-xl font-extrabold text-[#177249]/30">0{idx + 1}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#153b2a]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{text}</p>
            </div>
            {href && (
              <div className="mt-4 border-t border-[#e5ede7] pt-3">
                <ResearchSource href={href}>{link}</ResearchSource>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>

    {/* 3. Pre-Disclosure IP Checklist */}
    <section aria-labelledby="ip-checklist" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
      <div className="mb-6 flex items-center gap-3">
        <ResearchIcon icon={ShieldCheck} />
        <h2 id="ip-checklist" className={researchHeading}>Pre-Disclosure Intellectual Property Checklist</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {preDisclosureChecklist.map(({ title, detail }) => (
          <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
            <h3 className="text-base font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
          </div>
        ))}
      </div>
    </section>

    {/* 4. Before Sharing an Invention Publicly */}
    <section aria-labelledby="before-disclosure" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#177249] bg-[#f8fbf8] p-6 sm:p-9">
      <div className="flex flex-wrap items-start gap-5">
        <ResearchIcon icon={LockKeyhole} />
        <div className="min-w-0 flex-1">
          <h2 id="before-disclosure" className={researchHeading}>Before sharing an invention publicly</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-[#43534a]">
            Document what the invention does, how it was developed and who contributed. Discuss possible intellectual property protection and ownership with your faculty mentor or the Research Cell before publishing a paper, presenting a poster or demonstrating the work in public.
          </p>
          <Link to="/contact" className={`mt-5 text-sm ${researchLink}`}>
            Contact the college about intellectual property <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>

    {/* 5. Types of Academic Intellectual Property */}
    <section aria-labelledby="ip-types" className="reveal-on-scroll acad-reveal">
      <h2 id="ip-types" className={`${researchHeading} mb-6`}>
        Types of Intellectual Property in Academic Work
      </h2>
      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            type: 'Patents',
            detail: 'Protect novel technical inventions, chemical processes, devices, or industrial apparatus with practical utility.',
          },
          {
            type: 'Copyrights',
            detail: 'Protect original literary works, research monographs, software codebases, datasets, and instructional manuals.',
          },
          {
            type: 'Industrial Designs',
            detail: 'Protect distinctive visual shapes, patterns, or physical configurations of student or faculty prototypes.',
          },
        ].map(({ type, detail }) => (
          <div key={type} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-white p-6 shadow-xs">
            <h3 className="text-lg font-bold text-[#153b2a]">{type}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
          </div>
        ))}
      </div>
    </section>
  </ResearchLayout>
);

export default ResearchPatents;
