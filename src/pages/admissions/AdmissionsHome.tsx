import {
  ArrowRight, Award, BookOpen, CalendarDays, CheckCircle2, ClipboardCheck,
  Clock, FileCheck2, GraduationCap, HelpCircle, Phone, ShieldCheck, Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdmissionsLayout } from '@/components/layout/AdmissionsLayout';
import { availableProgrammes, instituteContact } from '@/data/institute';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const admissionJourney = [
  {
    step: '01',
    icon: ClipboardCheck,
    title: 'Online Application',
    description: 'Complete the 5-section Online Admission Application with personal, academic, and programme details.',
  },
  {
    step: '02',
    icon: FileCheck2,
    title: 'Document Verification',
    description: 'Present original SSLC, II PUC / degree marks cards, Transfer Certificate, and category certificates at the office.',
  },
  {
    step: '03',
    icon: Award,
    title: 'Merit & Eligibility Review',
    description: 'Applications are reviewed as per Dr. Manmohansingh Bengaluru City University eligibility norms.',
  },
  {
    step: '04',
    icon: ShieldCheck,
    title: 'Seat Confirmation',
    description: 'Complete fee remittance at the college office to confirm your admission and receive your student ID.',
  },
];

const quickLinks = [
  {
    icon: FileCheck2,
    title: 'Online Admission Application',
    description: 'Submit your UG or PG application online and receive an instant reference ID.',
    href: '/admissions/online-application',
    cta: 'Apply Online',
  },
  {
    icon: BookOpen,
    title: 'Admission Guidelines',
    description: 'Check programme-wise eligibility criteria, required documents, and campus norms.',
    href: '/admissions/guidelines',
    cta: 'View Guidelines',
  },
  {
    icon: CalendarDays,
    title: 'Academic Calendar',
    description: 'Review odd and even semester schedules, internal assessments, and university exam windows.',
    href: '/admissions/calendar',
    cta: 'View Calendar',
  },
];

