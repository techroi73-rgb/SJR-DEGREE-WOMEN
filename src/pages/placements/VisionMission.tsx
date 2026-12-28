import { BookOpen, BriefcaseBusiness, CheckCircle2, ClipboardList, Compass, GraduationCap, Handshake, MessageSquareText, Target } from 'lucide-react';
import { PlacementLayout } from '@/components/layout/PlacementLayout';
import { PlacementCards, placementHeading } from './PlacementContent';

const mission = [
  'Connect academic learning with the skills and responsibilities students encounter at work.',
  'Build technical, aptitude, communication, and interpersonal skills through structured practice and feedback.',
  'Develop employer relationships that give students access to internships and recruitment opportunities.',
  'Guide students as they consider employment, further study, competitive examinations, or entrepreneurship.',
];

const practices = [
  { icon: ClipboardList, title: 'Prepare and review', description: 'Use aptitude practice, group discussions, mock interviews, and feedback to help students identify what they need to improve.' },
  { icon: Handshake, title: 'Connect with employers', description: 'Coordinate recruitment drives, career talks, and practical exposure through employer and training relationships.' },
  { icon: MessageSquareText, title: 'Guide the next step', description: 'Discuss career and study options with students, maintain records of activities and outcomes, and use feedback to improve the next programme.' },
];

const pathways = [
  { icon: BriefcaseBusiness, title: 'Corporate & IT Careers', detail: 'Structured campus drives and domain readiness for software, finance, and management roles.' },
  { icon: GraduationCap, title: 'Higher Education', detail: 'Guidance for postgraduate programmes including M.Com, MCA, MBA, and M.Sc pathways.' },
  { icon: BookOpen, title: 'Competitive Exams', detail: 'Workshops and aptitude practice supporting banking, civil service, and public-sector tests.' },
];

const VisionMission = () => (
  <PlacementLayout page="vision" related={['overview', 'training', 'collaboration']}>
    {/* 1. Vision & Mission Asymmetric Cards */}
    <div className="about-animate-up grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <section aria-labelledby="placement-vision" className="acad-card flex flex-col justify-between rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-7 text-white shadow-lg sm:p-9">
        <div>
          <span className="acad-icon mb-5 grid size-12 place-items-center rounded-2xl bg-white/15 text-[#ffcf80]">
            <Target className="size-6" aria-hidden="true" />
          </span>
          <h2 id="placement-vision" className="text-2xl font-bold sm:text-3xl">Vision</h2>
          <p className="mt-4 text-lg leading-relaxed text-green-50/95">
            Develop capable, ethical graduates who can make informed career choices, contribute confidently in the workplace, and continue learning as industries change.
          </p>
        </div>
        <dl className="mt-6 grid grid-cols-3 gap-2.5 border-t border-white/15 pt-5">
          {[
            { value: 'Ethics', label: 'Workplace Integrity' },
            { value: 'Skills', label: 'Industry Readiness' },
            { value: 'Growth', label: 'Lifelong Learning' },
          ].map(({ value, label }) => (
            <div key={label} className="rounded-xl border border-white/15 bg-white/10 p-2.5 text-center backdrop-blur-xs">
              <dd className="text-sm font-extrabold text-[#ffcf80]">{value}</dd>
              <dt className="mt-0.5 text-[10px] text-green-50/90">{label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="placement-mission" className="acad-card rounded-3xl border border-[#d6e6dc] bg-[#f8fbf8] p-7 shadow-xs sm:p-9">
        <span className="acad-icon mb-5 grid size-12 place-items-center rounded-2xl bg-[#edf5ef] text-[#177249]">
          <Compass className="size-6" aria-hidden="true" />
        </span>
        <h2 id="placement-mission" className={placementHeading}>Mission</h2>
        <ul className="mt-5 space-y-3.5">
          {mission.map(item => (
            <li key={item} className="flex items-start gap-3 rounded-xl border border-[#e3ede6] bg-white p-3.5 text-sm leading-relaxed text-[#384c40]">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>

    {/* 2. Placement Practices with Campus Photo */}
    <section aria-labelledby="placement-practice" className="reveal-on-scroll acad-reveal space-y-6">
      <div className="grid overflow-hidden rounded-3xl border border-[#d6e6dc] bg-white shadow-xs md:grid-cols-2">
        <div className="flex flex-col justify-center p-6 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">How We Guide Students</p>
          <h2 id="placement-practice" className={`mt-2 border-l-4 border-[#ff8c00] pl-4 ${placementHeading}`}>
            Placement practices
          </h2>
          <p className="mt-4 leading-relaxed text-[#43534a]">
            The Placement Cell connects preparation with opportunities by combining career guidance, practical training, and conversations with employers.
          </p>
        </div>
        <div className="group relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-64">
          <img
            src="/images/gallery-drive/labs-1.webp"
            alt="Students working together in the Computer Science laboratory at SJR College for Women"
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
      <PlacementCards items={practices} />
    </section>

    {/* 3. Graduate Pathways */}
    <section aria-labelledby="career-pathways" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
      <h2 id="career-pathways" className={`${placementHeading} mb-6`}>Student Career &amp; Progression Pathways</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {pathways.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
            <span className="acad-icon mb-3 grid size-11 place-items-center rounded-xl bg-[#ff8c00]/15 text-[#9a4a00]">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
          </div>
        ))}
      </div>
    </section>
  </PlacementLayout>
);

export default VisionMission;
