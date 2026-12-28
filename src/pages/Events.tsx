import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, Clock, MapPin, X } from 'lucide-react';
import { MediaCenterLayout } from '@/components/layout/MediaCenterLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface EventItem {
  id: string;
  title: string;
  dateLabel: string;
  time: string;
  venue: string;
  category: string;
  image: string;
  alt: string;
  summary: string;
  details: string;
}

const eventsList: EventItem[] = [
  {
    id: 'student-arts-showcase',
    title: 'Student Arts & Cultural Showcase',
    dateLabel: '20th Jan 2027',
    time: '2:00 PM',
    venue: 'College Auditorium',
    category: 'Arts & Culture',
    image: '/images/submitted-infra/auditorium-1.webp',
    alt: 'College Auditorium stage for Student Arts & Cultural Showcase',
    summary: 'A programme of music, theatre, dance, and spoken word performances by students across departments.',
    details: 'A shared stage for performances in classical and contemporary music, theatre, dance, and spoken word. Includes an interval for students and faculty to interact with the performers.',
  },
  {
    id: 'business-case-workshop',
    title: 'Business Case & Commerce Workshop',
    dateLabel: '05th Feb 2027',
    time: '10:30 AM',
    venue: 'Seminar Hall',
    category: 'Commerce',
    image: '/images/gallery-drive/events-2.webp',
    alt: 'Students and faculty during a seminar and workshop session',
    summary: 'Student teams analyse retail and finance cases, weigh evidence, and present practical recommendations.',
    details: 'An interactive department workshop where Commerce and Management teams examine real-world business scenarios and present structured recommendations to faculty mentors.',
  },
  {
    id: 'campus-games-afternoon',
    title: 'Campus Sports & Indoor Games',
    dateLabel: '19th Feb 2027',
    time: '2:00 PM',
    venue: 'Indoor Sports Complex',
    category: 'Sports',
    image: '/images/gallery-drive/sports-1.webp',
    alt: 'Students participating in campus sports and games',
    summary: 'Friendly inter-class rounds of table tennis, chess, carrom, and outdoor court activities.',
    details: 'Guided by the Department of Physical Education, students participate in indoor games and outdoor team sports with dedicated slots for newcomers.',
  },
  {
    id: 'research-poster-session',
    title: 'Student Research Poster Session',
    dateLabel: '03rd Mar 2027',
    time: '11:00 AM',
    venue: 'Science & CS Block',
    category: 'Academics',
    image: '/images/gallery-drive/labs-1.webp',
    alt: 'Students presenting technical and research work in the laboratory',
    summary: 'Students present research questions, laboratory data, and project prototypes in brief poster sessions.',
    details: 'Organised with the Research & Development Cell, undergraduate and postgraduate students showcase working models, science posters, and analytical findings.',
  },
  {
    id: 'institutional-celebrations',
    title: 'Annual College Day & Celebrations',
    dateLabel: '15th Mar 2027',
    time: '10:00 AM',
    venue: 'College Quadrangle',
    category: 'Celebration',
    image: '/images/gallery-drive/events-1.webp',
    alt: 'Faculty and students gathered for institutional celebration',
    summary: 'Institutional celebration honouring academic merit, endowment prizes, and student leadership.',
    details: 'Annual gathering celebrating student achievements, endowment awards, cultural heritage, and institutional milestones at SJR College for Women.',
  },
  {
    id: 'skill-creative-workshop',
    title: 'Skill & Employability Workshop',
    dateLabel: '24th Mar 2027',
    time: '11:30 AM',
    venue: 'Multipurpose Hall',
    category: 'Training',
    image: '/images/gallery-drive/events-3.webp',
    alt: 'Students participating in a skill development workshop',
    summary: 'Hands-on communication, aptitude, and career readiness workshop for final-year students.',
    details: 'Conducted in collaboration with DISHA Placement Cell to strengthen résumé writing, group discussion confidence, and interview readiness.',
  },
];

const Events = () => {
  useScrollReveal();
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    if (!selectedEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedEvent]);

  return (
    <MediaCenterLayout page="events" showRelated={false}>
      <section aria-labelledby="events-section-heading">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ff8c00]/30 bg-[#fff7eb] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#cc6d00]">
            <span className="size-1.5 rounded-full bg-[#177249]" aria-hidden="true" />
            Campus Schedule
          </span>
          <h2 id="events-section-heading" className="mt-2.5 text-3xl font-extrabold text-[#177249] sm:text-4xl">
            Upcoming <span className="text-[#ff8c00]">Events</span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#52645a]">
            Stay tuned for our events, celebrations, and academic activities arranged in date and month-wise order.
          </p>
        </div>

        {/* Stacked Content + Image Event Cards (One Below Another) */}
        <div className="mx-auto max-w-4xl space-y-8">
          {eventsList.map((event, idx) => (
            <article
              key={event.id}
              className="acad-card group overflow-hidden rounded-3xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white shadow-sm"
            >
              {/* Content Block */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#177249] px-3 py-1 text-xs font-bold text-white">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded-full border border-[#ff8c00]/35 bg-[#fff7eb] px-3 py-1 text-xs font-bold text-[#b85d00]">
                      {event.category}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#52645a]">
                    <span className="inline-flex items-center gap-1.5 text-[#153b2a]">
                      <CalendarDays className="size-4 text-[#ff8c00]" aria-hidden="true" />
                      {event.dateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-4 text-[#177249]" aria-hidden="true" />
                      {event.time}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-bold leading-snug text-[#153b2a] sm:text-2xl">
                  {event.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#43534a] sm:text-base">
                  {event.details}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e8efe9] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52645a]">
                    <MapPin className="size-4 shrink-0 text-[#ff8c00]" aria-hidden="true" />
                    {event.venue}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(event)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#edf5ef] px-4 py-2 text-xs font-bold text-[#177249] transition-colors hover:bg-[#177249] hover:text-white"
                  >
                    Event Details
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Image Directly Below Content */}
              <div className="aspect-[16/9] max-h-[380px] w-full overflow-hidden border-t border-[#e8efe9] bg-[#edf5ef]">
                <img
                  src={event.image}
                  alt={event.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close event details"
              className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-[#ff8c00]"
            >
              <X className="size-5" />
            </button>
            <img
              src={selectedEvent.image}
              alt={selectedEvent.alt}
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-6">
              <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                {selectedEvent.category}
              </span>
              <h3 id="event-modal-title" className="mt-3 text-2xl font-bold text-[#153b2a]">
                {selectedEvent.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{selectedEvent.details}</p>
              <div className="mt-4 flex flex-wrap gap-4 border-t border-[#e8efe9] pt-4 text-xs font-medium text-[#52645a]">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-4 text-[#177249]" aria-hidden="true" />
                  {selectedEvent.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4 text-[#177249]" aria-hidden="true" />
                  {selectedEvent.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4 text-[#ff8c00]" aria-hidden="true" />
                  {selectedEvent.venue}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </MediaCenterLayout>
  );
};

export default Events;
