import { Award, CalendarCheck, CheckCircle2, DoorOpen, GraduationCap, Mic2, Projector, Sparkles, Users, Volume2 } from 'lucide-react';
import { InfrastructureLayout } from '@/components/layout/InfrastructureLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FacilityCards, FacilityIntro, FacilitySection, FacilityStats } from './FacilityContent';

const features = [
  { icon: Users, title: '800 Seats', description: 'The auditorium accommodates college-wide gatherings and larger audiences with a capacity of 800 seats.' },
  { icon: Volume2, title: 'Built-In Sound', description: 'The sound system supports speeches, presentations, and performances.' },
  { icon: DoorOpen, title: '1 Green Room', description: 'Performers and speakers have a dedicated green room to prepare before going on stage.' },
  { icon: Projector, title: 'Projection & AV', description: 'A computer, projector, and internet connection support talks, screenings, and presentations.' },
];

const auditoriumPhotos = [
  { src: '/images/submitted-infra/auditorium-1.webp', caption: 'Auditorium main seating view' },
  { src: '/images/submitted-infra/auditorium-2.webp', caption: 'Stage and audience hall angle' },
  { src: '/images/submitted-infra/auditorium-3.webp', caption: 'Auditorium entrance & facade' },
];

const eventsStrip = [
  { src: '/images/gallery-drive/events-1.webp', caption: 'College-wide gatherings & faculty events' },
  { src: '/images/gallery-drive/events-2.webp', caption: 'Seminars & departmental programmes' },
];

const Auditorium = () => {
  useScrollReveal();

  return (
    <InfrastructureLayout pageTitle="Auditorium">
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <FacilityIntro
          eyebrow="College Auditorium"
          title="A Venue for Campus Events"
          photo="/images/submitted-infra/auditorium-1.webp"
          alt="Seating inside the college auditorium"
          highlights={[
            '800-seat tiered hall capacity',
            'Built-in audio & projection setup',
            '1 dedicated green room backstage',
            'Seminars, cultural & academic events',
          ]}
        >
          <p>
            The auditorium brings students, faculty, and guests together for college events, seminars, and cultural
            programmes with a seating capacity of 800.
          </p>
          <p>Its stage, 1 dedicated green room, audience seating, and audio-visual facilities support both presentations and performances.</p>
        </FacilityIntro>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Auditorium Facilities">
            <FacilityCards items={features} columns="sm:grid-cols-2 lg:grid-cols-4" />
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Auditorium Gallery">
            <div className="grid gap-5 sm:grid-cols-3">
              {auditoriumPhotos.map(({ src, caption }) => (
                <figure key={src} className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={src}
                      alt={caption}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="border-t-2 border-[#ff8c00] px-4 py-3 text-sm font-semibold text-[#153b2a]">
                    {caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Programmes &amp; Events Hosted">
            <FacilityCards
              items={[
                {
                  icon: Mic2,
                  title: 'Academic Seminars & Guest Lectures',
                  description:
                    'Departments host invited talks, subject workshops, and orientation sessions with projection and sound support.',
                },
                {
                  icon: Sparkles,
                  title: 'Cultural Festivals & Talents Day',
                  description:
                    'The stage and backstage green room support student performances, music, dance, and annual cultural celebrations.',
                },
                {
                  icon: GraduationCap,
                  title: 'Convocation & Institutional Days',
                  description:
                    'College-wide assemblies, Independence Day programmes, and prize distribution ceremonies bring the campus together.',
                },
                {
                  icon: Award,
                  title: 'Inter-Collegiate Competitions',
                  description:
                    'Spacious 800-seat capacity accommodates visiting teams, judges, and student audiences for debates and fests.',
                },
              ]}
              columns="sm:grid-cols-2 lg:grid-cols-4"
            />
          </FacilitySection>
        </div>

        <section className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <h2 className="mb-5 text-2xl font-bold text-[#153b2a]">Seminars &amp; Cultural Gatherings</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {eventsStrip.map(({ src, caption }) => (
              <figure key={src} className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={src}
                    alt={caption}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="border-t-2 border-[#ff8c00] px-4 py-3 text-xs font-semibold text-[#153b2a]">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="reveal-on-scroll acad-reveal grid gap-6 rounded-3xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:grid-cols-2 sm:p-9">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
              <CalendarCheck className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#153b2a]">Departmental Scheduling &amp; Coordination</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">
                Academic departments, student clubs, and NSS/cultural committees coordinate auditorium bookings through the
                college administration so events run smoothly without timetable clashes.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#ff8c00]/15 text-[#177249]">
              <DoorOpen className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#153b2a]">Stage, AV &amp; Backstage Readiness</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">
                Integrated sound reinforcement, computer-assisted projection, and the dedicated green room help speakers
                and performers prepare comfortably before going on stage.
              </p>
            </div>
          </div>
        </section>
        <FacilityStats
          title="Auditorium Capacity &amp; Setup"
          items={[
            { value: '800', label: 'Audience seats' },
            { value: '1', label: 'Dedicated green room' },
            { value: 'AV + Wi-Fi', label: 'Sound & projection' },
          ]}
        />

        <section className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-6 shadow-xs sm:p-9">
          <h2 className="text-xl font-bold text-[#153b2a]">Auditorium Usage &amp; Event Guidelines</h2>
          <p className="mt-1.5 text-sm text-[#43534a]">Shared practices for smooth academic and cultural programmes:</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              'Reserve the hall and AV support in advance through the college office.',
              'Coordinate stage setup and sound checks before programme start times.',
              'Maintain seating discipline and keep aisles clear during assemblies.',
            ].map(rule => (
              <li key={rule} className="flex items-start gap-2.5 rounded-2xl border border-[#d6e6dc] bg-[#f7fbf8] p-4 text-sm text-[#43534a]">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </InfrastructureLayout>
  );
};

export default Auditorium;
