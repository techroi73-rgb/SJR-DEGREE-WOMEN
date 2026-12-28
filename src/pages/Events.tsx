import { ArrowRight, CalendarDays, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MediaCenterLayout } from '@/components/layout/MediaCenterLayout';
import { eventsList } from '@/data/mediaCenterContent';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Events = () => {
  useScrollReveal();

  return (
    <MediaCenterLayout page="events" showRelated={false}>
      <section aria-labelledby="events-section-heading">
        <div className="mb-9 text-center">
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

        {/* Upcoming Events List (No Images, Clean List Style) */}
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#d6e6dc] bg-white p-4 shadow-xs sm:p-5">
          <ul className="space-y-3">
            {eventsList.map(event => (
              <li key={event.id}>
                <div className="group flex flex-col gap-3 rounded-xl border border-[#e3eee7] bg-[#fbfdfb] px-5 py-4 transition-all duration-200 hover:border-[#ff8c00]/60 hover:bg-[#fff9f1] sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold leading-snug text-[#153b2a] transition-colors group-hover:text-[#177249] sm:text-lg">
                      {event.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-[#43534a]">
                      {event.summary}
                    </p>
                    <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#5c6f65]">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#153b2a]">
                        <CalendarDays className="size-3.5 shrink-0 text-[#ff8c00]" aria-hidden="true" />
                        {event.dateLabel}
                      </span>
                      <span aria-hidden="true">•</span>
                      <span className="font-semibold text-[#177249]">{event.category}</span>
                      <span aria-hidden="true">•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5 shrink-0 text-[#177249]" aria-hidden="true" />
                        {event.time}
                      </span>
                      <span aria-hidden="true">•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5 shrink-0 text-[#ff8c00]" aria-hidden="true" />
                        {event.venue}
                      </span>
                    </p>
                  </div>

                  <Link
                    to={`/events/${event.id}`}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-lg bg-[#edf5ef] px-3.5 py-2 text-xs font-bold text-[#177249] transition-colors hover:bg-[#177249] hover:text-white sm:self-center"
                  >
                    View Details
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </MediaCenterLayout>
  );
};

export default Events;
