import { useState } from 'react';
import { ArrowRight, Languages, Quote, ChevronDown, ChevronUp } from 'lucide-react';
import { principalCredentials, principalName } from '@/data/institute';

const kannadaParagraphs = [
  'ಶ್ರೀ ಜಗದ್ಗುರು ರೇಣುಕಾಚಾರ್ಯ ವಿದ್ಯಾಸಂಸ್ಥೆ 75 ವರ್ಷಗಳನ್ನು ಪೂರೈಸಿದ ವರ್ಷದಲ್ಲಿದೆ. ಇದರ ಅಂಗಸಂಸ್ಥೆಯಾದ ಎಸ್.ಜೆ.ಆರ್. ಮಹಿಳಾ ಕಾಲೇಜು ಸ್ಥಾಪನೆಗೊಂಡು ಈಗ 30 ವರ್ಷಗಳಿಗೆ ಕಾಲಿಟ್ಟಿದೆ. ಇಲ್ಲಿ ಪದವಿ ಪಡೆದ ಸಾವಿರಾರು ವಿದ್ಯಾರ್ಥಿನಿಯರು ಪ್ರಪಂಚದ ಮೂಲೆ ಮೂಲೆಗಳಲ್ಲಿ ಹಲವು ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಕಾರ್ಯ ನಿರ್ವಹಿಸುತ್ತಿರುವುದು ವಿದ್ಯಾಲಯಕ್ಕೆ ಹೆಮ್ಮೆಯ ಸಂಗತಿ. ಆ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿನಿಯರ ಸಂಘ “ಅನುಬಂಧ”ದೊಡನೆ ಕಾಲೇಜಿನ ಸಂಪರ್ಕದಲ್ಲಿ ಇದ್ದಾರೆ.',
  'ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಅಂತರರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದಲ್ಲಿ ಅನೇಕ ಬಹುಮಾನಗಳನ್ನು ಪ್ರತಿವರ್ಷ ಪಠ್ಯೇತರ ಚಟುವಟಿಕೆಗಳಲ್ಲಿ ಪಡೆಯುತ್ತಿರುವುದು, ರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದ ವಿಚಾರ ಸಂಕಿರಣಗಳಲ್ಲಿ ಭಾಗವಹಿಸುವುದು, ವಿಶ್ವವಿದ್ಯಾಲಯದ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಪ್ರತೀ ವರ್ಷ ಶೇ.90ಕ್ಕೂ ಹೆಚ್ಚು ಫಲಿತಾಂಶಗಳನ್ನು ಪಡೆದು ತೇರ್ಗಡೆ ಹೊಂದುವುದರ ಜೊತೆಗೆ ಹಲವು ವಿಷಯಗಳಲ್ಲಿ ಶೇ.100 ಅಂಕಗಳನ್ನು ಪಡೆದಿರುವ ನೂರಾರು ವಿದ್ಯಾರ್ಥಿನಿಯರು ಇದ್ದಾರೆ. ಈವರೆಗಿನ ಬೆಂಗಳೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಪರೀಕ್ಷೆಯಲ್ಲಿ ನಮ್ಮ ಕಾಲೇಜಿಗೆ ನಾಲ್ಕು ರಾಂಕ್‌ಗಳು ಮತ್ತು ಹಲವು ಚಿನ್ನದ ಪದಕಗಳನ್ನು ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಪಡೆದಿದ್ದಾರೆ.',
  'ಪ್ರತೀವರ್ಷ ಕ್ಯಾಂಪಸ್ ಆಯ್ಕೆಯಲ್ಲಿ ನೂರಕ್ಕೂ ಹೆಚ್ಚು ವಿದ್ಯಾರ್ಥಿನಿಯರು ಇನ್ಫೋಸಿಸ್, ವಿಪ್ರೋ, ಐಬಿಎಂ ಮತ್ತು ಅಕ್ಸೆಂಚರ್ ಮುಂತಾದ ಕಂಪನಿಗಳಿಗೆ ಆಯ್ಕೆಯಾಗುತ್ತಿರುತ್ತಾರೆ. ಸಾಂಸ್ಕೃತಿಕ ವೇದಿಕೆಯಿಂದ ವರ್ಷವಿಡೀ ವೈವಿಧ್ಯಮಯ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಹೆಣ್ಣು ಮಕ್ಕಳ ಪ್ರತಿಭೆಗೆ ಪ್ರೋತ್ಸಾಹ ನೀಡಲು ಆಯೋಜಿಸಲಾಗುತ್ತದೆ. ನೃತ್ಯ, ಗಾಯನ, ರಂಗೋಲಿ, ಕಂಸಾಳೆ, ವೀರಗಾಸೆ, ಮೆಹಂದಿ, ಮೇಕಪ್ ಮತ್ತು ಹೇರ್ ಸ್ಟೈಲ್ ಇತ್ಯಾದಿ ಸ್ಪರ್ಧೆಗಳಲ್ಲಿ ಅಂತರ ಕಾಲೇಜು ಮಟ್ಟದಲ್ಲಿ ಬಹುಮಾನ ವಿಜೇತರಾಗಿ ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಕಾಲೇಜಿಗೆ ಮೆರುಗು ನೀಡುತ್ತಾ ಬರುತ್ತಿದ್ದಾರೆ.',
  'ಕಲಾ, ವಾಣಿಜ್ಯ ಮತ್ತು ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ವಿಭಾಗ ಮತ್ತು ವಿಜ್ಞಾನ ವಿಭಾಗಗಳು ಆಯಾ ವಿಭಾಗಕ್ಕೆ ತಕ್ಕಂತೆ ಗೋಷ್ಠಿ ವಿಚಾರ ಸಂಕಿರಣಗಳನ್ನು ಕಾಲಕಾಲಕ್ಕೆ ಆಯೋಜಿಸಿ ವಿದ್ಯಾರ್ಥಿನಿಯರ ಮಾನಸಿಕ ಬೆಳವಣಿಗೆಗೆ ಬೇಕಾದ ಎಲ್ಲಾ ಆದ್ಯತೆಗಳನ್ನು ನೀಡುತ್ತಾ ಬರುತ್ತಿದ್ದಾರೆ. ನುರಿತ ಪ್ರತಿಭಾವಂತ ಹಿರಿಯ ಬೋಧಕ ವೃಂದ ನಮ್ಮ ವಿದ್ಯಾಲಯದ ಹಿರಿಮೆಗಳಲ್ಲಿ ಒಂದು.',
  'ವಿದ್ಯಾರ್ಥಿನಿಯರ ಸರ್ವತೋಮುಖ ಬೆಳವಣಿಗೆಗೆ ಬೇಕಾದ ವಿಶಾಲವಾದ ಸಭಾಂಗಣ, ವಾಚನಾಲಯ, ಗ್ರಂಥಾಲಯ, ಒಳ ಮತ್ತು ಹೊರಾಂಗಣ ಕ್ರೀಡಾ ಸೌಲಭ್ಯ, ಥ್ರೋಬಾಲ್, ವಾಲಿಬಾಲ್, ಖೋಖೋ ಕ್ರೀಡಾಂಗಣ, ಸುಸಜ್ಜಿತ ಪ್ರಯೋಗಾಲಯಗಳು – ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ, ಸಸ್ಯಶಾಸ್ತ್ರ, ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ, ಮನಃಶಾಸ್ತ್ರ, ಕಂಪ್ಯೂಟರ್ ವಿಜ್ಞಾನದ ಪ್ರಯೋಗಾಲಯಗಳು ಆಧುನಿಕ ರೀತಿಯಲ್ಲಿ ಸುಸಜ್ಜಿತಗೊಂಡಿರುತ್ತವೆ. ಇದರ ಜೊತೆಗೆ ಭಾಷಾ ವಿಭಾಗದಲ್ಲಿ ಆಂಗ್ಲ ಭಾಷಾ ಪ್ರಯೋಗಾಲಯ, ವಾಣಿಜ್ಯ ವಿಭಾಗದಲ್ಲಿ ವ್ಯವಹಾರಿಕ ಪ್ರಯೋಗಾಲಯ, ವಿಶಾಲವಾದ ಕೊಠಡಿಗಳು, ಸೂಕ್ತ ಸೌಕರ್ಯಗಳು ಇಲ್ಲಿನ ಹೆಗ್ಗಳಿಕೆಗಳಾಗಿವೆ.',
];

