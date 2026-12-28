import { Award, Calendar, CircleDot, Crown, Dumbbell, Hand, HeartHandshake, Medal, ShieldCheck, Target, Trophy, Users } from 'lucide-react';
import { InfrastructureLayout } from '@/components/layout/InfrastructureLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FacilityCards, FacilityIntro, FacilitySection } from './FacilityContent';

const indoorFacilities = [
  { icon: CircleDot, title: 'Table Tennis', description: 'Students can practise strokes and play singles or doubles.' },
  { icon: Crown, title: 'Chess', description: 'Students develop strategy through practice and can take part in competitive play.' },
  { icon: Target, title: 'Carrom', description: 'The indoor games facilities include space for carrom.' },
  { icon: Dumbbell, title: 'Gymnasium', description: 'Students can train with guidance from the Physical Education Director.' },
  { icon: HeartHandshake, title: 'Yoga', description: 'Regular yoga training supports flexibility, focus, stress management, and holistic well-being.' },
];

const outdoorFacilities = [
  { icon: Users, title: 'Kabaddi', description: 'Players practise raids, defensive formations, and team coordination.' },
  { icon: Hand, title: 'Throwball', description: 'Students build throwing, catching, and teamwork skills.' },
  { icon: Trophy, title: 'Volleyball', description: 'Team practice gives players time to work on serving, passing, and court coverage.' },
  { icon: Target, title: 'Shuttle Badminton', description: 'Students can work on footwork, serves, and rallies.' },
];

const achievements = [
  {
    icon: Trophy,
    title: 'Judo',
    description: 'Divya J (II B.Com) secured Gold Medal in BCU Intercollegiate Judo Competition and represented All India Inter-University at Bhopal, Madhya Pradesh.',
  },
  {
    icon: Medal,
    title: 'Boxing',
    description: 'Divya J (II B.Com) and Divya A R (III BBA) both secured Gold Medal in Tamil Nadu State Level Boxing Invitation Tournament.',
  },
  {
    icon: HeartHandshake,
    title: 'Yoga',
    description: 'Pallavi (II BBA) secured 2nd place in Intercollegiate Men & Women Yoga Competition and represented All India Inter-University at S-VYASA, Bengaluru.',
  },
];

const sportsGallery = [
  { src: '/images/gallery-drive/sports-1.webp', caption: 'Throwball team match on campus ground' },
  { src: '/images/gallery-drive/sports-2.webp', caption: 'Outdoor intercollegiate sports practice' },
  { src: '/images/gallery-drive/sports-3.webp', caption: 'College gymnasium cardio equipment' },
  { src: '/images/submitted-infra/sports-2.webp', caption: 'Indoor chess & gymnasium hall' },
];

