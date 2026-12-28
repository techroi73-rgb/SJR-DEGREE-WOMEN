import { Award, Calendar, GraduationCap, Landmark, Sparkles } from 'lucide-react';
import { AboutLayout } from '@/components/layout/AboutLayout';

interface Milestone {
  year: string;
  title: string;
  description: string;
  category: 'Institution' | 'Programme' | 'Recognition' | 'NAAC';
}

const categoryStyle: Record<Milestone['category'], string> = {
  Institution: 'bg-[#177249]/10 text-[#177249]',
  Programme: 'bg-[#ff8c00]/15 text-[#b45309]',
  Recognition: 'bg-sky-50 text-sky-700',
  NAAC: 'bg-[#153b2a] text-[#ffcf80]',
};

const milestoneStats = [
  { icon: Landmark, value: '1990', label: 'Year Founded' },
  { icon: Sparkles, value: '2002', label: 'UGC 2(f) & 12(B)' },
  { icon: Award, value: '4 Cycles', label: 'NAAC Completed' },
  { icon: GraduationCap, value: '2026–27', label: 'B.Com with BDA' },
];

const milestones: Milestone[] = [
  {
    year: '1990',
    category: 'Institution',
    title: 'Established as SJR College for Women',
    description: 'Established in 1990 as SJR College for Women by Sri Jagadguru Renukacharya Education Society. Affiliated to Dr. Manmohansingh Bengaluru City University.',
  },
  {
    year: '1990–91',
    category: 'Programme',
    title: 'Undergraduate Programmes Launched',
    description: 'Launched B.A. HEP (History, Economics, Political Science), B.Sc. PMCS (Physics, Maths, Computer Science), and B.Com.',
  },
  {
    year: '1991–92',
    category: 'Programme',
    title: 'B.Sc. PCM & PME Combinations Added',
    description: 'Introduced B.Sc. PCM (Physics, Chemistry, Maths) and B.Sc. PME (Physics, Maths, Electronics).',
  },
  {
    year: '1992–93',
    category: 'Programme',
    title: 'B.Sc. CBZ Combination Added',
    description: 'Introduced B.Sc. CBZ (Chemistry, Botany, Zoology).',
  },
  {
    year: '1993–94',
    category: 'Programme',
    title: 'B.A. ESPSY Combination Added',
    description: 'Introduced B.A. ESPSY (Economics, Sociology, Psychology).',
  },
  {
    year: '1994–95',
    category: 'Programme',
    title: 'BBA Programme Launched',
    description: 'Introduced the Bachelor of Business Administration (BBA) programme.',
  },
  {
    year: '2002',
    category: 'Recognition',
    title: 'UGC Recognition (29th Jan 2002)',
    description: 'Recognised by the University Grants Commission (UGC) under Sections 2(f) and 12(B) on 29th January 2002.',
  },
  {
    year: '2003',
    category: 'NAAC',
    title: '1st Cycle NAAC Accreditation',
    description: 'Completed the 1st cycle of NAAC accreditation.',
  },
  {
    year: '2003–04',
    category: 'Programme',
    title: 'B.A. Optional English & Psychology Added',
    description: 'Introduced B.A. Opt. Eng, Sociology, Psychology combination.',
  },
  {
    year: '2005–06',
    category: 'Programme',
    title: 'Biotechnology Combinations Launched',
    description: 'Introduced B.Sc. CBBT (Chemistry, Botany, Bio-Technology) and CZBT (Chemistry, Zoology, Bio-Technology).',
  },
  {
    year: '2007–08',
    category: 'Programme',
    title: 'BCA Programme Launched',
    description: 'Introduced the Bachelor of Computer Applications (BCA) programme.',
  },
  {
    year: '2009',
    category: 'NAAC',
    title: '2nd Cycle NAAC Accreditation',
    description: 'Completed the 2nd cycle of NAAC accreditation.',
  },
  {
    year: '2013–14',
    category: 'Programme',
    title: 'M.Com Postgraduate Programme Launched',
    description: 'Introduced the Master of Commerce (M.Com) postgraduate programme.',
  },
  {
    year: '2016–17',
    category: 'NAAC',
    title: '3rd Cycle NAAC, M.A. English & Journalism Combinations',
    description: 'Completed the 3rd cycle of NAAC accreditation (2016). Launched M.A. English, B.A. J.Psy Com.Eng (Journalism, Psychology, English), and B.A. J.Psy Opt.Eng (Journalism, Psychology, Optional English).',
  },
  {
    year: '2023–28',
    category: 'NAAC',
    title: '4th Cycle NAAC Accreditation',
    description: 'Completed NAAC 4th cycle (2023–2028).',
  },
  {
    year: '2026–27',
    category: 'Programme',
    title: 'B.Com with BDA (Business Data Analytics) Launched',
    description: 'Newly added B.Com with Business Data Analytics (BDA) programme in the academic year 2026–27.',
  },
];

export default function MilestonesPage() {
  return (
    <AboutLayout pageTitle="College Milestones" breadcrumbPath="Milestones">
      <section aria-labelledby="milestones-heading" className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
        <header className="about-animate-up text-center">
          <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-2xl border border-[#d6e6dc] bg-[#edf5ef] text-[#177249] shadow-xs">
            <Award size={28} aria-hidden="true" />
          </div>
          <h2 id="milestones-heading" className="text-2xl font-bold text-[#153b2a] sm:text-3xl md:text-4xl">
            Over 35 Years of Empowering Women
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#52645a] sm:text-base">
            Established in 1990 · Affiliated to Dr. Manmohansingh Bengaluru City University · Completed NAAC 4th cycle (2023–2028).
          </p>
        </header>

        {/* Key Highlight Bar */}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {milestoneStats.map(({ icon: Icon, value, label }, idx) => (
            <li
              key={label}
              className={`about-card about-animate-up about-stagger-${idx + 1} rounded-2xl border border-[#d6e6dc] border-t-[3px] border-t-[#ff8c00] bg-white p-4 text-center shadow-xs`}
            >
              <Icon size={20} className="mx-auto text-[#177249]" aria-hidden="true" />
              <p className="mt-1.5 text-xl font-bold text-[#153b2a]">{value}</p>
              <p className="text-xs font-medium text-[#52645a]">{label}</p>
            </li>
          ))}
        </ul>

        {/* Animated Timeline */}
        <ol className="relative space-y-5 border-l-2 border-[#177249]/25 pl-6 sm:pl-9">
          {milestones.map((item, idx) => (
            <li
              key={item.year + item.title}
              className={`about-card about-animate-up about-stagger-${(idx % 6) + 1} relative rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-sm sm:p-6`}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#177249] bg-[#ff8c00] shadow-xs sm:-left-[45px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#177249] px-3.5 py-1 text-xs font-bold text-white shadow-2xs">
                  <Calendar size={12} aria-hidden="true" />
                  {item.year}
                </span>
                <span className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${categoryStyle[item.category]}`}>
                  {item.category}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-[#153b2a]">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </AboutLayout>
  );
}