const kannadaSignoff = 'ನಮ್ಮ ಕಾಲೇಜು ನಮ್ಮ ಹೆಮ್ಮೆ — ಡಾ. ಪ್ರೇಮ ಸಿದ್ಧರಾಜು, ಪ್ರಾಂಶುಪಾಲರು.';

const englishTranslationParagraphs = [
  'Education is not merely the acquisition of knowledge; it is the awakening of purpose, confidence, and the courage to shape one’s own future. At SJR College for Women, we are deeply committed to nurturing young women into intellectually strong, socially responsible, and professionally competent individuals. Our institution provides a dynamic learning environment where academic rigor is complemented by creativity, critical thinking, and real-world exposure.',
  'We strive to empower our students to question, explore, innovate, and lead—preparing them not only for successful careers but also for meaningful lives. Consistent academic excellence, strong university results, and career placements with leading organizations reflect our focused and outcome-oriented approach to education.',
  'Beyond classrooms and laboratories, we believe true education lies in holistic development. Through cultural activities, sports, research initiatives, leadership programs, and community engagement, students are encouraged to discover their unique strengths and express their talents with confidence and integrity.',
  'Our well-equipped infrastructure and student-support systems ensure that every learner has the resources and guidance required to thrive. At the heart of our journey is a dedicated team of educators who mentor, inspire, and walk alongside students as they grow academically and personally.',
  'As Principal, it is my privilege to lead an institution that values discipline with compassion, excellence with ethics, and ambition with social consciousness. I invite every student to make the most of the opportunities offered here—to learn with curiosity, act with responsibility, and dream without limits. Together, let us continue to build a future defined by knowledge, character, and empowered womanhood.',
];

