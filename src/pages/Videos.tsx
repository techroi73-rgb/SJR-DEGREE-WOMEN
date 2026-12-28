import { useEffect, useState } from 'react';
import { Play, X } from 'lucide-react';
import { MediaCenterLayout } from '@/components/layout/MediaCenterLayout';

interface VideoItem {
  id: string;
  src: string;
  title: string;
  poster: string;
}

const videoItems: VideoItem[] = [
  {
    id: 'campus-walkthrough',
    src: '/media-center/campus-walkthrough.mp4',
    title: 'A walk through campus',
    poster: '/images/submitted-infra/campus-alt1.webp',
  },
  {
    id: 'learning-in-action',
    src: '/media-center/learning-in-action.mp4',
    title: 'Learning in action',
    poster: '/images/departments-drive/classroom-229.webp',
  },
  {
    id: 'beyond-the-classroom',
    src: '/media-center/beyond-the-classroom.mp4',
    title: 'Beyond the classroom',
    poster: '/images/gallery-drive/events-1.webp',
  },
  {
    id: 'campus-laboratories',
    src: '/media-center/learning-in-action.mp4',
    title: 'Campus laboratories and library',
    poster: '/images/gallery-drive/labs-1.webp',
  },
];

const Videos = () => {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  return (
    <MediaCenterLayout page="video" showRelated={false}>
      <section aria-label="Video Gallery">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videoItems.map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveVideo(item)}
              aria-label={`Play ${item.title}`}
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#153b2a] shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]"
            >
              <img
                src={item.poster}
                alt={item.title}
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/30"
              />
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#177249]"
              >
                <Play className="ml-0.5 size-5 fill-white text-white" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#153b2a] shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video player"
              className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-[#ff8c00]"
            >
              <X className="size-5" />
            </button>
            <video
              key={activeVideo.id}
              controls
              autoPlay
              playsInline
              poster={activeVideo.poster}
              className="block aspect-video w-full bg-black object-contain"
            >
              <source src={activeVideo.src} type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </MediaCenterLayout>
  );
};

export default Videos;
