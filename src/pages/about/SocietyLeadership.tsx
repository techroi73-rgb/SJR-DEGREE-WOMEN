import { ArrowRight, BookOpen, Crown, HeartHandshake, Landmark, Quote, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AboutLayout } from '@/components/layout/AboutLayout';
import publishedPatronPhoto from '@/assets/about/chief-patron-message.webp';
import publishedPresidentPhoto from '@/assets/about/president-message.webp';
import publishedSecretaryPhoto from '@/assets/about/secretary-message.webp';
import vicePresidentPhoto from '@/assets/about/office-rajendra-prasad.webp';
import secondVicePresidentPhoto from '@/assets/about/office-mahesh-hiremath.webp';
import treasurerPhoto from '@/assets/about/office-kotreshappa.webp';

const society = 'Sri Jagadguru Renukacharya Education Society';
const patron = {
  name: 'Poojya Sri Rambhapuri Jagadgurugalu',
  role: 'Permanent Chief Patron',
  photo: publishedPatronPhoto,
};
const president = { name: 'Sri S.R. Veerabhadraiah', role: 'President', photo: publishedPresidentPhoto };
const secretary = { name: 'Sri Prabhudev Kalmath', role: 'Secretary', photo: publishedSecretaryPhoto };

const officeBearers = [
  { ...president, focus: 'Strategic Vision & Institutional Growth' },
  { name: 'Sri S.V. Rajendra Prasad', role: 'Vice-President', photo: vicePresidentPhoto, focus: 'Academic Quality & Governance' },
  { name: 'Sri Mahesh M. Hiremath', role: 'Vice-President', photo: secondVicePresidentPhoto, focus: 'Student Welfare & Development' },
  { ...secretary, focus: 'Administration & Modern Innovation' },
  { name: 'Sri M. Kotreshappa', role: 'Treasurer', photo: treasurerPhoto, focus: 'Financial Stewardship & Accountability' },
];

const committeeMembers = [
  'Sri B. M. Jagadeeshwar Swamy',
  'Sri Prabhu Annigeri',
  'Sri Umesh Nagathan',
  'Sri U.M. Basavaraj',
  'Sri Kirandev Hiremath',
];

const leadershipLinks = [
  { label: "Chief Patron's Message", href: '/about/chief-patrons-message' },
  { label: "President's Message", href: '/about/presidents-message' },
  { label: "Secretary's Message", href: '/about/secretarys-message' },
  { label: "Principal's Message", href: '/about/principals-message' },
  { label: 'Office Bearers', href: '/about/office-bearers' },
  { label: 'EC Members', href: '/about/ec-members' },
];

