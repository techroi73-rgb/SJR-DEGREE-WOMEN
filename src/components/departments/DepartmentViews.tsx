import { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Award, BookOpen, BriefcaseBusiness,
  CheckCircle2, FlaskConical, GraduationCap, Lightbulb, Sparkles, Target, Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Lightbox } from '@/components/gallery/Lightbox';
import type { Photo } from '@/components/gallery/types';
import type { departmentDetails, departmentReports } from '@/data/departmentDetails';
import type { DepartmentEnrichment } from '@/data/departmentMedia';
import { programmeTitle, type AvailableProgramme } from '@/data/institute';
import type { DepartmentSlug } from '@/data/navigation/departmentsMenuData';
import type { FacultyMember } from '@/data/publishedFaculty';

export interface DeptViewProps {
  slug: DepartmentSlug;
  name: string;
  Icon: React.ComponentType<{ size?: number; className?: string; 'aria-hidden'?: boolean }>;
  department: (typeof departmentDetails)[DepartmentSlug];
  enrichment: DepartmentEnrichment;
  faculty: FacultyMember[];
  programme?: AvailableProgramme;
  reportUrl: string;
}

const sectionHeading = 'text-2xl font-bold tracking-tight text-[#153b2a] sm:text-3xl';

function DeptGalleryGrid({ gallery, title = 'Department Showcase' }: { gallery: DepartmentEnrichment['gallery']; title?: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  const lightboxPhotos: Photo[] = gallery.map((item, idx) => ({
    id: idx + 1,
    src: item.src,
    title: item.caption,
    category: title,
  }));

  return (
    <section aria-labelledby="dept-gallery-heading" className="reveal-on-scroll acad-reveal">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Visual Highlights</p>
          <h2 id="dept-gallery-heading" className={sectionHeading}>
            {title}
          </h2>
        </div>
        <span className="text-xs font-semibold text-[#52645a]">Click any photo to enlarge</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {gallery.map((photo, idx) => (
          <button
            key={photo.src + idx}
            type="button"
            onClick={() => setSelected(idx)}
            className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white text-left shadow-xs"
          >
            <div className="aspect-[3/2] w-full overflow-hidden bg-[#edf5ef]">
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="border-t-2 border-[#ff8c00] px-4 py-3 text-xs font-semibold text-[#153b2a]">
              {photo.caption}
            </p>
          </button>
        ))}
      </div>

      <Lightbox
        photos={lightboxPhotos}
        selectedImage={selected}
        onClose={() => setSelected(null)}
        onNavigate={dir =>
          setSelected(i =>
            i === null ? null : (i + (dir === 'next' ? 1 : -1) + lightboxPhotos.length) % lightboxPhotos.length,
          )
        }
      />
    </section>
  );
}

function DeptFacultySection({ faculty, deptName }: { faculty: FacultyMember[]; deptName: string }) {
  if (faculty.length === 0) return null;
  return (
    <section aria-labelledby="department-faculty" className="reveal-on-scroll acad-reveal">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Mentors &amp; Educators</p>
          <h2 id="department-faculty" className={sectionHeading}>
            {deptName} Faculty
          </h2>
        </div>
        <Link
          to="/about/faculties"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#177249] underline underline-offset-4 hover:text-[#103f2a]"
        >
          View full faculty directory <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {faculty.map(member => (
          <li
            key={member.name}
            className="acad-card flex items-center gap-4 rounded-2xl border border-[#d6e6dc] bg-white p-4 shadow-xs"
          >
            {member.image ? (
              <img
                src={member.image}
                alt={member.name}
                width={96}
                height={96}
                loading="lazy"
                className="size-20 shrink-0 rounded-xl border-2 border-[#ff8c00]/70 object-cover object-center"
              />
            ) : (
              <div className="grid size-20 shrink-0 place-items-center rounded-xl border border-[#d6e6dc] bg-[#edf5ef] text-lg font-bold text-[#177249]">
                {member.name
                  .replace(/^(Dr\.|Mrs\.|Ms\.|Mr\.|Smt\.)\s*/i, '')
                  .split(/\s+/)
                  .slice(0, 2)
                  .map(p => p[0]?.toUpperCase() ?? '')
                  .join('')}
              </div>
            )}
            <div className="min-w-0">
              <h3 className="truncate font-bold text-[#153b2a]" title={member.name}>
                {member.name}
              </h3>
              <p className="text-xs font-semibold text-[#177249]">{member.designation}</p>
              {member.qualification && (
                <p className="mt-1 truncate text-xs text-[#52645a]" title={member.qualification}>
                  <GraduationCap size={12} className="mr-1 inline text-[#ff8c00]" aria-hidden="true" />
                  {member.qualification}
                </p>
              )}
              {member.experience && (
                <p className="mt-0.5 text-xs text-[#52645a]">
                  <BriefcaseBusiness size={12} className="mr-1 inline text-[#177249]" aria-hidden="true" />
                  {member.experience}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Renders Semester-Wise Program Objectives and Semester-Wise Program Outcomes as two distinct, visually enhanced sections. */
function SemesterOutcomesSection({
  semesterOutcomes,
  deptName,
}: {
  semesterOutcomes: DepartmentEnrichment['semesterOutcomes'];
  deptName: string;
}) {
  if (!semesterOutcomes || semesterOutcomes.length === 0) return null;

  const gridCols = semesterOutcomes.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3';
  const stageIcons = [BookOpen, Lightbulb, GraduationCap];

  return (
    <>
      {/* Section 1: Semester-Wise Program Objectives */}
      <section
        aria-labelledby="semester-objectives-heading"
        className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-gradient-to-br from-[#f6fbf7] via-white to-[#fffaf3] p-6 shadow-xs sm:p-9"
      >
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-[#177249]/10 text-[#177249]">
                <Target size={17} aria-hidden="true" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#177249]">
                Academic Roadmap · {deptName}
              </span>
            </div>
            <h2 id="semester-objectives-heading" className={sectionHeading}>
              Semester-Wise Program Objectives
            </h2>
            <p className="mt-1.5 text-sm text-[#52645a]">
              Structured teaching focus and foundational goals across each semester stage.
            </p>
          </div>
          <span className="rounded-full border border-[#d6e6dc] bg-white px-3.5 py-1 text-xs font-semibold text-[#153b2a]">
            {semesterOutcomes.length} Semester Stages
          </span>
        </div>

        <div className={`grid gap-5 ${gridCols}`}>
          {semesterOutcomes.map((sem, idx) => {
            const StageIcon = stageIcons[idx % stageIcons.length];
            return (
              <div
                key={`obj-${sem.semester}`}
                className="acad-card flex h-full flex-col rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#edf5ef] px-3.5 py-1 text-xs font-bold text-[#177249]">
                    <StageIcon size={14} aria-hidden="true" />
                    {sem.semester}
                  </span>
                  <span className="acad-icon grid size-8 place-items-center rounded-lg bg-[#177249] text-xs font-extrabold text-white">
                    0{idx + 1}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {sem.objectives.map((obj, oIdx) => (
                    <li
                      key={obj}
                      className="flex items-start gap-2.5 rounded-xl border border-[#e6efe9] bg-[#f8fbf8] p-3 text-sm leading-relaxed text-[#384c40]"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#ff8c00]/15 text-[11px] font-bold text-[#9a4a00]">
                        {oIdx + 1}
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Semester-Wise Program Outcomes */}
      <section
        aria-labelledby="semester-outcomes-heading"
        className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9"
      >
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-[#ff8c00]/15 text-[#9a4a00]">
                <Award size={17} aria-hidden="true" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#9a4a00]">
                Graduate Competencies · {deptName}
              </span>
            </div>
            <h2 id="semester-outcomes-heading" className={sectionHeading}>
              Semester-Wise Program Outcomes
            </h2>
            <p className="mt-1.5 text-sm text-[#52645a]">
              Measurable knowledge, practical skills, and career readiness achieved by students.
            </p>
          </div>
          <span className="rounded-full bg-[#153b2a] px-3.5 py-1 text-xs font-semibold text-[#ffcf80]">
            Verified Learning Outcomes
          </span>
        </div>

        <div className={`grid gap-5 ${gridCols}`}>
          {semesterOutcomes.map((sem, idx) => (
            <div
              key={`out-${sem.semester}`}
              className="acad-card flex h-full flex-col overflow-hidden rounded-2xl border border-[#d6e6dc] border-b-4 border-b-[#ff8c00] bg-white shadow-sm"
            >
              <div className="flex items-center justify-between bg-gradient-to-r from-[#153b2a] to-[#177249] px-5 py-3.5 text-white">
                <span className="text-sm font-bold tracking-wide">{sem.semester}</span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-[#ffcf80]">
                  Stage 0{idx + 1}
                </span>
              </div>

              <ul className="flex-1 space-y-3 p-5">
                {sem.outcomes.map(out => (
                  <li key={out} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#384c40]">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#edf5ef] text-[#177249]">
                      <CheckCircle2 size={14} aria-hidden="true" />
                    </span>
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function DeptSyllabusAndPathways({
  department,
  programme,
  reportUrl,
}: {
  department: DeptViewProps['department'];
  programme?: AvailableProgramme;
  reportUrl: string;
}) {
  return (
    <div className="space-y-8">
      {/* Syllabi & Annual Report */}
      <section className="reveal-on-scroll acad-reveal rounded-2xl border border-[#d6e6dc] bg-[#f8fbf8] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#153b2a]">Syllabus &amp; Official Documentation</h2>
            <p className="text-xs text-[#52645a]">University curriculum PDFs and annual report activity records</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {department.syllabi.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#177249]/25 bg-white px-3.5 py-2 text-xs font-bold text-[#177249] transition-colors hover:border-[#177249] hover:bg-[#edf5ef]"
              >
                {label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
            <a
              href={reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#ff8c00]/40 bg-white px-3.5 py-2 text-xs font-bold text-[#9a4a00] transition-colors hover:bg-[#fff7eb]"
            >
              Annual Report {department.activity.report} (PDF) <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Skills & Future Opportunities */}
      <section
        aria-labelledby="department-pathways"
        className="reveal-on-scroll acad-reveal flex flex-wrap items-center justify-between gap-6 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-r from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-lg sm:p-9"
      >
        <div className="max-w-3xl">
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
            <Target size={15} aria-hidden="true" />
            Skills &amp; Future Opportunities
          </div>
          <h2 id="department-pathways" className="text-2xl font-bold">
            Where This Discipline Leads
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-green-50/90 sm:text-base">{department.pathways}</p>
        </div>
        {programme && (
          <Link
            to={programme.href}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#ff8c00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#e07b00]"
          >
            Explore {programme.name} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </section>
    </div>
  );
}

/** 1. Sciences & Computing Department Layout */
export function SciencesDepartmentView({
  name,
  Icon,
  department,
  enrichment,
  faculty,
  programme,
  reportUrl,
}: DeptViewProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Lab & Experimentation Split Hero */}
      <section className="about-animate-up grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#177249]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#177249]">
            <Icon size={14} aria-hidden="true" />
            Department of {name}
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#153b2a] sm:text-4xl">
            {department.intro}
          </h2>
          <p className="mt-4 leading-relaxed text-[#43534a]">{department.about}</p>

          <dl className="mt-6 grid grid-cols-3 gap-3">
            {enrichment.stats.map(({ value, label }) => (
              <div key={label} className="rounded-xl border border-[#d6e6dc] border-t-2 border-t-[#ff8c00] bg-[#f8fbf8] p-3 text-center">
                <dd className="text-lg font-bold text-[#177249]">{value}</dd>
                <dt className="mt-0.5 text-[11px] font-medium text-[#52645a]">{label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <figure className="acad-card group overflow-hidden rounded-3xl border border-[#d6e6dc] bg-white shadow-md">
          <img
            src={enrichment.heroPhoto.src}
            alt={enrichment.heroPhoto.caption}
            className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <figcaption className="border-t-2 border-[#ff8c00] bg-white px-5 py-3 text-xs font-semibold text-[#153b2a]">
            {enrichment.heroPhoto.caption}
          </figcaption>
        </figure>
      </section>

      {/* Lab Showcase Gallery */}
      <DeptGalleryGrid gallery={enrichment.gallery} title={`${name} Laboratory & Practical Showcase`} />

      {/* Academic Focus & Facilities */}
      <section className="reveal-on-scroll acad-reveal grid gap-8 lg:grid-cols-[1fr_1.15fr]">
        <div className="rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-2 text-[#177249]">
            <FlaskConical size={21} aria-hidden="true" />
            <h2 className="text-2xl font-bold text-[#153b2a]">Academic Focus</h2>
          </div>
          <ul className="space-y-3">
            {department.topics.map((topic, idx) => (
              <li key={topic} className="acad-card flex items-start gap-3 rounded-xl border border-[#d6e6dc] bg-white p-4 shadow-2xs">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#177249] text-xs font-bold text-white">
                  0{idx + 1}
                </span>
                <span className="text-sm font-semibold text-[#153b2a]">{topic}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className={sectionHeading}>Department Facilities &amp; Learning</h2>
          {enrichment.facilities.map(({ title, description }) => (
            <div key={title} className="acad-card flex items-start gap-4 rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-xs">
              <span className="acad-icon grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                <Lightbulb size={19} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#43534a]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vision, Mission & Activities */}
      <section className="reveal-on-scroll acad-reveal grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-[#153b2a] p-6 text-white sm:p-8">
          <h2 className="text-xl font-bold">Vision &amp; Mission</h2>
          <div className="mt-4 space-y-4">
            <div className="border-l-2 border-[#ff8c00] pl-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Vision</h3>
              <p className="mt-1 text-sm leading-relaxed text-green-50/90">{department.vision}</p>
            </div>
            <div className="border-l-2 border-[#ff8c00] pl-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">Mission</h3>
              <p className="mt-1 text-sm leading-relaxed text-green-50/90">{department.mission}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6">
            <h3 className="font-bold text-[#177249]">Teaching &amp; Experimental Practice</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{department.learning}</p>
          </div>
          <div className="acad-card rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#fbf9f4] p-6">
            <h3 className="font-bold text-[#153b2a]">Department Activities</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{department.activity.text}</p>
          </div>
        </div>
      </section>

      <SemesterOutcomesSection semesterOutcomes={enrichment.semesterOutcomes} deptName={name} />
      <DeptFacultySection faculty={faculty} deptName={name} />
      <DeptSyllabusAndPathways department={department} programme={programme} reportUrl={reportUrl} />
    </div>
  );
}

/** 2. Humanities & Languages Department Layout */
export function HumanitiesDepartmentView({
  name,
  Icon,
  department,
  enrichment,
  faculty,
  programme,
  reportUrl,
}: DeptViewProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Editorial Image-Left Split Hero */}
      <section className="about-animate-up grid items-center gap-8 lg:grid-cols-[0.95fr_1.1fr]">
        <figure className="acad-card group overflow-hidden rounded-3xl border border-[#d6e6dc] bg-white shadow-md">
          <img
            src={enrichment.heroPhoto.src}
            alt={enrichment.heroPhoto.caption}
            className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <figcaption className="border-t-2 border-[#ff8c00] bg-white px-5 py-3 text-xs font-semibold text-[#153b2a]">
            {enrichment.heroPhoto.caption}
          </figcaption>
        </figure>

        <div className="rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#fbf9f4] p-6 sm:p-9">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#177249]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#177249]">
            <Icon size={14} aria-hidden="true" />
            Humanities &amp; Languages · {name}
          </span>
          <h2 className="mt-4 text-2xl font-bold leading-snug text-[#153b2a] sm:text-3xl">{department.intro}</h2>
          <p className="mt-3 leading-relaxed text-[#43534a]">{department.about}</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {enrichment.stats.map(({ value, label }) => (
              <span key={label} className="rounded-lg border border-[#d6e6dc] bg-white px-3 py-1.5 text-xs font-semibold text-[#177249]">
                <strong className="text-[#153b2a]">{value}</strong> · {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Cultural & Literary Focus Cards */}
      <section className="reveal-on-scroll acad-reveal">
        <h2 className={`${sectionHeading} mb-6`}>Key Areas of Study</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {department.topics.map(topic => (
            <div key={topic} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-5 shadow-xs">
              <BookOpen size={20} className="mb-3 text-[#ff8c00]" aria-hidden="true" />
              <h3 className="font-bold text-[#153b2a]">{topic}</h3>
            </div>
          ))}
        </div>
      </section>

      <DeptGalleryGrid gallery={enrichment.gallery} title={`${name} Reading & Cultural Moments`} />

      {/* Pedagogy, Facilities & Vision */}
      <section className="reveal-on-scroll acad-reveal grid gap-6 lg:grid-cols-3">
        {enrichment.facilities.map(({ title, description }) => (
          <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] bg-[#f8fbf8] p-6">
            <Sparkles size={19} className="mb-2.5 text-[#ff8c00]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{description}</p>
          </div>
        ))}
      </section>

      <section className="reveal-on-scroll acad-reveal grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-[#153b2a] p-6 text-white sm:p-8">
          <h2 className="text-xl font-bold">Vision &amp; Mission</h2>
          <p className="mt-3 text-sm leading-relaxed text-green-50/90">
            <strong className="text-[#ffcf80]">Vision: </strong>
            {department.vision}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-green-50/90">
            <strong className="text-[#ffcf80]">Mission: </strong>
            {department.mission}
          </p>
        </div>
        <div className="rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:p-8">
          <h2 className="text-xl font-bold text-[#153b2a]">Pedagogy &amp; Department Events</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#43534a]">{department.learning}</p>
          <p className="mt-3 border-t border-[#e8efe9] pt-3 text-sm font-medium text-[#177249]">
            {department.activity.text}
          </p>
        </div>
      </section>

      <SemesterOutcomesSection semesterOutcomes={enrichment.semesterOutcomes} deptName={name} />
      <DeptFacultySection faculty={faculty} deptName={name} />
      <DeptSyllabusAndPathways department={department} programme={programme} reportUrl={reportUrl} />
    </div>
  );
}

/** 3. Commerce, Management & M.Com Department Layout */
export function BusinessDepartmentView({
  name,
  Icon,
  department,
  enrichment,
  faculty,
  programme,
  reportUrl,
}: DeptViewProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Executive Emerald Banner */}
      <section className="about-animate-up grid overflow-hidden rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#0f3021] text-white shadow-xl lg:grid-cols-[1.15fr_1fr]">
        <div className="p-7 sm:p-11">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
            <Icon size={14} aria-hidden="true" />
            Department of {name}
          </span>
          <h2 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">{department.intro}</h2>
          <p className="mt-3 text-sm leading-relaxed text-green-50/90 sm:text-base">{department.about}</p>
          <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-5 text-center">
            {enrichment.stats.map(({ value, label }) => (
              <div key={label} className="rounded-xl bg-white/10 p-2.5">
                <dd className="text-base font-bold text-[#ffcf80] sm:text-lg">{value}</dd>
                <dt className="text-[11px] text-green-100/80">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-h-64 overflow-hidden">
          <img
            src={enrichment.heroPhoto.src}
            alt={enrichment.heroPhoto.caption}
            className="size-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </section>

      {/* Department Facilities & Workshops */}
      <section className="reveal-on-scroll acad-reveal">
        <h2 className={`${sectionHeading} mb-6`}>Department Initiatives &amp; Facilities</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {enrichment.facilities.map(({ title, description }, idx) => (
            <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-white p-6 shadow-xs">
              <span className="text-xs font-extrabold text-[#177249]">0{idx + 1}</span>
              <h3 className="mt-2 text-lg font-bold text-[#153b2a]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <DeptGalleryGrid gallery={enrichment.gallery} title={`${name} Activities & Sessions`} />

      {/* Curriculum Topics + Vision & Mission */}
      <section className="reveal-on-scroll acad-reveal grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#d6e6dc] bg-[#f8fbf8] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#153b2a]">Core Curriculum &amp; Practice</h2>
          <ul className="mt-4 space-y-2.5">
            {department.topics.map(topic => (
              <li key={topic} className="flex items-start gap-2.5 text-sm font-medium text-[#153b2a]">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#177249]" aria-hidden="true" />
                {topic}
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-[#e0ebe2] pt-4 text-sm leading-relaxed text-[#43534a]">
            {department.learning}
          </p>
        </div>

        <div className="space-y-4">
          <div className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-6">
            <h3 className="font-bold text-[#177249]">Vision &amp; Mission</h3>
            <p className="mt-2 text-sm text-[#43534a]">
              <strong className="text-[#153b2a]">Vision: </strong>
              {department.vision}
            </p>
            <p className="mt-2 text-sm text-[#43534a]">
              <strong className="text-[#153b2a]">Mission: </strong>
              {department.mission}
            </p>
          </div>
          <div className="acad-card rounded-2xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#fbf9f4] p-6">
            <h3 className="font-bold text-[#153b2a]">Recorded Departmental Activity</h3>
            <p className="mt-1.5 text-sm text-[#43534a]">{department.activity.text}</p>
          </div>
        </div>
      </section>

      <SemesterOutcomesSection semesterOutcomes={enrichment.semesterOutcomes} deptName={name} />
      <DeptFacultySection faculty={faculty} deptName={name} />
      <DeptSyllabusAndPathways department={department} programme={programme} reportUrl={reportUrl} />
    </div>
  );
}

/** 4. Physical Education Department Layout */
export function SportsDepartmentView({
  name,
  Icon,
  department,
  enrichment,
  faculty,
  programme,
  reportUrl,
}: DeptViewProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Athletic Hero */}
      <section className="about-animate-up grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ff8c00]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#9a4a00]">
            <Icon size={14} aria-hidden="true" />
            Sports, Fitness &amp; Wellness
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#153b2a] sm:text-4xl">{department.intro}</h2>
          <p className="mt-4 leading-relaxed text-[#43534a]">{department.about}</p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {enrichment.stats.map(({ value, label }) => (
              <div key={label} className="rounded-xl border border-[#d6e6dc] bg-[#eff6f1] p-3 text-center">
                <p className="text-sm font-bold text-[#177249] sm:text-base">{value}</p>
                <p className="mt-0.5 text-[11px] font-medium text-[#52645a]">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <figure className="acad-card group overflow-hidden rounded-3xl border border-[#d6e6dc] shadow-lg">
          <img
            src={enrichment.heroPhoto.src}
            alt={enrichment.heroPhoto.caption}
            className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <figcaption className="border-t-2 border-[#ff8c00] bg-[#153b2a] px-5 py-3 text-xs font-semibold text-white">
            {enrichment.heroPhoto.caption}
          </figcaption>
        </figure>
      </section>

      <DeptGalleryGrid gallery={enrichment.gallery} title="Sports Grounds & Gymnasium Gallery" />

      {/* Indoor/Outdoor/Achievements + Topics */}
      <section className="reveal-on-scroll acad-reveal grid gap-5 md:grid-cols-3">
        {enrichment.facilities.map(({ title, description }) => (
          <div key={title} className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs">
            <Award size={21} className="mb-3 text-[#ff8c00]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{description}</p>
          </div>
        ))}
      </section>

      <section className="reveal-on-scroll acad-reveal grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-[#153b2a] p-6 text-white sm:p-8">
          <h2 className="text-xl font-bold">Focus Areas</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-green-50/90">
            {department.topics.map(topic => (
              <li key={topic} className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                {topic}
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-white/15 pt-4 text-sm text-green-50/90">{department.learning}</p>
        </div>
        <div className="rounded-2xl border border-[#d6e6dc] bg-[#fbf9f4] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#153b2a]">Vision, Mission &amp; Highlights</h2>
          <p className="mt-3 text-sm text-[#43534a]">
            <strong className="text-[#153b2a]">Vision: </strong>
            {department.vision}
          </p>
          <p className="mt-2 text-sm text-[#43534a]">
            <strong className="text-[#153b2a]">Mission: </strong>
            {department.mission}
          </p>
          <p className="mt-4 border-t border-[#e5dfd3] pt-3 text-sm text-[#177249]">{department.activity.text}</p>
          <Link to="/infrastructure/sports-facilities" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#177249] underline underline-offset-4">
            View 2025–26 Sports Achievements <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <SemesterOutcomesSection semesterOutcomes={enrichment.semesterOutcomes} deptName={name} />
      <DeptFacultySection faculty={faculty} deptName={name} />
      <DeptSyllabusAndPathways department={department} programme={programme} reportUrl={reportUrl} />
    </div>
  );
}
