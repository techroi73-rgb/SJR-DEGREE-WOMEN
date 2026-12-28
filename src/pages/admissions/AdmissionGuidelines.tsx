import {
  ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, FileCheck2,
  GraduationCap, ShieldCheck, Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdmissionsLayout } from '@/components/layout/AdmissionsLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const eligibilityCards = [
  {
    programme: 'B.Sc (Bachelor of Science)',
    stream: 'Science Stream',
    criteria: 'Pass in 10+2 / II PUC (Science) or equivalent examination from a recognised board with relevant core science subjects.',
  },
  {
    programme: 'B.Com & B.Com with BDA',
    stream: 'Commerce & Analytics',
    criteria: 'Pass in 10+2 / II PUC (Commerce, Science, or Arts) or equivalent examination with minimum qualifying marks.',
  },
  {
    programme: 'BBA & BCA',
    stream: 'Management & Computing',
    criteria: 'Pass in 10+2 / II PUC or equivalent (for BCA, Mathematics / Computer Science / Business Mathematics as per university norms).',
  },
  {
    programme: 'M.Com (Master of Commerce)',
    stream: 'Postgraduate · 4 Semesters',
    criteria: 'B.Com / BBA / BBM graduate from a recognised university meeting Bengaluru City University postgraduate eligibility norms.',
  },
];

const admissionSteps = [
  { step: '01', title: 'Submit Application', detail: 'Complete the Online Admission Application or collect the prospectus from the college office.' },
  { step: '02', title: 'Counselling & Stream Selection', detail: 'Discuss subject combinations and programme suitability with faculty counsellors.' },
  { step: '03', title: 'Document Verification', detail: 'Submit original marks cards, Transfer Certificate, and eligibility records for verification.' },
  { step: '04', title: 'Merit Approval', detail: 'Admission is approved in accordance with Dr. Manmohansingh Bengaluru City University norms.' },
  { step: '05', title: 'Fee Remittance', detail: 'Complete fee payment at the office counter to confirm your seat for the academic year.' },
];

const documentGroups = [
  {
    title: 'Academic & Identity Records',
    items: [
      'Original SSLC / 10th Standard Marks Card',
      'Original II PUC / 12th Standard Marks Card (or Degree marks cards for PG)',
      'Transfer Certificate (TC) from the previous institution',
      'Migration Certificate (for students from non-Karnataka boards / universities)',
      'Copy of Aadhaar Card',
    ],
  },
  {
    title: 'Category, Income & Photographs',
    items: [
      'Valid Caste & Income Certificate (for SC/ST/Cat-I/OBC & scholarship applicants)',
      'Study / Conduct Certificate from the previous institution',
      '4 Recent Passport-Size Colour Photographs',
      'Anti-Ragging & Student Code of Conduct Undertaking',
    ],
  },
];

const AdmissionGuidelines = () => {
  useScrollReveal();

  return (
    <AdmissionsLayout
      pageTitle="Admission Guidelines"
      breadcrumbPath="Admission Guidelines"
      category="Admissions"
      branded
    >
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:space-y-14 sm:px-6 sm:py-14 lg:px-8">
        {/* 1. Guidelines Overview Banner */}
        <section
          aria-labelledby="guidelines-hero"
          className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
              <BookOpen className="size-3.5" aria-hidden="true" />
              Official Admissions Policy
            </span>
            <h2 id="guidelines-hero" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Eligibility, Procedure &amp; Documentation Guidelines
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
              All admissions to SJR College for Women, Rajajinagar are governed by Dr. Manmohansingh Bengaluru City University regulations, Karnataka Government reservation policies, and institutional merit norms.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/admissions/online-application"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#e07b00]"
              >
                Proceed to Online Application <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Key Reminders</p>
            <ul className="space-y-2.5 text-sm text-green-50/95">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                <span>Carry original certificates for verification at the college office.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                <span>Minimum 75% attendance is mandatory per university norms.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                <span>Provisional admissions are confirmed upon university approval.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 2. Programme-Wise Eligibility Cards */}
        <section aria-labelledby="eligibility-criteria" className="reveal-on-scroll acad-reveal">
          <div className="mb-6">
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 id="eligibility-criteria" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Programme-Wise Eligibility Criteria
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {eligibilityCards.map(({ programme, stream, criteria }) => (
              <article
                key={programme}
                className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                    <GraduationCap className="size-3.5" aria-hidden="true" />
                    {stream}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-[#153b2a]">{programme}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{criteria}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Step-by-Step Admission Procedure */}
        <section aria-labelledby="admission-procedure" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Admission Workflow</p>
            <h2 id="admission-procedure" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Step-by-Step Admission Procedure
            </h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {admissionSteps.map(({ step, title, detail }) => (
              <li key={step} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-xs">
                <span className="inline-grid size-9 place-items-center rounded-lg bg-[#177249] text-xs font-extrabold text-white">
                  {step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#43534a]">{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 4. Required Documents Checklist */}
        <section aria-labelledby="required-documents" className="reveal-on-scroll acad-reveal">
          <div className="mb-6 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
              <FileCheck2 className="size-5" aria-hidden="true" />
            </span>
            <h2 id="required-documents" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Documents Required at Admission
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {documentGroups.map(({ title, items }) => (
              <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-6 shadow-xs">
                <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#384c40]">
                  {items.map(item => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Campus Conduct & Academic Expectations */}
        <section aria-labelledby="conduct-expectations" className="reveal-on-scroll acad-reveal grid gap-5 md:grid-cols-3">
          {[
            {
              icon: ClipboardCheck,
              title: 'Attendance Requirement',
              text: 'Students must maintain at least 75% attendance in each subject to be eligible for university semester examinations.',
            },
            {
              icon: ShieldCheck,
              title: 'Anti-Ragging & Discipline',
              text: 'SJR College for Women enforces a strict zero-tolerance policy toward ragging and maintains a safe, respectful campus.',
            },
            {
              icon: Users,
              title: 'Parent & Mentor Engagement',
              text: 'Periodic mentoring and parent-teacher interactions keep families informed of academic progress and attendance.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-[#f8fbf8] p-6">
              <span className="acad-icon mb-3 grid size-11 place-items-center rounded-xl bg-white text-[#177249] shadow-2xs">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{text}</p>
            </div>
          ))}
        </section>

        {/* 6. B.Sc Combinations & Programme Selection Note */}
        <section aria-labelledby="stream-combinations" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Stream Guidance</p>
            <h2 id="stream-combinations" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              B.Sc Subject Combinations &amp; Fee Norms
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
              <h3 className="text-lg font-bold text-[#153b2a]">Available B.Sc Combinations</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#384c40]">
                <li><strong>PMCS:</strong> Physics, Mathematics &amp; Computer Science</li>
                <li><strong>PCM:</strong> Physics, Chemistry &amp; Mathematics</li>
                <li><strong>CBBt:</strong> Chemistry, Botany &amp; Biotechnology</li>
                <li><strong>CBZ:</strong> Chemistry, Botany &amp; Zoology</li>
              </ul>
            </div>
            <div className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
              <h3 className="text-lg font-bold text-[#153b2a]">Fee Payment &amp; Admission Confirmation</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">
                Upon document verification and merit approval, students complete prescribed fee remittance at the college accounts counter. Official fee receipts and university registration numbers should be retained for scholarship and examination purposes.
              </p>
            </div>
          </div>
        </section>
      </div>
    </AdmissionsLayout>
  );
};

export default AdmissionGuidelines;
