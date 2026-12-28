import { ArrowLeft, CalendarDays } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { MediaCenterLayout } from '@/components/layout/MediaCenterLayout';
import { newsStories } from '@/data/mediaCenterContent';

const NewsDetail = () => {
  const { id } = useParams<{ id: string }>();
  const story = newsStories.find(item => item.id === id);

  if (!story) {
    return (
      <MediaCenterLayout page="news" showRelated={false}>
        <div className="rounded-2xl border border-[#d6e6dc] bg-white p-8 text-center shadow-xs">
          <h2 className="text-2xl font-bold text-[#153b2a]">News Story Not Found</h2>
          <p className="mt-2 text-sm text-[#43534a]">The requested news story could not be found.</p>
          <Link
            to="/news"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#177249] px-4 py-2 text-xs font-bold text-white hover:bg-[#11422c]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to News
          </Link>
        </div>
      </MediaCenterLayout>
    );
  }

  const photos =
    story.gallery && story.gallery.length > 0
      ? story.gallery
      : [
          story.image,
          '/images/gallery-drive/events-2.webp',
          '/images/gallery-drive/events-3.webp',
          '/images/submitted-infra/campus-alt1.webp',
        ];

  return (
    <MediaCenterLayout page="news" titleOverride={story.title} showRelated={false}>
      <div className="space-y-8">
        {/* Date Pill */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf5ef] px-3.5 py-1 text-xs font-semibold text-[#177249]">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {story.dateLabel}
          </span>
        </div>

        {/* News Description */}
        <div className="max-w-4xl space-y-3 text-sm leading-relaxed text-[#43534a] sm:text-base">
          <p>{story.summary}</p>
          {story.details.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {/* Event Gallery */}
        <section aria-labelledby="news-gallery-heading" className="space-y-4">
          <div>
            <h2 id="news-gallery-heading" className="text-xl font-bold text-[#153b2a]">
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
                  alt={`${story.title} photo ${idx + 1}`}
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
            to="/news"
            className="inline-flex items-center gap-2 rounded-lg bg-[#177249] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#11422c]"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to News
          </Link>
        </div>
      </div>
    </MediaCenterLayout>
  );
};

export default NewsDetail;
