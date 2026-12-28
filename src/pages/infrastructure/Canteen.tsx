import { CheckCircle2, Clock3, Coffee, CookingPot, HeartHandshake, Salad, Sandwich, ShieldCheck, Soup, Sparkles, Utensils } from 'lucide-react';
import { InfrastructureLayout } from '@/components/layout/InfrastructureLayout';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import canteen from '@/assets/canteen-dining.jpg';
import meal from '@/assets/canteen-service.jpg';
import { FacilityCards, FacilityIntro, FacilitySection } from './FacilityContent';

const menu = [
  { icon: Coffee, title: 'Breakfast', description: 'Idli with sambar, dosa, upma, poha, tea, and coffee.' },
  { icon: Soup, title: 'Lunch', description: 'South Indian meals, North Indian thalis, and rice dishes.' },
  { icon: Sandwich, title: 'Snacks', description: 'Samosas, sandwiches, juice, chocolates, and chips.' },
];

const hours = [
  { label: 'Weekdays (Mon–Fri)', time: '8:30 am to 3:30 pm' },
  { label: 'Saturday', time: '8:30 am to 12:30 pm' },
];

const Canteen = () => {
  useScrollReveal();

  return (
    <InfrastructureLayout pageTitle="Canteen">
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <FacilityIntro
          eyebrow="Campus Dining & Refreshments"
          title="Campus Dining"
          photo={canteen}
          alt="SJR College for Women canteen dining area"
          highlights={[
            '20-member naturally lit dining hall',
            'Fresh vegetarian breakfast, lunch & snacks',
            'Catering support for college events',
            'Mon–Fri 8:30 am–3:30 pm · Sat 8:30 am–12:30 pm',
          ]}
        >
          <p>
            The canteen gives students and staff a place to eat between classes. SJR College for Women provides a
            ventilated dining space with comfortable seating and a menu of vegetarian meals, snacks, and refreshments.
          </p>
        </FacilityIntro>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Dining Facilities">
            <FacilityCards
              items={[
                { icon: Utensils, title: 'Dining Hall', description: 'The canteen can hold a capacity of 20 members with natural light.' },
                { icon: Salad, title: 'Meal Options', description: 'Vegetarian options are available, with provisions for special dietary requirements.' },
                { icon: CookingPot, title: 'Catering', description: 'Canteen does catering for special events.' },
              ]}
            />
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Menu Highlights">
            <div className="grid gap-6 lg:grid-cols-2">
              <FacilityCards items={menu} columns="grid-cols-1" />
              <figure className="acad-card group overflow-hidden rounded-2xl border border-[#d6e6dc] bg-white shadow-sm">
                <img
                  src={meal}
                  alt="Meal service at SJR College for Women canteen"
                  loading="lazy"
                  className="h-full min-h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </figure>
            </div>
          </FacilitySection>
        </div>

        <div className="reveal-on-scroll acad-reveal">
          <FacilitySection title="Hygiene, Quality &amp; Student Convenience">
            <FacilityCards
              items={[
                {
                  icon: ShieldCheck,
                  title: 'Clean & Hygienic Dining Space',
                  description:
                    'Well-ventilated seating with regular cleaning keeps the dining area comfortable for students and faculty.',
                },
                {
                  icon: Sparkles,
                  title: 'Freshly Prepared Vegetarian Food',
                  description:
                    'Breakfast items, midday meals, and evening snacks are prepared fresh to suit everyday student schedules.',
                },
                {
                  icon: HeartHandshake,
                  title: 'Support for Campus Programmes',
                  description:
                    'Alongside daily service, the canteen provides refreshment catering for college seminars, meetings, and events.',
                },
              ]}
            />
          </FacilitySection>
        </div>

        <section className="reveal-on-scroll acad-reveal grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-3xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#eff6f1] p-6 sm:p-9">
            <div className="flex items-center gap-2.5 text-[#177249]">
              <Clock3 size={22} aria-hidden="true" />
              <h2 className="text-2xl font-bold text-[#153b2a]">Published Service Hours</h2>
            </div>
            <p className="mt-2 text-sm text-[#43534a]">Schedule listed by SJR College for Women.</p>
            <dl className="mt-5 divide-y divide-[#d6e6dc] rounded-2xl border border-[#d6e6dc] bg-white px-5">
              {hours.map(({ label, time }) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3.5 text-sm">
                  <dt className="font-bold text-[#153b2a]">{label}</dt>
                  <dd className="font-medium text-[#177249]">{time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm font-medium text-[#43534a]">Closed on Sundays and public holidays.</p>
          </div>

          <div className="rounded-3xl border border-[#d6e6dc] bg-white p-6 shadow-xs sm:p-9">
            <h2 className="text-xl font-bold text-[#153b2a]">Dining Hall Etiquette</h2>
            <p className="mt-1.5 text-sm text-[#43534a]">Shared practices that keep the canteen welcoming for everyone:</p>
            <ul className="mt-4 space-y-3">
              {[
                'Use designated waste bins to keep tables and walkways clean.',
                'Share seating considerately during peak lunch and break hours.',
                'Follow queue discipline at the service counter between classes.',
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-sm text-[#43534a]">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </InfrastructureLayout>
  );
};

export default Canteen;
