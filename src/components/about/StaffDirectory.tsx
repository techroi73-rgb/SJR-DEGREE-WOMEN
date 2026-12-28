import { useState } from 'react';
import { ArrowUpRight, Award, BookOpen, BriefcaseBusiness, Building2, GraduationCap, Users } from 'lucide-react';
import { AboutLayout } from '@/components/layout/AboutLayout';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import type { FacultyMember } from '@/data/publishedFaculty';

const initialsOf = (name: string) =>
  name
    .replace(/^(Dr\.|Smt\.|Prof\.|Mrs\.|Ms\.|Mr\.?)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('');

interface StatItem {
  icon: typeof Users;
  value: string;
  label: string;
}

interface StaffDirectoryProps {
  pageTitle: string;
  breadcrumbPath: string;
  heading: string;
  subheading: string;
  allLabel: string;
  departments: readonly string[];
  members: readonly FacultyMember[];
  stats?: readonly StatItem[];
  filterAriaLabel: string;
}

/** Shared responsive directory grid and profile modal for Teaching Faculty and Non-Teaching Staff pages. */
export function StaffDirectory({
  pageTitle,
  breadcrumbPath,
  heading,
  subheading,
  allLabel,
  departments,
  members,
  stats,
  filterAriaLabel,
}: StaffDirectoryProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<string>(allLabel);
  const [activeModalMember, setActiveModalMember] = useState<FacultyMember | null>(null);

  const visibleMembers =
    selectedDepartment === allLabel
      ? members
      : members.filter(member => member.field === selectedDepartment);

  const activeDepartments = departments.filter(
    dept => dept === allLabel || members.some(m => m.field === dept),
  );

  const kpiItems: readonly StatItem[] = stats ?? [
    { icon: Users, value: String(members.length), label: 'Faculty & Staff' },
    { icon: Building2, value: String(Math.max(activeDepartments.length - 1, 1)), label: 'Departments' },
    { icon: Award, value: String(members.filter(m => /ph\.?d/i.test(m.qualification || '')).length), label: 'Ph.D. Holders' },
  ];

  return (
    <AboutLayout pageTitle={pageTitle} breadcrumbPath={breadcrumbPath}>
      <section aria-labelledby="staff-directory-heading" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <header className="about-animate-up mb-8 text-center">
          <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
          <h2 id="staff-directory-heading" className="text-2xl font-bold text-[#153b2a] sm:text-3xl md:text-4xl">
            {heading}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#52645a] sm:text-base">
            {subheading}
          </p>
        </header>

        {/* Summary KPI Strip */}
        <ul className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
          {kpiItems.map(({ icon: Icon, value, label }, idx) => (
            <li
              key={label}
              className={`about-card about-animate-up about-stagger-${idx + 1} rounded-2xl border border-[#d6e6dc] border-t-[3px] border-t-[#ff8c00] bg-white p-4 text-center shadow-xs`}
            >
              <Icon size={20} className="mx-auto text-[#177249]" aria-hidden="true" />
              <p className="mt-1.5 text-xl font-bold text-[#153b2a] sm:text-2xl">{value}</p>
              <p className="text-[11px] font-medium text-[#52645a] sm:text-xs">{label}</p>
            </li>
          ))}
        </ul>

        {/* Department / Section Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label={filterAriaLabel}>
          {activeDepartments.map(dept => {
            const active = selectedDepartment === dept;
            return (
              <button
                key={dept}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDepartment(dept)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#177249] text-white shadow-sm'
                    : 'border border-neutral-200 bg-[#f8fbf8] text-[#177249] hover:border-[#177249]'
                }`}
              >
                {dept}
              </button>
            );
          })}
        </div>

        {/* 4-column card grid */}
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleMembers.map((member, idx) => (
            <li
              key={member.name}
              onClick={() => setActiveModalMember(member)}
              className={`about-card about-animate-up about-stagger-${(idx % 8) + 1} group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-[#d6e6dc] bg-white shadow-sm`}
            >
              <div className="aspect-square h-auto w-full overflow-hidden bg-neutral-100">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="aspect-square h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#f0f6f2] via-[#e6f0e9] to-[#d8e8dd]">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#177249]/20 bg-white/80 shadow-xs">
                      <span className="text-2xl font-bold tracking-wider text-[#177249]">
                        {initialsOf(member.name)}
                      </span>
                    </div>
                    <span className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-[#4d6356]">
                      {member.field}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between border-t-2 border-[#ff8c00] bg-white p-4">
                <div className="text-center">
                  <h3 className="line-clamp-1 text-base font-bold text-[#177249] transition-colors group-hover:text-[#0f3e28]" title={member.name}>
                    {member.name}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-sm font-semibold text-[#52645a]" title={member.designation}>
                    {member.designation}
                  </p>
                </div>

                <dl className="mt-3 space-y-2 whitespace-nowrap border-t border-neutral-200 pt-3 text-left text-sm text-neutral-700">
                  <div className="flex items-center gap-2">
                    <dt className="shrink-0 text-[#177249]">
                      <BookOpen size={16} role="img" aria-label="Department" />
                    </dt>
                    <dd className="truncate font-medium text-neutral-800" title={member.field}>
                      {member.field}
                    </dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <dt className="shrink-0 text-[#177249]">
                      <GraduationCap size={16} role="img" aria-label="Qualification" />
                    </dt>
                    <dd className="truncate font-medium text-neutral-800" title={member.qualification}>
                      {member.qualification || 'Postgraduate'}
                    </dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <dt className="shrink-0 text-[#177249]">
                      <BriefcaseBusiness size={16} role="img" aria-label="Experience" />
                    </dt>
                    <dd className="truncate font-medium text-neutral-800">
                      {member.experience || '10+ years'}
                    </dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>

        {/* Profile detail modal */}
        <Dialog open={!!activeModalMember} onOpenChange={open => !open && setActiveModalMember(null)}>
          {activeModalMember && (
            <DialogContent className="max-w-lg border-[#177249]/20 bg-white p-6 text-[#177249]">
              <div className="flex items-center gap-4 border-b border-neutral-200 pb-4">
                {activeModalMember.image ? (
                  <img
                    src={activeModalMember.image}
                    alt={activeModalMember.name}
                    className="h-20 w-20 shrink-0 rounded-xl border-2 border-[#177249] object-cover object-center"
                  />
                ) : (
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border-2 border-[#177249]/30 bg-[#e6f0e9] text-xl font-bold text-[#177249]">
                    {initialsOf(activeModalMember.name)}
                  </div>
                )}
                <div>
                  <DialogTitle className="font-sans text-xl font-bold text-[#177249]">
                    {activeModalMember.name}
                  </DialogTitle>
                  <DialogDescription className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-[#ea580c]">
                    {activeModalMember.field} · {activeModalMember.designation}
                  </DialogDescription>
                  <p className="mt-1 text-xs text-[#52645a]">
                    {activeModalMember.programme}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3 text-xs text-[#3d5044]">
                <div className="grid grid-cols-2 gap-3 rounded-lg border border-neutral-200 bg-[#f8fbf8] p-3">
                  <div>
                    <span className="block text-[11px] font-bold uppercase text-[#177249]">Qualification</span>
                    <span className="font-medium text-neutral-800">{activeModalMember.qualification || 'Postgraduate'}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase text-[#177249]">Experience</span>
                    <span className="font-medium text-neutral-800">{activeModalMember.experience || '10+ years'}</span>
                  </div>
                  {activeModalMember.university && (
                    <div>
                      <span className="block text-[11px] font-bold uppercase text-[#177249]">University</span>
                      <span className="font-medium text-neutral-800">{activeModalMember.university}</span>
                    </div>
                  )}
                  {activeModalMember.publications && (
                    <div>
                      <span className="block text-[11px] font-bold uppercase text-[#177249]">Publications</span>
                      <span className="font-medium text-neutral-800">{activeModalMember.publications}</span>
                    </div>
                  )}
                </div>

                {activeModalMember.detail && (
                  <div>
                    <strong className="mb-1 block text-[11px] font-bold uppercase text-[#177249]">
                      Profile &amp; Contributions
                    </strong>
                    <p className="leading-relaxed text-[#52645a]">{activeModalMember.detail}</p>
                  </div>
                )}

                {activeModalMember.notes && (
                  <div>
                    <strong className="mb-1 block text-[11px] font-bold uppercase text-[#177249]">
                      Publications &amp; Highlights
                    </strong>
                    <ul className="list-disc space-y-1 pl-4 leading-relaxed text-[#52645a]">
                      {activeModalMember.notes.split('\n').filter(Boolean).map(line => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeModalMember.source && (
                  <div className="border-t border-neutral-100 pt-2">
                    <a
                      href={activeModalMember.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#177249] underline underline-offset-4 hover:text-[#ea580c]"
                    >
                      <span>Official Source Documentation</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </DialogContent>
          )}
        </Dialog>
      </section>
    </AboutLayout>
  );
}
