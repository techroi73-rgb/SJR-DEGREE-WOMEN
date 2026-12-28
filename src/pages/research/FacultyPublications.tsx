import { useState } from 'react';
import { BookOpen, CheckCircle2, FileText, FlaskConical, Library } from 'lucide-react';
import { ResearchIcon, ResearchLayout, ResearchSource, researchCard, researchHeading } from './ResearchLayout';
import { researchSources } from './researchSources';

const selectedPapers = [
  {
    topic: 'Ruthenium oxide and clay composites',
    faculty: 'M. Mylarappa and S. Kantharaju',
    journal: 'Sustainable Chemistry for the Environment',
    year: 2023,
    doi: '10.1016/j.scenv.2023.100007',
    focus: 'Sustainable Materials',
  },
  {
    topic: 'Cerium oxide and graphene oxide for photocatalysis and energy storage',
    faculty: 'M. Mylarappa',
    journal: 'Applied Surface Science Advances',
    year: 2022,
    doi: '10.1016/j.apsadv.2022.100307',
    focus: 'Energy & Catalysis',
  },
  {
    topic: 'Clay and magnesium oxide for chemical sensing and photocatalysis',
    faculty: 'M. Mylarappa and S. Kantharaju',
    journal: 'Applied Surface Science Advances',
    year: 2022,
    doi: '10.1016/j.apsadv.2022.100268',
    focus: 'Chemical Sensing',
  },
  {
    topic: 'Clay-based cobalt ferrite for electrochemical sensing',
    faculty: 'M. Mylarappa',
    journal: 'Sensors International',
    year: 2021,
    doi: '10.1016/j.sintl.2021.100083',
    focus: 'Electrochemical Sensors',
  },
];

const bookChapters = [
  {
    author: 'Dr. Mylarappa M',
    department: 'Chemistry',
    topic: 'Manganese dioxide recovered from waste batteries',
    significance: 'Addresses resource recovery and sustainable electrochemical material synthesis.',
  },
  {
    author: 'Dr. B. L. Manjula',
    department: 'Botany',
    topic: 'Wild edible plants sold in tribal markets',
    significance: 'Documents ethnobotanical biodiversity and traditional nutritional knowledge.',
  },
  {
    author: 'Hemanth Kumar K G & Anusha S',
    department: 'Computer Science',
    topic: 'Applications of the Internet of Things',
    significance: 'Explores connected sensor architectures and practical IoT implementations.',
  },
];

const yearFilters = ['All', '2023', '2022', '2021'] as const;

