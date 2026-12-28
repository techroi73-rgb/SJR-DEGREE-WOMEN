import { ArrowUpRight, FileText, type LucideIcon } from 'lucide-react';
import { recruitmentHighlights } from '@/data/placementRecords';

export const placementHeading = 'text-2xl font-bold leading-tight text-[#153b2a] sm:text-3xl';
export const placementAction =
  'inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#177249] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#0f3222] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]';

export const PlacementCards = ({ items }: { items: readonly { title: string; description: string; icon: LucideIcon }[] }) => (
  <ul className="grid gap-5 md:grid-cols-3">
    {items.map(({ title, description, icon: Icon }) => (
      <li
        key={title}
        className="acad-card rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#177249] bg-white p-6 shadow-xs"
      >
        <span className="acad-icon mb-4 grid size-12 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-bold text-[#153b2a]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{description}</p>
      </li>
    ))}
  </ul>
);

export const PlacementHighlights = () => (
  <ul className="grid gap-5 sm:grid-cols-3">
    {recruitmentHighlights.map(({ value, label, context, href }) => (
      <li
        key={label}
        className="acad-card flex flex-col justify-between rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-gradient-to-br from-[#f6fbf7] via-white to-[#fffaf2] p-6 shadow-xs"
      >
        <div>
          <p className="text-4xl font-extrabold tabular-nums text-[#177249] sm:text-5xl">{value}</p>
          <h3 className="mt-2 text-lg font-bold text-[#153b2a]">{label}</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#43534a]">{context}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Source for ${context} (PDF)`}
          className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#177249] underline underline-offset-4 hover:decoration-[#ff8c00]"
        >
          Source (PDF) <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export const PlacementReportLinks = ({ reports }: { reports: readonly { href: string; label: string; description: string }[] }) => (
  <ul className="grid gap-4 sm:grid-cols-2">
    {reports.map(({ href, label, description }) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="acad-card flex h-full items-start gap-3.5 rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-xs transition-colors hover:border-[#177249] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]"
        >
          <span className="acad-icon grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
            <FileText className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold text-[#153b2a]">{label} (PDF)</span>
            <span className="mt-1 block text-sm leading-relaxed text-[#43534a]">{description}</span>
          </span>
          <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-[#ff8c00]" aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);
