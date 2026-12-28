import { ArrowRight, BriefcaseBusiness, Building2, ClipboardList, GraduationCap, MonitorCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlacementLayout } from '@/components/layout/PlacementLayout';
import { availableProgrammes } from '@/data/institute';
import { placementSources } from '@/data/placementRecords';
import { PlacementCards, PlacementReportLinks, placementAction, placementHeading } from './PlacementContent';

const recruiterBrief = [
  { icon: BriefcaseBusiness, title: 'Share the opportunity', description: 'Include the role description, location, key responsibilities, and expected start date.' },
  { icon: GraduationCap, title: 'Specify eligibility', description: 'Indicate the programmes, skills, and academic requirements relevant to the role.' },
  { icon: ClipboardList, title: 'Outline selection', description: 'Provide the proposed dates, assessment stages, and details students need to prepare.' },
];

const campusDriveFacilities = [
  {
    src: '/images/submitted-infra/auditorium-2.webp',
    title: 'Auditorium for Pre-Placement Talks',
    description: '800-seat auditorium equipped with audio-visual systems for company briefings and orientation sessions.',
    icon: Users,
  },
  {
    src: '/images/gallery-drive/labs-1.webp',
    title: 'Computer Labs for Online Assessments',
    description: 'Wi-Fi enabled computer laboratories supporting online aptitude tests, coding rounds, and technical evaluations.',
    icon: MonitorCheck,
  },
];

const PlacementBrochure = () => (
  <PlacementLayout page="brochure" related={['companies', 'statistics', 'collaboration']}>
    {/* 1. Split Hero Banner (No Image) */}
    <section
      aria-labelledby="brochure-hero"
      className="about-animate-up grid items-center gap-8 overflow-hidden rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.25fr_0.75fr]"
    >
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          <Building2 size={14} aria-hidden="true" />
          Recruiter Information Pack · DISHA
        </span>
        <h2 id="brochure-hero" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Partner with SJR College for Women
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
          Use this page to prepare an employer enquiry, explore our six undergraduate and postgraduate talent streams,
          and review the college’s published placement records.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#e07b00]"
          >
            Request Current Brochure <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={placementSources.reports}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
          >
            View Activity Report (PDF)
          </a>
        </div>
      </div>

      <dl className="grid gap-3">
        {[
          { value: '6', label: 'UG & PG Degree Programmes' },
          { value: '800-Seat', label: 'Auditorium for Pre-Placement Talks' },
          { value: 'Wi-Fi Labs', label: 'Online Assessment Facilities' },
        ].map(({ value, label }) => (
          <div key={label} className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 backdrop-blur-xs">
            <dt className="text-xs font-medium text-green-50/90">{label}</dt>
            <dd className="text-base font-extrabold text-[#ffcf80] sm:text-lg">{value}</dd>
          </div>
        ))}
      </dl>
    </section>

    {/* 2. Recruiter Briefing */}
    <section aria-labelledby="recruiter-brief" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="recruiter-brief" className={placementHeading}>Recruiter briefing</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#43534a] sm:text-base">
          Share your hiring requirements in three quick steps so the Placement Cell can coordinate scheduling and student readiness.
        </p>
      </div>
      <PlacementCards items={recruiterBrief} />
    </section>

    {/* 3. Programmes Offered */}
    <section aria-labelledby="recruiter-programmes" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Graduate &amp; Postgraduate Talent Pool</p>
          <h2 id="recruiter-programmes" className={placementHeading}>Programmes offered</h2>
        </div>
        <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#177249]">
          6 Degree Programmes
        </span>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {availableProgrammes.map(programme => (
          <li key={programme.id}>
            <Link
              to={programme.href}
              className="acad-card group flex h-full flex-col justify-between rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-xs transition-colors hover:border-[#177249]"
            >
              <div>
                <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                  {programme.name}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#153b2a] group-hover:text-[#177249]">
                  {programme.fullName}
                </h3>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#9a4a00]">
                Explore curriculum <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>

    {/* 4. Campus Drive Infrastructure */}
    <section aria-labelledby="drive-infrastructure" className="reveal-on-scroll acad-reveal">
      <h2 id="drive-infrastructure" className={`${placementHeading} mb-6`}>Campus Facilities for Recruitment Drives</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {campusDriveFacilities.map(({ src, title, description, icon: Icon }) => (
          <article key={title} className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={src} alt={title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="border-t-2 border-[#ff8c00] p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-[#177249]">
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>

    {/* 5. Student Skill & Value-Added Certifications */}
    <section aria-labelledby="recruiter-certifications" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#f8fbf8] p-6 sm:p-9">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Skill Enrichment</p>
        <h2 id="recruiter-certifications" className={placementHeading}>Value-Added Training Completed by Students</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Tally Prime with GST', detail: 'Practical accounting, inventory, voucher entry, and GST filing workflows.' },
          { title: 'Advanced Excel', detail: 'Spreadsheet modelling, pivot tables, lookup functions, and business analysis.' },
          { title: 'Python Programming', detail: 'Foundational scripting and problem-solving for computing and science learners.' },
          { title: 'KSDC Employability Skills', detail: 'Structured workplace readiness training with Karnataka Skill Development Corporation.' },
          { title: 'BFSI Domain Training', detail: 'Orientation to banking operations, financial services, and insurance workflows.' },
          { title: 'Communication Skills', detail: 'Spoken English, presentation confidence, group discussion, and interview etiquette.' },
        ].map(({ title, detail }) => (
          <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-2xs">
            <h3 className="text-base font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#43534a] sm:text-sm">{detail}</p>
          </div>
        ))}
      </div>
    </section>

    {/* 6. Published Placement Documents */}
    <section aria-labelledby="recruiter-documents" className="reveal-on-scroll acad-reveal">
      <h2 id="recruiter-documents" className={`${placementHeading} mb-5`}>Published placement documents</h2>
      <PlacementReportLinks reports={[
        { label: 'Placement Cell activity reports', href: placementSources.reports, description: 'Read the college’s records of recruitment, workshops, and career preparation.' },
        { label: '2025–26 Mandatory Disclosures', href: placementSources.disclosure, description: 'Review the reported provisional placement entries for 2024–25.' },
      ]} />
      <Link to="/contact" className={`${placementAction} mt-6`}>
        Contact Placement Cell <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </Link>
    </section>
  </PlacementLayout>
);

export default PlacementBrochure;
