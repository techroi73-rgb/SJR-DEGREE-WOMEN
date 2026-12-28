import { Photo } from './types';

export const galleryCategories = [
  'ALL',
  'INFRASTRUCTURE',
  'LABS',
  'SPORTS',
  'EVENTS',
] as const;

export const photos: Photo[] = [
  // INFRASTRUCTURE (4)
  { id: 1, src: '/images/gallery-drive/infra-1.webp', title: 'SJR College for Women Campus Building', category: 'INFRASTRUCTURE' },
  { id: 2, src: '/images/gallery-drive/infra-2.webp', title: 'Central Library Reference Section', category: 'INFRASTRUCTURE' },
  { id: 3, src: '/images/gallery-drive/infra-3.webp', title: 'Spacious Lecture Hall', category: 'INFRASTRUCTURE' },
  { id: 4, src: '/images/gallery-drive/infra-4.webp', title: 'Library Reading Room', category: 'INFRASTRUCTURE' },

  // LABS (4)
  { id: 5, src: '/images/gallery-drive/labs-1.webp', title: 'Computer Science Laboratory', category: 'LABS' },
  { id: 6, src: '/images/gallery-drive/labs-2.webp', title: 'Chemistry Laboratory', category: 'LABS' },
  { id: 7, src: '/images/gallery-drive/labs-3.webp', title: 'Physics Laboratory', category: 'LABS' },
  { id: 8, src: '/images/gallery-drive/labs-4.webp', title: 'Biotechnology Laboratory', category: 'LABS' },

  // SPORTS (4)
  { id: 9, src: '/images/gallery-drive/sports-1.webp', title: 'Outdoor Throwball Court', category: 'SPORTS' },
  { id: 10, src: '/images/gallery-drive/sports-2.webp', title: 'Campus Sports Ground', category: 'SPORTS' },
  { id: 11, src: '/images/gallery-drive/sports-3.webp', title: 'Gymnasium & Fitness Equipment', category: 'SPORTS' },
  { id: 12, src: '/images/gallery-drive/sports-4.webp', title: 'Indoor Fitness Training', category: 'SPORTS' },

  // EVENTS (4)
  { id: 13, src: '/images/gallery-drive/events-1.webp', title: 'Faculty & Institutional Gathering', category: 'EVENTS' },
  { id: 14, src: '/images/gallery-drive/events-2.webp', title: 'Department of Commerce Programme', category: 'EVENTS' },
  { id: 15, src: '/images/gallery-drive/events-3.webp', title: 'Skill Development Workshop', category: 'EVENTS' },
  { id: 16, src: '/images/gallery-drive/events-4.webp', title: 'Academic & IQAC Meeting', category: 'EVENTS' },
];
