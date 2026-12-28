export interface EventItem {
  id: string;
  title: string;
  dateLabel: string;
  time: string;
  venue: string;
  category: string;
  image: string;
  alt: string;
  gallery?: string[];
  summary: string;
  details: string;
  highlights: string[];
}

export interface NewsStory {
  id: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  venue: string;
  image: string;
  alt: string;
  gallery?: string[];
  summary: string;
  details: string[];
}

export const eventsList: EventItem[] = [
  {
    id: 'student-arts-showcase',
    title: 'Student Arts & Cultural Showcase',
    dateLabel: '20th Jan 2027',
    time: '2:00 PM',
    venue: 'College Auditorium',
    category: 'Arts & Culture',
    image: '/images/submitted-infra/auditorium-1.webp',
    alt: 'College Auditorium stage for Student Arts & Cultural Showcase',
    gallery: [
      '/images/submitted-infra/auditorium-1.webp',
      '/images/submitted-infra/auditorium-2.webp',
      '/images/gallery-drive/events-1.webp',
      '/images/gallery-drive/events-3.webp',
    ],
    summary: 'A programme of music, theatre, dance, and spoken word performances by students across departments.',
    details:
      'A shared stage for performances in classical and contemporary music, theatre, dance, and spoken word. Includes an interval for students and faculty to interact with the performers.',
    highlights: [
      'Solo and group classical, folk, and contemporary music & dance performances',
      'Student-scripted short theatre skits and literary spoken-word presentations',
      'Stage coordination, lighting, and sound managed with student cultural volunteers',
    ],
  },
  {
    id: 'business-case-workshop',
    title: 'Business Case & Commerce Workshop',
    dateLabel: '05th Feb 2027',
    time: '10:30 AM',
    venue: 'Seminar Hall',
    category: 'Commerce',
    image: '/images/gallery-drive/events-2.webp',
    alt: 'Students and faculty during a seminar and workshop session',
    gallery: [
      '/images/gallery-drive/events-2.webp',
      '/images/gallery-drive/events-3.webp',
      '/images/submitted-infra/classroom-1.webp',
      '/images/submitted-infra/classroom-2.webp',
    ],
    summary: 'Student teams analyse retail and finance cases, weigh evidence, and present practical recommendations.',
    details:
      'An interactive department workshop where Commerce and Management teams examine real-world business scenarios and present structured recommendations to faculty mentors.',
    highlights: [
      'Case-study analysis covering retail operations, financial ratios, and market strategy',
      'Team presentations followed by structured Q&A and faculty mentor feedback',
      'Practical takeaways connecting classroom commerce theory with industry practice',
    ],
  },
  {
    id: 'campus-games-afternoon',
    title: 'Campus Sports & Indoor Games',
    dateLabel: '19th Feb 2027',
    time: '2:00 PM',
    venue: 'Indoor Sports Complex',
    category: 'Sports',
    image: '/images/gallery-drive/sports-1.webp',
    alt: 'Students participating in campus sports and games',
    gallery: [
      '/images/gallery-drive/sports-1.webp',
      '/images/gallery-drive/sports-2.webp',
      '/images/gallery-drive/sports-3.webp',
      '/images/submitted-infra/sports-2.webp',
    ],
    summary: 'Friendly inter-class rounds of table tennis, chess, carrom, and outdoor court activities.',
    details:
      'Guided by the Department of Physical Education, students participate in indoor games and outdoor team sports with dedicated slots for newcomers.',
    highlights: [
      'Friendly inter-class matches in Table Tennis, Chess, and Carrom',
      'Outdoor court practice sessions for Throwball, Volleyball, and Shuttle Badminton',
      'Warm-up drills and fitness guidance led by the Physical Education Director',
    ],
  },
  {
    id: 'research-poster-session',
    title: 'Student Research Poster Session',
    dateLabel: '03rd Mar 2027',
    time: '11:00 AM',
    venue: 'Science & CS Block',
    category: 'Academics',
    image: '/images/gallery-drive/labs-1.webp',
    alt: 'Students presenting technical and research work in the laboratory',
    gallery: [
      '/images/gallery-drive/labs-1.webp',
      '/images/submitted-infra/computer-lab-1.webp',
      '/images/submitted-infra/computer-lab-2.webp',
      '/images/submitted-infra/library-4.webp',
    ],
    summary: 'Students present research questions, laboratory data, and project prototypes in brief poster sessions.',
    details:
      'Organised with the Research & Development Cell, undergraduate and postgraduate students showcase working models, science posters, and analytical findings.',
    highlights: [
      'Departmental poster presentations across Physical, Life, and Computer Sciences',
      'Live demonstrations of student software prototypes and laboratory experiments',
      'Interactive evaluation and mentoring from faculty research guides',
    ],
  },
  {
    id: 'institutional-celebrations',
    title: 'Annual College Day & Celebrations',
    dateLabel: '15th Mar 2027',
    time: '10:00 AM',
    venue: 'College Quadrangle',
    category: 'Celebration',
    image: '/images/gallery-drive/events-1.webp',
    alt: 'Faculty and students gathered for institutional celebration',
    gallery: [
      '/images/gallery-drive/events-1.webp',
      '/images/gallery-drive/events-2.webp',
      '/images/submitted-infra/auditorium-1.webp',
      '/images/submitted-infra/campus-alt1.webp',
    ],
    summary: 'Institutional celebration honouring academic merit, endowment prizes, and student leadership.',
    details:
      'Annual gathering celebrating student achievements, endowment awards, cultural heritage, and institutional milestones at SJR College for Women.',
    highlights: [
      'Presentation of academic rank-holder prizes and institutional endowment awards',
      'Address by college leadership, distinguished guests, and student council representatives',
      'Cultural showcase celebrating campus talent and community spirit',
    ],
  },
  {
    id: 'skill-creative-workshop',
    title: 'Skill & Employability Workshop',
    dateLabel: '24th Mar 2027',
    time: '11:30 AM',
    venue: 'Multipurpose Hall',
    category: 'Training',
    image: '/images/gallery-drive/events-3.webp',
    alt: 'Students participating in a skill development workshop',
    gallery: [
      '/images/gallery-drive/events-3.webp',
      '/images/gallery-drive/events-2.webp',
      '/images/submitted-infra/classroom-3.webp',
      '/images/submitted-infra/auditorium-2.webp',
    ],
    summary: 'Hands-on communication, aptitude, and career readiness workshop for final-year students.',
    details:
      'Conducted in collaboration with DISHA Placement Cell to strengthen résumé writing, group discussion confidence, and interview readiness.',
    highlights: [
      'Guided résumé structuring and communication skill-building activities',
      'Simulated group discussions and mock interview rounds with constructive feedback',
      'Career readiness tips aligned with campus recruitment drives and internships',
    ],
  },
];

