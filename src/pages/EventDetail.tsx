import { ArrowLeft, CalendarDays, Clock, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { MediaCenterLayout } from '@/components/layout/MediaCenterLayout';
import { eventsList } from '@/data/mediaCenterContent';

const EventDetail = () => {
  const { id } = useParams<{ id: string }>();
  const event = eventsList.find(item => item.id === id);

  if (!event) {
    return (
      <MediaCenterLayout page="events" showRelated={false}>
        <div className="rounded-2xl border border-[#d6e6dc] bg-white p-8 text-center shadow-xs">
          <h2 className="text-2xl font-bold text-[#153b2a]">Event Not Found</h2>
          <p className="mt-2 text-sm text-[#43534a]">The requested event could not be found.</p>
          <Link
            to="/events"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#177249] px-4 py-2 text-xs font-bold text-white hover:bg-[#11422c]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Upcoming Events
          </Link>
        </div>
      </MediaCenterLayout>
    );
  }

  const photos = event.gallery && event.gallery.length > 0 ? event.gallery : [event.image];

  return (
    <MediaCenterLayout page="events" titleOverride={event.title} showRelated={false}>
      <div className="space-y-8">
        {/* Date / Time / Venue Pill */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf5ef] px-3.5 py-1 text-xs font-semibold text-[#177249]">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {event.dateLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf5ef] px-3.5 py-1 text-xs font-semibold text-[#177249]">
            <Clock className="size-3.5" aria-hidden="true" />
            {event.time}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff7eb] px-3.5 py-1 text-xs font-semibold text-[#b85d00]">
            <MapPin className="size-3.5" aria-hidden="true" />
            {event.venue}
          </span>
        </div>

        {/* Event Description */}
        <div className="max-w-4xl space-y-3 text-sm leading-relaxed text-[#43534a] sm:text-base">
          <p>{event.summary}</p>
          <p>{event.details}</p>
        </div>

        {/* Event Gallery */}
        <section aria-labelledby="event-gallery-heading" className="space-y-4">
          <div>
            <h2 id="event-gallery-heading" className="text-xl font-bold text-[#153b2a]">
              Event Gallery
            </h2>
            <p className="mt-1 text-xs text-[#52645a] sm:text-sm">
              A glimpse of the event moments from SJR College for Women, Rajajinagar.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {photos.map((src, idx) => (
              <figure key={`${src}-${idx}`} className="group overflow-hidden rounded-xl border border-[#e3eee7] bg-[#edf5ef] shadow-xs">
                <img
                  src={src}
                  alt={`${event.title} photo ${idx + 1}`}
                  loading="lazy"
                  className="aspect-[16/10] size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </figure>
            ))}
          </div>
        </section>

        {/* Bottom Back Button */}
        <div>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-lg bg-[#177249] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#11422c]"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to Upcoming Events
          </Link>
        </div>
      </div>
    </MediaCenterLayout>
  );
};

export default EventDetail;