const SportsFacilities = () => {
  useScrollReveal();

  return (
    <InfrastructureLayout pageTitle="Sports Facilities" showRelated={false}>
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <FacilityIntro
          eyebrow="Athletics, Fitness & Yoga"
          title="Sports in Holistic Education"
          photo="/images/submitted-infra/sports-1.webp"
          alt="Students participating in sports at SJR College for Women"
          highlights={[
            'Indoor: TT, Chess, Carrom, Gym & Yoga',
            'Outdoor: Kabaddi, Throwball, Volleyball, Badminton',
            'Guided by Physical Education Director',
            'Intercollegiate & national-level participation',
          ]}
        >
          <p>
            Outdoor and indoor sports, fitness training, and yoga give students different ways to stay active. Regular
            practice builds discipline and confidence, while team play gives students opportunities to lead and work together.
          </p>
        </FacilityIntro>

        {/* 4-Photo Sports & Gymnasium Showcase */}
        <section className="reveal-on-scroll acad-reveal">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Grounds &amp; Gymnasium</p>
            <h2 className="text-2xl font-bold text-[#153b2a] sm:text-3xl">Sports &amp; Fitness in Action</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sportsGallery.map(({ src, caption }) => (
              <figure key={src} className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={src}
                    alt={caption}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="border-t-2 border-[#ff8c00] px-4 py-2.5 text-xs font-semibold text-[#153b2a]">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="reveal-on-scroll acad-reveal space-y-12">
          <FacilitySection title="Indoor Facilities">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {indoorFacilities.map(({ icon: Icon, title, description }) => (
                <li key={title} className="acad-card flex h-full flex-col rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-5 shadow-xs">
                  <span className="acad-icon grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-bold leading-snug text-[#153b2a]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{description}</p>
                </li>
              ))}
            </ul>
          </FacilitySection>

          <FacilitySection title="Outdoor Facilities">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {outdoorFacilities.map(({ icon: Icon, title, description }) => (
                <li key={title} className="acad-card flex h-full flex-col rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-white p-5 shadow-xs">
                  <span className="acad-icon grid size-10 shrink-0 place-items-center rounded-xl bg-[#ff8c00]/15 text-[#177249]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-bold leading-snug text-[#153b2a]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{description}</p>
                </li>
              ))}
            </ul>
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Training, Fitness &amp; Tournament Support">
            <FacilityCards
              items={[
                {
                  icon: ShieldCheck,
                  title: 'Physical Education Mentorship',
                  description:
                    'Students receive structured coaching, fitness guidance, and safety supervision from the Physical Education Director.',
                },
                {
                  icon: Calendar,
                  title: 'Annual Sports Meet & Trials',
                  description:
                    'Regular practice sessions and campus selection trials prepare students for university and state-level tournaments.',
                },
                {
                  icon: Award,
                  title: 'Holistic Wellness & Team Spirit',
                  description:
                    'Combining team sports with gymnasium conditioning and yoga builds endurance, leadership, and camaraderie.',
                },
              ]}
            />
          </FacilitySection>
        </div>

        <section className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <FacilitySection title="Sports Achievements at a Glance">
            <p className="mb-5 text-sm font-medium text-[#43534a]">Selected results from the 2025–26 college annual report.</p>
            <FacilityCards items={achievements} />
          </FacilitySection>
        </section>

        <section className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:p-9">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Participation Pathway</p>
            <h2 className="mt-1 text-2xl font-bold text-[#153b2a]">From Campus Practice to Championships</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Daily Fitness & Indoor Games',
                detail: 'Students use the gymnasium, yoga sessions, table tennis, chess, and carrom facilities during free hours.',
              },
              {
                step: '02',
                title: 'Team Coaching & Trials',
                detail: 'The Physical Education Director conducts structured drills and selection trials for Kabaddi, Throwball, Volleyball, and Badminton.',
              },
              {
                step: '03',
                title: 'Intercollegiate & State Meets',
                detail: 'Selected athletes represent SJR College for Women at BCU intercollegiate, state, and All India Inter-University tournaments.',
              },
            ].map(({ step, title, detail }) => (
              <div key={step} className="acad-card rounded-2xl border border-[#d6e6dc] bg-[#f7fbf8] p-5">
                <span className="inline-flex rounded-full bg-[#177249] px-3 py-1 text-xs font-bold text-white">
                  Stage {step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="reveal-on-scroll acad-reveal rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-r from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-lg sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Department of Physical Education</p>
            <h2 className="mt-1 text-2xl font-bold">Sports Equipment, Gymnasium &amp; Yoga Support</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-green-50/90">
              Students interested in joining college teams, fitness conditioning, or yoga practice can register with the
              Department of Physical Education and access sports rooms on campus.
            </p>
          </div>
          <div className="mt-4 shrink-0 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-center sm:mt-0">
            <p className="text-3xl font-extrabold text-[#ffcf80]">9+</p>
            <p className="text-xs font-semibold text-green-50">Indoor &amp; Outdoor Disciplines</p>
          </div>
        </section>
      </div>
    </InfrastructureLayout>
  );
};

export default SportsFacilities;
