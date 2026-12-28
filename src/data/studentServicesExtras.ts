import type { StudentServicesPageKey } from './navigation/studentServicesMenuData';

export type ServiceVariant = 'welfare' | 'clubs' | 'outreach' | 'governance';

export interface ServiceExtra {
  variant: ServiceVariant;
  badge: string;
  keyFacts: { value: string; label: string }[];
  gallery: { src: string; caption: string }[];
}

export const studentServicesExtras: Record<StudentServicesPageKey, ServiceExtra> = {
  support: {
    variant: 'welfare',
    badge: 'Student Counselling & Helpdesk',
    keyFacts: [
      { value: 'Mon–Fri', label: '8:30 AM – 3:30 PM' },
      { value: 'Saturday', label: '8:30 AM – 12:30 PM' },
      { value: '1-on-1', label: 'Faculty Mentoring' },
    ],
    gallery: [
      { src: '/images/gallery-drive/infra-1.webp', caption: 'Main Campus & Administrative Office' },
      { src: '/images/gallery-drive/infra-4.webp', caption: 'Library & Quiet Study Space' },
      { src: '/images/departments-drive/classroom-229.webp', caption: 'Academic Mentoring & Classes' },
    ],
  },
  clubs: {
    variant: 'clubs',
    badge: 'Student Engagement & Forums',
    keyFacts: [
      { value: '7+', label: 'Active Wings & Clubs' },
      { value: 'Samskruti', label: 'Cultural Showcase' },
      { value: 'Campus', label: 'Leadership Roles' },
    ],
    gallery: [
      { src: '/images/gallery-drive/events-2.webp', caption: 'Student Forum & Seminar Activities' },
      { src: '/images/gallery-drive/events-3.webp', caption: 'Skill & Creative Workshops' },
      { src: '/images/gallery-drive/sports-1.webp', caption: 'Campus Team & Sports Events' },
    ],
  },
  nss: {
    variant: 'outreach',
    badge: 'Community Service & Outreach',
    keyFacts: [
      { value: 'NSS', label: 'Community Wing' },
      { value: 'Outreach', label: 'Field & Campus Drives' },
      { value: 'Service', label: 'Civic Responsibility' },
    ],
    gallery: [
      { src: '/images/gallery/nss-1.jpg', caption: 'NSS Volunteer Outreach Programme' },
      { src: '/images/gallery/nss-2.jpg', caption: 'Community Service Initiative' },
      { src: '/images/gallery/blood-donation-1.jpg', caption: 'Health & Blood Donation Camp' },
    ],
  },
  ncc: {
    variant: 'outreach',
    badge: 'Discipline, Drill & Leadership',
    keyFacts: [
      { value: 'NCC', label: 'Cadet Wing' },
      { value: 'Drill', label: 'Team Coordination' },
      { value: 'Service', label: 'National Preparedness' },
    ],
    gallery: [
      { src: '/images/gallery/republic-day-1.jpg', caption: 'Republic Day Parade & Ceremonial Drill' },
      { src: '/images/gallery-drive/sports-2.webp', caption: 'Outdoor Ground Training' },
      { src: '/images/gallery-drive/events-1.webp', caption: 'Institutional Ceremonies' },
    ],
  },
  film: {
    variant: 'clubs',
    badge: 'Cinema, Media & Discussion',
    keyFacts: [
      { value: '800-Seat', label: 'Auditorium Screenings' },
      { value: 'AV', label: 'Projector & Sound' },
      { value: 'Forum', label: 'Critical Discussion' },
    ],
    gallery: [
      { src: '/images/submitted-infra/auditorium-1.webp', caption: '800-Seat Auditorium Screening Venue' },
      { src: '/images/submitted-infra/auditorium-2.webp', caption: 'Stage & Projection Hall' },
      { src: '/images/gallery-drive/events-3.webp', caption: 'Student Creative Workshops' },
    ],
  },
  health: {
    variant: 'welfare',
    badge: 'Health, Yoga & Well-Being',
    keyFacts: [
      { value: 'Campus', label: 'Health Centre' },
      { value: 'Yoga', label: 'Mindfulness & Fitness' },
      { value: 'YRC', label: 'Youth Red Cross' },
    ],
    gallery: [
      { src: '/images/gallery/yrc-1.jpg', caption: 'Youth Red Cross Health Awareness' },
      { src: '/images/gallery/blood-donation-2.jpg', caption: 'Campus Health Camp' },
      { src: '/images/gallery-drive/sports-3.webp', caption: 'Fitness & Wellness Facility' },
    ],
  },
  sports: {
    variant: 'outreach',
    badge: 'Indoor & Outdoor Athletics',
    keyFacts: [
      { value: '2025–26', label: 'Judo, Boxing & Yoga' },
      { value: 'Indoor', label: 'Gym, TT, Chess, Carrom' },
      { value: 'Outdoor', label: 'Throwball & Volleyball' },
    ],
    gallery: [
      { src: '/images/gallery-drive/sports-1.webp', caption: 'Throwball Match on Campus Ground' },
      { src: '/images/gallery-drive/sports-4.webp', caption: 'Gymnasium Fitness Training' },
      { src: '/images/submitted-infra/sports-2.webp', caption: 'Indoor Chess & Games Hall' },
    ],
  },
  literary: {
    variant: 'clubs',
    badge: 'Reading, Writing & Debate',
    keyFacts: [
      { value: '30,000+', label: 'Library Books' },
      { value: '12,000', label: 'Titles & Periodicals' },
      { value: 'Forums', label: 'English, Kannada & Hindi' },
    ],
    gallery: [
      { src: '/images/submitted-infra/library-2.webp', caption: 'Reading & Newspaper Discussion' },
      { src: '/images/departments-drive/kannada-showcase.webp', caption: 'Kannada Literary Heritage Display' },
      { src: '/images/submitted-infra/library-4.webp', caption: 'Central Library Reference Section' },
    ],
  },
  council: {
    variant: 'governance',
    badge: 'Student Representation',
    keyFacts: [
      { value: 'Elected', label: 'Student Representatives' },
      { value: 'Events', label: 'Orientation & Fest' },
      { value: 'Voice', label: 'Campus Coordination' },
    ],
    gallery: [
      { src: '/images/gallery/orientation-1.jpg', caption: 'Student Orientation Programme' },
      { src: '/images/gallery/culturals-1.jpg', caption: 'Samskruti Cultural Activities' },
      { src: '/images/gallery-drive/events-4.webp', caption: 'Student-Faculty Coordination' },
    ],
  },
  alumni: {
    variant: 'clubs',
    badge: '“Anubandha” Alumni Network',
    keyFacts: [
      { value: '1990', label: '35+ Years of Graduates' },
      { value: 'Network', label: 'Anubandha Association' },
      { value: 'Mentors', label: 'Career & Industry Talks' },
    ],
    gallery: [
      { src: '/images/submitted-infra/campus-alt1.webp', caption: 'SJR College for Women Campus' },
      { src: '/images/gallery-drive/events-1.webp', caption: 'Faculty & Institutional Community' },
      { src: '/images/submitted-infra/auditorium-3.webp', caption: 'Auditorium Reunion Venue' },
    ],
  },
  placement: {
    variant: 'governance',
    badge: 'Disha Placement Cell',
    keyFacts: [
      { value: 'Disha', label: 'Placement & Career Cell' },
      { value: 'KSDC', label: 'Soft Skills Training' },
      { value: 'IT & BFSI', label: 'Campus Recruitment' },
    ],
    gallery: [
      { src: '/images/gallery-drive/labs-1.webp', caption: 'Technical & Aptitude Lab Preparation' },
      { src: '/images/gallery-drive/events-2.webp', caption: 'Pre-Placement Orientation Session' },
      { src: '/images/departments-drive/commerce-480.webp', caption: 'Career Readiness & Group Prep' },
    ],
  },
  research: {
    variant: 'governance',
    badge: 'Undergraduate & PG Research',
    keyFacts: [
      { value: 'Ph.D.', label: 'Research Mentors' },
      { value: '11', label: 'Science & CS Labs' },
      { value: 'British', label: 'Council Library Access' },
    ],
    gallery: [
      { src: '/images/gallery-drive/labs-2.webp', caption: 'Chemistry Research & Analysis' },
      { src: '/images/gallery-drive/labs-4.webp', caption: 'Biotechnology Laboratory Study' },
      { src: '/images/gallery-drive/infra-2.webp', caption: 'Reference & Research Library' },
    ],
  },
  scst: {
    variant: 'welfare',
    badge: 'Equal Opportunity & Book Bank',
    keyFacts: [
      { value: 'SC/ST', label: 'Dedicated Book Bank' },
      { value: 'SSP', label: 'Scholarship Guidance' },
      { value: 'Cell', label: 'Dedicated Support' },
    ],
    gallery: [
      { src: '/images/submitted-infra/library-3.webp', caption: 'Library & SC/ST Book Bank Support' },
      { src: '/images/gallery-drive/infra-4.webp', caption: 'Reading Room & Study Access' },
      { src: '/images/gallery-drive/infra-1.webp', caption: 'Administrative Support Block' },
    ],
  },
  disciplinary: {
    variant: 'governance',
    badge: 'Fairness, Conduct & Respect',
    keyFacts: [
      { value: 'CCTV', label: 'Campus-Wide Security' },
      { value: 'Fair', label: 'Confidential Review' },
      { value: 'Code', label: 'Student Conduct' },
    ],
    gallery: [
      { src: '/images/submitted-infra/campus-alt1.webp', caption: 'Safe & Disciplined Campus Environment' },
      { src: '/images/departments-drive/classroom-229.webp', caption: 'Orderly Academic Classrooms' },
      { src: '/images/gallery-drive/events-4.webp', caption: 'Committee & Faculty Review' },
    ],
  },
  antiRagging: {
    variant: 'welfare',
    badge: 'Zero-Tolerance Safety Cell',
    keyFacts: [
      { value: 'Zero', label: 'Tolerance for Ragging' },
      { value: '24×7', label: 'National UGC Helpline' },
      { value: 'Safe', label: 'Confidential Reporting' },
    ],
    gallery: [
      { src: '/images/submitted-infra/campus-alt1.webp', caption: 'Secure Rajajinagar Campus' },
      { src: '/images/gallery/orientation-2.jpg', caption: 'Welcoming Freshers Orientation' },
      { src: '/images/gallery-drive/infra-3.webp', caption: 'Supportive Classroom Community' },
    ],
  },
};
