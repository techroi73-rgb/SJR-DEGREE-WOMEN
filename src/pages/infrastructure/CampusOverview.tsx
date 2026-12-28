import { Accessibility, BookOpen, BusFront, Car, CheckCircle2, Clock3, Coffee, Eye, FlaskConical, HeartHandshake, MapPin, Monitor, Shield, ShieldCheck, TrainFront, TramFront, Trees, Users, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';
import { InfrastructureLayout } from '@/components/layout/InfrastructureLayout';
import { CampusTourModal } from '@/components/CampusTourModal';
import { Button } from '@/components/ui/button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FacilityCards, FacilityIntro, FacilitySection, FacilityStats } from './FacilityContent';

const campusFeatures = [
  { icon: Trees, title: 'Green Campus', description: 'Landscaped areas offer places to pause between classes.' },
  { icon: Wifi, title: 'Wi-Fi Connectivity', description: 'Campus Wi-Fi supports access to course materials and online resources.' },
  { icon: Car, title: 'Parking', description: 'Contact the college for parking arrangements before your visit.' },
  { icon: Coffee, title: 'Canteen', description: 'Students and staff can take a meal or refreshment break on campus.' },
  { icon: Shield, title: 'Campus Security', description: 'CCTV covers key areas, including entrances, corridors, classrooms, and the library.' },
  { icon: MapPin, title: 'Central Location', description: "Located at 1/D, 59th 'C' Cross Rd, IV 'M' Block, Gopalapura, Rajajinagar, Bengaluru." },
];

const campusDetails = [
  {
    title: 'Campus Design & Accessibility',
    items: ['Academic buildings with 22 classrooms, 11 laboratories and study spaces', 'Lifts and a barrier-free built environment'],
  },
  {
    title: 'Campus Map & Navigation',
    items: ['Academic blocks and department offices', 'Library, reading room and sports areas', 'Administrative offices and student support services'],
  },
];

const connections = [
  { icon: BusFront, title: 'Kempegowda Bus Station', description: 'The Majestic bus hub serves city and intercity routes.' },
  { icon: TramFront, title: 'Rajajinagar / Majestic Metro Station', description: 'Convenient Green Line Metro access connects Rajajinagar across Bengaluru.' },
  { icon: TrainFront, title: 'Krantivira Sangolli Rayanna Railway Station', description: 'KSR Bengaluru City station connects the city with regional and long-distance trains.' },
];

const CampusOverview = () => {
  useScrollReveal();

  return (
    <InfrastructureLayout pageTitle="Campus Overview">
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <FacilityIntro
          eyebrow="Rajajinagar Campus · Bengaluru"
          title="A Campus That Inspires"
          highlights={[
            '22 lecture rooms & 11 specialized labs',
            'Central Library with 30,000+ books',
            '800-seat auditorium & indoor/outdoor sports',
            'Close to Metro, bus & city rail hubs',
          ]}
        >
          <p>
            Located at 1/D, 59th &apos;C&apos; Cross Rd, IV &apos;M&apos; Block, Gopalapura, Rajajinagar, Bengaluru, the
            campus brings classrooms, laboratories, a library, and spaces for recreation within easy reach of one another.
          </p>
          <p>Students move between lectures, practical work, independent study, and activities throughout the day.</p>
        </FacilityIntro>

        {/* Campus Walk-Through 3-Photo Showcase */}
        <section aria-label="Campus walk-through" className="reveal-on-scroll acad-reveal space-y-5">
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { src: '/images/submitted-infra/classroom-1.webp', caption: 'Classroom teaching' },
              { src: '/images/submitted-infra/library-1.webp', caption: 'Library reading room' },
              { src: '/images/submitted-infra/computer-lab-1.webp', caption: 'Computer laboratory' },
            ].map(({ src, caption }) => (
              <figure key={caption} className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={src}
                    alt={caption}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="border-t-2 border-[#ff8c00] bg-white px-4 py-3 text-sm font-semibold text-[#153b2a]">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#eff6f1] p-6">
            <h2 className="font-bold text-[#153b2a]">Spaces for Study and Student Life</h2>
            <p className="mt-1 text-sm leading-relaxed text-[#43534a]">
              The reading room gives students space to focus, while classrooms and common areas make it easier to work
              with classmates and faculty.
            </p>
          </div>
        </section>

        <FacilityStats
          title="Key Campus Facilities"
          items={[
            { value: '12,000', label: 'Library titles' },
            { value: '800', label: 'Auditorium seats' },
            { value: '2', label: 'Sports rooms' },
          ]}
        />

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Campus Features">
            <FacilityCards items={campusFeatures} />
          </FacilitySection>
        </div>

        <section className="reveal-on-scroll acad-reveal grid gap-6 lg:grid-cols-[1fr_1fr_0.9fr]">
          {campusDetails.map(({ title, items }) => (
            <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
              <h2 className="text-xl font-bold text-[#153b2a]">{title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#43534a] marker:text-[#ff8c00]">
                {items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <figure className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
            <img
              src="/images/submitted-infra/campus-alt2.webp"
              alt="Sri Jagadguru Renukacharya shrine on campus"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="border-t-2 border-[#ff8c00] px-4 py-2.5 text-xs font-semibold text-[#153b2a]">
              Campus Heritage Shrine
            </figcaption>
          </figure>
        </section>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Prime Location in Rajajinagar">
            <p className="mb-5 max-w-3xl leading-relaxed text-[#43534a]">
              The college is at 1/D, 59th &apos;C&apos; Cross Rd, IV &apos;M&apos; Block, Gopalapura, Rajajinagar,
              Bengaluru, Karnataka 560023. Convenient bus, metro, and rail hubs connect students and visitors with the
              rest of the city.
            </p>
            <FacilityCards items={connections} />
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Student Amenities &amp; Campus Support">
            <FacilityCards
              items={[
                {
                  icon: ShieldCheck,
                  title: 'Safe & Monitored Campus',
                  description: 'CCTV surveillance across entrances, corridors, classrooms, and the library supports a secure learning environment.',
                },
                {
                  icon: Accessibility,
                  title: 'Barrier-Free Movement',
                  description: 'Lifts and thoughtfully planned walkways make academic blocks, labs, and offices easy to reach.',
                },
                {
                  icon: HeartHandshake,
                  title: 'Student-Friendly Common Spaces',
                  description: 'Dedicated reading rooms, canteen seating, and landscaped corners encourage both study and peer interaction.',
                },
                {
                  icon: BookOpen,
                  title: 'Coordinated Academic Blocks',
                  description: 'Close proximity between 22 classrooms, 11 laboratories, and the central library saves transition time between sessions.',
                },
              ]}
              columns="sm:grid-cols-2 lg:grid-cols-4"
            />
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Specialized Academic Laboratories (11 Labs)">
            <FacilityCards
              items={[
                {
                  icon: FlaskConical,
                  title: 'Physical Sciences Laboratories',
                  description: 'Dedicated Physics and Chemistry laboratories equipped for undergraduate practicals and experiments.',
                },
                {
                  icon: Trees,
                  title: 'Life Sciences Laboratories',
                  description: 'Botany, Zoology, Biotechnology, and Microbiology labs support microscopy, culturing, and specimen study.',
                },
                {
                  icon: Monitor,
                  title: 'Wi-Fi Computer Laboratories',
                  description: 'Networked computer labs support programming, database work, data analytics, and project development.',
                },
                {
                  icon: BookOpen,
                  title: 'Practical Assessment Readiness',
                  description: 'Structured lab schedules prepare students for Bengaluru City University practical examinations.',
                },
              ]}
              columns="sm:grid-cols-2 lg:grid-cols-4"
            />
          </FacilitySection>
        </div>

        <section className="reveal-on-scroll acad-reveal grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#eff6f1] p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#177249]">
              <Clock3 className="size-5" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#153b2a]">Campus &amp; Office Hours</h2>
            </div>
            <dl className="mt-4 divide-y divide-[#d6e6dc] rounded-2xl border border-[#d6e6dc] bg-white px-5">
              <div className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                <dt className="font-bold text-[#153b2a]">Monday – Friday</dt>
                <dd className="font-medium text-[#177249]">8:30 AM – 3:30 PM</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                <dt className="font-bold text-[#153b2a]">Saturday</dt>
                <dd className="font-medium text-[#177249]">8:30 AM – 12:30 PM</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-3xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:p-8">
            <h2 className="text-xl font-bold text-[#153b2a]">Visitor &amp; Campus Guidance</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#43534a]">
              {[
                'Parents and prospective students may enquire at the main administrative office during working hours.',
                'Contact (+91) 80 2338 1734 / 2335 9474 before visiting for parking or group tours.',
                'CCTV monitoring and reception guidance help visitors navigate campus blocks smoothly.',
              ].map(point => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="reveal-on-scroll acad-reveal rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-r from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-lg sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-9">
          <div>
            <h2 className="text-2xl font-bold">Experience Our Campus</h2>
            <p className="mt-1.5 text-sm text-green-50/90">
              Take a virtual walk-through of our classrooms, labs, library, and grounds or schedule a visit.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 sm:mt-0 sm:shrink-0">
            <CampusTourModal>
              {openModal => (
                <Button onClick={openModal} className="bg-[#ff8c00] text-white hover:bg-[#e07b00]">
                  <Eye className="mr-2 size-4" aria-hidden="true" />
                  Take Virtual Tour
                </Button>
              )}
            </CampusTourModal>
            <Button asChild variant="outline" className="border-white/35 bg-white/10 text-white hover:bg-white/20 hover:text-white">
              <Link to="/contact">
                <Users className="mr-2 size-4" aria-hidden="true" />
                Schedule a Visit
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </InfrastructureLayout>
  );
};

export default CampusOverview;
