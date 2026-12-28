import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

interface CampusTourModalProps {
  children: (openModal: () => void) => React.ReactNode;
}

const campusPhotos = [
  { src: '/images/submitted-infra/campus-hero.webp', label: 'Campus Entrance' },
  { src: '/images/submitted-infra/campus-alt1.webp', label: 'Campus View' },
  { src: '/images/submitted-infra/classroom-1.webp', label: 'Classroom' },
  { src: '/images/submitted-infra/library-1.webp', label: 'Library Reading Room' },
  { src: '/images/submitted-infra/library-3.webp', label: 'Library Collection' },
  { src: '/images/submitted-infra/computer-lab-1.webp', label: 'Computer Laboratory' },
  { src: '/images/submitted-infra/sports-1.webp', label: 'Sports Facilities' },
  { src: '/images/submitted-infra/auditorium-1.webp', label: 'Auditorium Main View' },
  { src: '/images/submitted-infra/auditorium-2.webp', label: 'Auditorium Stage' },
];

export const CampusTourModal = ({ children }: CampusTourModalProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {children(() => setIsOpen(true))}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-h-[85dvh] w-[95vw] max-w-5xl overflow-y-auto">
          <DialogTitle>Campus Virtual Tour — SJR College for Women</DialogTitle>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {campusPhotos.map(photo => (
              <figure key={photo.src} className="overflow-hidden rounded-lg border border-neutral-200">
                <img src={photo.src} alt={photo.label} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <figcaption className="bg-[#f8fbf8] px-3 py-2 text-sm font-medium text-[#177249]">{photo.label}</figcaption>
              </figure>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
