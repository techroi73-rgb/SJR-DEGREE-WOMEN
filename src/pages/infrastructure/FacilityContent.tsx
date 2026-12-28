import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface FacilityIntroProps {
  eyebrow?: string;
  title: string;
  photo?: string;
  alt?: string;
  highlights?: readonly string[];
  children: ReactNode;
}

export const FacilityIntro = ({ eyebrow, title, photo, alt, highlights, children }: FacilityIntroProps) => (
  <section
    className={`about-animate-up overflow-hidden rounded-3xl border border-[#d6e6dc] bg-gradient-to-br from-[#f6fbf7] via-white to-[#fff9f1] shadow-sm ${
      photo ? 'grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]' : ''
    }`}
  >
    <div className="flex flex-col justify-between gap-5 p-6 sm:p-8 lg:p-10">
      <div>
        {eyebrow ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e6dc] bg-[#e9f4ee] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1f6241]">
            <span className="size-1.5 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            {eyebrow}
          </span>
        ) : (
          <div className="mb-3 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        )}
        <h2 className="mt-3 text-2xl font-bold leading-tight text-[#153b2a] sm:text-3xl lg:text-4xl">{title}</h2>
        <div className="mt-4 space-y-3 leading-relaxed text-[#43534a]">{children}</div>
      </div>
      {highlights && highlights.length > 0 && (
        <ul className="grid gap-2.5 rounded-2xl border border-[#d6e6dc] bg-white/85 p-4 sm:grid-cols-2">
          {highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs font-medium leading-snug text-[#1e3d2e] sm:text-sm">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#ff8c00]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
    {photo && (
      <div className="group overflow-hidden bg-[#f8fbf8]">
        <img src={photo} alt={alt ?? ''} className="aspect-[3/2] size-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105" />
      </div>
    )}
  </section>
);

export const FacilitySection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2 className="mb-5 border-b border-[#177249]/20 pb-3 text-2xl font-bold text-[#177249] sm:text-3xl">{title}</h2>
    {children}
  </section>
);

export interface FacilityFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const FacilityCards = ({ items, columns = 'sm:grid-cols-2 lg:grid-cols-3' }: { items: readonly FacilityFeature[]; columns?: string }) => (
  <ul className={`grid gap-4 ${columns}`}>
    {items.map(({ icon: Icon, title, description }) => (
      <li key={title} className="acad-card flex items-start gap-4 rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-xs">
        <span className="acad-icon grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="font-bold leading-snug text-[#153b2a]">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#43534a]">{description}</p>
        </div>
      </li>
    ))}
  </ul>
);

export const FacilityStats = ({ title, items }: { title: string; items: readonly { value: string; label: string }[] }) => (
  <section className="rounded-2xl bg-[#177249] p-6 text-white sm:p-9">
    <h2 className="mb-5 text-xl font-semibold sm:text-2xl">{title}</h2>
    <ul className="grid grid-cols-2 gap-3 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none sm:gap-4">
      {items.map(({ value, label }) => (
        <li key={label} className="rounded-lg border border-white/20 bg-white/5 p-3 sm:p-4">
          <span className="block text-2xl font-bold tabular-nums sm:text-3xl">{value}</span>
          <span className="mt-1 block text-sm leading-snug">{label}</span>
        </li>
      ))}
    </ul>
  </section>
);
