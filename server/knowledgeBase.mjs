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
      'Sri Jagadguru Renukacharya College for Women (SJR College for Women) in Rajajinagar, Bengaluru, was established in 1986 under the Sri Jagadguru Renukacharya Education Society (founded in 1945). It is affiliated to Dr. Manmohansingh Bengaluru City University (BCU), recognised by the UGC under Sections 2(f) and 12(B), and has completed its NAAC 4th Cycle (2023–2028).',
    links: [
      { label: 'About Overview', href: '/about/overview' },
      { label: 'Milestones', href: '/about/milestones' },
      { label: 'NAAC & IQAC', href: '/naac-iqac' },
    ],
    followUps: [
      'What courses are available?',
      'How can I apply for admission?',
      'Who is the Principal?',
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
      "Tell me about the Principal's Message",
      'What student clubs are available?',
    ],
  },
  {
    id: 'leadership-principal',
    category: 'About Us',
    title: "Leadership & Principal's Message",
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
      'SJR College for Women has 33 documented teaching faculty members across Science, Commerce, Management, Computer Science, Humanities, Languages, and Physical Education, led by experienced Heads of Departments (HODs) with M.Phil. and Ph.D. qualifications. Supporting administration, library, and laboratory teams are listed on the Non-Teaching Staff page. Candidates can apply for openings via Work With Us.',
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
      'SJR College for Women offers 6 degree programmes affiliated to Dr. Manmohansingh Bengaluru City University:\n\n- **Undergraduate (UG):** `B.Sc` (Bachelor of Science), `B.Com` (Bachelor of Commerce), `B.Com with BDA` (Business Data Analytics), `BBA` (Bachelor of Business Administration), and `BCA` (Bachelor of Computer Applications).\n- **Postgraduate (PG):** `M.Com` (Master of Commerce · 4 Semesters).\n- **Enrichment Courses:** Tally Prime with GST, Advanced Excel, Python, Employability & Soft Skills (KSDC), BFSI Training, Competitive Exam Workshops, and Communication Skills.',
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
      'What are the eligibility requirements?',
      'Tell me about commerce courses',
      'How can I apply for admission?',
    ],
  },
  {
    id: 'course-bsc',
    category: 'Academics',
    title: 'B.Sc (Bachelor of Science)',
    keywords: [
      'bsc', 'b.sc', 'science', 'pmcs', 'cbz', 'cbbt', 'cbmb', 'physics', 'chemistry',
      'mathematics', 'botany', 'zoology', 'biotechnology', 'microbiology'
    ],
    content:
      'The **B.Sc (Bachelor of Science)** programme offers four verified triple-subject combinations:\n\n- **PMCS:** Physics, Mathematics & Computer Science\n- **CBZ:** Chemistry, Botany & Zoology\n- **CBBt:** Chemistry, Botany & Biotechnology\n- **CBMB:** Chemistry, Botany & Microbiology\n\n**Eligibility:** Pass in 10+2 / II PUC (Science stream) or equivalent from a recognised board.\n**Career Opportunities:** IT & Software, Pharmaceuticals, Biotechnology & Clinical Research, Laboratory Analysis, Environmental Science, Teaching, and higher studies (`M.Sc`, `MCA`).',
    links: [
      { label: 'B.Sc Programme Page', href: '/academics/bsc' },
      { label: 'Apply Online', href: '/admissions/online-application' },
    ],
    followUps: [
      'What laboratories does the college have?',
      'How can I apply for B.Sc?',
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
      'The **B.Com (Bachelor of Commerce)** programme builds expertise in financial accounting, corporate law, cost & management accounting, income tax, GST, auditing, and banking.\n\n- **Eligibility:** Pass in 10+2 / II PUC (Commerce, Science, or Arts) or equivalent with minimum qualifying marks.\n- **Career Opportunities:** Accounting & Auditing, Banking & Financial Services (BFSI), Corporate Finance, Tax Consulting, E-Commerce Operations, and higher studies (`M.Com`, `MBA`, `CA`, `CS`, `CMA`).',
    links: [
      { label: 'B.Com Programme Page', href: '/academics/bcom' },
      { label: 'B.Com with BDA', href: '/academics/bda' },
      { label: 'Department of Commerce', href: '/departments/commerce' },
    ],
    followUps: [
      'Tell me about B.Com with BDA',
      'What about M.Com postgraduate programme?',
      'How can I apply for B.Com?',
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
      '**B.Com with Business Data Analytics (BDA)** integrates core commerce, accounting, and finance with modern data analytics, spreadsheet modelling, statistical decision-making, and business intelligence.\n\n- **Eligibility:** Pass in 10+2 / II PUC (Commerce, Science, or Arts) or equivalent.\n- **Career Opportunities:** Business Data Analyst, Financial Analyst, MIS & Operations Executive, Risk & Compliance Analyst, and Corporate Strategy Associate.',
    links: [
      { label: 'B.Com with BDA Page', href: '/academics/bda' },
      { label: 'B.Com Programme', href: '/academics/bcom' },
      { label: 'Apply Online', href: '/admissions/online-application' },
    ],
    followUps: [
      'What is the eligibility for B.Com with BDA?',
      'What placement companies recruit students?',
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
      'The **BBA (Bachelor of Business Administration)** programme develops managerial, leadership, marketing, HR, finance, and entrepreneurial capabilities through case studies and industry exposure.\n\n- **Eligibility:** Pass in 10+2 / II PUC or equivalent from any stream.\n- **Career Opportunities:** Management Trainee, HR Executive, Marketing & Brand Coordinator, Business Development Executive, Banking Associate, and `MBA`.',
    links: [
      { label: 'BBA Programme Page', href: '/academics/bba' },
      { label: 'Department of Business Administration', href: '/departments/business-administration' },
      { label: 'Apply Online', href: '/admissions/online-application' },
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
      'The **BCA (Bachelor of Computer Applications)** programme trains students in programming (C, C++, Java, Python), database management, web technologies, software engineering, and networks in Wi-Fi enabled computer labs.\n\n- **Eligibility:** Pass in 10+2 / II PUC or equivalent (with Mathematics / Computer Science / Business Mathematics as per university norms).\n- **Career Opportunities:** Software Developer, Web & UI Developer, QA / Test Engineer (including Q-Spiders Campus Connect drives), System Analyst, and `MCA`.',
    links: [
      { label: 'BCA Programme Page', href: '/academics/bca' },
      { label: 'Department of Computer Science', href: '/departments/computer-science' },
      { label: 'Apply Online', href: '/admissions/online-application' },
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
      'The **M.Com (Master of Commerce)** is a 4-semester (2-year) postgraduate programme affiliated to Bengaluru City University, focusing on advanced accounting, corporate finance, taxation, business research methods, and strategic management.\n\n- **Eligibility:** B.Com / BBA / BBM graduate from a recognised university meeting Bengaluru City University PG norms.\n- **Career Opportunities:** Senior Financial Analyst, Corporate Accountant, College Lecturer (NET/KSET), Tax Consultant, and Research Scholar.',
    links: [
      { label: 'M.Com Programme Page', href: '/academics/mcom' },
      { label: 'Department of M.Com', href: '/departments/mcom' },
      { label: 'Apply Online', href: '/admissions/online-application' },
    ],
    followUps: [
      'How do I apply for M.Com?',
      'What documents are required for PG admission?',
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
      'Alongside degree programmes, SJR College for Women offers skill-enrichment courses: **Tally Prime with GST**, **Advanced Excel**, **Python Programming**, **Employability & Soft Skill Training** (with Karnataka Skill Development Corporation - KSDC), **BFSI Training**, **Competitive Exam Workshops**, and **Communication Skills**.',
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
      'SJR College for Women has 16 academic departments with dedicated faculty, semester-wise programme objectives and outcomes, and departmental activities: Physics, Chemistry, Mathematics, Botany, Zoology, Computer Science, English, Kannada / Optional Kannada, Hindi, Sanskrit, History, Economics, Commerce, Business Administration, M.Com, and Physical Education.',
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
    id: 'admissions-procedure',
    category: 'Admissions',
    title: 'Admission Procedure & Online Application',
    keywords: [
      'admission', 'admissions', 'apply', 'application', 'procedure', 'process', 'steps',
      'how to apply', 'join', 'enroll', 'admission open', 'seat', 'counselling', 'online form', 'prospectus'
    ],
    content:
      'Admissions at SJR College for Women are open for UG and PG programmes through a clear **5-step process**:\n\n1. **Submit Application:** Fill out the 5-section Online Admission Application (personal, contact, 10th/12th academic details, programme choice, and document uploads up to 2MB each) or collect the prospectus from the college office.\n2. **Counselling & Stream Selection:** Discuss subject combinations and programme suitability with faculty counsellors.\n3. **Document Verification:** Present original marks cards, Transfer Certificate, and eligibility records at the college office.\n4. **Merit Approval:** Admission is approved as per Dr. Manmohansingh Bengaluru City University norms.\n5. **Fee Remittance & Seat Confirmation:** Complete fee payment at the office counter to confirm your seat.\n\nOnline applications are reviewed within 5–7 working days.',
    links: [
      { label: 'Online Admission Application', href: '/admissions/online-application' },
      { label: 'Admissions Overview', href: '/admissions' },
      { label: 'Admission Guidelines', href: '/admissions/guidelines' },
    ],
    followUps: [
      'What are the eligibility requirements?',
      'What documents are required for admission?',
      'What scholarships are offered?',
    ],
  },
  {
    id: 'admissions-eligibility',
    category: 'Admissions',
    title: 'Programme-Wise Admission Eligibility Criteria',
    keywords: [
      'eligibility', 'eligible', 'qualification', 'criteria', 'requirement', 'requirements',
      'marks', 'percentage', 'puc', '12th', '10+2', 'who can apply', 'minimum'
    ],
    content:
      'Eligibility requirements follow **Dr. Manmohansingh Bengaluru City University** norms:\n\n- **B.Sc (Bachelor of Science):** Pass in 10+2 / II PUC (Science stream) or equivalent with relevant core science subjects.\n- **B.Com & B.Com with BDA:** Pass in 10+2 / II PUC (Commerce, Science, or Arts) or equivalent with minimum qualifying marks.\n- **BBA (Management):** Pass in 10+2 / II PUC or equivalent from any stream.\n- **BCA (Computer Applications):** Pass in 10+2 / II PUC or equivalent (with Mathematics / Computer Science / Business Mathematics as per university norms).\n- **M.Com (Postgraduate · 4 Semesters):** B.Com / BBA / BBM graduate from a recognised university meeting BCU postgraduate eligibility norms.',
    links: [
      { label: 'Admission Guidelines', href: '/admissions/guidelines' },
      { label: 'Online Admission Application', href: '/admissions/online-application' },
    ],
    followUps: [
      'What documents are required for admission?',
      'How can I apply for admission?',
      'What courses are available?',
    ],
  },
  {
    id: 'admissions-documents',
    category: 'Admissions',
    title: 'Required Documents for Admission',
    keywords: [
      'documents', 'document', 'certificates', 'certificate', 'marks card', 'marksheet',
      'tc', 'transfer certificate', 'migration', 'aadhaar', 'caste', 'income', 'photo', 'checklist'
    ],
    content:
      'Applicants must keep the following documents ready for **Document Verification** (and upload scans up to 2MB in the Online Application):\n\n- **Academic Records:** Original SSLC / 10th Standard Marks Card, Original II PUC / 12th Standard Marks Card (or Degree marks cards for M.Com).\n- **Transfer & Migration:** Original Transfer Certificate (TC) from the previous institution, and Migration Certificate (for students from non-Karnataka boards/universities).\n- **Identity & Conduct:** Copy of Aadhaar Card, Study / Conduct Certificate, and recent passport-size photographs.\n- **Category / Income (if applicable):** Valid Caste & Income Certificate for SC / ST / Cat-I / OBC and scholarship applicants.',
    links: [
      { label: 'Admission Guidelines & Checklist', href: '/admissions/guidelines' },
      { label: 'Online Admission Application', href: '/admissions/online-application' },
    ],
    followUps: [
      'How can I apply for admission?',
      'What scholarships are offered?',
    ],
  },
  {
    id: 'admissions-scholarships',
    category: 'Admissions',
    title: 'Scholarships & Financial Assistance',
    keywords: [
      'scholarship', 'scholarships', 'ssp', 'nsp', 'fee concession', 'financial aid',
      'sc', 'st', 'obc', 'minority', 'ews', 'management scholarship', 'endowment', 'prize', 'committee'
    ],
    content:
      'SJR College for Women facilitates both **Government** and **Institutional** scholarships:\n\n- **State Scholarship Portal (SSP):** Karnataka Post-Matric & fee reimbursement schemes for SC, ST, OBC, and Minority students.\n- **National Scholarship Portal (NSP):** Central Sector, Minority, and Pragati schemes.\n- **SJR Management Fee Concession:** Merit-cum-need fee assistance reviewed by the Management & Scholarship Committee.\n- **Endowment & Rank-Holder Prizes:** Annual awards recognising academic excellence.\n\n**Policy & Renewal Norms:** Requires minimum 75% attendance, passing all previous semester university exams, valid Income Certificate (for need-based aid), and timely submission.',
    links: [
      { label: 'Scholarships & Committee', href: '/admissions/scholarships' },
      { label: 'Management Scholarship Form', href: '/admissions/management-scholarship' },
      { label: 'Scholarship Policy', href: '/admissions/scholarship-policy' },
    ],
    followUps: [
      'How do I apply for the Management Scholarship?',
      'What documents are required for admission?',
    ],
  },
  {
    id: 'admissions-fee-refund',
    category: 'Admissions',
    title: 'Admission Fee Schedule & Fee Refund Policy',
    keywords: [
      'fee', 'fees', 'tuition', 'cost', 'payment', 'refund', 'cancellation', 'withdrawal', 'receipt'
    ],
    content:
      '**Fee Enquiry:** Current academic-year tuition and admission fee schedules are confirmed directly at the college office counter (`(+91) 80 2338 1734 / 2335 9474`) during admission counselling.\n\n**Fee Refund Policy (on written withdrawal request with original receipt & department clearance):**\n- **Before commencement of classes:** 100% refund (after deducting processing fee).\n- **Within 15 days of commencement:** 75% refund (subject to management approval).\n- **Within 30 days of commencement:** 50% refund (as per management discretion).\n- **After 30 days:** No refund.\n\nApproved refunds are processed via bank transfer.',
    links: [
      { label: 'Fee Refund Policy', href: '/admissions/fee-refund-policy' },
      { label: 'Contact Office', href: '/contact' },
      { label: 'Online Admission Application', href: '/admissions/online-application' },
    ],
    followUps: [
      'What scholarships are offered?',
      'How can I apply for admission?',
    ],
  },
  {
    id: 'admissions-calendar',
    category: 'Admissions',
    title: 'Academic Calendar & Semester Schedule',
    keywords: [
      'calendar', 'academic calendar', 'semester', 'term', 'dates', 'exam', 'internal assessment', 'schedule'
    ],
    content:
      'SJR College for Women follows the semester academic calendar of **Dr. Manmohansingh Bengaluru City University**:\n\n- **Odd Semesters (I, III & V):** Orientation & commencement of classes, two Internal Assessment (IA) tests, practicals/project reviews, and university theory examinations.\n- **Even Semesters (II, IV & VI):** Bridge sessions, IA tests, seminars, NSS/cultural/sports events, final-year placement drives, project viva, and university examinations.',
    links: [
      { label: 'Academic Calendar', href: '/admissions/calendar' },
      { label: 'Admissions Home', href: '/admissions' },
    ],
    followUps: [
      'How can I apply for admission?',
      'What courses are available?',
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
      'The Rajajinagar campus features **22 well-ventilated ICT-enabled lecture rooms** (with LCD projectors, green boards, and Wi-Fi), **11 specialized laboratories** (Physics, Chemistry, Botany, Zoology, Biotechnology, Microbiology, and Wi-Fi enabled Computer Labs), lifts and barrier-free access, and CCTV surveillance across entrances, corridors, classrooms, and the library. Easily reachable via Rajajinagar / Majestic Metro, Kempegowda Bus Station, and KSR Bengaluru Railway Station.',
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
      'The **Central Library** houses **30,000+ books** across **12,000 titles** and **6,500 reference books**, along with newspapers, journals, and magazines. It uses **EASYLIB ADVANCED MULTIUSER**, offers internet-connected terminals, scanner access, **British Council Library** e-resources, a quiet reading hall, and an **SC/ST Book Bank**.\n\n**Published Library Hours:** Mon–Fri 8:30 AM – 3:30 PM | Sat 8:30 AM – 12:30 PM.',
    links: [
      { label: 'Library Page', href: '/infrastructure/library' },
      { label: 'Infrastructure Overview', href: '/infrastructure' },
    ],
    followUps: [
      'What are the campus timings?',
      'Tell me about classrooms and labs',
    ],
  },
  {
    id: 'infra-auditorium-canteen',
    category: 'Infrastructure',
    title: 'Auditorium & Campus Canteen',
    keywords: [
      'auditorium', 'hall', 'seminar hall', 'stage', 'green room', 'canteen', 'cafeteria',
      'food', 'dining', 'breakfast', 'lunch', 'snacks'
    ],
    content:
      'The **College Auditorium** seats **800 people** with built-in sound, projection & AV, and 1 dedicated green room. The **Campus Canteen** provides a 20-member naturally lit vegetarian dining hall serving breakfast (idli, dosa, upma, poha), lunch (South & North Indian meals), and snacks (Mon–Fri 8:30 AM – 3:30 PM; Sat 8:30 AM – 12:30 PM).',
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
      'Sports Facilities include **Indoor sports** (Table Tennis, Chess, Carrom, Gymnasium with Physical Education Director guidance, and Yoga) and **Outdoor sports** (Kabaddi, Throwball, Volleyball, and Shuttle Badminton). In 2025–26 records, students won Gold Medals in BCU Intercollegiate Judo and Tamil Nadu State Boxing, and 2nd place in Intercollegiate Yoga (All India Inter-University participant).',
    links: [
      { label: 'Sports Facilities', href: '/infrastructure/sports-facilities' },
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
      'SJR College for Women supports holistic student development through **Student Support & Mentoring**, **Clubs** (NSS, NCC, Film Club, Health Club, Sports Club, Literary Club), **Student Council**, **Alumni Association**, **Placement Cell**, **Research Promotion Cell**, **SC/ST Cell**, **Disciplinary Committee**, and **Anti-Ragging Cell**.',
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
      'The Placement Cell **"Disha"** prepares final-year students through employability & soft-skills training (KSDC / Nandi Foundation), mock interviews, aptitude coaching, and campus drives. Documented partners and recruiters include **Q-Spiders Campus Connect** (19 BCA/B.Sc CS students placed in Jan 2024; 20 B.Com/BBA students placed in Apr 2024), **Magic Bus India Foundation** (Tech Mahindra, Flipkart, Myntra, Paytm), **ICICI Prudential Life Insurance**, and **DBWH Mega Job Fair**.',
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
      'The Research & Development Cell fosters academic inquiry across departments through faculty publications, research guidance, patents, and student research projects. College records document **43 workshops, seminars, and conferences** conducted between 2017–18 and 2021–22.',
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
      'The Media Centre showcases campus life through **Events & Activities**, **College News & Announcements**, **Photo Gallery** (Infrastructure, Labs, Sports, and Events), and **Video Gallery** featuring campus programmes and highlights.',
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
      "SJR College for Women is located at **1/D, 59th 'C' Cross Rd, IV 'M' Block, Gopalapura, Rajajinagar, Bengaluru, Karnataka 560023**.\n\n- **Phone:** (+91) 80 2338 1734 / 2335 9474\n- **General Email:** sjrwomenscollege@gmail.com\n- **Principal Email:** principal@sjrcw.edu.in\n- **IQAC Email:** iqac.sjrcw@gmail.com\n- **Office Timings:** Mon–Fri 8:30 AM – 3:30 PM | Sat 8:30 AM – 12:30 PM",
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
  'What documents are required for admission?',
  'What scholarships are offered?',
  'What facilities does the college provide?',
  'What placement opportunities are available?',
  'How can I contact the college?',
];
