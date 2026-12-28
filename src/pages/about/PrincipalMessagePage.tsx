import { useState } from 'react';
import { ArrowRight, Languages, Quote, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AboutLayout } from '@/components/layout/AboutLayout';
import { principalCredentials, principalName } from '@/data/institute';

const kannadaParagraphs = [
  'ಶ್ರೀ ಜಗದ್ಗುರು ರೇಣುಕಾಚಾರ್ಯ ವಿದ್ಯಾಸಂಸ್ಥೆ 75 ವರ್ಷಗಳನ್ನು ಪೂರೈಸಿದ ವರ್ಷದಲ್ಲಿದೆ. ಇದರ ಅಂಗಸಂಸ್ಥೆಯಾದ ಎಸ್.ಜೆ.ಆರ್. ಮಹಿಳಾ ಕಾಲೇಜು ಸ್ಥಾಪನೆಗೊಂಡು ಈಗ 30 ವರ್ಷಗಳಿಗೆ ಕಾಲಿಟ್ಟಿದೆ. ಇಲ್ಲಿ ಪದವಿ ಪಡೆದ ಸಾವಿರಾರು ವಿದ್ಯಾರ್ಥಿನಿಯರು ಪ್ರಪಂಚದ ಮೂಲೆ ಮೂಲೆಗಳಲ್ಲಿ ಹಲವು ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಕಾರ್ಯ ನಿರ್ವಹಿಸುತ್ತಿರುವುದು ವಿದ್ಯಾಲಯಕ್ಕೆ ಹೆಮ್ಮೆಯ ಸಂಗತಿ. ಆ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿನಿಯರ ಸಂಘ “ಅನುಬಂಧ”ದೊಡನೆ ಕಾಲೇಜಿನ ಸಂಪರ್ಕದಲ್ಲಿ ಇದ್ದಾರೆ.',
  'ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಅಂತರರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದಲ್ಲಿ ಅನೇಕ ಬಹುಮಾನಗಳನ್ನು ಪ್ರತಿವರ್ಷ ಪಠ್ಯೇತರ ಚಟುವಟಿಕೆಗಳಲ್ಲಿ ಪಡೆಯುತ್ತಿರುವುದು, ರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದ ವಿಚಾರ ಸಂಕಿರಣಗಳಲ್ಲಿ ಭಾಗವಹಿಸುವುದು, ವಿಶ್ವವಿದ್ಯಾಲಯದ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಪ್ರತೀ ವರ್ಷ ಶೇ.90ಕ್ಕೂ ಹೆಚ್ಚು ಫಲಿತಾಂಶಗಳನ್ನು ಪಡೆದು ತೇರ್ಗಡೆ ಹೊಂದುವುದರ ಜೊತೆಗೆ ಹಲವು ವಿಷಯಗಳಲ್ಲಿ ಶೇ.100 ಅಂಕಗಳನ್ನು ಪಡೆದಿರುವ ನೂರಾರು ವಿದ್ಯಾರ್ಥಿನಿಯರು ಇದ್ದಾರೆ. ಈವರೆಗಿನ ಬೆಂಗಳೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಪರೀಕ್ಷೆಯಲ್ಲಿ ನಮ್ಮ ಕಾಲೇಜಿಗೆ ನಾಲ್ಕು ರಾಂಕ್‌ಗಳು ಮತ್ತು ಹಲವು ಚಿನ್ನದ ಪದಕಗಳನ್ನು ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಪಡೆದಿದ್ದಾರೆ.',
  'ಪ್ರತೀವರ್ಷ ಕ್ಯಾಂಪಸ್ ಆಯ್ಕೆಯಲ್ಲಿ ನೂರಕ್ಕೂ ಹೆಚ್ಚು ವಿದ್ಯಾರ್ಥಿನಿಯರು ಇನ್ಫೋಸಿಸ್, ವಿಪ್ರೋ, ಐಬಿಎಂ ಮತ್ತು ಅಕ್ಸೆಂಚರ್ ಮುಂತಾದ ಕಂಪನಿಗಳಿಗೆ ಆಯ್ಕೆಯಾಗುತ್ತಿರುತ್ತಾರೆ. ಸಾಂಸ್ಕೃತಿಕ ವೇದಿಕೆಯಿಂದ ವರ್ಷವಿಡೀ ವೈವಿಧ್ಯಮಯ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಹೆಣ್ಣು ಮಕ್ಕಳ ಪ್ರತಿಭೆಗೆ ಪ್ರೋತ್ಸಾಹ ನೀಡಲು ಆಯೋಜಿಸಲಾಗುತ್ತದೆ. ನೃತ್ಯ, ಗಾಯನ, ರಂಗೋಲಿ, ಕಂಸಾಳೆ, ವೀರಗಾಸೆ, ಮೆಹಂದಿ, ಮೇಕಪ್ ಮತ್ತು ಹೇರ್ ಸ್ಟೈಲ್ ಇತ್ಯಾದಿ ಸ್ಪರ್ಧೆಗಳಲ್ಲಿ ಅಂತರ ಕಾಲೇಜು ಮಟ್ಟದಲ್ಲಿ ಬಹುಮಾನ ವಿಜೇತರಾಗಿ ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಕಾಲೇಜಿಗೆ ಮೆರುಗು ನೀಡುತ್ತಾ ಬರುತ್ತಿದ್ದಾರೆ.',
  'ಕಲಾ, ವಾಣಿಜ್ಯ ಮತ್ತು ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ವಿಭಾಗ ಮತ್ತು ವಿಜ್ಞಾನ ವಿಭಾಗಗಳು ಆಯಾ ವಿಭಾಗಕ್ಕೆ ತಕ್ಕಂತೆ ಗೋಷ್ಠಿ ವಿಚಾರ ಸಂಕಿರಣಗಳನ್ನು ಕಾಲಕಾಲಕ್ಕೆ ಆಯೋಜಿಸಿ ವಿದ್ಯಾರ್ಥಿನಿಯರ ಮಾನಸಿಕ ಬೆಳವಣಿಗೆಗೆ ಬೇಕಾದ ಎಲ್ಲಾ ಆದ್ಯತೆಗಳನ್ನು ನೀಡುತ್ತಾ ಬರುತ್ತಿದ್ದಾರೆ. ನುರಿತ ಪ್ರತಿಭಾವಂತ ಹಿರಿಯ ಬೋಧಕ ವೃಂದ ನಮ್ಮ ವಿದ್ಯಾಲಯದ ಹಿರಿಮೆಗಳಲ್ಲಿ ಒಂದು.',
  'ವಿದ್ಯಾರ್ಥಿನಿಯರ ಸರ್ವತೋಮುಖ ಬೆಳವಣಿಗೆಗೆ ಬೇಕಾದ ವಿಶಾಲವಾದ ಸಭಾಂಗಣ, ವಾಚನಾಲಯ, ಗ್ರಂಥಾಲಯ, ಒಳ ಮತ್ತು ಹೊರಾಂಗಣ ಕ್ರೀಡಾ ಸೌಲಭ್ಯ, ಥ್ರೋಬಾಲ್, ವಾಲಿಬಾಲ್, ಖೋಖೋ ಕ್ರೀಡಾಂಗಣ, ಸುಸಜ್ಜಿತ ಪ್ರಯೋಗಾಲಯಗಳು – ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ, ಸಸ್ಯಶಾಸ್ತ್ರ, ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ, ಮನಃಶಾಸ್ತ್ರ, ಕಂಪ್ಯೂಟರ್ ವಿಜ್ಞಾನದ ಪ್ರಯೋಗಾಲಯಗಳು ಆಧುನಿಕ ರೀತಿಯಲ್ಲಿ ಸುಸಜ್ಜಿತಗೊಂಡಿರುತ್ತವೆ. ಇದರ ಜೊತೆಗೆ ಭಾಷಾ ವಿಭಾಗದಲ್ಲಿ ಆಂಗ್ಲ ಭಾಷಾ ಪ್ರಯೋಗಾಲಯ, ವಾಣಿಜ್ಯ ವಿಭಾಗದಲ್ಲಿ ವ್ಯವಹಾರಿಕ ಪ್ರಯೋಗಾಲಯ, ವಿಶಾಲವಾದ ಕೊಠಡಿಗಳು, ಸೂಕ್ತ ಸೌಕರ್ಯಗಳು ಇಲ್ಲಿನ ಹೆಗ್ಗಳಿಕೆಗಳಾಗಿವೆ.',
];

