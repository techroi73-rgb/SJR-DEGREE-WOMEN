import { ArrowRight, ClipboardCheck, FileText, MessagesSquare, Quote, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlacementLayout } from '@/components/layout/PlacementLayout';
import { PlacementCards, placementAction, placementHeading } from './PlacementContent';

const team = ['Mira Hegde', 'Arun Desai', 'Isha Rao', 'Kiran Kulkarni', 'Nikhil Shetty'];
const preparation = [
  { icon: FileText, title: 'Present your experience', description: 'Write a résumé that shows what you contributed to projects, internships, and activities. Choose examples you can discuss in an interview.' },
  { icon: ClipboardCheck, title: 'Practise the selection stages', description: 'Prepare for aptitude and technical assessments, group discussions, and interviews. Use feedback to decide what to improve before the next round.' },
  { icon: MessagesSquare, title: 'Ask questions about the role', description: 'Read the employer’s requirements and ask about the work, learning opportunities, and selection timeline before you apply.' },
];

const DirectorMessage = () => (
  <PlacementLayout page="director" related={['vision', 'training', 'overview']}>
    <p className="about-animate-up rounded-r-xl border-l-4 border-[#ff8c00] bg-[#ff8c00]/10 px-4 py-3 text-sm leading-relaxed text-neutral-800">
      The names and profile images below are placeholders pending confirmation of the current director and team.
    </p>

    {/* 1. Director Profile & Message */}
    <section
      aria-labelledby="placement-director-message"
      className="about-animate-up grid items-stretch gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)]"
    >
      <div className="acad-card flex flex-col justify-between overflow-hidden rounded-3xl border border-[#d6e6dc] bg-gradient-to-b from-[#153b2a] to-[#177249] p-6 text-white shadow-md">
        <div>
          <div
            className="mb-5 grid aspect-[4/3] place-items-center rounded-2xl border border-white/15 bg-white/10 text-white"
            role="img"
            aria-label="Placeholder profile image"
          >
            <UserRound className="size-20 text-[#ffcf80]" strokeWidth={1.25} aria-hidden="true" />
          </div>
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ffcf80]">
            Sample profile
          </span>
          <h2 className="mt-3 text-2xl font-bold">Ananya Rao</h2>
          <p className="mt-1 text-sm text-green-100/90">Placement Director · DISHA Cell</p>
        </div>

        <blockquote className="mt-6 border-t border-white/15 pt-4 text-xs italic leading-relaxed text-green-50/90">
          “Placement preparation is most effective when it starts early — combining curiosity, practice, and honest feedback.”
        </blockquote>
      </div>

      <article className="acad-card relative rounded-3xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:p-9">
        <Quote className="pointer-events-none absolute right-6 top-6 size-12 text-[#177249]/10" aria-hidden="true" />
        <h2 id="placement-director-message" className={`border-l-4 border-[#ff8c00] pl-4 ${placementHeading}`}>
          Draft message to students
        </h2>
        <div className="mt-5 space-y-4 leading-relaxed text-[#43534a]">
          <p>
            A good career decision starts with understanding what you enjoy doing, what you already do well, and where you still need practice. Use assignments, projects, and internships to build examples that show how you approach a problem and work with other people.
          </p>
          <p>
            Placement preparation is most effective when it starts early. Use training and mock interviews to build confidence, then seek feedback and try again. An aptitude exercise can show where you need more practice. A conversation with a mentor can help you decide whether a role suits your interests and goals.
          </p>
          <p>
            When an employer shares an opportunity, read the role and eligibility details carefully. Ask what the work involves and what the selection stages expect of you. The Placement Cell can help you prepare for campus and off-campus opportunities and consider the next step that makes sense for you.
          </p>
        </div>
        <Link to="/contact" className={`${placementAction} mt-6`}>
          Contact the college about placements <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </article>
    </section>

    {/* 2. Before a Recruitment Drive */}
    <section aria-labelledby="director-preparation" className="reveal-on-scroll acad-reveal">
      <div className="mb-6">
        <div className="mb-2 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <h2 id="director-preparation" className={placementHeading}>Before a recruitment drive</h2>
      </div>
      <PlacementCards items={preparation} />
    </section>

    {/* 3. Training & Guidance in Action */}
    <section aria-labelledby="guidance-gallery" className="reveal-on-scroll acad-reveal grid gap-6 md:grid-cols-2">
      <figure className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src="/images/placements/bfsi-training.jpg"
            alt="Students attending BFSI career training workshop"
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <figcaption className="border-t-2 border-[#ff8c00] px-5 py-3.5 text-sm font-semibold text-[#153b2a]">
          BFSI Domain Training &amp; Career Mentorship
        </figcaption>
      </figure>
      <figure className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src="/images/placements/competitive-exam-workshop.jpg"
            alt="Students participating in competitive examination strategy workshop"
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <figcaption className="border-t-2 border-[#ff8c00] px-5 py-3.5 text-sm font-semibold text-[#153b2a]">
          Aptitude &amp; Competitive Examination Guidance
        </figcaption>
      </figure>
    </section>

    {/* 4. Placement Team */}
    <section aria-labelledby="placement-team" className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#f8fbf8] p-6 sm:p-8">
      <h2 id="placement-team" className={`${placementHeading} mb-5`}>Placement Team</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {team.map(name => (
          <li key={name} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-2xs">
            <div className="acad-icon mb-3 grid size-12 place-items-center rounded-full bg-[#edf5ef] text-[#177249]" role="img" aria-label="Placeholder profile image">
              <UserRound className="size-6" aria-hidden="true" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#9a4a00]">Sample profile</p>
            <h3 className="mt-1 font-bold text-[#153b2a]">{name}</h3>
            <p className="mt-0.5 text-xs text-[#52645a]">Co-coordinator</p>
          </li>
        ))}
      </ul>
    </section>
  </PlacementLayout>
);

export default DirectorMessage;
