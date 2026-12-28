import { useEffect, useState } from 'react';
import { CalendarDays, MapPin, Tag, X } from 'lucide-react';
import { MediaCenterLayout } from '@/components/layout/MediaCenterLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface NewsStory {
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  venue: string;
  image: string;
  alt: string;
  summary: string;
  details: string[];
}

const stories: NewsStory[] = [
  {
    title: 'Students take the stage at a campus arts showcase',
    category: 'Culture',
    date: '2026-11-10',
    dateLabel: '10th Nov 2026',
    venue: 'College Auditorium',
    image: '/images/gallery-drive/events-1.webp',
    alt: 'SJR College for Women students and faculty at a campus showcase',
    summary: 'Music, dance and theatre come together in a programme put together by student teams.',
    details: [
      'Students prepared short performances and worked together on rehearsals, stage transitions and introductions. The programme gave performers a chance to present their work and gave volunteers experience coordinating an event from behind the scenes.',
      'After the showcase, teams compared notes on what ran smoothly and what they would change for the next programme. Suggestions included allowing more time for sound checks and giving each group a clearer cue before going on stage.',
    ],
  },
  {
    title: 'Mock interviews give students feedback they can use',
    category: 'Placements',
    date: '2026-11-07',
    dateLabel: '07th Nov 2026',
    venue: 'DISHA Placement Cell',
    image: '/images/gallery-drive/events-2.webp',
    alt: 'Students attending a placement preparation session',
    summary: 'A placement practice session helps students turn project experience into clear interview answers.',
    details: [
      'Students took turns as interviewer and applicant. Each applicant selected an example from coursework or a group project, explained their own contribution and described the outcome.',
      'Partners noted which answers were specific and which needed more context. Each student then rewrote one answer and delivered it again, paying attention to the example, the pace and the way they closed the response.',
    ],
  },
  {
    title: 'Computer lab teams share early project prototypes',
    category: 'Computing',
    date: '2026-11-04',
    dateLabel: '04th Nov 2026',
    venue: 'Computer Science Lab',
    image: '/images/gallery-drive/labs-1.webp',
    alt: 'Students collaborating on a computer lab project',
    summary: 'Student teams demonstrate small prototypes and use peer feedback to plan their next revisions.',
    details: [
      'The demonstration session asked each team to show a working feature and explain the problem it addressed. Peers tried the prototypes and identified where instructions, labels or navigation could be clearer.',
      'Teams closed the session by listing one technical improvement and one usability improvement to tackle before their next demonstration. Keeping the list short helped each group decide what to build first.',
    ],
  },
  {
    title: 'Library orientation helps students find the right sources',
    category: 'Library',
    date: '2026-10-30',
    dateLabel: '30th Oct 2026',
    venue: 'Central Library',
    image: '/images/gallery-drive/infra-2.webp',
    alt: 'Reference bookshelves in the college library',
    summary: 'A library orientation introduces students to the catalogue, reference books and reading spaces.',
    details: [
      'Students used a sample assignment to practise locating a reference book and recording the details they would need to cite it. The session also showed where to ask for help when a topic or search term is too broad.',
      'A short walk through the reading room highlighted the difference between borrowing resources and consulting material on site. Students left with a simple checklist for starting their next library search.',
    ],
  },
  {
    title: 'Sports practice welcomes first-time student players',
    category: 'Sports',
    date: '2026-10-26',
    dateLabel: '26th Oct 2026',
    venue: 'Sports Ground',
    image: '/images/gallery-drive/sports-1.webp',
    alt: 'Students participating in outdoor throwball practice',
    summary: 'Beginners and returning players build confidence through short rallies and friendly team games.',
    details: [
      'The session began with an introduction to serving, keeping score and positioning on court. Returning players paired with beginners so everyone could practise at a pace that suited them.',
      'Players rotated partners after each short game. The format gave students a chance to meet new teammates and identify a skill to work on at their next practice.',
    ],
  },
  {
    title: 'Student clubs make it easier to join campus activities',
    category: 'Student Life',
    date: '2026-10-22',
    dateLabel: '22nd Oct 2026',
    venue: 'Rajajinagar Campus',
    image: '/images/gallery-drive/events-3.webp',
    alt: 'Students participating in a skill development workshop',
    summary: 'New club notices make meeting times, locations and activities easier to find.',
    details: [
      'Students asked first-year classmates what information they needed before trying a club activity. The answers helped representatives put the date, room, format and any preparation at the top of each notice.',
      'The teams also added a contact point for practical questions. A second round of feedback helped them choose what needed to be in the notice and what could be explained at the meeting.',
    ],
  },
];

const News = () => {
  useScrollReveal();
  const [selectedStory, setSelectedStory] = useState<NewsStory | null>(null);

  useEffect(() => {
    if (!selectedStory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStory(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedStory]);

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
          {stories.map(story => (
            <article
              key={story.title}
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
                    <button
                      type="button"
                      onClick={() => setSelectedStory(story)}
                      className="text-sm font-bold text-[#177249] transition-colors hover:text-[#ff8c00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedStory(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedStory(null)}
              aria-label="Close news details"
              className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-[#ff8c00]"
            >
              <X className="size-5" />
            </button>
            <img
              src={selectedStory.image}
              alt={selectedStory.alt}
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-6">
              <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                {selectedStory.category}
              </span>
              <h3 id="news-modal-title" className="mt-3 text-2xl font-bold text-[#153b2a]">
                {selectedStory.title}
              </h3>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#43534a]">
                {selectedStory.details.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-4 border-t border-[#e8efe9] pt-4 text-xs font-medium text-[#52645a]">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-4 text-[#177249]" aria-hidden="true" />
                  {selectedStory.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4 text-[#ff8c00]" aria-hidden="true" />
                  {selectedStory.venue}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </MediaCenterLayout>
  );
};

export default News;