const AdmissionsHome = () => {
  useScrollReveal();

  return (
    <AdmissionsLayout
      pageTitle="Admissions"
      breadcrumbPath="Admissions"
      category="Admissions"
      branded
    >
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:space-y-14 sm:px-6 sm:py-14 lg:px-8">
        {/* 1. Clean Institutional Admissions Hero */}
        <section
          aria-labelledby="admissions-hero-heading"
          className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Admissions Open · Rajajinagar Campus
            </span>
            <h2 id="admissions-hero-heading" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Begin Your Academic Journey at SJR College for Women
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
              Affiliated to Dr. Manmohansingh Bengaluru City University and NAAC accredited (4th Cycle), SJR College for Women offers six career-focused undergraduate and postgraduate programmes in a supportive women’s campus.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/admissions/online-application"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#e07b00]"
              >
                Apply Online Now <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/admissions/guidelines"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                Admission Guidelines
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3.5">
            {[
              { value: '6', label: 'UG & PG Programmes' },
              { value: '1990', label: 'Established Legacy' },
              { value: '4th Cycle', label: 'NAAC Accredited' },
              { value: '100%', label: 'Women’s Campus' },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="acad-card rounded-2xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur-xs"
              >
                <dd className="text-2xl font-extrabold text-[#ffcf80] sm:text-3xl">{value}</dd>
                <dt className="mt-1 text-xs font-medium text-green-50/90">{label}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* 2. Quick Access Admissions Portals */}
        <section aria-labelledby="admissions-portals" className="reveal-on-scroll acad-reveal">
          <div className="mb-6">
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 id="admissions-portals" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Application Process &amp; Resources
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {quickLinks.map(({ icon: Icon, title, description, href, cta }) => (
              <Link
                key={title}
                to={href}
                className="acad-card group flex flex-col justify-between rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs transition-colors hover:border-[#177249]"
              >
                <div>
                  <span className="acad-icon mb-4 grid size-12 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#9a4a00]">
                  {cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Programmes Open for Admission */}
        <section aria-labelledby="programmes-open" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Academic Offerings</p>
              <h2 id="programmes-open" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
                Programmes Open for Admission
              </h2>
            </div>
            <Link to="/academics" className="text-sm font-bold text-[#177249] underline underline-offset-4 hover:decoration-[#ff8c00]">
              Compare all programmes
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {availableProgrammes.map(programme => (
              <Link
                key={programme.id}
                to={programme.href}
                className="acad-card group flex flex-col justify-between rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-xs transition-colors hover:border-[#177249]"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                    <GraduationCap className="size-3.5" aria-hidden="true" />
                    {programme.name}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#153b2a] group-hover:text-[#177249]">
                    {programme.fullName}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#9a4a00]">
                  View eligibility &amp; curriculum <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. 4-Step Admission Journey */}
        <section aria-labelledby="admission-journey" className="reveal-on-scroll acad-reveal">
          <div className="mb-6 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Step-by-Step</p>
            <h2 id="admission-journey" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Your 4-Step Admission Journey
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {admissionJourney.map(({ step, icon: Icon, title, description }) => (
              <div
                key={step}
                className="acad-card relative overflow-hidden rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-white p-6 shadow-xs"
              >
                <span aria-hidden="true" className="absolute right-4 top-3 text-4xl font-extrabold text-[#177249]/8">
                  {step}
                </span>
                <span className="acad-icon mb-4 grid size-11 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Scholarships & Helpdesk Split */}
        <section className="reveal-on-scroll acad-reveal grid gap-6 lg:grid-cols-2">
          <div className="acad-card flex flex-col justify-between rounded-3xl border border-[#d6e6dc] bg-[#f8fbf8] p-6 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff8c00]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#9a4a00]">
                <Award className="size-3.5" aria-hidden="true" />
                Financial Assistance
              </span>
              <h2 className="mt-3 text-2xl font-bold text-[#153b2a]">Scholarships &amp; Fee Support</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">
                Eligible students can apply for State (SSP), National (NSP), and SJR Management Scholarships to support their higher education.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#384c40]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>Government Post-Matric &amp; Minority Scholarships</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>SJR Management Merit &amp; Need-Based Concessions</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/admissions/scholarships"
                className="inline-flex items-center gap-2 rounded-xl bg-[#177249] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0f3222]"
              >
                Explore Scholarships <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/admissions/management-scholarship"
                className="inline-flex items-center gap-2 rounded-xl border border-[#177249]/25 bg-white px-4 py-2.5 text-xs font-bold text-[#177249] hover:bg-[#edf5ef]"
              >
                Apply for Management Aid
              </Link>
            </div>
          </div>

          <div className="acad-card flex flex-col justify-between rounded-3xl border-b-4 border-b-[#ff8c00] bg-[#153b2a] p-6 text-white shadow-md sm:p-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
                <HelpCircle className="size-3.5" aria-hidden="true" />
                Admissions Office
              </span>
              <h2 className="mt-3 text-2xl font-bold">Need Guidance on Courses or Eligibility?</h2>
              <p className="mt-2 text-sm leading-relaxed text-green-50/90">
                Visit the Rajajinagar campus office or speak with our admissions counsellors for combination guidance and document verification.
              </p>
              <div className="mt-5 space-y-2.5 border-t border-white/15 pt-4 text-sm">
                <p className="flex items-center gap-2.5 font-semibold text-[#ffcf80]">
                  <Phone className="size-4 shrink-0" aria-hidden="true" />
                  <a href="tel:08023359474" className="hover:underline">080-23359474</a>
                </p>
                <p className="flex items-center gap-2.5 text-xs text-green-50/90">
                  <Clock className="size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                  <span>{instituteContact.timings}</span>
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#e07b00]"
            >
              Contact Admissions Office <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 6. Why Choose SJR College for Women */}
        <section aria-labelledby="why-sjrc-admissions" className="reveal-on-scroll acad-reveal">
          <div className="mb-6">
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 id="why-sjrc-admissions" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Why Choose SJR College for Women
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: '35+ Years of Women’s Education', detail: 'Established in 1990 by Sri Jagadguru Renukacharya Education Society in Rajajinagar, Bengaluru.' },
              { title: 'NAAC Accredited (4th Cycle)', detail: 'Recognised for academic governance, student support, and continuous quality enhancement.' },
              { title: '11 Laboratories & Central Library', detail: 'Dedicated Physics, Chemistry, Botany, Biotechnology, Zoology, and Wi-Fi Computer Science labs.' },
              { title: 'DISHA Placement Cell', detail: 'Structured employability training, soft skills workshops, mock interviews, and campus recruitment drives.' },
              { title: 'Skill & Value-Added Courses', detail: 'Certificate training in Tally Prime with GST, Advanced Excel, Python, BFSI, and Communication Skills.' },
              { title: 'Safe & Supportive Campus', detail: 'Dedicated anti-ragging cell, student mentoring, grievance redressal, and accessible Metro connectivity.' },
            ].map(({ title, detail }) => (
              <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs">
                <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Admissions Frequently Asked Questions */}
        <section aria-labelledby="admissions-faq" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#f8fbf8] p-6 sm:p-9">
          <h2 id="admissions-faq" className="mb-6 text-2xl font-bold text-[#153b2a] sm:text-3xl">
            Frequently Asked Admissions Questions
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                q: 'How do I apply for undergraduate or postgraduate admission?',
                a: 'Complete the Online Admission Application on this portal and visit the Rajajinagar campus office with original marks cards for verification.',
              },
              {
                q: 'Which university is SJR College for Women affiliated to?',
                a: 'The college is affiliated to Dr. Manmohansingh Bengaluru City University and recognised by the UGC.',
              },
              {
                q: 'Are scholarships available for newly admitted students?',
                a: 'Yes. Eligible students can apply for State (SSP), National (NSP), and SJR Management Scholarships through the Scholarship Committee.',
              },
              {
                q: 'What is the attendance requirement for university exams?',
                a: 'Students must maintain at least 75% attendance in each subject as per Bengaluru City University regulations.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="acad-card rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-5 shadow-xs">
                <h3 className="text-base font-bold text-[#153b2a]">{q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdmissionsLayout>
  );
};

export default AdmissionsHome;
