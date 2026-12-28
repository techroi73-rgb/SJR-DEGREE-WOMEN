import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlacementLayout } from '@/components/layout/PlacementLayout';
import { dishaCampusDrives, placementSources, type CampusDriveRecord } from '@/data/placementRecords';
import accountingImg from '@/assets/placements/accounting-training.webp';
import infosysDriveImg from '@/assets/placements/infosys-drive.webp';
import employabilityImg from '@/assets/placements/employability-workshop.webp';
import { placementAction, placementHeading } from './PlacementContent';

const activities = [
  {
    title: 'Accounting and IT fundamentals',
    period: 'December 2022 to March 2023',
    detail: 'A certificate course with Anudip Foundation gave students practice with bookkeeping, accounting reports, and Tally.',
    href: `${placementSources.reports}#page=5`,
    image: accountingImg,
    alt: 'Students attending Accounting and IT fundamentals training',
  },
  {
    title: 'Infosys campus recruitment drive',
    period: 'January 2023',
    detail: 'The drive included aptitude, communication, technical, and HR stages. The report records 22 SJRC students selected.',
    href: `${placementSources.reports}#page=26`,
    image: infosysDriveImg,
    alt: 'Infosys campus recruitment drive at SJR College for Women',
  },
  {
    title: 'Employability skills workshop',
    period: 'August 2022',
    detail: 'The workshop covered communication and workplace skills for final-year students.',
    href: `${placementSources.reports}#page=29`,
    image: employabilityImg,
    alt: 'Final-year students at the employability skills workshop',
  },
  {
    title: 'Mega Job Fair',
    period: '2022',
    detail: 'The college organised a fair with Magic Bus Foundation and the Employment Exchange, Bengaluru. The report records 115 SJRC students shortlisted.',
    href: placementSources.jobFair,
    image: '/images/gallery-drive/events-1.webp',
    alt: 'Campus career event and Mega Job Fair gathering',
  },
];

type DriveFilter = 'All' | CampusDriveRecord['type'];
const filterOptions: DriveFilter[] = ['All', 'Campus Drive', 'Training', 'Job Fair'];

const PlacementActivities = () => {
  const [filter, setFilter] = useState<DriveFilter>('All');
  const filteredDrives = filter === 'All' ? dishaCampusDrives : dishaCampusDrives.filter(d => d.type === filter);

  return (
    <PlacementLayout page="activities" related={['training', 'photos', 'statistics']}>
      {/* 1. Hero Split (No Image) */}
      <section className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
            <Sparkles size={14} aria-hidden="true" />
            DISHA Activity Archive
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            Workshops, Drives &amp; Career Events
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
            Verified college reports document how training workshops, domain certificate courses, campus drives, and Mega Job Fairs prepare final-year students for industry selection.
          </p>

          <div className="mt-6">
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#e07b00]"
            >
              Ask about upcoming activities <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <dl className="grid gap-3">
          {[
            { value: '7', label: '2023–24 Disha Drives & Trainings' },
            { value: '115+', label: 'Mega Job Fair Shortlists' },
            { value: '4', label: 'Published Activity Reports' },
          ].map(({ value, label }) => (
            <div key={label} className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 backdrop-blur-xs">
              <dt className="text-xs font-medium text-green-50/90">{label}</dt>
              <dd className="text-lg font-extrabold text-[#ffcf80]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 2. Illustrated Archive Activities */}
      <section aria-labelledby="activity-records" className="reveal-on-scroll acad-reveal">
        <div className="mb-6 flex items-center gap-3">
          <CalendarDays className="size-6 shrink-0 text-[#177249]" aria-hidden="true" />
          <h2 id="activity-records" className={placementHeading}>Activities from the placement archive</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {activities.map(({ title, period, detail, href, image, alt }) => (
            <article key={title} className="acad-card group flex flex-col overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
              <div className="aspect-[16/9] overflow-hidden">
                <img src={image} alt={alt} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col justify-between border-t-2 border-[#ff8c00] p-6">
                <div>
                  <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                    {period}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#153b2a]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
                </div>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read the ${title} report (PDF)`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#177249] underline underline-offset-4 hover:decoration-[#ff8c00]"
                >
                  Read report (PDF) <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Interactive 2023-24 Disha Timeline */}
      <section aria-labelledby="disha-timeline" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">2023–24 Annual Report Log</p>
            <h2 id="disha-timeline" className={placementHeading}>Disha Campus Drives &amp; Training Sessions</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter activities by type">
            {filterOptions.map(opt => (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={filter === opt}
                onClick={() => setFilter(opt)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  filter === opt
                    ? 'bg-[#177249] text-white shadow-sm'
                    : 'border border-[#177249]/25 bg-white text-[#177249] hover:border-[#177249]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid gap-4 md:grid-cols-2">
          {filteredDrives.map(drive => (
            <li key={`${drive.date}-${drive.title}`} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#9a4a00]">{drive.date}</span>
                <span className="rounded-full bg-[#edf5ef] px-3 py-0.5 text-[11px] font-bold text-[#177249]">
                  {drive.type}
                </span>
              </div>
              <h3 className="mt-2 text-base font-bold text-[#153b2a]">{drive.title}</h3>
              <p className="mt-1 text-xs text-[#52645a]">
                <strong>Partner:</strong> {drive.partner} · <strong>Eligibility:</strong> {drive.eligibility}
              </p>
              {drive.outcome && (
                <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  {drive.outcome}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </PlacementLayout>
  );
};

export default PlacementActivities;
