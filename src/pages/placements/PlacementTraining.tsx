import { ArrowRight, ClipboardCheck, FileText, GraduationCap, MessagesSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlacementLayout } from '@/components/layout/PlacementLayout';
import { placementSources } from '@/data/placementRecords';
import { PlacementCards, PlacementReportLinks, placementAction, placementHeading } from './PlacementContent';

const topics = [
  { icon: ClipboardCheck, title: 'Aptitude and technical practice', description: 'Use timed exercises to practise quantitative reasoning, interpret results, and identify topics to review. Check the employer’s notice for role-specific assessments.' },
  { icon: FileText, title: 'Résumé and application skills', description: 'Describe your contribution to a project or internship in concrete terms. Review your education, dates, and contact information before you submit.' },
  { icon: MessagesSquare, title: 'Group discussion and interviews', description: 'Practise listening, giving a clear answer, and describing your contribution to a team. Ask for feedback on one example you can revise.' },
];

const trainingGallery = [
  {
    src: '/images/placements/soft-skills-training.jpg',
    title: 'Employability & Soft Skills Training',
    description: 'Interactive sessions with Karnataka Skill Development Corporation & Nandi Foundation.',
  },
  {
    src: '/images/placements/bfsi-training.jpg',
    title: 'BFSI & Domain Readiness',
    description: 'Focused career orientation for banking, financial services, and insurance roles.',
  },
  {
    src: '/images/placements/competitive-exam-workshop.jpg',
    title: 'Competitive Exam & Aptitude Workshop',
    description: 'Quantitative reasoning, time management, and selection test preparation.',
  },
];

const PlacementTraining = () => (
  <PlacementLayout page="training" related={['activities', 'director', 'companies']}>
    {/* 1. Training Hero Banner (No Image) */}
    <section className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.25fr_0.75fr]">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          <GraduationCap size={14} aria-hidden="true" />
          Career Readiness · DISHA
        </span>
        <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Placement Training &amp; Skill Building
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
          Structured training builds the skills students use before and during campus recruitment—from writing an effective résumé and cracking aptitude tests to presenting confidently in group discussions and HR interviews.
        </p>

        <div className="mt-6">
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#e07b00]"
          >
            Enquire about current training <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <dl className="grid gap-3">
        {[
          { value: 'Aptitude', label: 'Quantitative & Logical Reasoning' },
          { value: 'Résumé', label: 'Project & Internship Framing' },
          { value: 'Mock HR', label: 'Group Discussion & Interviews' },
        ].map(({ value, label }) => (
          <div key={label} className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 backdrop-blur-xs">
            <dt className="text-xs font-medium text-green-50/90">{label}</dt>
            <dd className="text-base font-extrabold text-[#ffcf80] sm:text-lg">{value}</dd>
          </div>
        ))}
      </dl>
    </section>

    {/* 2. Preparing for Selection */}
    <section aria-labelledby="training-focus" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="training-focus" className={placementHeading}>Preparing for selection</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#43534a] sm:text-base">
          Placement training covers three core stages of employer evaluation.
        </p>
      </div>
      <PlacementCards items={topics} />
    </section>

    {/* 3. Training Workshops Gallery */}
    <section aria-labelledby="training-workshops-gallery" className="reveal-on-scroll acad-reveal">
      <h2 id="training-workshops-gallery" className={`${placementHeading} mb-6`}>Training Sessions on Campus</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {trainingGallery.map(({ src, title, description }) => (
          <article key={title} className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={src} alt={title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="border-t-2 border-[#ff8c00] p-5">
              <h3 className="text-base font-bold text-[#153b2a]">{title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#43534a] sm:text-sm">{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>

    {/* 4. Semester-Wise Training Progression */}
    <section aria-labelledby="training-progression" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Progressive Readiness</p>
        <h2 id="training-progression" className={placementHeading}>How Training Builds Across Years</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            year: 'First Year',
            title: 'Foundation & Communication',
            detail: 'Orientation to career pathways, spoken English confidence, presentation skills, and academic project habits.',
          },
          {
            year: 'Second Year',
            title: 'Aptitude & Technical Skills',
            detail: 'Quantitative reasoning, spreadsheet modelling, domain tools like Tally/Python, and competitive exam awareness.',
          },
          {
            year: 'Final Year',
            title: 'Interviews & Campus Drives',
            detail: 'Résumé clinics, group discussion practice, Nandi Foundation mock interviews, and employer selection drives.',
          },
        ].map(({ year, title, detail }) => (
          <div key={year} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs">
            <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">{year}</span>
            <h3 className="mt-3 text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
          </div>
        ))}
      </div>
    </section>

    {/* 5. Training Reports */}
    <section aria-labelledby="training-records" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#f8fbf8] p-6 sm:p-8">
      <h2 id="training-records" className={`${placementHeading} mb-5`}>Training reports</h2>
      <PlacementReportLinks reports={[
        { label: 'Aptitude preparation workshop', href: `${placementSources.reports}#page=18`, description: 'The Placement Cell report describes preparation for campus selection and competitive examinations.' },
        { label: 'Accounting and IT fundamentals', href: `${placementSources.reports}#page=5`, description: 'The certificate course report records practical accounting and Tally exercises delivered with Anudip Foundation.' },
      ]} />
      <Link to="/contact" className={`${placementAction} mt-6`}>
        Enquire about current training <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  </PlacementLayout>
);

export default PlacementTraining;