const englishTranslationParagraphs = [
  'Education is not merely the acquisition of knowledge; it is the awakening of purpose, confidence, and the courage to shape one’s own future. At SJR College for Women, we are deeply committed to nurturing young women into intellectually strong, socially responsible, and professionally competent individuals. Our institution provides a dynamic learning environment where academic rigor is complemented by creativity, critical thinking, and real-world exposure.',
  'We strive to empower our students to question, explore, innovate, and lead—preparing them not only for successful careers but also for meaningful lives. Consistent academic excellence, strong university results, and career placements with leading organizations reflect our focused and outcome-oriented approach to education.',
  'Beyond classrooms and laboratories, we believe true education lies in holistic development. Through cultural activities, sports, research initiatives, leadership programs, and community engagement, students are encouraged to discover their unique strengths and express their talents with confidence and integrity.',
  'Our well-equipped infrastructure and student-support systems ensure that every learner has the resources and guidance required to thrive. At the heart of our journey is a dedicated team of educators who mentor, inspire, and walk alongside students as they grow academically and personally.',
  'As Principal, it is my privilege to lead an institution that values discipline with compassion, excellence with ethics, and ambition with social consciousness. I invite every student to make the most of the opportunities offered here—to learn with curiosity, act with responsibility, and dream without limits. Together, let us continue to build a future defined by knowledge, character, and empowered womanhood.',
];

