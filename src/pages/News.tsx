import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MediaCenterLayout } from '@/components/layout/MediaCenterLayout';
import { newsStories } from '@/data/mediaCenterContent';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const News = () => {
  useScrollReveal();

  return (
    <MediaCenterLayout page="news" showRelated={false}>
      <section aria-labelledby="news-section-heading">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 id="news-section-heading" className="text-3xl font-bold text-[#153b2a] sm:text-4xl">
            Stay Informed with SJR College for Women
          </h2>
          <p className="mx-auto mt-3 text-sm leading-relaxed text-[#52645a] sm:text-base">
            Explore the latest campus news, academic highlights, cultural celebrations, and student milestones at SJR
            College for Women, Rajajinagar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {newsStories.map(story => (
            <article
              key={story.id}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-[240px] w-full overflow-hidden bg-[#edf5ef]">
                <img
                  src={story.image}
                  alt={story.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-1.5 line-clamp-2 text-lg font-bold leading-snug text-[#153b2a]">
                  {story.title}
                </h3>

                <div className="flex items-center gap-2 text-sm text-[#52645a]">
                  <Calendar className="size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>{story.dateLabel}</span>
                </div>

                <p className="mb-6 mt-3 min-h-[2.75rem] line-clamp-2 text-sm leading-relaxed text-[#43534a]">
                  {story.summary}
                </p>

                <Link
                  to={`/news/${story.id}`}
                  className="mt-auto flex h-10 w-full items-center justify-center rounded-lg bg-[#177249] text-sm font-semibold text-white transition-colors hover:bg-[#11422c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </MediaCenterLayout>
  );
};

export default News;
