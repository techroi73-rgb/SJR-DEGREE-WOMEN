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

        {/* Featured Next Event */}
        {eventsList[0] && (
          <article className="acad-card group mb-10 grid overflow-hidden rounded-3xl border border-[#d6e6dc] bg-white shadow-sm lg:grid-cols-[1.15fr_1fr]">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#edf5ef] lg:aspect-auto lg:min-h-[300px]">
              <img
                src={eventsList[0].image}
                alt={eventsList[0].alt}
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#ff8c00] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                Featured Event
              </span>
            </div>
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#f6fbf7] via-white to-[#fff9f1] p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                  <span className="rounded-full bg-[#177249] px-3 py-1 text-white">
                    {eventsList[0].category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#153b2a]">
                    <CalendarDays className="size-3.5 text-[#ff8c00]" aria-hidden="true" />
                    {eventsList[0].dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#52645a]">
                    <Clock className="size-3.5 text-[#177249]" aria-hidden="true" />
                    {eventsList[0].time}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold leading-tight text-[#153b2a] sm:text-3xl">
                  {eventsList[0].title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#43534a] sm:text-base">
                  {eventsList[0].details}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#d6e6dc] pt-4">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#153b2a]">
                  <MapPin className="size-4 text-[#ff8c00]" aria-hidden="true" />
                  {eventsList[0].venue}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(eventsList[0])}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#177249] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#11422c]"
                >
                  View Event Details
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Calendar-Tile Event Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {eventsList.slice(1).map(event => {
            const [dayToken = '', monthToken = ''] = event.dateLabel.split(' ');
            const dayNum = dayToken.replace(/\D/g, '') || dayToken;
            return (
              <article
                key={event.id}
                className="acad-card group flex flex-col overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#edf5ef]">
                  <img
                    src={event.image}
                    alt={event.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 overflow-hidden rounded-xl bg-white text-center shadow-md">
                    <div className="bg-[#177249] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {monthToken}
                    </div>
                    <div className="px-3 py-1 text-base font-extrabold leading-none text-[#153b2a]">
                      {dayNum}
                    </div>
                  </div>
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#177249] shadow-sm backdrop-blur-xs">
                    {event.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold leading-snug text-[#153b2a] transition-colors group-hover:text-[#177249]">
                      {event.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#43534a]">
                      {event.summary}
                    </p>
                  </div>

                  <div className="mt-4 space-y-3 border-t border-[#e8efe9] pt-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52645a]">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Clock className="size-3.5 text-[#177249]" aria-hidden="true" />
                        {event.time}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <MapPin className="size-3.5 text-[#ff8c00]" aria-hidden="true" />
                        {event.venue}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(event)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#d6e6dc] bg-[#f7fbf8] py-2 text-xs font-bold text-[#177249] transition-colors hover:border-[#177249] hover:bg-[#177249] hover:text-white"
                    >
                      Event Details
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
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
