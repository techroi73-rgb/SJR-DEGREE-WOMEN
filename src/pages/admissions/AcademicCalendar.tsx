import {
  ArrowRight, BookOpenCheck, CalendarDays, CheckCircle2,
  ClipboardCheck, Compass, GraduationCap, Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdmissionsLayout } from '@/components/layout/AdmissionsLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const semesterStructure = [
  {
    term: 'Odd Semesters (I, III & V)',
    badge: 'First Half of Academic Year',
    accent: 'border-t-[#177249]',
    items: [
      'Commencement of Classes & Student Orientation Programme',
      'First & Second Internal Assessment (IA) Tests',
      'Skill Enhancement, Practicals & Project Progress Reviews',
      'Submission of Examination Forms & University Practical Exams',
      'Odd Semester Theory Examinations (Bengaluru City University)',
    ],
  },
  {
    term: 'Even Semesters (II, IV & VI)',
    badge: 'Second Half of Academic Year',
    accent: 'border-t-[#ff8c00]',
    items: [
      'Commencement of Even Semester Classes & Bridge Sessions',
      'Internal Assessment Tests, Seminars & Industrial Visits',
      'NSS, Cultural, Sports & Intercollegiate Competitions',
      'Final-Year Placement Drives, Project Viva & Practical Exams',
      'Even Semester Theory Examinations & Annual Progression',
    ],
  },
];

const annualObservances = [
  {
    icon: Compass,
    title: 'Orientation & Induction',
    description: 'Welcoming first-year students with campus tours, NEP/CBCS academic briefings, and library orientation.',
  },
  {
    icon: ClipboardCheck,
    title: 'Continuous Internal Evaluation',
    description: 'Scheduled internal tests, assignments, seminar presentations, and attendance reviews throughout each term.',
  },
  {
    icon: Sparkles,
    title: 'Cultural, NSS & Sports Calendar',
    description: 'Annual college day, NSS special camps, intercollegiate fests, and athletics meets integrated into the term.',
  },
  {
    icon: GraduationCap,
    title: 'Career & Exam Readiness',
    description: 'Placement workshops, mock interviews, and university examination preparation sessions before semester end.',
  },
];

const AcademicCalendar = () => {
  useScrollReveal();

  return (
    <AdmissionsLayout
      pageTitle="Academic Calendar"
      breadcrumbPath="Academic Calendar"
      category="Admissions"
      branded
    >
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:space-y-14 sm:px-6 sm:py-14 lg:px-8">
        {/* 1. Clean Academic Calendar Hero */}
        <section
          aria-labelledby="calendar-hero"
          className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              Semester Schedule Framework
            </span>
            <h2 id="calendar-hero" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Academic Calendar &amp; Term Milestones
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
              SJR College for Women follows the semester academic calendar notified by Dr. Manmohansingh Bengaluru City University, integrating classroom instruction, internal assessments, practicals, and co-curricular activities.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">University Affiliation</p>
            <h3 className="mt-1 text-lg font-bold">Dr. Manmohansingh Bengaluru City University</h3>
            <p className="mt-2 text-xs leading-relaxed text-green-50/90 sm:text-sm">
              Exact semester start dates, examination timetables, and holiday notifications are published on the college notice board and official university circulars each academic year.
            </p>
          </div>
        </section>

        {/* 2. Odd & Even Semester Milestones */}
        <section aria-labelledby="semester-milestones" className="reveal-on-scroll acad-reveal">
          <div className="mb-6">
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 id="semester-milestones" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Semester-Wise Academic Progression
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {semesterStructure.map(({ term, badge, accent, items }) => (
              <article
                key={term}
                className={`acad-card rounded-2xl border border-[#d6e6dc] border-t-4 ${accent} bg-white p-6 shadow-xs sm:p-8`}
              >
                <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                  {badge}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#153b2a]">{term}</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#384c40]">
                  {items.map(item => (
                    <li key={item} className="flex items-start gap-2.5 rounded-xl border border-[#e8efe9] bg-[#f8fbf8] p-3">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Institutional Activities Across the Year */}
        <section aria-labelledby="annual-observances" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Beyond the Timetable</p>
            <h2 id="annual-observances" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Key Institutional Events &amp; Assessments
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {annualObservances.map(({ icon: Icon, title, description }) => (
              <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-xs">
                <span className="acad-icon mb-3 grid size-11 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#43534a] sm:text-sm">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Official Notice & Contact Card */}
        <section className="reveal-on-scroll acad-reveal flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
              <BookOpenCheck className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-[#153b2a]">Current Term Dates &amp; Exam Circulars</h2>
              <p className="mt-1 max-w-2xl text-sm text-[#43534a]">
                Contact the college office for the latest semester commencement circular, internal test timetable, or examination fee schedule.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#177249] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0f3222]"
          >
            Contact College Office <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </section>

        {/* 5. Assessment & Evaluation Framework */}
        <section aria-labelledby="assessment-framework" className="reveal-on-scroll acad-reveal">
          <h2 id="assessment-framework" className="mb-6 text-2xl font-bold text-[#153b2a] sm:text-3xl">
            Continuous Internal Evaluation &amp; University Exams
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Internal Assessment Tests',
                detail: 'Two scheduled internal tests per semester evaluate conceptual understanding and answer-writing readiness.',
              },
              {
                title: 'Assignments, Seminars & Labs',
                detail: 'Continuous evaluation includes practical record work, departmental seminars, and project milestones.',
              },
              {
                title: 'Semester-End Examinations',
                detail: 'Conducted by Dr. Manmohansingh Bengaluru City University at the close of each odd and even semester.',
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

export default AcademicCalendar;
