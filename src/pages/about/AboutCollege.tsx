import { Link } from 'react-router-dom';
import {
  Accessibility, ArrowRight, ArrowUpRight, Award, BookOpen, BriefcaseBusiness,
  Building2, Calculator, Calendar, FlaskConical, GraduationCap, HeartHandshake, Laptop,
  ShieldCheck, Sparkles, Trophy, Users, Wallet,
} from 'lucide-react';
import { AboutLayout } from '@/components/layout/AboutLayout';
import { availableProgrammes, instituteName, naacResources } from '@/data/institute';
import library from '@/assets/hero/library-1440.webp';

const quickStats = [
  { icon: Calendar, value: '1990', label: 'Established' },
  { icon: Sparkles, value: '35+ Yrs', label: 'Academic Legacy' },
  { icon: Building2, value: '22', label: 'Classrooms' },
  { icon: FlaskConical, value: '11', label: 'Laboratories' },
  { icon: Users, value: '38+', label: 'Faculty & Staff' },
  { icon: Award, value: '4th Cycle', label: 'NAAC (2023–28)' },
];

const programmeDetails: Record<string, { icon: typeof Calculator; description: string; badge?: string }> = {
  bsc: { icon: FlaskConical, description: 'Explore foundational and applied sciences across physical, mathematical, biological, and computing disciplines.' },
  bcom: { icon: Calculator, description: 'Build a foundation in accounting, finance and commerce.' },
  bba: { icon: BriefcaseBusiness, description: 'Explore how organisations operate and develop business and management skills.' },
  bca: { icon: Laptop, description: 'Develop skills in programming and computer applications.' },
  bda: { icon: Calculator, description: 'Commerce integrated with Business Data Analytics (BDA) for modern data-driven careers.', badge: 'New 2026–27' },
  mcom: { icon: GraduationCap, description: 'Pursue advanced study in commerce and finance.' },
};

const facilities = [
  { icon: BookOpen, title: 'Teaching & study', detail: 'Spacious classrooms, science laboratories, a library and a separate reference hall.' },
  { icon: Building2, title: 'Culture & events', detail: 'Auditorium and seminar hall.' },
  { icon: Trophy, title: 'Sport & wellbeing', detail: 'Gymnasium, sports room and health centre.' },
  { icon: Accessibility, title: 'Support & access', detail: 'Dedicated counselling, placement, NCC and NSS rooms, parking and accessibility ramps.' },
];

const studentInitiatives = [
  { icon: BriefcaseBusiness, title: 'Careers & connections', items: ['Placement Cell', 'Alumni Association'] },
  { icon: HeartHandshake, title: 'Service & wellbeing', items: ['NCC and NSS', 'Youth Red Cross', 'Red Ribbon Club', 'Counselling Cell', 'Yoga Centre'] },
  { icon: ShieldCheck, title: 'Safety & inclusion', items: ['Women Empowerment Cell', 'Anti-Ragging Cell', 'Anti-Sexual Harassment Cell', 'Human Rights Cell'] },
];

const milestones = [
  { year: '29th Jan 2002', title: 'UGC recognition', detail: 'Recognised under Sections 2(f) and 12(B).' },
  { year: '2003', title: 'NAAC 1st Cycle', detail: 'Completed 1st cycle of NAAC accreditation.' },
  { year: '2009', title: 'NAAC 2nd Cycle', detail: 'Completed 2nd cycle of NAAC accreditation.' },
  { year: '2013', title: 'M.Com Launched', detail: 'The college introduced its postgraduate commerce programme.' },
  { year: '2016', title: 'NAAC 3rd Cycle', detail: 'Completed 3rd cycle of NAAC accreditation.' },
  { year: '2023', title: 'NAAC 4th Cycle', detail: 'Completed NAAC 4th cycle (2023–2028).' },
];

const sectionTitle = 'text-2xl font-bold leading-tight tracking-tight text-[color:var(--section-heading-color)] sm:text-3xl lg:text-4xl';
const bodyText = 'leading-relaxed text-[#43534a]';
const container = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
const sectionSpacing = 'py-10 sm:py-14 lg:py-16';
const textLink = 'inline-flex items-center gap-2 text-sm font-semibold text-[#177249] underline underline-offset-4 hover:text-[#103f2a]';

