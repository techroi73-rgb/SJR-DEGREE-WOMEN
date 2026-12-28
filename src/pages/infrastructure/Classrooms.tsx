import { Accessibility, BookOpen, CheckCircle2, ClipboardList, FileText, Layers, Lightbulb, Monitor, Presentation, ScreenShare, Users, Wifi, Wind } from 'lucide-react';
import { InfrastructureLayout } from '@/components/layout/InfrastructureLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { FacilityCards, FacilityIntro, FacilitySection } from './FacilityContent';

const features = [
  { icon: Monitor, title: 'ICT-Enabled Classrooms', description: 'Faculty use digital teaching materials alongside board work and discussion.' },
  { icon: Presentation, title: 'Audio-Visual Teaching', description: 'LCD projectors support presentations, diagrams, and video in class.' },
  { icon: Users, title: 'Classroom Seating', description: 'Bench seating gives students a place to take notes and work together.' },
  { icon: Wifi, title: 'Wi-Fi Connectivity', description: 'Campus connectivity supports access to course resources and digital references.' },
  { icon: ScreenShare, title: 'Interactive Teaching', description: 'Presentations and examples give students a starting point for questions and discussion.' },
  { icon: BookOpen, title: 'Boards and Digital Materials', description: 'Green boards support step-by-step explanation, while shared notes and assignments give students material to revisit.' },
  { icon: Wind, title: 'Ventilation & Lighting', description: 'Windows bring daylight into teaching rooms.' },
  { icon: Lightbulb, title: 'Student-Friendly Layout', description: 'Seating faces the teaching area so students can follow board work and presentations.' },
];

const classroomGallery = [
  { src: '/images/submitted-infra/classroom-1.webp', caption: 'Interactive lecture with projector & board' },
  { src: '/images/submitted-infra/classroom-2.webp', caption: 'Spacious ventilated lecture hall' },
  { src: '/images/departments-drive/classroom-229.webp', caption: 'Engaged student classroom session' },
];

const Classrooms = () => {
  useScrollReveal();

  return (
    <InfrastructureLayout pageTitle="Classrooms" showRelated={false}>
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <FacilityIntro
          eyebrow="Academic Learning Spaces"
          title="Technology-Enhanced Learning Spaces"
          photo="/images/submitted-infra/classroom-3.webp"
          alt="Faculty member teaching students in a college classroom"
          highlights={[
            '22 well-ventilated lecture rooms',
            'LCD projection & green boards',
            'Campus Wi-Fi for digital resources',
            'Supports lectures & group discussions',
          ]}
        >
          <p>
            Classrooms pair familiar board-based teaching with LCD projection and digital resources. Faculty can work
            through problems, share multimedia material, and lead discussions within the same lesson.
          </p>
        </FacilityIntro>

        {/* 3-Photo Classroom Showcase */}
        <section className="reveal-on-scroll acad-reveal">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Teaching Environments</p>
            <h2 className="text-2xl font-bold text-[#153b2a] sm:text-3xl">Inside Our Lecture Rooms</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {classroomGallery.map(({ src, caption }) => (
              <figure key={src} className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-xs">
                <div className="aspect-[16/10] overflow-hidden">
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

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Classroom Features">
            <FacilityCards items={features} columns="sm:grid-cols-2 lg:grid-cols-4" />
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Teaching &amp; Learning Support">
            <FacilityCards
              items={[
                {
                  icon: ClipboardList,
                  title: 'Structured Academic Delivery',
                  description:
                    'Each classroom supports scheduled theory lectures, problem-solving walkthroughs, and department-wise mentoring.',
                },
                {
                  icon: FileText,
                  title: 'Shared Notes & Question Banks',
                  description:
                    'Faculty supplement classroom instruction with printed handouts, digital notes, assignments, and university question banks.',
                },
                {
                  icon: Layers,
                  title: 'Seminars & Group Activities',
                  description:
                    'Flexible classroom interaction encourages student presentations, peer discussions, and collaborative project reviews.',
                },
              ]}
            />
          </FacilitySection>
        </div>

        <section className="reveal-on-scroll acad-reveal rounded-3xl border border-[#d6e6dc] bg-[#eff6f1] p-6 sm:p-9">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ff8c00]">Classroom Pedagogy</p>
            <h2 className="mt-1 text-2xl font-bold text-[#153b2a]">How ICT &amp; Board Teaching Work Together</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Concept Explanation', detail: 'Faculty introduce core concepts and derivations step-by-step on green boards.' },
              { step: '02', title: 'Visual Projection', detail: 'LCD projectors display diagrams, slides, case studies, and multimedia examples.' },
              { step: '03', title: 'Shared Study Material', detail: 'Notes, assignments, and question banks are shared for structured revision.' },
              { step: '04', title: 'Interactive Discussion', detail: 'Students ask questions, present topics, and collaborate in small groups.' },
            ].map(({ step, title, detail }) => (
              <div key={step} className="acad-card rounded-2xl border border-[#d6e6dc] bg-white p-5 shadow-2xs">
                <span className="inline-flex rounded-full bg-[#ff8c00]/15 px-2.5 py-1 text-xs font-bold text-[#b85d00]">
                  Stage {step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#153b2a]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="reveal-on-scroll acad-reveal grid gap-6 rounded-3xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:grid-cols-2 sm:p-9">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf5ef] text-[#177249]">
              <Wind className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#153b2a]">Daylight, Ventilation &amp; Seating Comfort</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">
                Large windows provide natural light and airflow across lecture rooms, while clear sightlines ensure every
                student can follow board work and projected slides comfortably.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#ff8c00]/15 text-[#177249]">
              <Accessibility className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#153b2a]">Campus Connectivity &amp; Accessibility</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#43534a]">
                Lifts connect floors across the academic block, and campus Wi-Fi helps faculty and students access digital
                references during classroom sessions.
              </p>
            </div>
          </div>
        </section>

        <section className="reveal-on-scroll acad-reveal grid gap-5 rounded-3xl border-b-4 border-b-[#ff8c00] bg-gradient-to-r from-[#153b2a] via-[#177249] to-[#11422c] p-6 text-white shadow-lg sm:grid-cols-[auto_1fr] sm:items-center sm:p-10">
          <div className="sm:border-r sm:border-white/25 sm:pr-10">
            <p className="text-5xl font-extrabold tabular-nums text-[#ffcf80]">22</p>
            <p className="mt-1 text-sm font-semibold">Lecture rooms reported</p>
          </div>
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">Room for Different Ways to Learn</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-green-50/90 sm:text-base">
              The spaces support lectures, group discussions, and multimedia presentations. Faculty also share notes,
              assignments, and question banks for review after class.
            </p>
          </div>
        </section>
      </div>
    </InfrastructureLayout>
  );
};

export default Classrooms;
