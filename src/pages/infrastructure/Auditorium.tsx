import { DoorOpen, Projector, Users, Volume2 } from 'lucide-react';
import { InfrastructureLayout } from '@/components/layout/InfrastructureLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FacilityCards, FacilityIntro, FacilitySection } from './FacilityContent';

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
          title="A Venue for Campus Events"
          photo="/images/submitted-infra/auditorium-1.webp"
          alt="Seating inside the college auditorium"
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
      </div>
    </InfrastructureLayout>
  );
};

export default Auditorium;
