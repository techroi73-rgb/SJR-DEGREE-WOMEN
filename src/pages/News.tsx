import { ArrowRight, CalendarDays, MapPin, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MediaCenterLayout } from '@/components/layout/MediaCenterLayout';
import { newsStories } from '@/data/mediaCenterContent';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const News = () => {
  useScrollReveal();

  return (
    <MediaCenterLayout page="news" showRelated={false}>
      <section aria-labelledby="news-section-heading">
        <div className="mb-8 text-center">
          <h2 id="news-section-heading" className="text-3xl font-bold text-[#153b2a] sm:text-4xl">
            News
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#52645a]">
            Stay updated with our campus news, announcements, and academic highlights arranged in date-wise order.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newsStories.map(story => (
            <article
              key={story.id}
              className="acad-card group flex flex-col overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#edf5ef]">
                <img
                  src={story.image}
                  alt={story.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#edf5ef] px-2.5 py-1 font-bold text-[#177249]">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      {story.dateLabel}
                    </span>
                    <span className="font-semibold text-[#52645a]">{story.category}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-[#153b2a]">
                    {story.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#43534a]">
                    {story.summary}
                  </p>
                </div>

                <div className="mt-4">
                  <ul className="space-y-1.5 border-t border-[#e8efe9] pt-3 text-xs text-[#52645a]">
                    <li className="flex items-center gap-2">
                      <CalendarDays className="size-3.5 shrink-0 text-[#177249]" aria-hidden="true" />
                      <span><strong className="text-[#153b2a]">Date:</strong> {story.dateLabel}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Tag className="size-3.5 shrink-0 text-[#177249]" aria-hidden="true" />
                      <span><strong className="text-[#153b2a]">Category:</strong> {story.category}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <MapPin className="size-3.5 shrink-0 text-[#ff8c00]" aria-hidden="true" />
                      <span><strong className="text-[#153b2a]">Location:</strong> {story.venue}</span>
                    </li>
                  </ul>

                  <div className="mt-4 border-t border-[#e8efe9] pt-3 text-center">
                    <Link
                      to={`/news/${story.id}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-[#177249] transition-colors hover:text-[#ff8c00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]"
                    >
                      View Details
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </MediaCenterLayout>
  );
};

export default News;
