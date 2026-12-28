import { Archive, BookCopy, BookOpen, Calendar, Clock, Database, HelpCircle, Monitor, Search, Users, Wifi } from 'lucide-react';
import { InfrastructureLayout } from '@/components/layout/InfrastructureLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FacilityCards, FacilityIntro, FacilitySection, FacilityStats } from './FacilityContent';

const features = [
  { icon: BookOpen, title: 'Print Collection', description: 'Textbooks, reference works, dictionaries, encyclopedias, general books, magazines, and journals support coursework and independent reading.' },
  { icon: Database, title: 'Digital Resources', description: 'Students and faculty can access electronic journals and books through British Council Library.' },
  { icon: Wifi, title: 'Internet Access', description: 'Internet-connected library computers support catalogue searches and online research.' },
  { icon: Users, title: 'Study Spaces', description: 'The reference hall and reading room provide space for study between classes.' },
  { icon: Clock, title: 'Weekday and Saturday Access', description: 'The library opens on working weekdays and has a shorter schedule on Saturdays.' },
  { icon: Search, title: 'Library Catalogue', description: 'The library uses EASYLIB ADVANCED MULTIUSER to manage its catalogue and circulation. Ask library staff for help locating material.' },
];

const spaces = [
  { icon: BookOpen, title: 'Quiet Reading Area', description: 'The reading room gives students a place to focus on coursework and reference material.' },
  { icon: Users, title: 'Reference Hall', description: 'Consult books and periodicals from the reference collection on site.' },
  { icon: Monitor, title: 'Digital Access', description: 'Computers and a scanner help students work with digital and print resources.' },
];

const services = [
  { icon: HelpCircle, title: 'Reference Assistance', description: 'Ask library staff for help finding material for an assignment or research topic.' },
  { icon: BookCopy, title: 'Borrowing & Book Bank', description: 'Students and faculty use library cards to borrow books. The college also maintains a separate SC/ST book bank.' },
  { icon: Archive, title: 'Digital Collections', description: 'Online journals and e-books complement the printed collection.' },
  { icon: Search, title: 'Research Support', description: 'Use the reference collection and electronic resources to find sources and develop a reading list.' },
];

const libraryGallery = [
  { src: '/images/submitted-infra/library-1.webp', caption: 'Students reading in the library hall' },
  { src: '/images/submitted-infra/library-2.webp', caption: 'Newspapers & periodicals desk' },
  { src: '/images/submitted-infra/library-4.webp', caption: 'Reference section bookshelves' },
  { src: '/images/submitted-infra/library-6.webp', caption: 'Spacious reading & study tables' },
];

const Library = () => {
  useScrollReveal();

  return (
    <InfrastructureLayout pageTitle="Library" showRelated={false}>
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <FacilityIntro
          title="A Place to Read, Study, and Research"
          photo="/images/submitted-infra/library-3.webp"
          alt="Students reading beside bookshelves in the library"
        >
          <p>The library supports students and faculty with print and digital collections, a reference hall, and space for independent study.</p>
          <p>Staff can help readers find material and use the EASYLIB ADVANCED MULTIUSER catalogue and lending services.</p>
        </FacilityIntro>

        {/* Collection Stats + Reading Room Photo */}
        <section className="reveal-on-scroll acad-reveal grid items-stretch gap-6 lg:grid-cols-2">
          <figure className="acad-card group relative min-h-64 overflow-hidden rounded-3xl border border-[#d6e6dc] shadow-sm">
            <img
              src="/images/submitted-infra/library-5.webp"
              alt="Shelves and reading area in the college library"
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </figure>
          <div className="flex flex-col justify-between gap-4">
            <FacilityStats
              title="Library Collection at a Glance"
              items={[
                { value: '30,000+', label: 'Books' },
                { value: '12,000', label: 'Titles' },
                { value: '6,500', label: 'Reference books' },
              ]}
            />
            <div className="rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#eff6f1] p-6">
              <h2 className="font-bold text-[#153b2a]">Support for Independent Study</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#43534a]">
                A quiet place to work, access to reference material, British Council Library resources, and help from
                library staff give students a starting point for assignments and research projects.
              </p>
            </div>
          </div>
        </section>

        {/* 4-Photo Library Gallery */}
        <section className="reveal-on-scroll acad-reveal">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Inside the Central Library</p>
            <h2 className="text-2xl font-bold text-[#153b2a] sm:text-3xl">Reading Rooms &amp; Reference Sections</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {libraryGallery.map(({ src, caption }) => (
              <figure key={src} className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={src}
                    alt={caption}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="border-t-2 border-[#ff8c00] px-4 py-2.5 text-xs font-semibold text-[#153b2a]">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Library Features & Facilities">
            <FacilityCards items={features} />
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Specialized Learning Spaces">
            <FacilityCards items={spaces} />
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Library Services">
            <FacilityCards items={services} columns="sm:grid-cols-2" />
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <FacilitySection title="Access & Booking Information">
            <FacilityCards
              items={[
                { icon: Clock, title: 'Published Library Hours', description: 'Monday to Friday, 8:30 am–3:30 pm. Saturday, 8:30 am–12:30 pm. Closed on Sundays and public holidays.' },
                { icon: Calendar, title: 'Study Space & Reference Access', description: 'Ask the library desk about space availability and how to consult reference materials.' },
                { icon: HelpCircle, title: 'Research Enquiries', description: 'Contact the library for help with EASYLIB catalogue searches and electronic resources.' },
              ]}
            />
          </FacilitySection>
        </div>
      </div>
    </InfrastructureLayout>
  );
};

export default Library;
