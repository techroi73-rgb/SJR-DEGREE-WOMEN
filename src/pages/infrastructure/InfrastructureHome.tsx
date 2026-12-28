import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Building, Coffee, Dumbbell, Eye, FlaskConical, HeartHandshake, Monitor, Presentation, ShieldCheck, Users, Volume2, Wifi } from 'lucide-react';
import { CampusTourModal } from '@/components/CampusTourModal';
import { InfrastructureLayout } from '@/components/layout/InfrastructureLayout';
import { Button } from '@/components/ui/button';
import { infrastructureMenuData } from '@/data/navigation/infrastructureMenuData';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import canteen from '@/assets/canteen-dining.jpg';
import { FacilityStats } from './FacilityContent';

const facilityMedia = {
  'Campus Overview': { image: '/images/submitted-infra/campus-alt1.webp', icon: Building },
  Library: { image: '/images/submitted-infra/library-3.webp', icon: BookOpen },
  'Sports Facilities': { image: '/images/submitted-infra/sports-1.webp', icon: Dumbbell },
  Classrooms: { image: '/images/submitted-infra/classroom-3.webp', icon: Presentation },
  Canteen: { image: canteen, icon: Coffee },
  Auditorium: { image: '/images/submitted-infra/auditorium-1.webp', icon: Volume2 },
};

const campusHighlightsStrip = [
  { src: '/images/submitted-infra/classroom-2.webp', caption: 'ICT-Enabled Classrooms' },
  { src: '/images/submitted-infra/library-4.webp', caption: 'Library Reference Hall' },
  { src: '/images/submitted-infra/computer-lab-2.webp', caption: 'Wi-Fi Computer Laboratory' },
  { src: '/images/submitted-infra/auditorium-2.webp', caption: '800-Seat Auditorium' },
];

