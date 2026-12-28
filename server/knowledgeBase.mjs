/**
 * Structured RAG knowledge base for SJR College for Women.
 * Every record uses verified content from the website's pages and data modules.
 */

export const knowledgeBase = [
  {
    id: 'college-overview',
    category: 'About Us',
    title: 'About SJR College for Women',
    keywords: [
      'sjr', 'college', 'about', 'overview', 'history', 'established', '1986', '1945',
      'rajajinagar', 'bengaluru', 'university', 'bcu', 'naac', 'ugc', 'accreditation',
      'women', 'society', 'sjres', 'introduction', 'highlights'
    ],
    content:
      'Sri Jagadguru Renukacharya College for Women (SJR College for Women) in Rajajinagar, Bengaluru, was established in 1986 under the Sri Jagadguru Renukacharya Education Society (founded in 1945). It is affiliated to Dr. Manmohansingh Bengaluru City University (BCU), recognised by the UGC under Sections 2(f) and 12(B), and has completed its NAAC 4th Cycle (2023–2028). The college is dedicated to empowering women through quality undergraduate and postgraduate education.',
    links: [
      { label: 'About Overview', href: '/about/overview' },
      { label: 'Milestones', href: '/about/milestones' },
      { label: 'NAAC & IQAC', href: '/naac-iqac' },
    ],
    followUps: [
      'What courses are available?',
      'Who is the Principal?',
      'What is the Vision and Mission?',
    ],
  },
  {
    id: 'vision-mission',
    category: 'About Us',
    title: 'Vision, Mission & Institutional Objectives',
    keywords: [
      'vision', 'mission', 'objectives', 'goals', 'values', 'motto', 'ethics', 'empowerment'
    ],
    content:
      'SJR College for Women is guided by the vision of empowering young women with knowledge, ethical values, scientific temperament, and self-reliance. Its mission focuses on accessible higher education, academic excellence, skill development, research orientation, community engagement, and holistic personality growth.',
    links: [
      { label: 'Vision & Mission', href: '/about/vision-mission' },
      { label: 'About Overview', href: '/about/overview' },
    ],
    followUps: [
      'Tell me about the Principal’s Message',
      'What student clubs are available?',
    ],
  },
  {
    id: 'leadership-principal',
    category: 'About Us',
    title: 'Leadership & Principal’s Message',
    keywords: [
      'principal', 'prema', 'siddaraju', 'president', 'secretary', 'chief patron',
      'management', 'office bearers', 'executive committee', 'ec members', 'leadership', 'head'
    ],
    content:
      'Dr. Prema Siddaraju (M.A, Ph.D., 31 years of experience) serves as the Principal of SJR College for Women. The institution is managed by the Sri Jagadguru Renukacharya Education Society (SJRES) with guidance from the Chief Patron, President, Hon. Secretary, Office Bearers, and Executive Committee Members.',
    links: [
      { label: "Principal's Message", href: '/about/principals-message' },
      { label: "President's Message", href: '/about/presidents-message' },
      { label: 'Office Bearers', href: '/about/office-bearers' },
    ],
    followUps: [
      'Tell me about the faculty members',
      'How can I contact the college?',
    ],
  },
  {
    id: 'faculty-staff',
    category: 'About Us',
    title: 'Teaching Faculty & Non-Teaching Staff',
    keywords: [
      'faculty', 'teachers', 'professors', 'lecturers', 'hod', 'staff', 'non-teaching',
      'librarian', 'office staff', 'educators', 'qualifications', 'careers', 'work with us', 'job'
    ],
    content:
      'SJR College for Women has 33 documented teaching faculty members across Science, Commerce, Management, Computer Science, Humanities, Languages, and Physical Education, led by experienced Heads of Departments (HODs) with M.Phil. and Ph.D. qualifications. Supporting administration, library, and laboratory teams are listed separately on the Non-Teaching Staff page. Candidates interested in joining the institution can apply via the Work With Us page.',
    links: [
      { label: 'Teaching Faculty Directory', href: '/about/faculties' },
      { label: 'Non-Teaching Staff', href: '/about/non-teaching-staff' },
      { label: 'Work With Us', href: '/work-with-us' },
    ],
    followUps: [
      'Tell me about the departments',
      'What research do faculty members do?',
    ],
  },
  {
    id: 'academics-overview',
    category: 'Academics',
    title: 'Programmes & Courses Offered',
    keywords: [
      'courses', 'programmes', 'programs', 'academics', 'degrees', 'ug', 'pg',
      'undergraduate', 'postgraduate', 'study', 'offer', 'available', 'streams'
    ],
    content:
      'SJR College for Women offers 6 degree programmes affiliated to Dr. Manmohansingh Bengaluru City University: Undergraduate programmes — B.Sc (Bachelor of Science), B.Com (Bachelor of Commerce), B.Com with BDA (Business Data Analytics), BBA (Bachelor of Business Administration), and BCA (Bachelor of Computer Applications); and Postgraduate programme — M.Com (Master of Commerce). Value-added Certificate/Enrichment courses include Tally Prime with GST, Advanced Excel, Python, Employability & Soft Skills (KSDC), BFSI Training, Competitive Exam Workshops, and Communication Skills.',
    links: [
      { label: 'Academics Overview', href: '/academics' },
      { label: 'B.Sc', href: '/academics/bsc' },
      { label: 'B.Com', href: '/academics/bcom' },
      { label: 'BBA', href: '/academics/bba' },
      { label: 'BCA', href: '/academics/bca' },
      { label: 'B.Com with BDA', href: '/academics/bda' },
      { label: 'M.Com', href: '/academics/mcom' },
    ],
    followUps: [
      'Tell me about Commerce courses (B.Com, BDA, M.Com)',
      'What B.Sc combinations are offered?',
      'What are the eligibility criteria for admission?',
    ],
  },
  {
    id: 'course-bsc',
    category: 'Academics',
    title: 'B.Sc (Bachelor of Science)',
    keywords: [
      'bsc', 'b.sc', 'science', 'pmcs', 'cbz', 'cbbt', 'cbmb', 'physics', 'chemistry',
      'mathematics', 'botany', 'zoology', 'biotechnology', 'microbiology', 'computer science'
    ],
    content:
      'The Bachelor of Science (B.Sc) programme offers four verified triple-subject combinations: PMCS (Physics, Mathematics, Computer Science), CBZ (Chemistry, Botany, Zoology), CBBt (Chemistry, Botany, Biotechnology), and CBMB (Chemistry, Botany, Microbiology). Eligibility: Pass in 10+2 / II PUC (Science stream) or equivalent. Students gain hands-on laboratory training across 11 specialized labs and prepare for careers in IT, life sciences, pharmaceuticals, research, and higher studies (M.Sc, MCA).',
    links: [
      { label: 'B.Sc Programme Page', href: '/academics/bsc' },
      { label: 'Online Application', href: '/admissions/online-application' },
    ],
    followUps: [
      'What laboratories does the college have?',
      'Tell me about the Science departments',
      'How can I apply for admission?',
    ],
  },
  {
    id: 'course-bcom',
    category: 'Academics',
    title: 'B.Com (Bachelor of Commerce)',
    keywords: [
      'bcom', 'b.com', 'commerce', 'accounting', 'finance', 'taxation', 'gst', 'tally',
      'audit', 'banking', 'ca', 'cs', 'cma', 'career'
    ],
    content:
      'The Bachelor of Commerce (B.Com) programme builds strong foundations in financial accounting, corporate law, cost & management accounting, income tax, GST, auditing, and banking. Eligibility: Pass in 10+2 / II PUC (Commerce, Science, or Arts) or equivalent. Career opportunities include roles in Accounting & Auditing, Banking & Financial Services (BFSI), Corporate Finance, Tax Consulting, E-Commerce Operations, and preparation for CA, CS, CMA, MBA, or M.Com.',
    links: [
      { label: 'B.Com Programme Page', href: '/academics/bcom' },
      { label: 'B.Com with BDA', href: '/academics/bda' },
      { label: 'Department of Commerce', href: '/departments/commerce' },
    ],
    followUps: [
      'Tell me about B.Com with BDA',
      'What about M.Com postgraduate programme?',
      'What placement companies recruit commerce students?',
    ],
  },
  {
    id: 'course-bda',
    category: 'Academics',
    title: 'B.Com with BDA (Business Data Analytics)',
    keywords: [
      'bda', 'business data analytics', 'analytics', 'bcom with bda', 'data', 'excel', 'power bi', 'commerce analytics'
    ],
    content:
      'B.Com with Business Data Analytics (BDA) integrates core commerce, accounting, and finance with modern data analytics, spreadsheet modelling, statistical decision-making, and business intelligence tools. Eligibility: Pass in 10+2 / II PUC or equivalent. Graduates are prepared for roles such as Business Data Analyst, Financial Analyst, Operations & MIS Executive, and Corporate Strategy Associate.',
    links: [
      { label: 'B.Com with BDA Page', href: '/academics/bda' },
      { label: 'B.Com Programme', href: '/academics/bcom' },
    ],
    followUps: [
      'What is the difference between B.Com and BBA?',
      'How can I apply for B.Com with BDA?',
    ],
  },
  {
    id: 'course-bba',
    category: 'Academics',
    title: 'BBA (Bachelor of Business Administration)',
    keywords: [
      'bba', 'business administration', 'management', 'hr', 'marketing', 'entrepreneurship', 'leadership', 'mba'
    ],
    content:
      'The Bachelor of Business Administration (BBA) programme develops managerial, leadership, marketing, human resource, financial management, and entrepreneurial skills through case studies, presentations, and industry interaction. Eligibility: Pass in 10+2 / II PUC or equivalent from any stream. Career paths include Management Trainee, HR Executive, Marketing & Brand Coordinator, Business Development Executive, Banking Associate, and MBA.',
    links: [
      { label: 'BBA Programme Page', href: '/academics/bba' },
      { label: 'Department of Business Administration', href: '/departments/business-administration' },
    ],
    followUps: [
      'What placement training is provided?',
      'How can I apply for BBA?',
    ],
  },
  {
    id: 'course-bca',
    category: 'Academics',
    title: 'BCA (Bachelor of Computer Applications)',
    keywords: [
      'bca', 'computer applications', 'software', 'coding', 'programming', 'python', 'java',
      'web development', 'database', 'it', 'tech', 'computing'
    ],
    content:
      'The Bachelor of Computer Applications (BCA) programme equips students with programming skills (C, C++, Java, Python), database management, web technologies, software engineering, and computer networks, supported by Wi-Fi enabled computer laboratories. Eligibility: Pass in 10+2 / II PUC or equivalent (with Mathematics / Computer Science / Business Mathematics as per university norms). Career opportunities include Software Developer, Web & UI Developer, QA/Test Engineer (e.g., Q-Spiders Campus Connect drives), System Analyst, and MCA/M.Sc.',
    links: [
      { label: 'BCA Programme Page', href: '/academics/bca' },
      { label: 'Department of Computer Science', href: '/departments/computer-science' },
    ],
    followUps: [
      'Tell me about Computer Science placements',
      'What computer labs are available?',
    ],
  },
  {
    id: 'course-mcom',
    category: 'Academics',
    title: 'M.Com (Master of Commerce)',
    keywords: [
      'mcom', 'm.com', 'master of commerce', 'postgraduate', 'pg', 'masters', 'research commerce'
    ],
    content:
      'The Master of Commerce (M.Com) is a 4-semester (2-year) postgraduate programme affiliated to Bengaluru City University, focusing on advanced accounting, corporate finance, taxation, business research methods, and strategic management. Eligibility: B.Com / BBA / BBM graduate from a recognised university meeting BCU postgraduate norms. Career opportunities include Senior Financial Analyst, Corporate Accountant, College Lecturer/Academician (NET/KSET), Tax Consultant, and Research Scholar.',
    links: [
      { label: 'M.Com Programme Page', href: '/academics/mcom' },
      { label: 'Department of M.Com', href: '/departments/mcom' },
    ],
    followUps: [
      'How do I apply for M.Com?',
      'What research opportunities exist?',
    ],
  },
  {
    id: 'enrichment-courses',
    category: 'Academics',
    title: 'Certificate & Value-Added Enrichment Courses',
    keywords: [
      'certificate', 'enrichment', 'add-on', 'tally', 'gst', 'excel', 'python', 'ksdc',
      'soft skills', 'bfsi', 'communication', 'competitive exam', 'skill'
    ],
    content:
      'Alongside degree programmes, the college offers value-added and skill-enrichment courses: Tally Prime with GST, Advanced Excel, Python Programming, Employability & Soft Skill Training (in association with Karnataka Skill Development Corporation - KSDC), Competitive Exam Preparation Workshops, BFSI Training, and Training on Communication Skills.',
    links: [
      { label: 'Certificate Courses Overview', href: '/academics/certificates' },
      { label: 'Placement Training', href: '/placements/training' },
    ],
    followUps: [
      'Tell me about Placement Training',
      'What courses are available?',
    ],
  },
  {
    id: 'departments-overview',
    category: 'Departments',
    title: 'Academic Departments (16 Departments)',
    keywords: [
      'departments', 'department', 'science', 'languages', 'humanities', 'commerce',
      'physics', 'chemistry', 'mathematics', 'botany', 'zoology', 'computer science',
      'english', 'kannada', 'hindi', 'sanskrit', 'history', 'economics', 'physical education'
    ],
    content:
      'SJR College for Women has 16 academic departments with dedicated faculty, semester-wise programme objectives and outcomes, laboratory/seminar activities, and student mentoring: Physics, Chemistry, Mathematics, Botany, Zoology, Computer Science, English, Kannada / Optional Kannada, Hindi, Sanskrit, History, Economics, Commerce, Business Administration, M.Com, and Physical Education.',
    links: [
      { label: 'All Departments Overview', href: '/departments' },
      { label: 'Computer Science Dept', href: '/departments/computer-science' },
      { label: 'Commerce Dept', href: '/departments/commerce' },
      { label: 'Physics Dept', href: '/departments/physics' },
      { label: 'Botany Dept', href: '/departments/botany' },
    ],
    followUps: [
      'Tell me about the Computer Science department',
      'Who are the faculty members?',
    ],
  },
  {
    id: 'admissions-process',
    category: 'Admissions',
    title: 'Admission Procedure, Eligibility & Required Documents',
    keywords: [
      'admission', 'admissions', 'apply', 'application', 'eligibility', 'eligible', 'documents',
      'procedure', 'process', 'steps', 'how to apply', 'join', 'marks card', 'tc', 'transfer certificate',
      'calendar', 'dates', 'fee', 'fees', 'refund', 'prospectus'
    ],
    content:
      'Admission to SJR College for Women follows a 5-step process: (1) Submit the Online Admission Application or collect the prospectus from the college office; (2) Faculty counselling and stream/combination selection; (3) Original document verification (10th/SSLC & 12th/II PUC marks cards, Transfer Certificate, Migration Certificate for non-Karnataka boards, Aadhaar Card, Caste/Income Certificate if applicable, Study/Conduct Certificate); (4) Merit approval per Bengaluru City University norms; (5) Fee remittance at the college office counter to confirm the seat. For current academic-year fee schedules and seat availability, contact the college office directly.',
    links: [
      { label: 'Online Admission Application', href: '/admissions/online-application' },
      { label: 'Admission Guidelines & Documents', href: '/admissions/guidelines' },
      { label: 'Academic Calendar', href: '/admissions/calendar' },
      { label: 'Fee Refund Policy', href: '/admissions/fee-refund-policy' },
    ],
    followUps: [
      'What scholarships are offered?',
      'What are the eligibility criteria for B.Sc and BCA?',
      'How can I contact the admission office?',
    ],
  },
  {
    id: 'scholarships',
    category: 'Admissions',
    title: 'Scholarships & Financial Assistance',
    keywords: [
      'scholarship', 'scholarships', 'ssp', 'nsp', 'fee concession', 'financial aid',
      'sc', 'st', 'obc', 'minority', 'ews', 'management scholarship', 'endowment', 'prize'
    ],
    content:
      'Students at SJR College for Women can avail Government and Institutional scholarships: (1) State Scholarship Portal (SSP) – Karnataka Post-Matric and fee reimbursement for SC, ST, OBC, and Minority students; (2) National Scholarship Portal (NSP) – Central Sector & Minority schemes; (3) SJR Management Fee Concession for deserving and economically needy students; (4) Annual Endowment & Rank-Holder Prizes. The college Scholarship Committee assists students with portal registration, Aadhaar seeding, and document verification.',
    links: [
      { label: 'Scholarships & Committee', href: '/admissions/scholarships' },
      { label: 'Management Scholarship Form', href: '/admissions/management-scholarship' },
      { label: 'Scholarship Policy', href: '/admissions/scholarship-policy' },
    ],
    followUps: [
      'How do I apply for admission?',
      'What documents are required?',
    ],
  },
  {
    id: 'infra-campus-classrooms',
    category: 'Infrastructure',
    title: 'Campus Overview, Classrooms & Laboratories',
    keywords: [
      'infrastructure', 'campus', 'facilities', 'classrooms', 'smart classroom', 'labs',
      'laboratories', 'computer lab', 'wifi', 'wi-fi', 'cctv', 'lift', 'accessibility', 'parking', 'metro', 'bus'
    ],
    content:
      'The Rajajinagar campus features 22 well-ventilated ICT-enabled lecture rooms (with LCD projectors, green boards, and Wi-Fi), 11 specialized laboratories (Physics, Chemistry, Botany, Zoology, Biotechnology, Microbiology, and Wi-Fi enabled Computer Labs), lifts and barrier-free access, and CCTV surveillance across corridors, entrances, classrooms, and the library. The campus is easily reachable via Rajajinagar / Majestic Metro (Green Line), Kempegowda Bus Station, and KSR Bengaluru Railway Station.',
    links: [
      { label: 'Infrastructure Home', href: '/infrastructure' },
      { label: 'Campus Overview', href: '/infrastructure/campus-overview' },
      { label: 'Classrooms', href: '/infrastructure/classrooms' },
    ],
    followUps: [
      'Tell me about the Library',
      'Does the college have an Auditorium or Canteen?',
      'What sports facilities are available?',
    ],
  },
  {
    id: 'infra-library',
    category: 'Infrastructure',
    title: 'Central Library & Digital Resources',
    keywords: [
      'library', 'books', 'reading room', 'easylib', 'journals', 'magazines', 'reference',
      'british council', 'book bank', 'e-books', 'timings'
    ],
    content:
      'The Central Library houses 30,000+ books across 12,000 titles and 6,500 reference books, along with newspapers, journals, and magazines. It uses the EASYLIB ADVANCED MULTIUSER library management system, offers internet-connected terminals, scanner access, British Council Library e-resources, a quiet reading hall, and a dedicated SC/ST Book Bank. Published Library Hours: Mon–Fri 8:30 am – 3:30 pm; Sat 8:30 am – 12:30 pm.',
    links: [
      { label: 'Library Page', href: '/infrastructure/library' },
      { label: 'Infrastructure Overview', href: '/infrastructure' },
    ],
    followUps: [
      'What are the campus timings?',
      'Tell me about the classrooms and labs',
    ],
  },
  {
    id: 'infra-auditorium-canteen',
    category: 'Infrastructure',
    title: 'Auditorium & Campus Canteen',
    keywords: [
      'auditorium', 'hall', 'seminar hall', 'stage', 'green room', 'canteen', 'cafeteria',
      'food', 'dining', 'breakfast', 'lunch', 'snacks', 'hostel'
    ],
    content:
      'The College Auditorium seats 800 people and includes a built-in sound system, projection & AV setup, and 1 dedicated green room for seminars, cultural events, and convocations. The Campus Canteen provides a 20-member naturally lit vegetarian dining hall serving breakfast (idli, dosa, upma, poha), lunch (South & North Indian meals), and snacks, open Mon–Fri 8:30 am – 3:30 pm and Sat 8:30 am – 12:30 pm.',
    links: [
      { label: 'Auditorium Page', href: '/infrastructure/auditorium' },
      { label: 'Canteen Page', href: '/infrastructure/canteen' },
    ],
    followUps: [
      'What sports facilities does the college have?',
      'Tell me about campus overview',
    ],
  },
  {
    id: 'infra-sports',
    category: 'Infrastructure',
    title: 'Sports Facilities, Gymnasium & Yoga',
    keywords: [
      'sports', 'games', 'gym', 'gymnasium', 'yoga', 'indoor', 'outdoor', 'kabaddi',
      'throwball', 'volleyball', 'badminton', 'chess', 'carrom', 'table tennis', 'judo', 'boxing'
    ],
    content:
      'Sports Facilities include Indoor sports (Table Tennis, Chess, Carrom, Gymnasium with Physical Education Director guidance, and Yoga) and Outdoor sports (Kabaddi, Throwball, Volleyball, and Shuttle Badminton). In 2025–26 records, students won Gold Medals in BCU Intercollegiate Judo (Divya J, II B.Com) and Tamil Nadu State Boxing (Divya J & Divya A R), and 2nd place in Intercollegiate Yoga (Pallavi, II BBA, All India Inter-University participant).',
    links: [
      { label: 'Sports Facilities', href: '/infrastructure/sports' },
      { label: 'Sports Club', href: '/student-services/sports-club' },
    ],
    followUps: [
      'What student clubs are there?',
      'Tell me about NSS and NCC',
    ],
  },
  {
    id: 'student-services',
    category: 'Student Services',
    title: 'Student Services, Clubs, NSS, NCC & Support Cells',
    keywords: [
      'student services', 'support', 'clubs', 'nss', 'ncc', 'film club', 'health club',
      'literary club', 'student council', 'alumni', 'sc/st cell', 'anti-ragging', 'disciplinary',
      'counselling', 'mentoring', 'welfare', 'extracurricular'
    ],
    content:
      'SJR College for Women supports holistic student development through Student Support & Mentoring, Clubs (NSS – National Service Scheme, NCC – National Cadet Corps, Film Club, Health Club, Sports Club, Literary Club), Student Council, Alumni Association, Placement Cell, Research Promotion Cell, SC/ST Cell, Disciplinary Committee, and Anti-Ragging Cell.',
    links: [
      { label: 'Student Support', href: '/student-services/support' },
      { label: 'Clubs Overview', href: '/student-services/clubs' },
      { label: 'NSS', href: '/student-services/nss' },
      { label: 'NCC', href: '/student-services/ncc' },
      { label: 'Anti-Ragging Cell', href: '/student-services/anti-ragging' },
    ],
    followUps: [
      'Tell me about the Placement Cell',
      'What events happen on campus?',
    ],
  },
  {
    id: 'placements-disha',
    category: 'Placements',
    title: 'Placement Cell ("Disha"), Training & Recruiting Companies',
    keywords: [
      'placement', 'placements', 'disha', 'jobs', 'career', 'recruiters', 'companies',
      'training', 'q-spiders', 'tech mahindra', 'flipkart', 'myntra', 'paytm', 'icici',
      'nandi foundation', 'magic bus', 'internship', 'interview', 'statistics', 'brochure'
    ],
    content:
      'The Placement Cell "Disha" prepares final-year students for careers through employability & soft-skills training (with Karnataka Skill Development Corporation / Nandi Foundation), mock interviews, aptitude coaching, and campus recruitment drives. Documented recruiters and partners include Q-Spiders Campus Connect (19 BCA/B.Sc CS students placed in Jan 2024; 20 B.Com/BBA students placed in Apr 2024), Magic Bus India Foundation (Tech Mahindra, Flipkart, Myntra, Paytm), ICICI Prudential Life Insurance, and DBWH Mega Job Fair.',
    links: [
      { label: 'Placements Overview', href: '/placements/overview' },
      { label: 'Recruiting Companies', href: '/placements/companies' },
      { label: 'Placement Statistics', href: '/placements/statistics' },
      { label: 'Placement Training', href: '/placements/training' },
      { label: 'Placement Brochure', href: '/placements/brochure' },
    ],
    followUps: [
      'What certificate courses help with placements?',
      'Which courses are offered for IT careers?',
    ],
  },
  {
    id: 'research',
    category: 'Research',
    title: 'Research & Development (R&D), Publications & Patents',
    keywords: [
      'research', 'r&d', 'publications', 'papers', 'journals', 'patents', 'guides',
      'seminars', 'conferences', 'workshops', 'faculty achievements', 'student achievements', 'enrollment'
    ],
    content:
      'The Research & Development Cell fosters academic inquiry across departments through faculty publications, research guidance, patents, and student research projects. College records document 43 workshops, seminars, and conferences conducted between 2017–18 and 2021–22, alongside dedicated pages for Faculty Publications, Faculty Achievements, Student Achievements, Research Guides, Enrollment, and Patents.',
    links: [
      { label: 'R&D Activities', href: '/research/activities' },
      { label: 'Faculty Publications', href: '/research/faculty-publications' },
      { label: 'Research Guides', href: '/research/guides' },
      { label: 'Patents', href: '/research/patents' },
    ],
    followUps: [
      'Tell me about Student Achievements',
      'How can I view the Media Centre events?',
    ],
  },
  {
    id: 'media-center',
    category: 'Media Centre',
    title: 'Media Centre: Events, News, Photo & Video Galleries',
    keywords: [
      'media', 'events', 'news', 'announcements', 'gallery', 'photos', 'videos',
      'celebrations', 'talents day', 'independence day', 'youtube'
    ],
    content:
      'The Media Centre showcases campus life through Events & Activities, College News & Announcements, Photo Gallery (categorised across Infrastructure, Labs, Sports, and Events), and Video Gallery featuring campus programmes and institutional highlights.',
    links: [
      { label: 'Events', href: '/events' },
      { label: 'News', href: '/news' },
      { label: 'Photo Gallery', href: '/gallery' },
      { label: 'Video Gallery', href: '/videos' },
    ],
    followUps: [
      'Where is the college located?',
      'How can I contact SJR College for Women?',
    ],
  },
  {
    id: 'contact-location',
    category: 'Contact Us',
    title: 'Contact Information, Address & Office Timings',
    keywords: [
      'contact', 'address', 'location', 'phone', 'number', 'call', 'email', 'mail',
      'timings', 'hours', 'visit', 'reach', 'map', 'enquiry', 'office'
    ],
    content:
      "SJR College for Women is located at 1/D, 59th 'C' Cross Rd, IV 'M' Block, Gopalapura, Rajajinagar, Bengaluru, Karnataka 560023. Phone: (+91) 80 2338 1734 / 2335 9474. General Email: sjrwomenscollege@gmail.com | Principal: principal@sjrcw.edu.in | IQAC: iqac.sjrcw@gmail.com. Office Timings: Mon–Fri 8:30 AM – 3:30 PM | Sat 8:30 AM – 12:30 PM.",
    links: [
      { label: 'Contact Us Page', href: '/contact' },
      { label: 'Online Admission Application', href: '/admissions/online-application' },
    ],
    followUps: [
      'How do I apply for admission?',
      'What courses are available?',
    ],
  },
];

export const starterQuestions = [
  'What courses are available?',
  'How can I apply for admission?',
  'What are the eligibility requirements?',
  'What facilities does the college provide?',
  'Tell me about the departments.',
  'What placement opportunities are available?',
  'What scholarships are offered?',
  'How can I contact the college?',
];
