import {
  ArrowRight, Award, BookOpen, CheckCircle2, ClipboardCheck,
  FileCheck2, GraduationCap, ShieldCheck, Sparkles, Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdmissionsLayout } from '@/components/layout/AdmissionsLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const governmentSchemes = [
  {
    title: 'State Scholarship Portal (SSP)',
    category: 'Government of Karnataka',
    description: 'Post-Matric and fee reimbursement scholarships for eligible Karnataka domicile students across SC, ST, OBC, and Minority categories.',
  },
  {
    title: 'National Scholarship Portal (NSP)',
    category: 'Central Government Schemes',
    description: 'Central Sector, Minority, and Pragati / Post-Matric schemes administered through the National Scholarship Portal.',
  },
  {
    title: 'SC / ST / Cat-I & OBC Support',
    category: 'Social Welfare & Backward Classes',
    description: 'Fee concession and maintenance assistance as per Karnataka Social Welfare and Backward Classes Welfare Department norms.',
  },
  {
    title: 'Minority & EWS Assistance',
    category: 'Merit-Cum-Means',
    description: 'Financial support schemes for eligible minority and economically weaker section students pursuing undergraduate or postgraduate degrees.',
  },
];

const institutionalAwards = [
  {
    icon: Award,
    title: 'SJR Management Fee Concession',
    description: 'Need-based and merit-oriented fee assistance reviewed by the Management & Scholarship Committee for deserving students.',
  },
  {
    icon: GraduationCap,
    title: 'Endowment & Rank-Holder Prizes',
    description: 'Annual endowment awards recognising academic excellence across Commerce, Science, Humanities, and Management streams.',
  },
  {
    icon: Users,
    title: 'Scholarship Committee Guidance',
    description: 'Dedicated faculty committee assisting students with SSP/NSP portal registration, Aadhaar seeding, and document verification.',
  },
];

const committeeSteps = [
  { step: '01', title: 'Check Eligibility', detail: 'Review scheme criteria, income ceiling, and previous academic marks.' },
  { step: '02', title: 'Submit Portal / College Form', detail: 'Apply on SSP/NSP or submit the Management Scholarship Application.' },
  { step: '03', title: 'Committee Verification', detail: 'Present original income, caste, and marks cards to the Scholarship Committee.' },
];

const Scholarships = () => {
  useScrollReveal();

  return (
    <AdmissionsLayout
      pageTitle="Scholarships & Scholarship Committee"
      breadcrumbPath="Scholarships"
      category="Admissions"
      branded
    >
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:space-y-14 sm:px-6 sm:py-14 lg:px-8">
        {/* 1. Clean Scholarships Hero */}
        <section
          aria-labelledby="scholarships-hero"
          className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Financial Support &amp; Welfare
            </span>
            <h2 id="scholarships-hero" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Scholarships &amp; Scholarship Committee
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
              SJR College for Women is committed to ensuring that financial constraints do not stand in the way of higher education. The Scholarship Committee guides students through Government (SSP/NSP), Endowment, and Management scholarship opportunities.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/admissions/management-scholarship"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#e07b00]"
              >
                Apply for Management Scholarship <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/admissions/scholarship-policy"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20"
              >
                Read Scholarship Policy
              </Link>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Committee Mandate</p>
            <ul className="space-y-2.5 text-sm text-green-50/95">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                <span>Timely awareness of State (SSP) &amp; National (NSP) deadlines</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                <span>Verification of income, caste &amp; academic eligibility records</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                <span>Transparent review of Management &amp; Endowment awards</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 2. Government & External Scholarship Schemes */}
        <section aria-labelledby="govt-scholarships" className="reveal-on-scroll acad-reveal">
          <div className="mb-6">
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 id="govt-scholarships" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Government &amp; Portal-Based Scholarships
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {governmentSchemes.map(({ title, category, description }) => (
              <article
                key={title}
                className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs"
              >
                <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                  {category}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Institutional & Endowment Support */}
        <section aria-labelledby="institutional-scholarships" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">SJR Institutional Support</p>
            <h2 id="institutional-scholarships" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Management &amp; Endowment Assistance
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {institutionalAwards.map(({ icon: Icon, title, description }) => (
              <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
                <span className="acad-icon mb-4 grid size-11 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. 3-Step Verification Process + Required Docs */}
        <section className="reveal-on-scroll acad-reveal grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:p-8">
            <div className="mb-5 flex items-center gap-2.5 text-[#177249]">
              <ClipboardCheck className="size-5" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#153b2a]">Verification Workflow</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {committeeSteps.map(({ step, title, detail }) => (
                <div key={step} className="acad-card rounded-2xl border border-[#e3ede6] bg-[#f8fbf8] p-4">
                  <span className="text-lg font-extrabold text-[#ff8c00]">{step}</span>
                  <h3 className="mt-2 text-sm font-bold text-[#153b2a]">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#43534a]">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#f8fbf8] p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-[#177249]">
                <FileCheck2 className="size-5" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#153b2a]">Essential Checklist</h2>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#384c40]">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>Aadhaar-seeded bank account</span>
                </li>
                <li className="flex items-center gap-2">
                  <BookOpen className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>Previous year marks cards</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>Valid Income &amp; Caste Certificate</span>
                </li>
              </ul>
            </div>
            <Link
              to="/admissions/management-scholarship"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#177249] underline underline-offset-4 hover:decoration-[#ff8c00]"
            >
              Open Management Scholarship Form <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 5. Portal Tips & Student Advisory */}
        <section aria-labelledby="portal-tips" className="reveal-on-scroll acad-reveal">
          <h2 id="portal-tips" className="mb-6 text-2xl font-bold text-[#153b2a] sm:text-3xl">
            Important Tips for SSP &amp; NSP Applicants
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Aadhaar & Bank Seeding',
                detail: 'Ensure your bank account is active and seeded with your Aadhaar number (NPCI mapped) for direct benefit transfer.',
              },
              {
                title: 'Name & Record Consistency',
                detail: 'Verify that your name matches across SSLC marks card, Aadhaar, Income Certificate, and college admission records.',
              },
              {
                title: 'Timely Renewal & Hardcopy',
                detail: 'Submit a printed copy of your online SSP/NSP acknowledgement to the college Scholarship Committee before the notified deadline.',
              },
            ].map(({ title, detail }) => (
              <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs">
                <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdmissionsLayout>
  );
};

export default Scholarships;
