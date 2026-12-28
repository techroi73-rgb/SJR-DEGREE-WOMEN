import { ArrowRight, Building2, CheckCircle2, GraduationCap, Handshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlacementLayout } from '@/components/layout/PlacementLayout';
import { placementSources } from '@/data/placementRecords';
import { PlacementCards, PlacementReportLinks, placementAction, placementHeading } from './PlacementContent';

const collaboration = [
  { icon: GraduationCap, title: 'Skills sessions', description: 'Discuss a guest session or practical workshop that connects course material with tasks students may encounter at work.' },
  { icon: Building2, title: 'Workplace exposure', description: 'Outline how a visit, internship, or supervised project would work, including the roles and preparation expected of students.' },
  { icon: Handshake, title: 'Recruitment opportunities', description: 'Share the role, eligibility, and selection stages so the Placement Cell can discuss timing and student preparation with your organisation.' },
];

const documentedPartners = [
  'Anudip Foundation (Accounting & IT Fundamentals)',
  'Karnataka Skill Development Corporation / Nandi Foundation (Employability & Mock Interviews)',
  'Q-Spiders Campus Connect (IT, Commerce & Management Drives)',
  'Magic Bus India Foundation & Employment Exchange, Bengaluru (Mega Job Fair)',
  'DBWH – Staffing & Payroll Solution (Mega Job Fair 2024)',
];

const IndustrialCollaboration = () => (
  <PlacementLayout page="collaboration" related={['brochure', 'companies', 'activities']}>
    {/* 1. Collaboration Hero (Clean Full-Width Card without Image) */}
    <section className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.25fr_0.75fr]">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          <Handshake size={14} aria-hidden="true" />
          Industry &amp; Skill Partnerships
        </span>
        <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Work with the Placement Cell
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
          Employers and training organisations collaborate with SJR College for Women through skill workshops, mock interview panels, job fairs, and campus recruitment drives that give students clear workplace expectations.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#e07b00]"
          >
            Discuss a collaboration <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <dl className="grid gap-3">
        {[
          { value: '5+', label: 'Partner Organisations' },
          { value: '3 Modes', label: 'Skills · Visits · Drives' },
          { value: 'UG & PG', label: 'All Streams Covered' },
        ].map(({ value, label }) => (
          <div key={label} className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-xs">
            <dt className="text-xs font-medium text-green-50/90">{label}</dt>
            <dd className="text-base font-extrabold text-[#ffcf80] sm:text-lg">{value}</dd>
          </div>
        ))}
      </dl>
    </section>

    {/* 2. Collaboration Modes */}
    <section aria-labelledby="industry-collaboration" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="industry-collaboration" className={placementHeading}>Ways to Collaborate</h2>
      </div>
      <PlacementCards items={collaboration} />
    </section>

    {/* 3. Collaboration Outcomes & Value-Added Impact */}
    <section aria-labelledby="collaboration-outcomes" className="reveal-on-scroll acad-reveal">
      <h2 id="collaboration-outcomes" className={`${placementHeading} mb-6`}>Impact of Industry Partnerships on Students</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            title: 'Certificate & Practical Training',
            detail: 'Hands-on courses such as Accounting & IT Fundamentals (Tally) bridge classroom concepts with industry tools.',
          },
          {
            title: 'Mock Interviews & Feedback',
            detail: 'External partners like Nandi Foundation conduct structured mock interviews to build student confidence.',
          },
          {
            title: 'Multi-Employer Job Fairs',
            detail: 'Campus job fairs with partners like Magic Bus Foundation and DBWH connect graduates with multiple employers in one day.',
          },
        ].map(({ title, detail }) => (
          <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs">
            <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
          </div>
        ))}
      </div>
    </section>

    {/* 4. Documented Collaborations & Reports */}
    <section aria-labelledby="industry-records" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#eff6f1] p-6 sm:p-9">
      <h2 id="industry-records" className={`${placementHeading} mb-4`}>Examples from the college’s records</h2>
      <ul className="mb-6 grid gap-3 sm:grid-cols-2">
        {documentedPartners.map(partner => (
          <li key={partner} className="acad-card flex items-start gap-2.5 rounded-xl border border-[#d6e6dc] bg-white p-4 text-sm font-medium text-[#153b2a]">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
            <span>{partner}</span>
          </li>
        ))}
      </ul>
      <PlacementReportLinks reports={[
        { label: 'Anudip Foundation training collaboration', href: `${placementSources.reports}#page=5`, description: 'The 2022–23 accounting and IT fundamentals course included practical training in Tally.' },
        { label: 'Mega Job Fair collaboration', href: placementSources.jobFair, description: 'The college worked with Magic Bus Foundation and the Employment Exchange, Bengaluru, on the 2022 fair.' },
      ]} />
    </section>
  </PlacementLayout>
);

export default IndustrialCollaboration;
