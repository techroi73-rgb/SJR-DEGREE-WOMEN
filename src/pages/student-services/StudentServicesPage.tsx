import { useEffect } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, Clock, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionPageLayout } from '@/components/layout/SectionPageLayout';
import { instituteContact, instituteName } from '@/data/institute';
import { studentServicesPages, type StudentServicesPageKey } from '@/data/navigation/studentServicesMenuData';
import { studentServicesContent } from '@/data/studentServicesContent';
import { studentServicesExtras } from '@/data/studentServicesExtras';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const actionClass =
  'inline-flex max-w-full items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]';

export const StudentServicesPage = ({ pageKey }: { pageKey: StudentServicesPageKey }) => {
  useScrollReveal();
  const page = studentServicesPages[pageKey];
  const content = studentServicesContent[pageKey];
  const extra = studentServicesExtras[pageKey];

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${page.label} | ${instituteName}`;
    return () => {
      document.title = previousTitle;
    };
  }, [page.label]);

  const isClubs = extra.variant === 'clubs';
  const isOutreach = extra.variant === 'outreach';
  const isGovernance = extra.variant === 'governance';

  return (
    <SectionPageLayout
      pageTitle={page.label}
      breadcrumbPath={page.label}
      section={{ label: 'Student Services', href: studentServicesPages.support.href }}
      brandedBreadcrumb
      showFloatingApply={false}
    >
      <article className="mx-auto max-w-7xl space-y-14 px-4 py-10 text-neutral-800 sm:px-6 sm:py-14 lg:px-8">
        {/* Bespoke Variant Hero */}
        <section
          aria-labelledby="student-introduction"
          className={`about-animate-up grid overflow-hidden rounded-3xl shadow-sm md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] ${
            isGovernance
              ? 'border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] text-white'
              : 'border border-[#d6e6dc] bg-gradient-to-br from-[#f6fbf7] via-white to-[#fff9f1]'
          }`}
        >
          <div className={`flex flex-col items-start justify-center p-6 sm:p-9 lg:p-11 ${isClubs ? 'md:order-2' : ''}`}>
            <span
              className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                isGovernance ? 'bg-white/15 text-[#ffcf80]' : 'bg-[#ff8c00]/15 text-[#9a4a00]'
              }`}
            >
              {extra.badge}
            </span>
            <h2
              id="student-introduction"
              className={`mt-4 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl ${
                isGovernance ? 'text-white' : 'text-[#153b2a]'
              }`}
            >
              {content.heading}
            </h2>
            <p className={`mt-4 max-w-xl leading-relaxed ${isGovernance ? 'text-green-50/90' : 'text-[#43534a]'}`}>
              {content.introduction}
            </p>

            {/* Key Facts Strip */}
            <dl className="mt-6 grid w-full max-w-lg grid-cols-3 gap-2.5">
              {extra.keyFacts.map(({ value, label }) => (
                <div
                  key={label}
                  className={`rounded-xl p-2.5 text-center ${
                    isGovernance ? 'bg-white/10' : 'border border-[#d6e6dc] bg-white'
                  }`}
                >
                  <dd className={`text-sm font-bold sm:text-base ${isGovernance ? 'text-[#ffcf80]' : 'text-[#177249]'}`}>
                    {value}
                  </dd>
                  <dt className={`text-[10px] font-medium sm:text-[11px] ${isGovernance ? 'text-green-100/80' : 'text-[#52645a]'}`}>
                    {label}
                  </dt>
                </div>
              ))}
            </dl>

            <a
              href="#student-guide"
              className={`${actionClass} mt-6 ${
                isGovernance ? 'bg-[#ff8c00] text-white hover:bg-[#e07b00]' : 'bg-[#177249] text-white hover:bg-[#0f3222]'
              }`}
            >
              {pageKey === 'antiRagging' ? 'How to report' : 'Read the guide'}{' '}
              <ArrowDown className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="group relative aspect-[3/2] overflow-hidden md:aspect-auto md:min-h-80">
            <img
              src={`/images${page.href}.webp`}
              alt={content.imageAlt}
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              decoding="async"
            />
          </div>
        </section>

        {/* Highlights Section — Distinct card treatment per variant */}
        <section aria-labelledby="student-highlights" className="reveal-on-scroll acad-reveal">
          <div className="mb-6">
            <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 id="student-highlights" className="text-2xl font-bold text-[#153b2a] sm:text-3xl">
              {content.highlightsHeading}
            </h2>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {content.highlights.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className={`acad-card flex h-full flex-col rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs ${
                  isOutreach ? 'border-t-4 border-t-[#ff8c00]' : isClubs ? 'border-l-4 border-l-[#177249]' : 'border-t-4 border-t-[#177249]'
                }`}
              >
                <span className="acad-icon mb-4 grid size-12 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold leading-snug text-[#153b2a]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#43534a]">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 3-Photo Campus & Activity Showcase */}
        <section aria-label="Campus & activity photos" className="reveal-on-scroll acad-reveal">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Campus Life &amp; Facilities</p>
            <h2 className="text-2xl font-bold text-[#153b2a] sm:text-3xl">Visual Highlights</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {extra.gallery.map(({ src, caption }) => (
              <figure key={src} className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
                <div className="aspect-[16/10] overflow-hidden bg-[#edf5ef]">
                  <img
                    src={src}
                    alt={caption}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="border-t-2 border-[#ff8c00] px-4 py-3 text-xs font-semibold text-[#153b2a]">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Step-by-Step Guide */}
        <section
          id="student-guide"
          aria-labelledby="student-guide-heading"
          className="reveal-on-scroll acad-reveal grid scroll-mt-20 items-stretch gap-6 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-lg sm:p-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-10"
        >
          <div className="flex flex-col justify-between gap-5">
            <div>
              <h2 id="student-guide-heading" className="border-l-4 border-[#ff8c00] pl-4 text-2xl font-bold sm:text-3xl">
                {content.guideHeading}
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-green-50/90">{content.guide}</p>
            </div>

            <div className="space-y-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
                {page.label} · Campus Support
              </p>
              <p className="text-sm leading-relaxed text-green-50/90">{content.enquiry}</p>
              <ul className="space-y-1.5 border-t border-white/15 pt-3 text-xs text-green-50/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-3.5 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                  <span>Office Desk: 080-23359474 · Rajajinagar Campus</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="size-3.5 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                  <span>{instituteContact.timings}</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              {content.resource ? (
                <a
                  href={content.resource.href}
                  target={content.resource.href.startsWith('http') ? '_blank' : undefined}
                  rel={content.resource.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`${actionClass} bg-white text-[#177249] hover:bg-[#ff8c00] hover:text-white`}
                >
                  {content.resource.label} <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to="/contact"
                  className={`${actionClass} bg-white text-[#177249] hover:bg-[#ff8c00] hover:text-white`}
                >
                  Contact Support Desk <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
          <ol className="flex flex-col justify-between gap-3">
            {content.steps.map(({ title, text }, index) => (
              <li
                key={title}
                className="flex flex-1 items-start gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs"
              >
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-[#ff8c00] text-xs font-extrabold text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-green-50/90">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Enquiries & Related Services */}
        <div className="reveal-on-scroll acad-reveal grid gap-6 md:grid-cols-2">
          <section aria-labelledby="student-enquiries" className="rounded-2xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-8">
            <h2 id="student-enquiries" className="text-2xl font-bold text-[#153b2a]">
              Enquiries &amp; Office Support
            </h2>
            <p className="mt-2 leading-relaxed text-[#43534a]">{content.enquiry}</p>
            <div className="mt-4 space-y-2 text-sm text-[#153b2a]">
              <p className="flex items-center gap-2 font-semibold">
                <Phone className="size-4 text-[#177249]" aria-hidden="true" />
                <a href="tel:08023359474" className="hover:underline">080-23359474</a>
                <span className="text-xs font-normal text-[#52645a]">· {instituteContact.timings}</span>
              </p>
              <p className="flex items-center gap-2 font-semibold">
                <Mail className="size-4 text-[#177249]" aria-hidden="true" />
                <a href={`mailto:${instituteContact.email}`} className="hover:underline">
                  {instituteContact.email}
                </a>
              </p>
            </div>
            <Link to="/contact" className={`${actionClass} mt-5 bg-[#177249] text-white hover:bg-[#0f3222]`}>
              College contact page <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </section>

          <section aria-labelledby="related-student-services" className="rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:p-8">
            <h2 id="related-student-services" className="text-2xl font-bold text-[#153b2a]">
              Related Student Services
            </h2>
            <ul className="mt-4 divide-y divide-[#e8efe9]">
              {content.related.map(key => (
                <li key={key}>
                  <Link
                    to={studentServicesPages[key].href}
                    className="group flex items-center justify-between gap-3 py-3 text-sm font-bold text-[#177249] hover:text-[#ea580c]"
                  >
                    {studentServicesPages[key].label}
                    <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </SectionPageLayout>
  );
};