export const PrincipalMessage = ({ fullMessage = false }: { fullMessage?: boolean }) => {
  const [language, setLanguage] = useState<'kn' | 'en'>('kn');
  const [expanded, setExpanded] = useState(fullMessage);

  const activeParagraphs = language === 'kn' ? kannadaParagraphs : englishTranslationParagraphs;
  const visibleParagraphs = expanded ? activeParagraphs : activeParagraphs.slice(0, 2);

  return (
    <section
      aria-labelledby="leadership-title"
      className="border-b border-[#dde5de] bg-[#fbf9f4] px-5 py-12 text-[#177249] sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1284px]">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="leadership-title" className="home-section-title font-sans text-3xl font-bold tracking-tight text-[#177249] sm:text-4xl">
              {fullMessage ? 'From the Principal’s Desk' : 'Principal’s Message'}
            </h2>
          </div>

          <div
            className="inline-flex rounded-xl border border-[#d2dcd3] bg-white p-1 shadow-2xs"
            role="group"
            aria-label="Message language"
          >
            <button
              type="button"
              onClick={() => setLanguage('kn')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                language === 'kn'
                  ? 'bg-[#177249] text-white shadow-xs ring-1 ring-[#c28422]'
                  : 'text-[#177249] hover:bg-[#eef4ef]'
              }`}
            >
              <Languages size={13} aria-hidden="true" />
              ಕನ್ನಡ (Original)
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                language === 'en'
                  ? 'bg-[#177249] text-white shadow-xs ring-1 ring-[#c28422]'
                  : 'text-[#177249] hover:bg-[#eef4ef]'
              }`}
            >
              English Translation
            </button>
          </div>
        </div>

        {/* Executive Portrait & Address Dossier */}
        <article className="about-animate-up luxury-glass-card overflow-hidden rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] shadow-xl md:grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-cols-[400px_minmax(0,1fr)]">
          {/* Big HD Square Portrait Column */}
          <figure className="relative aspect-square w-full overflow-hidden bg-[#0a2316] md:aspect-auto md:h-full">
            <img
              src="/images/principal/dr-prema-siddaraju.jpg"
              alt="Dr. Prema Siddaraju, Principal, SJR College for Women"
              width={853}
              height={853}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            {/* Top Insignia Badge */}
            <div className="absolute left-4 top-4 z-10 rounded-full border border-black/30 bg-black/60 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#dfa03e] backdrop-blur-md">
              Principal’s Desk
            </div>

            {/* Bottom Credentials Scrim */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-6 text-white">
              <p className="font-sans text-2xl font-bold leading-tight text-white">{principalName}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#dfa03e]">{principalCredentials}</p>
              <p className="mt-0.5 text-xs text-white/75">Principal, SJR College for Women</p>
            </div>
          </figure>

          {/* Reading Column */}
          <div className="p-7 sm:p-9 lg:p-11">
            <div className="border-b border-[#e5ece6] pb-4">
              <h3 className="font-sans text-2xl font-bold leading-tight text-[#177249]">
                {principalName}
              </h3>
            </div>

            {/* Inspiring Pull-Quote */}
            <div className="my-5 rounded-xl border-l-4 border-[#c28422] bg-[#fbf8f2] p-4 text-sm font-semibold text-[#384c40] shadow-2xs">
              <Quote className="inline-block mr-1.5 size-4 text-[#c28422]" aria-hidden="true" />
              {language === 'kn' ? '“ನಮ್ಮ ಕಾಲೇಜು ನಮ್ಮ ಹೆಮ್ಮೆ” — ಡಾ. ಪ್ರೇಮ ಸಿದ್ಧರಾಜು' : '“Our College, Our Pride” — Dr. Prema Siddaraju'}
            </div>

            {/* Address Paragraphs */}
            <div className="space-y-4 text-xs leading-relaxed text-[#384c40] sm:text-sm">
              {visibleParagraphs.map((paragraph, index) => (
                <p key={index} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Highlight Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {['35+ Years Legacy', 'Holistic Development', 'Strong Placement Record', 'Value-Based Education'].map(tag => (
                <span key={tag} className="rounded-full border border-[#177249]/20 bg-[#edf5ef] px-3 py-1 text-xs font-semibold text-[#177249]">
                  {tag}
                </span>
              ))}
            </div>

            {/* Expand / Collapse Button */}
            {!fullMessage && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5ece6] pt-5">
                <button
                  type="button"
                  onClick={() => setExpanded(!expanded)}
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#ff8c00] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#e67e00]"
                >
                  <span>{expanded ? 'Show Brief Message' : 'Read Complete Address (5 Paragraphs)'}</span>
                  {expanded ? (
                    <ChevronUp size={15} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={15} className="text-white transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                  )}
                </button>

                <p className="text-xs text-[#73847a]">
                  {language === 'kn' ? kannadaSignoff : 'Our College, Our Pride — Dr. Prema Siddaraju, Principal.'}
                </p>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
};