const leadershipLinks = [
  { label: 'Education Society', href: '/about/society' },
  { label: 'Governing Council', href: '/about/governing-council' },
  { label: "Chief Patron's Message", href: '/about/chief-patrons-message' },
  { label: "President's Message", href: '/about/presidents-message' },
  { label: "Secretary's Message", href: '/about/secretarys-message' },
];

const highlights = ['Academic Excellence', 'Women Empowerment', 'Holistic Development', 'Campus Placements'];

export default function PrincipalMessagePage() {
  const [language, setLanguage] = useState<'kn' | 'en'>('en');
  const activeParagraphs = language === 'kn' ? kannadaParagraphs : englishTranslationParagraphs;

  return (
    <AboutLayout pageTitle="Message from the Principal" breadcrumbPath="Principal's Message">
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
        <article className="grid items-start gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-10">
          {/* Portrait Card matching President's Message */}
          <figure className="about-animate-scale overflow-hidden rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-white shadow-lg lg:sticky lg:top-24">
            <div className="aspect-[4/5] overflow-hidden bg-[#f4f7f4]">
              <img
                src="/images/principal/dr-prema-siddaraju.jpg"
                alt={`${principalName}, Principal, SJR College for Women`}
                className="size-full object-cover object-top"
              />
            </div>
            <figcaption className="border-t border-[#e6efe8] bg-[#f8fbf8] px-5 py-4 text-center">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-[#177249]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#177249]">
                <Sparkles size={12} aria-hidden="true" />
                Principal
              </p>
              <h2 className="mt-2.5 text-lg font-bold leading-snug text-[#153b2a]">{principalName}</h2>
              <p className="mt-1 text-xs font-semibold text-[#177249]">{principalCredentials}</p>
              <p className="mt-0.5 text-xs font-medium text-[#52645a]">SJR College for Women, Rajajinagar</p>
            </figcaption>
          </figure>

          {/* Message Body Card matching President's Message */}
          <div className="relative overflow-hidden rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-white p-6 shadow-sm sm:p-9">
            <Quote
              size={64}
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-6 text-[#177249]/5"
            />

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="inline-block rounded-lg border-l-4 border-[#ff8c00] bg-[#fbf8f2] px-4 py-2 text-base font-bold text-[#153b2a] sm:text-lg">
                {language === 'kn'
                  ? 'ಶ್ರೀ ಜಗದ್ಗುರು ರೇಣುಕಾಚಾರ್ಯ ಮಹಿಳಾ ಕಾಲೇಜಿನ ಪ್ರಾಂಶುಪಾಲರ ಸಂದೇಶ,'
                  : 'Greetings from SJR College for Women, Rajajinagar,'}
              </p>

              <div
                className="inline-flex rounded-xl border border-[#d2dcd3] bg-[#f8fbf8] p-1 shadow-2xs"
                role="group"
                aria-label="Message language"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    language === 'en'
                      ? 'bg-[#177249] text-white shadow-xs'
                      : 'text-[#177249] hover:bg-[#eef4ef]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('kn')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    language === 'kn'
                      ? 'bg-[#177249] text-white shadow-xs'
                      : 'text-[#177249] hover:bg-[#eef4ef]'
                  }`}
                >
                  <Languages size={13} aria-hidden="true" />
                  ಕನ್ನಡ
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#384c40] sm:text-[17px]">
              {activeParagraphs.map((paragraph, idx) => (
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
              <p className="text-sm italic text-[#52645a]">
                {language === 'kn' ? 'ನಮ್ಮ ಕಾಲೇಜು ನಮ್ಮ ಹೆಮ್ಮೆ —' : 'Warm regards,'}
              </p>
              <p className="mt-1 text-xl font-bold text-[#153b2a]">{principalName}</p>
              <p className="mt-0.5 text-sm font-semibold text-[#177249]">
                Principal, SJR College for Women, Rajajinagar
              </p>
            </footer>
          </div>
        </article>

        {/* Cross-navigation to other Leadership Pages */}
        <nav aria-label="More from Leadership" className="about-animate-up rounded-2xl border border-[#d6e6dc] bg-[#f5f9f6] p-5 sm:p-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#177249]">
            Explore Society &amp; College Leadership
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {leadershipLinks.map(link => (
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