const initialsOf = (name: string) =>
  name
    .replace(/^(Sri|Smt\.|Dr\.|Prof\.)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('');

type PublishedMessageProps = {
  title: string;
  breadcrumb: string;
  profile: typeof patron;
  profileDetails?: string[];
  greeting: string;
  paragraphs: string[];
  closing: string;
  highlights: string[];
  currentHref: string;
};

function PublishedMessage({
  title,
  breadcrumb,
  profile,
  profileDetails,
  greeting,
  paragraphs,
  closing,
  highlights,
  currentHref,
}: PublishedMessageProps) {
  return (
    <AboutLayout pageTitle={title} breadcrumbPath={breadcrumb}>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
        <article className="about-animate-up grid items-start gap-7 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-10">
          <figure className="about-card overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-md md:sticky md:top-[4.5rem]">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#177249] via-[#ff8c00] to-[#177249]" aria-hidden="true" />
            <div className="bg-gradient-to-b from-[#f5f9f6] to-white p-5">
              <img
                src={profile.photo}
                alt={profile.name}
                width={302}
                height={377}
                className="mx-auto aspect-[4/5] w-full max-w-[240px] rounded-xl border border-[#d6e6dc] object-cover object-top shadow-sm"
              />
            </div>
            <figcaption className="border-t border-[#e6efe8] bg-[#f8fbf8] px-5 py-4 text-center">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-[#177249]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#177249]">
                <Sparkles size={12} aria-hidden="true" />
                {profile.role}
              </p>
              <h2 className="mt-2.5 text-lg font-bold leading-snug text-[#153b2a]">{profile.name}</h2>
              <p className="mt-1 text-xs font-medium text-[#52645a]">{society}</p>
            </figcaption>
          </figure>

          <div className="relative overflow-hidden rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-white p-6 shadow-sm sm:p-9">
            <Quote
              size={64}
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-6 text-[#177249]/5"
            />
            <p className="inline-block rounded-lg border-l-4 border-[#ff8c00] bg-[#fbf8f2] px-4 py-2 text-base font-bold text-[#153b2a] sm:text-lg">
              {greeting}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#384c40] sm:text-[17px]">
              {paragraphs.map((paragraph, idx) => (
                <p key={paragraph} className={`about-animate-up about-stagger-${(idx % 6) + 1}`}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {highlights.map(item => (
                <span
                  key={item}
                  className="rounded-full border border-[#177249]/20 bg-[#edf5ef] px-3.5 py-1.5 text-xs font-semibold text-[#177249]"
                >
                  {item}
                </span>
              ))}
            </div>

            <footer className="mt-8 border-t border-[#e2ebe4] pt-5">
              <p className="text-sm italic text-[#52645a]">{closing}</p>
              <p className="mt-1 text-xl font-bold text-[#153b2a]">{profile.name}</p>
              <p className="mt-0.5 text-sm font-semibold text-[#177249]">{profile.role}, {society}</p>
              {profileDetails?.map(detail => (
                <p key={detail} className="mt-1 text-sm leading-relaxed text-[#52645a]">{detail}</p>
              ))}
            </footer>
          </div>
        </article>

        {/* Cross-navigation to other Leadership Pages */}
        <nav aria-label="More from Leadership" className="about-animate-up rounded-2xl border border-[#d6e6dc] bg-[#f5f9f6] p-5 sm:p-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#177249]">Explore Society &amp; College Leadership</p>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {leadershipLinks
              .filter(link => link.href !== currentHref)
              .map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="about-card flex h-full items-center justify-between gap-2 rounded-xl border border-[#d6e6dc] bg-white px-3.5 py-2.5 text-xs font-bold text-[#153b2a] hover:text-[#177249]"
                  >
                    <span className="truncate">{link.label}</span>
                    <ArrowRight size={14} className="shrink-0 text-[#ff8c00]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </AboutLayout>
  );
}

export const ChiefPatronMessage = () => (
  <PublishedMessage
    title="Message from the Chief Patron"
    breadcrumb="Chief Patron's Message"
    currentHref="/about/chief-patrons-message"
    profile={patron}
    profileDetails={[
      'Srimad Rambhapuri Veerasimhasanaadeeshwara',
      'Sri Sri Sri 1008 Jagadguru Prasanna Renuka Veera Someshwara Rajadeshikendra Shivacharya Mahaswamigalu',
      'Balehonnuru, Chikkamagaluru District – 577112',
    ]}
    greeting="Blessings and greetings,"
    paragraphs={[
      'I take deep spiritual joy in seeing Sri Jagadguru Renukacharya Education Society grow and continue its noble service to education, a mission it has carried forward since 1945.',
      'Guided by dharma and with the blessings of Sri Jagadguru Renukacharya, the Society has helped generations of young women and learners gain knowledge, practise discipline and develop their character. In doing so, it has sustained a timeless tradition of education grounded in values.',
      'Through SJR College for Women, Rajajinagar (established in 1990), this sacred mission empowers women to become intellectually vibrant, socially responsible, and spiritually grounded citizens.',
      'I am encouraged to see the Society honour its rich heritage while embracing contemporary learning approaches, digital resources, and skill-oriented education.',
      'May wisdom, compassion, and righteousness guide the students, faculty and management in all their endeavours.',
    ]}
    highlights={['Dharma & Values', 'Heritage Since 1945', "Women's Empowerment", 'Holistic Wisdom']}
    closing="With blessings,"
  />
);

export const PresidentsMessage = () => (
  <PublishedMessage
    title="Message from the President"
    breadcrumb="President's Message"
    currentHref="/about/presidents-message"
    profile={president}
    greeting="Greetings from Sri Jagadguru Renukacharya Education Society,"
    paragraphs={[
      'It is a privilege to share the inspiring journey of Sri Jagadguru Renukacharya Education Society. A clear vision, enduring values, and deep respect for tradition have sustained our educational mission for over eight decades.',
      'Since its modest beginnings in 1945, the Society has earned enduring trust across Bengaluru and extended its service to empower thousands of learners. The divine blessings of Sri Rambhapuri Peeta remain central to that growth.',
      'At SJR College for Women, Rajajinagar, we continue to invest in updated infrastructure, modern academic programmes—including our newly launched B.Com with Business Data Analytics (BDA)—and strong industry-oriented skill development.',
      'Our unwavering commitment is to provide high-quality, value-based education so that every young woman can realise her fullest potential and lead with confidence.',
    ]}
    highlights={['80+ Years of SJRES', 'Value-Based Education', 'Modern Programmes', 'Student Excellence']}
    closing="Warm regards,"
  />
);

export const SecretarysMessage = () => (
  <PublishedMessage
    title="Message from the Secretary"
    breadcrumb="Secretary's Message"
    currentHref="/about/secretarys-message"
    profile={secretary}
    greeting="Greetings from Sri Jagadguru Renukacharya Education Society,"
    paragraphs={[
      'I am proud to reflect on how far Sri Jagadguru Renukacharya Education Society has come since 1945 with a singular vision of making quality higher education accessible, affordable, and transformative.',
      'Across our institutions, and especially at SJR College for Women, Rajajinagar, we look ahead with purpose. By upgrading classrooms and laboratories, expanding library and digital resources, and embracing modern pedagogies, we ensure students receive education aligned with contemporary expectations.',
      'We remain dedicated to fostering academic rigour, ethical leadership, and innovation—supporting the all-round development of every learner who walks through our doors.',
    ]}
    highlights={['Academic Rigour', 'Upgraded Infrastructure', 'Innovation & Growth', 'All-Round Development']}
    closing="Warm regards,"
  />
);

const governancePillars = [
  { icon: BookOpen, title: 'Academic Stewardship', description: 'Guiding curriculum strength, quality benchmarks, and continuous NAAC accreditation readiness.' },
  { icon: ShieldCheck, title: 'Transparent Governance', description: 'Upholding ethical standards, accountability, and responsible institutional administration.' },
  { icon: HeartHandshake, title: 'Student Welfare', description: 'Championing scholarships, safe campuses, career readiness, and holistic empowerment.' },
];

export const OfficeBearers = () => (
  <AboutLayout pageTitle="Office Bearers" breadcrumbPath="Office Bearers">
    <div className="mx-auto max-w-[84rem] space-y-12 px-4 py-10 sm:px-6 sm:py-16">
      <section aria-labelledby="office-bearers-heading">
        <header className="about-animate-up mx-auto mb-10 max-w-3xl text-center">
          <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#177249]">{society}</p>
          <h2 id="office-bearers-heading" className="text-3xl font-bold text-[#153b2a] md:text-4xl">Our Office Bearers</h2>
          <p className="mt-3 text-base leading-relaxed text-[#52645a]">
            Dedicated leaders guiding SJR Education Society and SJR College for Women with integrity, vision, and commitment to academic excellence.
          </p>
        </header>

        <ul className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {officeBearers.map(({ name, role, photo, focus }, idx) => (
            <li
              key={name}
              className={`about-card about-animate-up about-stagger-${(idx % 5) + 1} group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-sm`}
            >
              <div className="overflow-hidden bg-neutral-100">
                <img
                  src={photo}
                  alt={name}
                  width={302}
                  height={377}
                  loading="lazy"
                  className="aspect-[3/4] h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="border-t-[3px] border-[#ff8c00] px-4 py-4 text-center">
                <span className="inline-block rounded-full bg-[#edf5ef] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#177249]">
                  {role}
                </span>
                <h3 className="mt-2 text-[15px] font-bold leading-snug text-[#153b2a]">{name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52645a]">{focus}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Governance Pillars" className="about-animate-up rounded-2xl border border-[#d6e6dc] bg-[#f5f9f6] p-6 sm:p-8">
        <div className="grid gap-5 md:grid-cols-3">
          {governancePillars.map(({ icon: Icon, title, description }) => (
            <div key={title} className="about-card flex items-start gap-4 rounded-xl border border-[#d6e6dc] bg-white p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#177249]/10 text-[#177249]">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#52645a]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  </AboutLayout>
);

export const ExecutiveCommittee = () => (
  <AboutLayout pageTitle="Executive Committee Members" breadcrumbPath="EC Members">
    <section aria-labelledby="ec-members-heading" className="mx-auto max-w-[78rem] space-y-10 px-4 py-10 sm:px-6 sm:py-16">
      <header className="about-animate-up mx-auto max-w-4xl text-center">
        <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#177249]">{society}</p>
        <h2 id="ec-members-heading" className="text-2xl font-bold leading-tight text-[#153b2a] sm:text-3xl md:text-4xl">
          Executive Committee Members <span className="text-[#177249]">2026–2029</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#52645a] sm:text-base">
          Stewarding policy, infrastructure, academic initiatives, and long-term institutional growth across SJR Education Society institutions.
        </p>
      </header>

      {/* Featured Permanent Chief Patron Hero Card */}
      <div className="about-animate-scale relative mx-auto max-w-4xl overflow-hidden rounded-2xl border-t-4 border-t-[#ff8c00] bg-gradient-to-br from-[#153b2a] via-[#177249] to-[#11422c] p-7 text-center text-white shadow-xl sm:p-10">
        <span className="mx-auto mb-4 grid size-16 place-items-center rounded-full border border-[#ff8c00]/40 bg-[#ff8c00]/15 text-[#ffb84d] shadow-md">
          <Crown size={32} aria-hidden="true" />
        </span>
        <p className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#ffcf80]">
          {patron.role}
        </p>
        <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{patron.name}</h3>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
          Srimad Rambhapuri Veerasimhasanaadeeshwara Sri Sri Sri 1008 Jagadguru Prasanna Renuka Dr. Veera Someshwara Rajadeshikendra Shivacharya Mahaswamigalu, Rambhapuri Peeta, Balehonnuru, Chikkamagaluru District – 577112
        </p>
      </div>

      {/* Office Bearers & EC Members Grid */}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ...officeBearers.map(b => ({ name: b.name, role: b.role, photo: b.photo })),
          ...committeeMembers.map(name => ({ name, role: 'Executive Committee Member', photo: undefined })),
        ].map(({ name, role, photo }, idx) => (
          <li
            key={name}
            className={`about-card about-animate-up about-stagger-${(idx % 6) + 1} flex items-center gap-4 rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-sm`}
          >
            {photo ? (
              <img
                src={photo}
                alt={name}
                className="size-16 shrink-0 rounded-full border-2 border-[#177249] object-cover object-top"
              />
            ) : (
              <div
                aria-hidden="true"
                className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-[#177249]/25 bg-gradient-to-br from-[#edf5ef] to-[#d9eade] text-lg font-bold text-[#177249]"
              >
                {initialsOf(name)}
              </div>
            )}
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-[#ff8c00]/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#b45309]">
                {role}
              </span>
              <h3 className="mt-1.5 text-base font-bold leading-snug text-[#153b2a]">{name}</h3>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-[#52645a]">
                <Landmark size={12} className="shrink-0 text-[#177249]" aria-hidden="true" />
                <span>SJRES, Bengaluru</span>
              </p>
            </div>
          </li>
        ))}
      </ul>

      {/* Governance Highlight Strip */}
      <div className="about-animate-up flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d6e6dc] bg-[#f5f9f6] p-5 sm:px-7">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-[#177249] text-white">
            <Users size={20} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-[#153b2a]">Committed to Educational Excellence</h3>
            <p className="text-xs text-[#52645a]">Term 2026–2029 · Sri Jagadguru Renukacharya Education Society</p>
          </div>
        </div>
        <Link
          to="/about/office-bearers"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#177249] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0f3d28]"
        >
          <span>View Office Bearers</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </section>
  </AboutLayout>
);
