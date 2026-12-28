import {
  ArrowRight, Award, CheckCircle2, ClipboardList, FileText,
  Scale, ShieldCheck, Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdmissionsLayout } from '@/components/layout/AdmissionsLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const policyPrinciples = [
  {
    icon: Scale,
    title: 'Merit & Need Transparency',
    description: 'All institutional scholarships are evaluated objectively based on academic performance, verified family income, and committee review.',
  },
  {
    icon: ShieldCheck,
    title: 'Regulatory Compliance',
    description: 'Government scholarship disbursements follow State (SSP) and National (NSP) eligibility guidelines and verification protocols.',
  },
  {
    icon: ClipboardList,
    title: 'Attendance & Conduct',
    description: 'Recipients are expected to maintain satisfactory attendance (minimum 75%) and adhere to the college’s code of conduct.',
  },
  {
    icon: Award,
    title: 'Timely Disbursement',
    description: 'Approved fee concessions and endowment awards are adjusted against tuition records or disbursed directly through verified accounts.',
  },
];

const eligibilityNorms = [
  {
    title: 'Merit-Based Concessions',
    items: [
      'Consistent academic performance in qualifying II PUC / Degree examinations',
      'Regular attendance and active participation in departmental academics',
      'Recommendation by the Head of Department and Scholarship Committee',
    ],
  },
  {
    title: 'Need-Based Financial Aid',
    items: [
      'Valid Income Certificate issued by the competent revenue authority',
      'Supporting documentation for single-parent, orphan, or special-hardship cases',
      'Verification of family details by the institutional Scholarship Committee',
    ],
  },
  {
    title: 'Renewal & Continuation',
    items: [
      'Passing all subjects in previous semester university examinations',
      'Maintaining minimum 75% attendance across theory and practical classes',
      'Submitting annual renewal documentation within the notified deadline',
    ],
  },
];

const policyWorkflow = [
  { step: '01', title: 'Notification', detail: 'Scholarship circulars and deadlines are announced on the college notice board and website.' },
  { step: '02', title: 'Application', detail: 'Students submit the Management Scholarship form or SSP/NSP portal application with documents.' },
  { step: '03', title: 'Scrutiny', detail: 'The Scholarship Committee verifies original certificates, income proofs, and academic records.' },
  { step: '04', title: 'Approval & Grievance Support', detail: 'Approved awards are notified; students may approach the committee for any status or portal queries.' },
];

const ScholarshipPolicy = () => {
  useScrollReveal();

  return (
    <AdmissionsLayout
      pageTitle="Scholarship Policy"
      breadcrumbPath="Scholarship Policy"
      category="Admissions"
      branded
    >
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:space-y-14 sm:px-6 sm:py-14 lg:px-8">
        {/* 1. Clean Scholarship Policy Hero */}
        <section
          aria-labelledby="policy-hero"
          className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
              <FileText className="size-3.5" aria-hidden="true" />
              Institutional Governance
            </span>
            <h2 id="policy-hero" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Scholarship Policy &amp; Award Guidelines
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
              SJR College for Women maintains a transparent, student-first scholarship policy to ensure fair evaluation, timely verification, and equitable access to institutional and government financial aid.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/admissions/management-scholarship"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#e07b00]"
              >
                Apply for Management Aid <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/admissions/scholarships"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20"
              >
                View All Scholarships
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
            <div className="flex items-center gap-2 text-[#ffcf80]">
              <Users className="size-4" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-wider">Scholarship Committee</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-green-50/90">
              All scholarship applications are reviewed by the institutional Scholarship Committee under the Principal’s supervision to ensure fairness and accountability.
            </p>
          </div>
        </section>

        {/* 2. Core Policy Principles */}
        <section aria-labelledby="policy-principles" className="reveal-on-scroll acad-reveal">
          <div className="mb-6">
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 id="policy-principles" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Core Policy Principles
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {policyPrinciples.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs"
              >
                <span className="acad-icon mb-4 grid size-11 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Eligibility, Attendance & Renewal Criteria */}
        <section aria-labelledby="eligibility-norms" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Criteria &amp; Renewal</p>
            <h2 id="eligibility-norms" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Eligibility &amp; Continuation Norms
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {eligibilityNorms.map(({ title, items }) => (
              <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
                <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#384c40]">
                  {items.map(item => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. 4-Step Review & Redressal Process */}
        <section aria-labelledby="policy-workflow" className="reveal-on-scroll acad-reveal">
          <h2 id="policy-workflow" className="mb-6 text-2xl font-bold text-[#153b2a] sm:text-3xl">
            Application Review &amp; Support Process
          </h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {policyWorkflow.map(({ step, title, detail }) => (
              <li
                key={step}
                className="acad-card rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-5 shadow-xs"
              >
                <span className="text-lg font-extrabold text-[#177249]">{step}</span>
                <h3 className="mt-2 text-base font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. Governance & Audit Standards */}
        <section aria-labelledby="governance-audit" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#f8fbf8] p-6 sm:p-8">
          <h2 id="governance-audit" className="mb-5 text-2xl font-bold text-[#153b2a]">
            Committee Oversight &amp; Record Keeping
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6">
              <h3 className="text-lg font-bold text-[#153b2a]">Verification &amp; Single-Scheme Compliance</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">
                Applicants must declare any other government or private scholarship received during the academic year so institutional aid reaches students with the highest demonstrated need.
              </p>
            </div>
            <div className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6">
              <h3 className="text-lg font-bold text-[#153b2a]">Student Grievance &amp; Portal Support</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">
                Students facing verification mismatches or portal delays on SSP or NSP can consult the Scholarship Committee during office hours for document correction and institutional endorsement.
              </p>
            </div>
          </div>
        </section>
      </div>
    </AdmissionsLayout>
  );
};

export default ScholarshipPolicy;
