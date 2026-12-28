import { Phone, Mail, MapPin, ChevronDown, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { instituteContact } from '@/data/institute';
import { collegeLinks } from '@/data/navigation/collegeLinks';
import { mandatoryDisclosureItems } from '@/data/navigation/mandatoryDisclosureData';

export const TopBar = ({ contactPhone }: { contactPhone?: string }) => (
  <div className="border-b border-orange-600/30 bg-[#ff8c00] text-white shadow-xs">
    <div className="container mx-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-1 px-2 py-1.5 text-[13px] font-bold leading-5 tracking-[0.01em] sm:px-3 xl:justify-between">
      <div className="flex items-center justify-center gap-x-2.5 text-white max-sm:text-xs sm:gap-x-3.5 max-lg:whitespace-nowrap lg:flex-wrap lg:gap-y-1">
        <a href={`mailto:${instituteContact.email}`} className="hidden items-center gap-1.5 font-bold text-white hover:underline transition-colors lg:inline-flex">
          <Mail size={13} strokeWidth={2.25} className="text-white" aria-hidden="true" />
          {instituteContact.email}
        </a>
        <span className="hidden font-normal text-white/80 lg:inline">|</span>
        <span className="inline-flex items-center gap-1.5 font-bold">
          <Phone size={13} strokeWidth={2.25} className="size-[12px] shrink-0 text-white sm:size-[13px]" aria-hidden="true" />
          {contactPhone ? <span>{contactPhone}</span> : <span>
            <a href="tel:+919916875501" className="hover:underline transition-colors font-bold">9916875501</a>,{' '}
            <a href="tel:+919844742665" className="hover:underline transition-colors font-bold">9844742665</a>
          </span>}
        </span>
        <span className="hidden font-normal text-white/80 lg:inline">|</span>
        <span className="inline-flex items-center gap-1.5 font-bold text-white">
          <MapPin size={13} strokeWidth={2.25} className="size-[12px] shrink-0 text-white sm:size-[13px]" aria-hidden="true" />
          Rajajinagar, Bengaluru
        </span>
        <span className="font-normal text-white/80 xl:hidden">|</span>
        <Link
          to="/work-with-us"
          className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-0.5 font-bold text-white underline-offset-2 transition-colors hover:bg-white/25 hover:underline xl:hidden"
        >
          <Briefcase size={12} strokeWidth={2.25} aria-hidden="true" />
          Work With Us
        </Link>
      </div>
      <nav aria-label="College links" className="hidden flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-bold text-white xl:flex">
        {mandatoryDisclosureItems.map(item => (
          <details key={item.key} className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 font-bold text-white hover:text-white/90 transition-colors [&::-webkit-details-marker]:hidden">
              {item.label}
              <ChevronDown size={13} strokeWidth={2.5} className="text-white group-open:rotate-180 transition-transform" aria-hidden="true" />
            </summary>
            <div className="absolute right-0 top-full z-[100] mt-1 w-64 rounded-md border border-neutral-200 bg-white p-1.5 text-neutral-800 shadow-xl">
              {item.dropdown?.map(link => (
                <Link key={link.href} to={link.href} onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')} className="block rounded px-3 py-1.5 text-xs font-semibold hover:bg-[#edf5ef] hover:text-[#177249]">
                  {link.label}
                </Link>
              ))}
            </div>
          </details>
        ))}
        {collegeLinks.map(({ href, label }) => (
          <Link
            key={href}
            to={href}
            className={
              href === '/work-with-us'
                ? 'inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-0.5 text-xs font-bold text-[#153b2a] shadow-2xs transition-colors hover:bg-[#edf5ef] hover:text-[#177249]'
                : 'font-bold text-white transition-colors hover:text-white/90'
            }
          >
            {href === '/work-with-us' && <Briefcase size={12} strokeWidth={2.4} aria-hidden="true" />}
            {label}
          </Link>
        ))}
      </nav>
    </div>
  </div>
);
