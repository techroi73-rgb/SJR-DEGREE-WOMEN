import { useState } from 'react';
import { Camera } from 'lucide-react';
import { PlacementLayout } from '@/components/layout/PlacementLayout';
import { PhotoGrid } from '@/components/gallery/PhotoGrid';
import { Lightbox } from '@/components/gallery/Lightbox';
import type { Photo } from '@/components/gallery/types';
import { placementSources } from '@/data/placementRecords';
import accounting from '@/assets/placements/accounting-training.webp';
import infosysDrive from '@/assets/placements/infosys-drive.webp';
import employability from '@/assets/placements/employability-workshop.webp';
import { PlacementReportLinks, placementHeading } from './PlacementContent';

const placementPhotos: Photo[] = [
  { id: 1, title: 'Infosys campus drive, January 2023', category: 'Recruitment', src: infosysDrive },
  { id: 2, title: 'Accounting and IT fundamentals training, 2022–23', category: 'Training', src: accounting },
  { id: 3, title: 'Employability skills workshop, August 2022', category: 'Workshop', src: employability },
  { id: 4, title: 'Soft skills and interview readiness training', category: 'Training', src: '/images/placements/soft-skills-training.jpg' },
  { id: 5, title: 'BFSI domain career workshop', category: 'Workshop', src: '/images/placements/bfsi-training.jpg' },
  { id: 6, title: 'Competitive examination strategy session', category: 'Workshop', src: '/images/placements/competitive-exam-workshop.jpg' },
];

const categories = ['All', 'Recruitment', 'Training', 'Workshop'] as const;

const PlacementPhotos = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const [category, setCategory] = useState<(typeof categories)[number]>('All');

  const filteredPhotos = category === 'All' ? placementPhotos : placementPhotos.filter(p => p.category === category);

  return (
    <PlacementLayout page="photos" related={['activities', 'training', 'overview']}>
      {/* 1. Visual Archive Hero */}
      <section className="about-animate-up grid items-center gap-6 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-9 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
            <Camera className="size-3.5" aria-hidden="true" />
            Visual Archive · DISHA
          </span>
          <h2 id="placement-photo-archive" className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
            Placement Photo Archive
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
            Photographs from the college’s published recruitment drives, employability training workshops, and domain sessions. Filter by category or select any photo to view full size.
          </p>
        </div>
        <dl className="grid grid-cols-3 gap-3">
          {[
            { value: '6', label: 'Verified Photos' },
            { value: '3', label: 'Activity Types' },
            { value: 'DISHA', label: 'Campus Drives' },
          ].map(({ value, label }) => (
            <div key={label} className="rounded-xl border border-white/15 bg-white/10 p-3 text-center backdrop-blur-xs">
              <dd className="text-lg font-extrabold text-[#ffcf80] sm:text-xl">{value}</dd>
              <dt className="mt-0.5 text-[11px] font-medium text-green-50/90">{label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="placement-photo-archive" className="reveal-on-scroll acad-reveal">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h3 className={placementHeading}>Browse Captured Moments</h3>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter placement photos">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => {
                  setCategory(cat);
                  setSelected(null);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  category === cat
                    ? 'bg-[#177249] text-white shadow-sm'
                    : 'border border-[#177249]/25 bg-white text-[#177249] hover:border-[#177249]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <PhotoGrid photos={filteredPhotos} viewMode="grid" onImageClick={setSelected} />
      </section>

      <section aria-labelledby="placement-photo-sources" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#f8fbf8] p-6 sm:p-8">
        <h2 id="placement-photo-sources" className={`${placementHeading} mb-4`}>Photo sources</h2>
        <PlacementReportLinks reports={[
          { label: 'Placement Cell activity reports', href: placementSources.reports, description: 'The accounting course, Infosys drive, and employability workshop reports contain the photographs above.' },
        ]} />
      </section>

      <Lightbox
        photos={filteredPhotos}
        selectedImage={selected}
        onClose={() => setSelected(null)}
        onNavigate={direction => setSelected(index => index === null ? null : (index + (direction === 'next' ? 1 : -1) + filteredPhotos.length) % filteredPhotos.length)}
      />
    </PlacementLayout>
  );
};

export default PlacementPhotos;
