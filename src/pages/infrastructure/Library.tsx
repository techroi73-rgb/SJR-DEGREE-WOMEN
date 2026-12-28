import { Archive, BookCopy, BookOpen, Calendar, CheckCircle2, Clock, Database, FileText, HelpCircle, Monitor, Search, ShieldCheck, Users, Wifi } from 'lucide-react';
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
          eyebrow="Central Library & Digital Resource Centre"
          title="A Place to Read, Study, and Research"
          photo="/images/submitted-infra/library-3.webp"
          alt="Students reading beside bookshelves in the library"
          highlights={[
            '30,000+ books across 12,000 titles',
            '6,500 reference books & journals',
            'EASYLIB ADVANCED MULTIUSER catalogue',
            'British Council Library & SC/ST Book Bank',
          ]}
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

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Membership &amp; Borrowing Guidelines">
            <FacilityCards
              items={[
                {
                  icon: CheckCircle2,
                  title: 'Student & Faculty Library Cards',
                  description:
                    'Registered students and faculty members receive library cards to borrow textbooks and general reading books for home study.',
                },
                {
                  icon: BookCopy,
                  title: 'SC/ST Book Bank Support',
                  description:
                    'A dedicated SC/ST book bank provides semester-long access to core prescribed textbooks for eligible students.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Reference & Periodicals Etiquette',
                  description:
                    'Reference volumes, dictionaries, encyclopedias, newspapers, and current journals are consulted inside the quiet reading hall.',
                },
              ]}
            />
          </FacilitySection>
        </div>

        <section className="reveal-on-scroll acad-reveal rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-r from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-lg sm:p-9">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Digital &amp; Research Access</p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">Integrated Print &amp; E-Resource Support</h2>
              <p className="mt-2 text-sm leading-relaxed text-green-50/90 sm:text-base">
                Students and faculty combine traditional print collections with EASYLIB catalogue search, internet-connected
                terminals, scanner facilities, and British Council Library access for academic assignments and project work.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: Search, label: 'EASYLIB Multiuser Catalogue' },
                { icon: Database, label: 'British Council Library' },
                { icon: Monitor, label: 'Internet & Scanner Access' },
                { icon: FileText, label: 'Question Banks & Journals' },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold">
                  <Icon className="size-4 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Subject Collections &amp; Periodicals">
            <FacilityCards
              items={[
                {
                  icon: BookOpen,
                  title: 'Core Textbooks & Reference Works',
                  description:
                    'Course-aligned volumes across Science, Commerce, Management, Computer Applications, Humanities, and Languages.',
                },
                {
                  icon: Archive,
                  title: 'Newspapers, Journals & Magazines',
                  description:
                    'Daily newspapers and academic periodicals keep students updated on current affairs, business trends, and science.',
                },
                {
                  icon: Search,
                  title: 'Previous Question Papers & Syllabi',
                  description:
                    'University question banks and reference guides help students prepare systematically for semester examinations.',
                },
              ]}
            />
          </FacilitySection>
        </div>

        <section className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:p-9">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">How to Use the Library</p>
            <h2 className="mt-1 text-2xl font-bold text-[#153b2a]">Student Orientation &amp; Access Steps</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Collect Library Card',
                detail: 'New students register at the library counter after admission to receive their borrowing card.',
              },
              {
                step: '02',
                title: 'Search EASYLIB Catalogue',
                detail: 'Locate textbooks, reference titles, or journals quickly using the EASYLIB ADVANCED MULTIUSER system.',
              },
              {
                step: '03',
                title: 'Borrow or Study On-Site',
                detail: 'Check out books for home study or use the quiet reading hall, scanner, and British Council e-resources.',
              },
            ].map(({ step, title, detail }) => (
              <div key={step} className="acad-card rounded-2xl border border-[#d6e6dc] bg-[#f7fbf8] p-5">
                <span className="inline-flex rounded-full bg-[#177249] px-3 py-1 text-xs font-bold text-white">
                  Step {step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{detail}</p>
              </div>
            ))}
          </div>
        </section>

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