export const newsStories: NewsStory[] = [
  {
    id: 'campus-arts-showcase',
    title: 'Students take the stage at a campus arts showcase',
    category: 'Culture',
    date: '2026-11-10',
    dateLabel: '10th Nov 2026',
    venue: 'College Auditorium',
    image: '/images/gallery-drive/events-1.webp',
    alt: 'SJR College for Women students and faculty at a campus showcase',
    summary: 'Music, dance and theatre come together in a programme put together by student teams.',
    details: [
      'Students prepared short performances and worked together on rehearsals, stage transitions and introductions. The programme gave performers a chance to present their work and gave volunteers experience coordinating an event from behind the scenes.',
      'After the showcase, teams compared notes on what ran smoothly and what they would change for the next programme. Suggestions included allowing more time for sound checks and giving each group a clearer cue before going on stage.',
    ],
  },
  {
    id: 'mock-interviews-feedback',
    title: 'Mock interviews give students feedback they can use',
    category: 'Placements',
    date: '2026-11-07',
    dateLabel: '07th Nov 2026',
    venue: 'DISHA Placement Cell',
    image: '/images/gallery-drive/events-2.webp',
    alt: 'Students attending a placement preparation session',
    summary: 'A placement practice session helps students turn project experience into clear interview answers.',
    details: [
      'Students took turns as interviewer and applicant. Each applicant selected an example from coursework or a group project, explained their own contribution and described the outcome.',
      'Partners noted which answers were specific and which needed more context. Each student then rewrote one answer and delivered it again, paying attention to the example, the pace and the way they closed the response.',
    ],
  },
  {
    id: 'computer-lab-prototypes',
    title: 'Computer lab teams share early project prototypes',
    category: 'Computing',
    date: '2026-11-04',
    dateLabel: '04th Nov 2026',
    venue: 'Computer Science Lab',
    image: '/images/gallery-drive/labs-1.webp',
    alt: 'Students collaborating on a computer lab project',
    summary: 'Student teams demonstrate small prototypes and use peer feedback to plan their next revisions.',
    details: [
      'The demonstration session asked each team to show a working feature and explain the problem it addressed. Peers tried the prototypes and identified where instructions, labels or navigation could be clearer.',
      'Teams closed the session by listing one technical improvement and one usability improvement to tackle before their next demonstration. Keeping the list short helped each group decide what to build first.',
    ],
  },
  {
    id: 'library-orientation',
    title: 'Library orientation helps students find the right sources',
    category: 'Library',
    date: '2026-10-30',
    dateLabel: '30th Oct 2026',
    venue: 'Central Library',
    image: '/images/gallery-drive/infra-2.webp',
    alt: 'Reference bookshelves in the college library',
    summary: 'A library orientation introduces students to the catalogue, reference books and reading spaces.',
    details: [
      'Students used a sample assignment to practise locating a reference book and recording the details they would need to cite it. The session also showed where to ask for help when a topic or search term is too broad.',
      'A short walk through the reading room highlighted the difference between borrowing resources and consulting material on site. Students left with a simple checklist for starting their next library search.',
    ],
  },
  {
    id: 'sports-practice-session',
    title: 'Sports practice welcomes first-time student players',
    category: 'Sports',
    date: '2026-10-26',
    dateLabel: '26th Oct 2026',
    venue: 'Sports Ground',
    image: '/images/gallery-drive/sports-1.webp',
    alt: 'Students participating in outdoor throwball practice',
    summary: 'Beginners and returning players build confidence through short rallies and friendly team games.',
    details: [
      'The session began with an introduction to serving, keeping score and positioning on court. Returning players paired with beginners so everyone could practise at a pace that suited them.',
      'Players rotated partners after each short game. The format gave students a chance to meet new teammates and identify a skill to work on at their next practice.',
    ],
  },
  {
    id: 'student-clubs-notices',
    title: 'Student clubs make it easier to join campus activities',
    category: 'Student Life',
    date: '2026-10-22',
    dateLabel: '22nd Oct 2026',
    venue: 'Rajajinagar Campus',
    image: '/images/gallery-drive/events-3.webp',
    alt: 'Students participating in a skill development workshop',
    gallery: [
      '/images/gallery-drive/events-3.webp',
      '/images/gallery-drive/events-2.webp',
      '/images/submitted-infra/classroom-3.webp',
      '/images/submitted-infra/auditorium-2.webp',
    ],
    summary: 'New club notices make meeting times, locations and activities easier to find.',
    details: [
      'Students asked first-year classmates what information they needed before trying a club activity. The answers helped representatives put the date, room, format and any preparation at the top of each notice.',
      'The teams also added a contact point for practical questions. A second round of feedback helped them choose what needed to be in the notice and what could be explained at the meeting.',
    ],
  },
];
