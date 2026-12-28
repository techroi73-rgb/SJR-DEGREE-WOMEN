import { CalendarDays, ChevronRight, Newspaper } from 'lucide-react';
import { Link } from 'react-router-dom';

const featuredEvents = [
  {
    id: 'student-arts-showcase',
    title: 'Student Arts & Cultural Showcase',
    category: 'Arts & Culture',
    dateLabel: 'Jan 2027',
    image: '/images/submitted-infra/auditorium-1.webp',
    alt: 'College Auditorium stage for Student Arts & Cultural Showcase',
    summary:
      'A programme of music, theatre, dance, and spoken word performances by students across departments at SJR College for Women.',
  },
  {
    id: 'business-case-workshop',
    title: 'Business Case & Commerce Workshop',
    category: 'Commerce',
    dateLabel: 'Feb 2027',
    image: '/images/gallery-drive/events-2.webp',
    alt: 'Students and faculty during a seminar and workshop session',
    summary:
      'Student teams analyse retail and finance cases, weigh evidence, and present practical recommendations with faculty mentors.',
  },
];

const upcomingNewsUpdates = [
  {
    title: 'Students take the stage at a campus arts showcase',
    dateLabel: '10 Nov 2026',
    category: 'Culture',
    venue: 'College Auditorium',
  },
  {
    title: 'Mock interviews give students feedback they can use',
    dateLabel: '07 Nov 2026',
    category: 'Placements',
    venue: 'DISHA Placement Cell',
  },
  {
    title: 'Computer lab teams share early project prototypes',
    dateLabel: '04 Nov 2026',
    category: 'Computing',
    venue: 'Computer Science Lab',
  },
  {
    title: 'Library orientation helps students find the right sources',
    dateLabel: '30 Oct 2026',
    category: 'Library',
    venue: 'Central Library',
  },
  {
    title: 'Sports practice welcomes first-time student players',
    dateLabel: '26 Oct 2026',
    category: 'Sports',
    venue: 'Sports Ground',
  },
  {
    title: 'Student clubs make it easier to join campus activities',
    dateLabel: '22 Oct 2026',
    category: 'Student Life',
    venue: 'Rajajinagar Campus',
  },
];

export const NewsAndEventsSection = () => (
  <section aria-labelledby="home-news-events-heading" className="bg-[#f9fbf9] py-14 sm:py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Centered Section Header using SJR Logo Color Combo (Emerald Green + Saffron Orange) */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ff8c00]/30 bg-[#fff7eb] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#cc6d00]">
          <span className="size-1.5 rounded-full bg-[#177249]" aria-hidden="true" />
          Stay Updated
        </span>
        <h2 id="home-news-events-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-[#177249] sm:text-4xl">
          News &amp; Campus <span className="text-[#ff8c00]">Events</span>
        </h2>
        <div className="mx-auto mt-2.5 h-1 w-16 rounded-full bg-gradient-to-r from-[#177249] to-[#ff8c00]" aria-hidden="true" />
        <p className="mt-3 text-sm text-[#43534a] sm:text-base">
          Latest highlights, celebrations and co-curricular milestones at SJR College for Women.
        </p>
      </div>

      {/* Main 2-Column Layout: Big Event Cards Left + Upcoming News Calendar Right */}
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.38fr_0.95fr]">
        {/* Left: Featured Events (Big Boxes) */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#177249] text-white shadow-xs">
              <Newspaper className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-bold leading-tight text-[#153b2a]">Campus Events &amp; Highlights</h3>
              <p className="text-xs text-[#5c6f65]">Featured campus programmes and milestones</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {featuredEvents.map(item => (
              <Link
                key={item.id}
                to="/events"
                className="acad-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#edf5ef]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-[#cfe3d7] bg-[#f2f9f4] px-2.5 py-0.5 text-[11px] font-bold text-[#177249]">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5c6f65]">
                      <CalendarDays className="size-3.5 text-[#177249]" aria-hidden="true" />
                      {item.dateLabel}
                    </span>
                  </div>
                  <h4 className="mt-3 text-base font-bold leading-snug text-[#153b2a] transition-colors group-hover:text-[#177249]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#43534a] sm:text-sm">{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right: Campus Calendar & Upcoming News */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#177249] text-white shadow-xs">
              <CalendarDays className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-bold leading-tight text-[#153b2a]">Campus Calendar &amp; Updates</h3>
              <p className="text-xs text-[#5c6f65]">Upcoming news &amp; campus circulars</p>
            </div>
          </div>

          <div className="sjr-vertical-ticker-wrap relative h-[372px] overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white p-3.5 shadow-xs">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-5 bg-gradient-to-b from-white to-transparent" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-6 bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
            <ul className="sjr-vertical-ticker space-y-2.5">
              {[...upcomingNewsUpdates, ...upcomingNewsUpdates].map((news, idx) => (
                <li key={`${news.title}-${idx}`}>
                  <Link
                    to="/news"
                    className="block rounded-xl border border-[#e3eee7] bg-[#fbfdfb] px-4 py-3 transition-all duration-200 hover:border-[#ff8c00]/60 hover:bg-[#fff9f1]"
                  >
                    <p className="text-sm font-bold leading-snug text-[#153b2a]">{news.title}</p>
                    <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-[#5c6f65]">
                      <CalendarDays className="size-3.5 shrink-0 text-[#ff8c00]" aria-hidden="true" />
                      <span>{news.dateLabel}</span>
                      <span aria-hidden="true">•</span>
                      <span className="font-medium text-[#177249]">{news.category}</span>
                      <span aria-hidden="true">•</span>
                      <span>{news.venue}</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Centered Bottom CTA */}
      <div className="mt-9 flex justify-center">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 rounded-xl bg-[#177249] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#11422c]"
        >
          View All News &amp; Events
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);
