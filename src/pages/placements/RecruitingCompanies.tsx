import { ArrowRight, ArrowUpRight, Building2, ClipboardCheck, FileText, MessagesSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlacementLayout } from '@/components/layout/PlacementLayout';
import { placementSources } from '@/data/placementRecords';
import infosys from '@/assets/homepage/infosys.svg';
import tcs from '@/assets/recruiter-tcs.jpg';
import capgemini from '@/assets/homepage/capgemini.svg';
import accenture from '@/assets/recruiter-accenture.jpg';
import wipro from '@/assets/recruiter-wipro.jpg';
import ibm from '@/assets/recruiter-ibm.jpg';
import { PlacementCards, PlacementReportLinks, placementAction, placementHeading } from './PlacementContent';

const technologyEmployers = [
  { name: 'Infosys', logo: infosys },
  { name: 'Tata Consultancy Services', logo: tcs },
  { name: 'Capgemini', logo: capgemini },
  { name: 'Accenture', logo: accenture },
  { name: 'Wipro', logo: wipro },
  { name: 'IBM', logo: ibm },
];

const otherRecords = [
  { name: 'HDFC', context: 'Named in the college’s campus recruitment overview.' },
  { name: 'ICICI Prudential', context: 'Listed in the 2017–18 placement report and 2023–24 campus drive.' },
  { name: 'Q-Spiders Campus Connect', context: 'Recruited 19 BCA/B.Sc (CS) and 20 B.Com/BBA students in 2023–24.' },
  { name: 'Muthoot Finance', context: 'Listed in the 2024–25 provisional placement records.' },
  { name: 'Nivara Housing Finance', context: 'Listed in the 2024–25 provisional placement records.' },
  { name: 'HR-Spectrum', context: 'Listed in the 2024–25 provisional placement records.' },
];

const recruitment = [
  { icon: FileText, title: 'Share the role', description: 'Employers send the role description, eligibility requirements, and proposed selection dates to the Placement Cell.' },
  { icon: MessagesSquare, title: 'Brief and prepare students', description: 'The cell shares opportunity details with eligible students, who can review the role and prepare for the employer’s selection stages.' },
  { icon: ClipboardCheck, title: 'Complete selection', description: 'Employers conduct the required assessments and interviews. Selected candidates follow the employer’s documentation and joining instructions.' },
];

const RecruitingCompanies = () => (
  <PlacementLayout page="companies" related={['brochure', 'statistics', 'collaboration']}>
    {/* 1. Split Hero (No Image) */}
    <section className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.25fr_0.75fr]">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          <Building2 size={14} aria-hidden="true" />
          Campus Recruitment Network
        </span>
        <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          IT, Consulting &amp; Financial Services Employers
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
          The Placement Cell coordinates campus recruitment drives, off-campus referrals, and job fairs connecting graduating students with leading technology, banking, and corporate employers.
        </p>

        <div className="mt-6">
          <a
            href={placementSources.cell}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#e07b00]"
          >
            College Placement Cell overview <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      <dl className="grid gap-3">
        {[
          { value: '6', label: 'IT & Consulting Employers' },
          { value: '6+', label: 'BFSI & Tech Partners' },
          { value: 'DISHA', label: 'Campus Recruitment Cell' },
        ].map(({ value, label }) => (
          <div key={label} className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 backdrop-blur-xs">
            <dt className="text-xs font-medium text-green-50/90">{label}</dt>
            <dd className="text-base font-extrabold text-[#ffcf80] sm:text-lg">{value}</dd>
          </div>
        ))}
      </dl>
    </section>

    {/* 2. IT and Consulting Logo Grid */}
    <section aria-labelledby="placement-employers" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="placement-employers" className={placementHeading}>IT and consulting employers</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#43534a]">
          The college’s Placement Cell identifies these employers in its campus recruitment overview.
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {technologyEmployers.map(({ name, logo }) => (
          <li
            key={name}
            className="acad-card flex min-w-0 flex-col items-center justify-center gap-3 rounded-2xl border border-[#d6e6dc] bg-white px-4 py-6 text-center shadow-xs"
          >
            <div className="grid h-14 w-full place-items-center">
              <img src={logo} alt={name} className="max-h-12 w-full max-w-28 object-contain" loading="lazy" decoding="async" />
            </div>
            <h3 className="text-xs font-bold leading-snug text-[#153b2a] sm:text-sm">{name}</h3>
          </li>
        ))}
      </ul>
    </section>

    {/* 3. Financial Services & Other Recorded Employers */}
    <section aria-labelledby="other-placement-records" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#eff6f1] p-6 sm:p-9">
      <h2 id="other-placement-records" className={placementHeading}>Financial services and other recorded employers</h2>
      <ul className="mb-6 mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {otherRecords.map(({ name, context }) => (
          <li key={name} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-2xs">
            <h3 className="text-base font-bold text-[#177249]">{name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{context}</p>
          </li>
        ))}
      </ul>
      <PlacementReportLinks reports={[
        { label: '2017–18 placement report', href: placementSources.archive, description: 'Historical placement entries, including ICICI Prudential.' },
        { label: '2025–26 Mandatory Disclosures', href: placementSources.disclosure, description: 'Section 16 includes provisional placements for 2024–25.' },
      ]} />
    </section>

    {/* 4. Industry Sectors Hiring SJRC Graduates */}
    <section aria-labelledby="hiring-sectors" className="reveal-on-scroll acad-reveal">
      <h2 id="hiring-sectors" className={`${placementHeading} mb-6`}>Key Sectors Engaging SJRC Graduates</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { sector: 'IT & Software Services', roles: 'Associate software, testing, support, and computing operations.' },
          { sector: 'Banking & Financial Services', roles: 'Retail banking, insurance advisory, and financial operations.' },
          { sector: 'Accounting & Corporate Tax', roles: 'Bookkeeping, GST compliance, audit support, and payroll.' },
          { sector: 'Management & HR Operations', roles: 'Business coordination, talent acquisition, and client service.' },
        ].map(({ sector, roles }) => (
          <div key={sector} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-5 shadow-xs">
            <h3 className="text-base font-bold text-[#153b2a]">{sector}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#43534a] sm:text-sm">{roles}</p>
          </div>
        ))}
      </div>
    </section>

    {/* 5. How Recruitment Works */}
    <section aria-labelledby="recruitment-process" className="reveal-on-scroll acad-reveal">
      <h2 id="recruitment-process" className={`${placementHeading} mb-6 border-b border-[#177249]/20 pb-3`}>How recruitment works</h2>
      <PlacementCards items={recruitment} />
      <Link to="/contact" className={`${placementAction} mt-6`}>
        Discuss a recruitment opportunity <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </Link>
    </section>
  </PlacementLayout>
);

export default RecruitingCompanies;
