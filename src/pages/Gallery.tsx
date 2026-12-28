import { useState } from 'react';
import { MediaCenterLayout } from '@/components/layout/MediaCenterLayout';
import { Lightbox } from '@/components/gallery/Lightbox';
import { galleryCategories, photos } from '@/components/gallery/data';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Gallery = () => {
  useScrollReveal();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selected, setSelected] = useState<number | null>(null);

  const visiblePhotos =
    selectedCategory === 'ALL'
      ? photos
      : photos.filter(photo => photo.category === selectedCategory);

  return (
    <MediaCenterLayout page="gallery" showRelated={false}>
      <section aria-label="Official SJR College for Women photo gallery" className="space-y-6">
        <div className="about-animate-up flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery by category">
          {galleryCategories.map(category => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setSelected(null);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#177249] text-white shadow-sm'
                    : 'border border-neutral-200 bg-[#f8fbf8] text-[#177249] hover:border-[#177249]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {visiblePhotos.map((photo, index) => (
            <li key={photo.id} className={`about-animate-up about-stagger-${(index % 8) + 1} min-w-0`}>
              <button
                type="button"
                aria-label={`View ${photo.title}`}
                onClick={() => setSelected(index)}
                className="acad-card group block w-full overflow-hidden rounded-xl border border-neutral-200 bg-[#177249]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#177249]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <Lightbox
        photos={visiblePhotos}
        selectedImage={selected}
        imageOnly
        onClose={() => setSelected(null)}
        onNavigate={direction =>
          setSelected(index =>
            index === null
              ? null
              : (index + (direction === 'next' ? 1 : -1) + visiblePhotos.length) % visiblePhotos.length
          )
        }
      />
    </MediaCenterLayout>
  );
};

export default Gallery;
