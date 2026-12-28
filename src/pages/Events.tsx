import { useEffect, useState } from 'react';
import { CalendarDays, Clock, MapPin, X } from 'lucide-react';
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
        <div className="mb-8 text-center">
          <h2 id="events-section-heading" className="text-3xl font-bold text-[#153b2a] sm:text-4xl">
            Events
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#52645a]">
            Stay tuned for our events, celebrations, and academic activities arranged in date and month-wise order.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {eventsList.map(event => (
            <article
              key={event.id}
              className="acad-card group flex flex-col overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#edf5ef]">
                <img
                  src={event.image}
                  alt={event.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#edf5ef] px-2.5 py-1 font-bold text-[#177249]">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      {event.dateLabel}
                    </span>
                    <span className="font-semibold text-[#52645a]">{event.time}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-[#153b2a]">
                    {event.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#43534a]">
                    {event.summary}
                  </p>
                </div>

                <div className="mt-4">
                  <ul className="space-y-1.5 border-t border-[#e8efe9] pt-3 text-xs text-[#52645a]">
                    <li className="flex items-center gap-2">
                      <CalendarDays className="size-3.5 shrink-0 text-[#177249]" aria-hidden="true" />
                      <span><strong className="text-[#153b2a]">Date:</strong> {event.dateLabel}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="size-3.5 shrink-0 text-[#177249]" aria-hidden="true" />
                      <span><strong className="text-[#153b2a]">Time:</strong> {event.time}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <MapPin className="size-3.5 shrink-0 text-[#ff8c00]" aria-hidden="true" />
                      <span><strong className="text-[#153b2a]">Venue:</strong> {event.venue}</span>
                    </li>
                  </ul>

                  <div className="mt-4 border-t border-[#e8efe9] pt-3 text-center">
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(event)}
                      className="text-sm font-bold text-[#177249] transition-colors hover:text-[#ff8c00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]"
                    >
                      Details
                    </button>
                  </div>
                </div>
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