const InfrastructureHome = () => {
  useScrollReveal();

  return (
    <InfrastructureLayout pageTitle="Infrastructure" breadcrumbPath="Home" showRelated={false}>
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Featured Hero */}
        <section className="about-animate-up grid items-center gap-8 rounded-3xl border border-[#d6e6dc] bg-gradient-to-br from-[#f6fbf7] via-white to-[#fff9f1] p-6 shadow-sm sm:p-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#177249]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#177249]">
              <Building size={14} aria-hidden="true" />
              Rajajinagar Campus · Bengaluru
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#153b2a] sm:text-4xl">
              Facilities Designed for Learning &amp; Student Life
            </h2>
            <p className="mt-3 leading-relaxed text-[#43534a]">
              Explore the classrooms, 11 specialized laboratories, central library, sports grounds, canteen, and
              800-seat auditorium that support holistic education at SJR College for Women.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CampusTourModal>
                {openModal => (
                  <Button onClick={openModal} className="bg-[#177249] text-white hover:bg-[#0f3222]">
                    <Eye className="mr-2 size-4" aria-hidden="true" />
                    Take Virtual Tour
                  </Button>
                )}
              </CampusTourModal>
              <Link
                to="/infrastructure/campus-overview"
                className="inline-flex items-center gap-2 rounded-lg border border-[#177249]/30 bg-white px-4 py-2 text-sm font-bold text-[#177249] hover:bg-[#edf5ef]"
              >
                Campus Overview
              </Link>
            </div>
          </div>

          <figure className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-md">
            <img
              src="/images/submitted-infra/campus-alt1.webp"
              alt="SJR College for Women campus building in Rajajinagar"
              className="aspect-[16/10] w-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="border-t-2 border-[#ff8c00] px-4 py-3 text-xs font-semibold text-[#153b2a]">
              1/D, 59th &apos;C&apos; Cross Rd, IV &apos;M&apos; Block, Rajajinagar, Bengaluru
            </figcaption>
          </figure>
        </section>

        {/* 6 Facilities Cards */}
        <section aria-labelledby="infrastructure-overview" className="reveal-on-scroll acad-reveal">
          <div className="mb-7 max-w-2xl">
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 id="infrastructure-overview" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              Facilities at a Glance
            </h2>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {infrastructureMenuData.map(({ label, href, description }) => {
              const { image, icon: Icon } = facilityMedia[label];
              return (
                <li key={href}>
                  <Link
                    to={href}
                    className="acad-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white shadow-xs"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-[#edf5ef]">
                      <img
                        src={image}
                        alt={label}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="flex items-center gap-2 font-bold text-[#153b2a] group-hover:text-[#177249]">
                        <span className="acad-icon grid size-9 shrink-0 place-items-center rounded-lg bg-[#edf5ef] text-[#177249]">
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        {label}
                        <ArrowUpRight className="ml-auto size-4 shrink-0 text-[#ff8c00]" aria-hidden="true" />
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Horizontal Photo Showcase */}
        <section className="reveal-on-scroll acad-reveal">
          <h2 className="mb-5 text-xl font-bold text-[#153b2a] sm:text-2xl">Inside Our Campus Spaces</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {campusHighlightsStrip.map(({ src, caption }) => (
              <figure key={caption} className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-2xs">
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

        <FacilityStats
          title="Campus in Numbers"
          items={[
            { value: '22', label: 'Classrooms' },
            { value: '11', label: 'Laboratories' },
            { value: '800', label: 'Auditorium seats' },
            { value: '12,000', label: 'Library titles' },
          ]}
        />

        <section className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <div className="mb-6 max-w-2xl">
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-[#153b2a] sm:text-3xl">Campus Support &amp; Academic Infrastructure</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">
              Supporting amenities across the Rajajinagar campus ensure safe, connected, and practical learning every day.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Monitor,
                title: 'Computing & Wi-Fi',
                description: 'Internet-enabled computer laboratories and campus Wi-Fi support coursework and digital research.',
              },
              {
                icon: FlaskConical,
                title: '11 Specialized Labs',
                description: 'Dedicated science and computing laboratories support hands-on experiments and practical examinations.',
              },
              {
                icon: ShieldCheck,
                title: 'CCTV & Accessibility',
                description: 'Monitored campus corridors, lifts, and barrier-free access support safe daily movement.',
              },
              {
                icon: Wifi,
                title: 'EASYLIB & E-Resources',
                description: 'Automated library catalogue and British Council Library access complement classroom study.',
              },
            ].map(({ icon: Icon, title, description }) => (
              <li key={title} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-5 shadow-xs">
                <span className="acad-icon grid size-10 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="reveal-on-scroll acad-reveal">
          <div className="mb-6 max-w-2xl">
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-[#153b2a] sm:text-3xl">How Our Facilities Support Students</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: 'Academic Focus',
                description:
                  '22 classrooms, 11 laboratories, and a 30,000+ book library give students structured spaces for lectures, practicals, and independent study.',
              },
              {
                icon: HeartHandshake,
                title: 'Holistic Wellness & Culture',
                description:
                  'Indoor and outdoor sports, gymnasium, yoga training, and an 800-seat auditorium nurture physical fitness, creativity, and teamwork.',
              },
              {
                icon: ShieldCheck,
                title: 'Safety & Daily Convenience',
                description:
                  'CCTV surveillance, lifts, an on-campus vegetarian canteen, and proximity to Rajajinagar Metro keep daily campus life safe and convenient.',
              },
            ].map(({ icon: Icon, title, description }) => (
              <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
                <span className="acad-icon grid size-11 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="reveal-on-scroll acad-reveal rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-r from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-lg sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-9">
          <div>
            <h2 className="text-2xl font-bold">Plan a Campus Visit</h2>
            <p className="mt-1.5 text-sm text-green-50/90">
              Take an interactive virtual tour or contact the SJR College for Women office in Rajajinagar, Bengaluru.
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
                Contact Office
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </InfrastructureLayout>
  );
};

export default InfrastructureHome;
