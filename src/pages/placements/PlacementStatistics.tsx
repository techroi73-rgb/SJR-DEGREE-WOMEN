import { BarChart3, CheckCircle2, TrendingUp } from 'lucide-react';
import { PlacementLayout } from '@/components/layout/PlacementLayout';
import { placementSources, progressionByYear } from '@/data/placementRecords';
import { PlacementHighlights, PlacementReportLinks, placementHeading } from './PlacementContent';

const PlacementStatistics = () => (
  <PlacementLayout page="statistics" related={['overview', 'companies', 'activities']}>
    {/* 1. Statistics Hero Banner */}
    <section
      aria-labelledby="statistics-hero"
      className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          <TrendingUp size={14} aria-hidden="true" />
          Verified Institutional Outcomes
        </span>
        <h2 id="statistics-hero" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Placement &amp; Graduate Progression
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">
          Every figure on this page links directly to its published source in the college’s Annual Reports, NAAC Self Study Report, and Mandatory Disclosures.
        </p>
      </div>
      <div className="grid gap-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#ffcf80]">
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <span>2023–24 Annual Report Records</span>
        </div>
        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#ffcf80]">
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <span>NAAC Criterion 5.2.1 Progression Data</span>
        </div>
        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#ffcf80]">
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <span>2025–26 Mandatory Disclosures (Sec. 16)</span>
        </div>
      </div>
    </section>

    {/* 2. Reported Recruitment Highlights */}
    <section aria-labelledby="statistics-highlights" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="statistics-highlights" className={placementHeading}>Reported recruitment and progression figures</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#43534a] sm:text-base">
          Read each figure alongside its source and period. Selection, shortlisting, and progression to higher education describe different outcomes.
        </p>
      </div>
      <PlacementHighlights />
    </section>

    {/* 3. Graduate Progression by Academic Year */}
    <section aria-labelledby="statistics-progression" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#f8fbf8] p-6 sm:p-9">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
          <BarChart3 className="size-5" aria-hidden="true" />
        </span>
        <h2 id="statistics-progression" className={placementHeading}>Graduate progression by academic year</h2>
      </div>
      <p id="statistics-progression-note" className="mb-6 max-w-3xl text-sm leading-relaxed text-[#43534a]">
        The college’s NAAC Self Study Report counts graduates who were placed, progressed to higher education, or did both. The outgoing student count gives the size of each reporting cohort.
      </p>

      <div className="overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
        <table
          aria-labelledby="statistics-progression"
          aria-describedby="statistics-progression-note"
          className="w-full table-fixed text-left text-sm max-sm:[&_td]:px-2 max-sm:[&_th]:px-2 sm:text-base"
        >
          <colgroup>
            <col className="w-[24%]" />
            <col className="w-[28%]" />
            <col className="w-[48%]" />
          </colgroup>
          <thead className="bg-[#153b2a] text-white">
            <tr>
              <th scope="col" className="p-3.5 font-semibold sm:p-4">Year</th>
              <th scope="col" className="p-3.5 font-semibold sm:p-4">Outgoing students</th>
              <th scope="col" className="p-3.5 font-semibold sm:p-4">Placed or in higher education</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e3ede6]">
            {progressionByYear.map(({ year, outgoing, progressed }) => {
              const pct = outgoing > 0 ? Math.min(100, Math.round((progressed / outgoing) * 100)) : 0;
              return (
                <tr key={year} className="odd:bg-white even:bg-[#f8fbf8]">
                  <th scope="row" className="whitespace-nowrap p-3.5 font-bold text-[#153b2a] sm:p-4">
                    {year}
                  </th>
                  <td className="p-3.5 tabular-nums text-[#43534a] sm:p-4">{outgoing}</td>
                  <td className="p-3.5 sm:p-4">
                    <div className="flex items-center gap-3">
                      <span className="font-bold tabular-nums text-[#177249]">{progressed}</span>
                      <div className="hidden h-2 flex-1 overflow-hidden rounded-full bg-[#e3ede6] sm:block" aria-hidden="true">
                        <div className="h-full rounded-full bg-[#177249]" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>

    {/* 4. 2024–25 Provisional Placement Records */}
    <section aria-labelledby="recent-placement-disclosure" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-6 shadow-xs sm:p-8">
      <h2 id="recent-placement-disclosure" className={placementHeading}>2024–25 provisional placement records</h2>
      <p className="mb-6 mt-3 max-w-3xl leading-relaxed text-[#43534a]">
        The 2025–26 Mandatory Disclosures list provisional placements for BBA and BCA students in 2024–25. The entries include Muthoot Finance, Nivara Housing Finance, and HR-Spectrum, with outcomes labelled provisional.
      </p>
      <PlacementReportLinks reports={[
        { href: placementSources.disclosure, label: '2025–26 Mandatory Disclosures', description: 'Section 16 lists employer and programme details for the reported provisional placements.' },
        { href: placementSources.progression, label: 'NAAC Self Study Report', description: 'Criterion 5.2.1 shows the combined progression figures in the table above.' },
      ]} />
    </section>

    {/* 5. Understanding Reported Metrics */}
    <section aria-labelledby="understanding-metrics" className="reveal-on-scroll acad-reveal">
      <h2 id="understanding-metrics" className={`${placementHeading} mb-5`}>How to Read Institutional Placement Records</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            title: 'Campus Drive Selections',
            detail: 'Students selected during specific on-campus recruitment drives such as Q-Spiders Campus Connect and Infosys.',
          },
          {
            title: 'Higher Education Progression',
            detail: 'NAAC Criterion 5.2.1 tracks graduates who either enter employment or enrol in postgraduate degrees like M.Com, MBA, and MCA.',
          },
          {
            title: 'Provisional Disclosures',
            detail: 'Entries labelled provisional in Mandatory Disclosures reflect offers awaiting final university degree completion and joining confirmation.',
          },
        ].map(({ title, detail }) => (
          <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs">
            <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
          </div>
        ))}
      </div>
    </section>
  </PlacementLayout>
);

export default PlacementStatistics;