const FacultyPublications = () => {
  const [yearFilter, setYearFilter] = useState<(typeof yearFilters)[number]>('All');
  const visiblePapers = yearFilter === 'All'
    ? selectedPapers
    : selectedPapers.filter(p => String(p.year) === yearFilter);

  return (
    <ResearchLayout page="publications" related={['facultyAchievements', 'activities', 'patents']}>
      {/* 1. Publication Overview & Output Metrics */}
      <section
        aria-labelledby="publication-record"
        className="about-animate-up grid items-center gap-8 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f2e20] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-[1.15fr_0.85fr]"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
            <Library className="size-3.5" aria-hidden="true" />
            Peer-Reviewed Scholarship
          </span>
          <h2 id="publication-record" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            Published research and scholarship
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
            The college documents faculty contributions in journals, books and conference proceedings. The selection below highlights work from the Department of Chemistry, with DOI links to the original papers and their full citations.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={researchSources.chemistry}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#ff8c00] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#e07b00]"
            >
              Department of Chemistry publication record (PDF)
            </a>
            <a
              href={researchSources.selfStudy}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
            >
              Self-Study Report, metrics 3.3.1–3.3.2 (PDF)
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Reported output, 2017–18 to 2021–22</h3>
          <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-white/15 pt-4">
            <div className="acad-card rounded-xl bg-white/10 p-4 text-center">
              <dd className="text-4xl font-extrabold tabular-nums text-[#ffcf80]">48</dd>
              <dt className="mt-1 text-xs leading-snug text-green-50/90">Journal papers on the then UGC CARE list</dt>
            </div>
            <div className="acad-card rounded-xl bg-white/10 p-4 text-center">
              <dd className="text-4xl font-extrabold tabular-nums text-[#ffcf80]">23</dd>
              <dt className="mt-1 text-xs leading-snug text-green-50/90">Books, chapters and proceedings papers</dt>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. Selected Journal Papers with Interactive Year Filter */}
      <section aria-labelledby="selected-papers" className="reveal-on-scroll acad-reveal">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 id="selected-papers" className={researchHeading}>Selected journal papers</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter papers by year">
            {yearFilters.map(yr => (
              <button
                key={yr}
                type="button"
                role="tab"
                aria-selected={yearFilter === yr}
                onClick={() => setYearFilter(yr)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  yearFilter === yr
                    ? 'bg-[#177249] text-white shadow-sm'
                    : 'border border-[#177249]/25 bg-white text-[#177249] hover:border-[#177249]'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>
        </div>
        <ul className="grid gap-5 md:grid-cols-2">
          {visiblePapers.map(({ topic, faculty, journal, year, doi, focus }) => (
            <li key={doi} className={`${researchCard} flex flex-col justify-between border-t-4 border-t-[#177249]`}>
              <div className="flex items-start gap-4">
                <ResearchIcon icon={FileText} />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-full bg-[#edf5ef] px-2.5 py-0.5 text-xs font-bold text-[#177249]">
                      {year}
                    </span>
                    <span className="inline-block rounded-full bg-[#ff8c00]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#9a4a00]">
                      {focus}
                    </span>
                  </div>
                  <h3 className="mt-2 font-bold text-[#153b2a] sm:text-lg">{topic}</h3>
                  <p className="mt-1 text-sm text-[#43534a]">With contributions from {faculty}</p>
                  <p className="mt-0.5 text-xs font-medium text-[#52645a]">
                    <cite>{journal}</cite>
                  </p>
                </div>
              </div>
              <div className="mt-4 border-t border-[#e5ede7] pt-3">
                <ResearchSource href={`https://doi.org/${doi}`}>View article {doi.split('.').at(-1)}</ResearchSource>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Research Themes Covered */}
      <section aria-labelledby="themes-covered" className="reveal-on-scroll acad-reveal grid gap-5 md:grid-cols-3">
        {[
          {
            icon: FlaskConical,
            title: 'Nanocomposites & Catalysis',
            detail: 'Investigations into clay-supported metal oxides, graphene oxide hybrids, and photocatalytic materials.',
          },
          {
            icon: CheckCircle2,
            title: 'Electrochemical Sensing',
            detail: 'Development of cobalt ferrite and magnesium oxide composites for chemical and environmental detection.',
          },
          {
            icon: BookOpen,
            title: 'Cross-Disciplinary Scholarship',
            detail: 'Faculty publications spanning Chemistry, Botany, and Computer Science applications.',
          },
        ].map(({ icon: Icon, title, detail }) => (
          <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-[#f8fbf8] p-6">
            <span className="acad-icon mb-3 grid size-11 place-items-center rounded-xl bg-white text-[#177249] shadow-2xs">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{detail}</p>
          </div>
        ))}
      </section>

      {/* 4. Books & Chapters Across Disciplines */}
      <section aria-labelledby="book-chapter" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a4a00]">
              <BookOpen className="size-4" aria-hidden="true" />
              Annual Report 2021–22
            </span>
            <h2 id="book-chapter" className={`mt-1 ${researchHeading}`}>Books and chapters across disciplines</h2>
          </div>
          <ResearchSource href={researchSources.annualReport2021}>Annual Report 2021–22, books and chapters (PDF)</ResearchSource>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {bookChapters.map(({ author, department, topic, significance }) => (
            <article key={author} className="acad-card rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-white p-6 shadow-xs">
              <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#177249]">
                {department}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#153b2a]">{author}</h3>
              <p className="mt-2 text-sm font-semibold text-[#153b2a]">{topic}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#43534a]">{significance}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Publication Ethics & Citation Standards */}
      <section aria-labelledby="publication-standards" className="reveal-on-scroll acad-reveal">
        <h2 id="publication-standards" className={`${researchHeading} mb-5`}>
          Publication Ethics &amp; Verification Standards
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: 'Peer-Reviewed Indexing',
              detail: 'Faculty research outputs are documented against UGC CARE journal listings and verified ISBN/conference proceedings.',
            },
            {
              title: 'DOI & Direct Access',
              detail: 'Published journal papers carry Digital Object Identifiers (DOIs) for permanent citation and scholarly verification.',
            },
            {
              title: 'Student Co-Authorship',
              detail: 'Departments actively mentor undergraduate and postgraduate students in preparing and co-authoring manuscripts.',
            },
          ].map(({ title, detail }) => (
            <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs">
              <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{detail}</p>
            </div>
          ))}
        </div>
      </section>
    </ResearchLayout>
  );
};

export default FacultyPublications;
