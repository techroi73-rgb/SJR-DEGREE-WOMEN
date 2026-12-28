import { ArrowLeft, CalendarDays, MapPin, Tag } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { MediaCenterLayout } from '@/components/layout/MediaCenterLayout';
import { newsStories } from '@/data/mediaCenterContent';

const NewsDetail = () => {
  const { id } = useParams<{ id: string }>();
  const story = newsStories.find(item => item.id === id);

  if (!story) {
    return (
      <MediaCenterLayout page="news" showRelated={false}>
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#d6e6dc] bg-white p-8 text-center shadow-xs">
          <h2 className="text-2xl font-bold text-[#153b2a]">News Story Not Found</h2>
          <p className="mt-2 text-sm text-[#43534a]">The requested news story could not be found.</p>
          <Link
            to="/news"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#177249] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11422c]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to News
          </Link>
        </div>
      </MediaCenterLayout>
    );
  }

  const otherStories = newsStories.filter(item => item.id !== story.id).slice(0, 3);

  return (
    <MediaCenterLayout page="news" showRelated={false}>
      <div className="mx-auto max-w-4xl space-y-10">
        <div>
          <Link
            to="/news"
            className="inline-flex items-center gap-2 rounded-lg border border-[#d6e6dc] bg-white px-3.5 py-2 text-xs font-bold text-[#177249] transition-colors hover:bg-[#edf5ef]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to News
          </Link>
        </div>

        <article className="overflow-hidden rounded-3xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white shadow-sm">
          <div className="aspect-[16/9] max-h-[420px] w-full overflow-hidden bg-[#edf5ef]">
            <img src={story.image} alt={story.alt} className="size-full object-cover" />
          </div>

          <div className="p-6 sm:p-9">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff8c00]/35 bg-[#fff7eb] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#b85d00]">
              <Tag className="size-3.5" aria-hidden="true" />
              {story.category}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#153b2a] sm:text-3xl">
              {story.title}
            </h2>

            <div className="mt-4 flex flex-wrap gap-4 border-y border-[#e8efe9] py-3 text-sm text-[#52645a]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#153b2a]">
                <CalendarDays className="size-4 text-[#ff8c00]" aria-hidden="true" />
                {story.dateLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <MapPin className="size-4 text-[#177249]" aria-hidden="true" />
                {story.venue}
              </span>
            </div>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#43534a]">
              <p className="font-medium text-[#153b2a]">{story.summary}</p>
              {story.details.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>

        <section aria-label="More Campus News">
          <h3 className="mb-4 text-xl font-bold text-[#153b2a]">More Campus News</h3>
          <ul className="space-y-2.5">
            {otherStories.map(item => (
              <li key={item.id}>
                <Link
                  to={`/news/${item.id}`}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#d6e6dc] bg-white px-4 py-3 text-sm transition-colors hover:border-[#177249] hover:bg-[#f7fbf8]"
                >
                  <span className="font-bold text-[#153b2a]">{item.title}</span>
                  <span className="text-xs font-semibold text-[#177249]">{item.dateLabel} · {item.category}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </MediaCenterLayout>
  );
};

export default NewsDetail;
