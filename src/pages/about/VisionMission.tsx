import { Award, Compass, FlaskConical, GraduationCap, HeartHandshake, Lightbulb, Quote, ShieldCheck, Sparkles } from 'lucide-react';
import { AboutLayout } from '@/components/layout/AboutLayout';

const objectives = [
  {
    num: '01',
    icon: GraduationCap,
    title: 'Excellence, Service & Leadership',
    description: 'To foster in women students a commitment to excellence, service and leadership that creates values for them and the institution.',
  },
  {
    num: '02',
    icon: Lightbulb,
    title: 'Creativity, Innovation & Citizenship',
    description: 'To stimulate creativity, innovation and active citizenship.',
  },
  {
    num: '03',
    icon: FlaskConical,
    title: 'Disciplines, Research & Programmes',
    description: 'To strengthen disciplines, research activities and academic programmes.',
  },
];

const coreValues = [
  { icon: ShieldCheck, title: 'Integrity & Ethics', description: 'Grounding academic and personal conduct in honesty, fairness, and respect.' },
  { icon: Sparkles, title: 'Women’s Empowerment', description: 'Nurturing confidence, self-reliance, and leadership in every learner.' },
  { icon: Award, title: 'Academic Excellence', description: 'Maintaining high standards across teaching, research, and outcomes.' },
  { icon: HeartHandshake, title: 'Social Commitment', description: 'Encouraging empathy, community outreach, and responsible citizenship.' },
];

const heading = 'text-2xl font-bold leading-tight text-[#153b2a] sm:text-3xl';

export default function VisionMission() {
  return (
    <AboutLayout pageTitle="Vision & Mission" breadcrumbPath="Vision & Mission">
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:space-y-12 sm:px-6 sm:py-14">
        {/* Vision Hero Card */}
        <section aria-labelledby="vision-heading" className="about-animate-scale grid overflow-hidden rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] text-white shadow-xl md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="self-center p-7 sm:p-11">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
              <Compass size={14} aria-hidden="true" />
              Institutional Vision
            </span>
            <h2 id="vision-heading" className="mt-4 text-3xl font-bold sm:text-4xl">Vision</h2>
            <p className="mt-3 max-w-prose text-2xl font-bold leading-snug text-[#ffcf80] sm:text-3xl">
              “In pursuit of excellence”
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-green-50/90">
              Guiding SJR College for Women, Rajajinagar since 1990 toward holistic academic distinction and empowered womanhood.
            </p>
          </div>
          <div className="overflow-hidden">
            <img
              src="/images/submitted-infra/campus-alt1.webp"
              alt="SJR College for Women, Rajajinagar campus"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105 md:aspect-auto md:h-full"
            />
          </div>
        </section>

        {/* Mission Card */}
        <section aria-labelledby="mission-heading" className="about-card about-animate-up relative overflow-hidden rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-6 shadow-sm sm:p-9 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.8fr)] md:items-center md:gap-8">
          <Quote size={56} className="pointer-events-none absolute right-5 top-4 text-[#177249]/5" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Our Purpose</p>
            <h2 id="mission-heading" className={`mt-1 ${heading}`}>Mission</h2>
          </div>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-[#384c40] sm:text-xl md:mt-0">
            To equip women students to become self reliant, intellectually vibrant, socially committed, spiritually oriented and emotionally mature individuals with a critical conscience.
          </p>
        </section>

        {/* Objectives */}
        <section aria-labelledby="objectives-heading">
          <div className="mb-5">
            <div className="mb-2 h-1 w-10 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 id="objectives-heading" className={heading}>Objectives</h2>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {objectives.map(({ num, icon: Icon, title, description }, idx) => (
              <li
                key={title}
                className={`about-card about-animate-up about-stagger-${idx + 1} relative overflow-hidden rounded-2xl border border-[#d6e6dc] border-t-[3px] border-t-[#177249] bg-white p-6 shadow-sm hover:border-t-[#ff8c00]`}
              >
                <span aria-hidden="true" className="absolute right-4 top-3 text-4xl font-extrabold text-[#177249]/8">{num}</span>
                <span className="grid size-12 place-items-center rounded-xl bg-[#ff8c00]/15 text-[#177249]">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Core Institutional Values */}
        <section aria-labelledby="values-heading" className="rounded-2xl border border-[#d6e6dc] bg-[#f5f9f6] p-6 sm:p-8">
          <h2 id="values-heading" className="mb-5 text-xl font-bold text-[#153b2a] sm:text-2xl">Core Institutional Values</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map(({ icon: Icon, title, description }, idx) => (
              <li
                key={title}
                className={`about-card about-animate-up about-stagger-${idx + 1} rounded-xl border border-[#d6e6dc] bg-white p-5 shadow-2xs`}
              >
                <Icon size={22} className="text-[#ff8c00]" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#52645a]">{description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AboutLayout>
  );
}