const AboutCollege = () => (
  <AboutLayout pageTitle="Overview" breadcrumbPath="Overview">
    <div className="text-[#177249]">
      {/* Hero Overview */}
      <section className={`${container} ${sectionSpacing} grid items-center gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12`}>
        <div className="about-animate-up">
          <div className="mb-4 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
          <h2 className={sectionTitle}>About {instituteName}</h2>
          <p className={`mt-5 ${bodyText}`}>
            SJR College for Women, Rajajinagar, has been a pioneering force in higher education for over 35 years committed to empowering young women through academic excellence, intellectual inquiry, and holistic personal development.
          </p>
          <p className={`mt-3 ${bodyText}`}>
            Located in the heart of Rajajinagar, the institution serves as a hub for academic and professional growth. It offers a diverse range of programs that seamlessly integrate strong academic foundations rooted in a culture of excellence with contemporary industry expectations. This approach equips graduates with the knowledge, skills, and confidence required to excel and lead in their chosen fields.
          </p>
          <p className={`mt-3 ${bodyText}`}>
            The college takes pride in fostering an inclusive and nurturing learning environment. Every student is encouraged to recognize her potential, develop critical and analytical thinking skills, and cultivate the self-assurance necessary to make meaningful and lasting contributions to society.
          </p>
        </div>
        <figure className="about-card about-animate-scale overflow-hidden rounded-2xl border border-[#d6e6dc] bg-[#edf5ef] shadow-md">
          <img src="/images/submitted-infra/campus-alt1.webp" alt="SJR College for Women campus in Rajajinagar, Bengaluru" className="aspect-[16/10] w-full object-cover object-bottom transition-transform duration-500 hover:scale-105" />
          <figcaption className="border-t-2 border-[#ff8c00] bg-white px-4 py-3 text-sm font-semibold text-[#153b2a]">SJR College for Women · Rajajinagar, Bengaluru</figcaption>
        </figure>
      </section>

      {/* Quick Stats Strip */}
      <section aria-label="College at a glance" className={`${container} pb-10`}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {quickStats.map(({ icon: Icon, value, label }, idx) => (
            <li
              key={label}
              className={`about-card about-animate-up about-stagger-${(idx % 6) + 1} rounded-2xl border border-[#d6e6dc] border-t-[3px] border-t-[#ff8c00] bg-white p-4 text-center shadow-xs`}
            >
              <Icon size={20} className="mx-auto text-[#177249]" aria-hidden="true" />
              <p className="mt-2 text-2xl font-bold tracking-tight text-[#153b2a]">{value}</p>
              <p className="mt-0.5 text-xs font-medium text-[#52645a]">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Legacy */}
      <section className="border-y border-[#d6e6dc] bg-[#eff6f1] py-10 sm:py-14">
        <div className={`${container} grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.8fr)] lg:items-start`}>
          <h2 className={sectionTitle}>Our Legacy &amp; Institutional Journey</h2>
          <ol className="grid gap-4 sm:grid-cols-3">
            {[
              { title: 'Founded – 1990', desc: 'Established as SJR College for Women by Sri Jagadguru Renukacharya Education Society.' },
              { title: 'UGC recognition – 29th Jan 2002', desc: 'Recognised under Sections 2(f) and 12(B).' },
              { title: 'University affiliation', desc: 'Affiliated to Dr. Manmohansingh Bengaluru City University.' },
            ].map((item, idx) => (
              <li key={item.title} className={`about-card about-animate-up about-stagger-${idx + 1} rounded-xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-5 shadow-xs`}>
                <h3 className="font-bold text-[#153d2c]">{item.title}</h3>
                <p className={`mt-1.5 text-sm ${bodyText}`}>{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Academic Programmes */}
      <section className={`${container} ${sectionSpacing}`}>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2 className={sectionTitle}>Academic Programmes</h2>
          <Link to="/academics" className={textLink}>View all programmes <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {availableProgrammes.map((programme, idx) => {
            const details = programmeDetails[programme.id] || {
              icon: BookOpen,
              description: 'Undergraduate and postgraduate degree programmes.',
            };
            const Icon = details.icon;
            return (
              <li key={programme.id} className={`about-animate-up about-stagger-${(idx % 6) + 1}`}>
                <Link to={programme.href} className="about-card group flex h-full flex-col rounded-2xl border border-[#d6e6dc] border-t-[3px] border-t-[#177249] bg-white p-5 shadow-xs hover:border-t-[#ff8c00]">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="grid size-11 place-items-center rounded-xl bg-[#edf5ef] text-[#177249] transition-colors group-hover:bg-[#177249] group-hover:text-white">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    {details.badge && (
                      <span className="rounded-full bg-[#ff8c00]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#b45309]">
                        {details.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-[#153d2c]">{programme.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#177249]">{programme.fullName}</p>
                  <p className={`mb-4 mt-2 text-sm ${bodyText}`}>{details.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#177249] group-hover:underline">
                    Programme details <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Infrastructure */}
      <section className={`border-y border-[#d6e6dc] bg-[#f5f8f5] ${sectionSpacing}`}>
        <div className={container}>
          <h2 className={sectionTitle}>Infrastructure &amp; Campus Facilities</h2>
          <div className="mt-6 grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-center">
            <div className="about-card overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-sm">
              <img src={library} alt="Bookshelves in the college library" loading="lazy" className="aspect-[16/9] w-full object-cover" />
              <dl className="grid grid-cols-2 divide-x divide-[#d6e6dc] text-center">
                <div className="p-4"><dt className="text-sm text-[#43534a]">Classrooms</dt><dd className="text-2xl font-bold text-[#177249]">22</dd></div>
                <div className="p-4"><dt className="text-sm text-[#43534a]">Labs</dt><dd className="text-2xl font-bold text-[#177249]">11</dd></div>
              </dl>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {facilities.map(({ icon: Icon, title, detail }, idx) => (
                <li key={title} className={`about-card about-animate-up about-stagger-${idx + 1} flex gap-3.5 rounded-xl border border-[#d6e6dc] bg-white p-4 shadow-xs`}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#edf5ef] text-[#177249]">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold text-[#153d2c]">{title}</h3>
                    <p className={`mt-1 text-sm ${bodyText}`}>{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Student Development */}
      <section className={`${container} ${sectionSpacing}`}>
        <h2 className={sectionTitle}>Student Development &amp; Support</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {studentInitiatives.map(({ icon: Icon, title, items }, idx) => (
            <div key={title} className={`about-card about-animate-up about-stagger-${idx + 1} rounded-2xl border border-[#d6e6dc] border-t-[3px] border-t-[#ff8c00] bg-[#eaf3ed] p-6 shadow-xs`}>
              <h3 className="flex items-center gap-2.5 text-lg font-bold text-[#153d2c]">
                <span className="grid size-9 place-items-center rounded-lg bg-white text-[#177249] shadow-2xs">
                  <Icon size={19} aria-hidden="true" />
                </span>
                {title}
              </h3>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[#43534a] marker:text-[#177249]">
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Research & Scholarships */}
      <div className={`${container} grid gap-5 pb-10 md:grid-cols-2 sm:pb-14`}>
        <section className="about-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:p-7">
          <FlaskConical size={26} className="mb-3 text-[#177249]" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-[color:var(--section-heading-color)]">Research &amp; Academic Excellence</h2>
          <p className={`mt-3 ${bodyText}`}>Faculty members with Ph.D. and M.Phil. qualifications contribute to research in their disciplines.</p>
          <p className={`mt-3 ${bodyText}`}>The college has offered UGC-sponsored add-on courses and self-financed certificate courses in Tally, Web Designing and Advanced Excel.</p>
          <Link to="/research/publications" className={`mt-4 ${textLink}`}>Faculty publications <ArrowRight size={16} aria-hidden="true" /></Link>
        </section>
        <section className="about-card rounded-2xl border border-[#e9dfce] bg-[#fbf7ef] p-6 shadow-xs sm:p-7">
          <Wallet size={26} className="mb-3 text-[#177249]" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-[color:var(--section-heading-color)]">Scholarships &amp; Student Welfare</h2>
          <ul className={`mt-3 list-disc space-y-2 pl-5 ${bodyText}`}>
            <li>Fee concessions and instalment payment options.</li>
            <li>Merit and endowment scholarships.</li>
            <li>Awards and prizes for student achievers.</li>
            <li>Parent-teacher meetings to discuss student progress.</li>
          </ul>
          <Link to="/admissions/scholarships" className={`mt-4 ${textLink}`}>Scholarship information <ArrowRight size={16} aria-hidden="true" /></Link>
        </section>
      </div>

      {/* Accreditation & Milestones */}
      <section className={`bg-[#eaf3ed] ${sectionSpacing}`}>
        <div className={`${container} grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12`}>
          <div>
            <h2 className={sectionTitle}>Accreditation &amp; Institutional Milestones</h2>
            <div className="about-card mt-5 flex max-w-sm items-center gap-4 rounded-2xl border-l-4 border-l-[#ff8c00] bg-[#153b2a] p-5 text-white shadow-md">
              <Award size={36} className="shrink-0 text-[#ffb84d]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-green-100/80">NAAC Accreditation</p>
                <p className="mt-1 text-xl font-bold">Completed NAAC 4th cycle</p>
                <p className="mt-0.5 text-sm text-[#ffcf80]">(2023–2028)</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2">
              {naacResources.filter(resource => resource.pdf).map(resource => (
                <li key={resource.href}><a href={resource.href} target="_blank" rel="noopener noreferrer" className={textLink}>{resource.label} <ArrowUpRight size={16} aria-hidden="true" /></a></li>
              ))}
            </ul>
          </div>
          <ol className="ml-1 border-l-2 border-[#177249]/30">
            {milestones.map(({ year, title, detail }, idx) => (
              <li key={year} className={`about-animate-up about-stagger-${(idx % 6) + 1} relative pb-4 pl-6 last:pb-0`}>
                <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full border-2 border-[#177249] bg-[#ff8c00]" aria-hidden="true" />
                <h3 className="font-bold text-[#153d2c]"><time dateTime={year}>{year}</time> · {title}</h3>
                <p className={`mt-0.5 text-sm ${bodyText}`}>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  </AboutLayout>
);

export default AboutCollege;
