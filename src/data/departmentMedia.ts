import type { DepartmentSlug } from './navigation/departmentsMenuData';

export interface DeptPhoto {
  src: string;
  caption: string;
}

export interface DeptFacility {
  title: string;
  description: string;
}

export interface SemesterOutcome {
  semester: string;
  objectives: string[];
  outcomes: string[];
}

export interface DepartmentEnrichment {
  facultyFields: string[];
  heroPhoto: DeptPhoto;
  gallery: DeptPhoto[];
  stats: { value: string; label: string }[];
  facilities: DeptFacility[];
  semesterOutcomes: SemesterOutcome[];
}

export const departmentEnrichment: Record<DepartmentSlug, DepartmentEnrichment> = {
  physics: {
    facultyFields: ['Physics'],
    heroPhoto: { src: '/images/gallery-drive/labs-3.webp', caption: 'Students conducting optical bench experiments in the Physics Lab' },
    gallery: [
      { src: '/images/departments-drive/physics-2.webp', caption: 'Optics & spectrometer practical session' },
      { src: '/images/departments-drive/physics-8.webp', caption: 'Precision measurement & data recording' },
      { src: '/images/departments-drive/physics-10.webp', caption: 'Guided laboratory observation' },
    ],
    stats: [
      { value: 'B.Sc', label: 'PMCS & PCM Streams' },
      { value: 'SEP', label: 'BCU Semester Scheme' },
      { value: 'Lab', label: 'Dedicated Physics Lab' },
    ],
    facilities: [
      { title: 'Optics & Spectrometry Bench', description: 'Equipment for wave behaviour, diffraction, and optical measurement practicals.' },
      { title: 'Electricity & Electronics Setup', description: 'Hands-on apparatus for circuit analysis, magnetism, and modern physics experiments.' },
      { title: 'Seminars & Science Exhibitions', description: 'Regular departmental seminars and student presentations on emerging physics concepts.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Build foundational concepts in mechanics, properties of matter, thermal physics, and wave optics.'],
        outcomes: ['Apply mathematical models to motion and heat experiments and record measurement uncertainty accurately.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Explore electricity, magnetism, electromagnetic induction, and geometrical & physical optics.'],
        outcomes: ['Verify circuit laws and optical phenomena using spectrometers, bridges, and precision lab instruments.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Introduce modern physics, quantum mechanics, solid-state electronics, and nuclear concepts.'],
        outcomes: ['Synthesize experimental data, plot analytical graphs, and pursue research or technical instrumentation roles.'],
      },
    ],
  },
  chemistry: {
    facultyFields: ['Chemistry'],
    heroPhoto: { src: '/images/gallery-drive/labs-2.webp', caption: 'Volumetric & analytical practicals in the Chemistry Laboratory' },
    gallery: [
      { src: '/images/departments-drive/chemistry-2.webp', caption: 'Titration & volumetric analysis' },
      { src: '/images/departments-drive/chemistry-3.webp', caption: 'Organic & inorganic reaction observation' },
      { src: '/images/departments-drive/chemistry-8.webp', caption: 'Guided chemical testing & safety practice' },
    ],
    stats: [
      { value: 'B.Sc', label: 'PCM, CBBt & CBZ' },
      { value: 'SEP', label: 'BCU Practical Curriculum' },
      { value: 'Lab', label: 'Analytical Chemistry Lab' },
    ],
    facilities: [
      { title: 'Volumetric & Qualitative Lab', description: 'Workbenches equipped for titration, salt analysis, and physical chemistry measurements.' },
      { title: 'Organic & Green Chemistry', description: 'Practical grounding in organic synthesis, environmental testing, and lab safety.' },
      { title: 'Seminars & Faculty Talks', description: 'Student seminars on electrochemistry and invited academic exchange sessions.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Establish core principles of atomic structure, chemical bonding, periodicity, and basic organic reactions.'],
        outcomes: ['Perform volumetric titrations safely and balance quantitative reaction equations with precision.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Study chemical thermodynamics, kinetics, electrochemistry, and functional group transformations.'],
        outcomes: ['Measure physical properties of solutions and interpret qualitative inorganic & organic test observations.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Cover analytical chemistry, coordination compounds, spectroscopy, and green chemistry applications.'],
        outcomes: ['Apply analytical methods for quality testing, environmental analysis, and postgraduate chemistry research.'],
      },
    ],
  },
  mathematics: {
    facultyFields: ['Mathematics'],
    heroPhoto: { src: '/images/departments-drive/classroom-229.webp', caption: 'Interactive problem-solving & mathematical modelling lecture' },
    gallery: [
      { src: '/images/departments-drive/classroom-229.webp', caption: 'Analytical mathematics classroom session' },
      { src: '/images/departments-drive/cs-2.webp', caption: 'Computational verification in the computing lab' },
      { src: '/images/gallery-drive/infra-2.webp', caption: 'Reference books & journals in the Central Library' },
    ],
    stats: [
      { value: 'B.Sc', label: 'PMCS & PCM Core' },
      { value: 'Lab', label: 'Mathematics Computing' },
      { value: 'SEP', label: 'Proof & Modelling' },
    ],
    facilities: [
      { title: 'Mathematics Computing Lab', description: 'Computing facilities to verify algebraic, calculus, and differential equation outputs.' },
      { title: 'Aptitude & Quiz Club', description: 'Quantitative aptitude workshops and National Mathematics Day competitions.' },
      { title: 'Reference Collection', description: 'Dedicated mathematics textbooks and competitive exam guides in the Central Library.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Develop fluency in algebra, matrices, systems of linear equations, and differential calculus.'],
        outcomes: ['Construct rigorous mathematical proofs and solve algebraic and calculus problems step by step.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Examine integral calculus, ordinary & partial differential equations, and real analysis.'],
        outcomes: ['Model physical and quantitative systems analytically and verify results using Mathematics Lab computing tools.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Explore abstract algebra, vector calculus, geometry, probability, and descriptive statistics.'],
        outcomes: ['Apply quantitative modelling, statistical reasoning, and problem-solving to data analysis and higher study.'],
      },
    ],
  },
  botany: {
    facultyFields: ['Botany', 'Bio-Technology'],
    heroPhoto: { src: '/images/departments-drive/botany-3.webp', caption: 'Spacious Botany & Life Sciences Laboratory' },
    gallery: [
      { src: '/images/departments-drive/botany-5.webp', caption: 'Faculty guiding plant specimen & microscopy study' },
      { src: '/images/gallery-drive/labs-4.webp', caption: 'Biotechnology & life sciences lab session' },
      { src: '/images/departments-drive/biotech-6.webp', caption: 'Microscopic observation & botanical classification' },
    ],
    stats: [
      { value: 'B.Sc', label: 'CBBt & CBZ Combinations' },
      { value: 'Lab', label: 'Botany & Biotech Labs' },
      { value: 'SEP', label: 'Field & Specimen Study' },
    ],
    facilities: [
      { title: 'Botany Specimen & Microscopy Lab', description: 'Equipped for algae, fungi, bryophyte, and vascular plant anatomy and taxonomy.' },
      { title: 'Biotechnology Integration', description: 'Shared life-science instrumentation supporting plant tissue culture and genetics exercises.' },
      { title: 'Ecological & Genetic Projects', description: 'Student presentations on ecological instruments and applied plant sciences.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Introduce microbial diversity, algae, fungi, bryophytes, and foundational plant classification.'],
        outcomes: ['Identify plant and microbial specimens microscopically and prepare accurate botanical diagrams.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Study pteridophytes, gymnosperms, angiosperm taxonomy, plant anatomy, and embryology.'],
        outcomes: ['Use classification keys and anatomical sections to relate plant structure to ecological adaptation.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Cover plant physiology, genetics, molecular biology, ecology, and applied biotechnology.'],
        outcomes: ['Design ecological observations, solve genetic problems, and pursue plant science or conservation pathways.'],
      },
    ],
  },
  zoology: {
    facultyFields: ['Botany', 'Bio-Technology'],
    heroPhoto: { src: '/images/departments-drive/biotech-3.webp', caption: 'Life sciences practical investigation & instrumentation' },
    gallery: [
      { src: '/images/departments-drive/biotech-6.webp', caption: 'Microscopy & comparative specimen analysis' },
      { src: '/images/gallery-drive/labs-4.webp', caption: 'Life sciences laboratory session' },
      { src: '/images/departments-drive/botany-3.webp', caption: 'Biological sciences laboratory workbench' },
    ],
    stats: [
      { value: 'B.Sc', label: 'CBZ Life Sciences' },
      { value: 'SEP', label: 'BCU Practical Syllabus' },
      { value: 'Webinars', label: 'National Life-Science Talks' },
    ],
    facilities: [
      { title: 'Comparative Specimen Collection', description: 'Preserved specimens, slides, and models for studying animal diversity and physiology.' },
      { title: 'Microscopy & Cytology Workstations', description: 'Hands-on microscopy for histology, genetics, and developmental biology practicals.' },
      { title: 'Seminars & National Webinars', description: 'Expert talks on physiological principles, biodiversity, and applied life sciences.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Explore non-chordate and chordate diversity, taxonomy, and comparative animal body plans.'],
        outcomes: ['Classify animal specimens and document structural adaptations through comparative tables and drawings.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Study cell biology, genetics, comparative anatomy, and animal physiology.'],
        outcomes: ['Relate cellular and physiological mechanisms to organismal function and laboratory observations.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Investigate developmental biology, evolutionary ecology, immunology, and applied zoology.'],
        outcomes: ['Interpret biological evidence, conduct biodiversity assessments, and prepare for life-science research.'],
      },
    ],
  },
  'computer-science': {
    facultyFields: ['Computer Science'],
    heroPhoto: { src: '/images/gallery-drive/labs-1.webp', caption: 'Wi-Fi enabled Computer Science Laboratory' },
    gallery: [
      { src: '/images/departments-drive/cs-2.webp', caption: 'Programming & database practical session' },
      { src: '/images/departments-drive/cs-15.webp', caption: 'Full-class computing laboratory with projector' },
      { src: '/images/departments-drive/cs-20.webp', caption: 'One-on-one faculty coding mentorship' },
    ],
    stats: [
      { value: 'BCA/B.Sc', label: 'Computing Programmes' },
      { value: 'Wi-Fi', label: 'Modern Computer Labs' },
      { value: 'Club', label: 'Techno-Vision IT Club' },
    ],
    facilities: [
      { title: 'Wi-Fi Enabled Computer Labs', description: 'Modern workstations supporting C, Java, Python, SQL, and web development practicals.' },
      { title: 'Techno-Vision IT Club', description: 'Coding contests, debugging challenges, and Industry 4.0 technical seminars.' },
      { title: 'Industry Visits & Q-Spiders Connect', description: 'Technical industry visits and pre-placement software readiness training.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Build problem-solving logic, structured programming in C/Python, and digital electronics fundamentals.'],
        outcomes: ['Write, compile, and debug modular programs for foundational algorithmic problems.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Master data structures, object-oriented programming, database management (SQL), and operating systems.'],
        outcomes: ['Design normalized relational databases and build structured software modules using modern tools.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Apply web technologies, computer networks, software engineering, and capstone project development.'],
        outcomes: ['Deliver tested full-stack applications with cyber-ethics awareness ready for IT roles or MCA study.'],
      },
    ],
  },
  english: {
    facultyFields: ['English'],
    heroPhoto: { src: '/images/gallery-drive/infra-4.webp', caption: 'Reading, discussion & literary study in the Library Reading Room' },
    gallery: [
      { src: '/images/gallery-drive/infra-4.webp', caption: 'Collaborative reading and comprehension' },
      { src: '/images/gallery-drive/infra-2.webp', caption: 'Literature & reference collection' },
      { src: '/images/departments-drive/classroom-229.webp', caption: 'Language & communication classroom' },
    ],
    stats: [
      { value: 'UG', label: 'Language & Literature' },
      { value: 'SEP', label: 'BCU English Syllabus' },
      { value: 'Club', label: 'Literary & Poster Forum' },
    ],
    facilities: [
      { title: 'Communication & Presentation Studio', description: 'Interactive sessions building spoken fluency, academic writing, and stage confidence.' },
      { title: 'British Council Library Access', description: 'Electronic books, literary journals, and language resources for deeper reading.' },
      { title: 'Literary Seminars & Exhibitions', description: 'Poster design workshops, literary exhibitions, and student paper presentations.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Strengthen listening, speaking, reading, and writing alongside introductory prose and poetry.'],
        outcomes: ['Comprehend varied texts accurately and compose clear, grammatically sound academic paragraphs.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Examine literary devices, drama, fiction, and structured critical reading across genres.'],
        outcomes: ['Annotate passages, compare literary viewpoints, and deliver evidence-based oral presentations.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Develop advanced literary criticism, editorial skills, and audience-focused professional writing.'],
        outcomes: ['Produce polished essays, reports, and critical analyses suited for media, teaching, or PG study.'],
      },
    ],
  },
  'kannada-optional-kannada': {
    facultyFields: ['Kannada'],
    heroPhoto: { src: '/images/departments-drive/kannada-showcase.webp', caption: 'Department of Kannada literary & cultural heritage showcase' },
    gallery: [
      { src: '/images/departments-drive/kannada-showcase.webp', caption: 'Department of Kannada heritage display' },
      { src: '/images/gallery-drive/infra-4.webp', caption: 'Kannada periodicals & reading room' },
      { src: '/images/gallery-drive/events-1.webp', caption: 'Faculty & cultural celebration' },
    ],
    stats: [
      { value: 'UG', label: 'Language & Optional Kannada' },
      { value: 'Ph.D.', label: 'Research-Active Faculty' },
      { value: 'SEP', label: 'Literary Heritage' },
    ],
    facilities: [
      { title: 'Kannada Literary Archive & Display', description: 'Curated showcase celebrating classical and modern Kannada writers and Karnataka culture.' },
      { title: 'Seminars & Kavi Goshti', description: 'Departmental seminars, poetry readings, and Kannada Rajyotsava cultural programmes.' },
      { title: 'Ph.D. Faculty Mentorship', description: 'Guidance from published Kannada scholars on literary criticism and creative writing.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Build fluency in Kannada grammar, functional usage, modern prose, and lyrical poetry.'],
        outcomes: ['Read and write Kannada with grammatical accuracy and appreciate contemporary literary expression.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Explore medieval and classical Kannada literature, vachana traditions, and literary forms.'],
        outcomes: ['Interpret poetic imagery, cultural context, and social themes across historical periods.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Engage in Kannada literary criticism, cultural documentation, and Optional Kannada specialization.'],
        outcomes: ['Author structured critical essays, translations, and cultural analyses for media or higher study.'],
      },
    ],
  },
  hindi: {
    facultyFields: ['Hindi'],
    heroPhoto: { src: '/images/gallery-drive/infra-3.webp', caption: 'Interactive Hindi language & literature session' },
    gallery: [
      { src: '/images/gallery-drive/infra-3.webp', caption: 'Classroom seminar & discussion' },
      { src: '/images/gallery-drive/infra-2.webp', caption: 'Hindi literature & reference section' },
      { src: '/images/gallery-drive/infra-4.webp', caption: 'Reading room study session' },
    ],
    stats: [
      { value: 'UG', label: 'Hindi Language Studies' },
      { value: '13+', label: 'Faculty Publications' },
      { value: 'SEP', label: 'Literature & Translation' },
    ],
    facilities: [
      { title: 'Prose, Poetry & Grammar Practice', description: 'Structured sessions strengthening expression, summary writing, and literary analysis.' },
      { title: 'Administrative & Functional Hindi', description: 'Practical training in official terminology, translation, and media register.' },
      { title: 'Hindi Diwas & Literary Seminars', description: 'Annual seminars on Hindi literary history and student elocution events.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Strengthen Hindi grammar, sentence usage, and comprehension of modern Hindi prose and poetry.'],
        outcomes: ['Communicate clearly in spoken and written Hindi across everyday and academic contexts.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Introduce functional Hindi, administrative terminology, and summary writing techniques.'],
        outcomes: ['Draft accurate official correspondence, summaries, and translations between Hindi and English.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Examine the history of Hindi literature, literary criticism, and media communication registers.'],
        outcomes: ['Analyse classic and modern Hindi texts critically for careers in media, editing, or higher study.'],
      },
    ],
  },
  sanskrit: {
    facultyFields: ['Sanskrit'],
    heroPhoto: { src: '/images/gallery-drive/infra-2.webp', caption: 'Classical texts & reference collection in the Central Library' },
    gallery: [
      { src: '/images/gallery-drive/infra-2.webp', caption: 'Library reference aisles' },
      { src: '/images/departments-drive/classroom-229.webp', caption: 'Guided textual & grammar class' },
      { src: '/images/submitted-infra/campus-alt2.webp', caption: 'Sri Jagadguru Renukacharya heritage shrine on campus' },
    ],
    stats: [
      { value: 'UG', label: 'Classical Sanskrit' },
      { value: '20+ Yrs', label: 'Teaching Experience' },
      { value: 'SEP', label: 'Text & Translation' },
    ],
    facilities: [
      { title: 'Guided Textual Reading', description: 'Step-by-step grammatical breakdown and contextual translation of classical Sanskrit works.' },
      { title: 'Cultural & Wellness Webinars', description: 'Departmental webinars connecting traditional Sanskrit wisdom with contemporary well-being.' },
      { title: 'Reference Lexicons & Texts', description: 'Access to Sanskrit dictionaries, commentaries, and classical literature in the library.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Introduce Sanskrit phonology, sandhi, basic declensions, and accessible classical verses.'],
        outcomes: ['Read simple Sanskrit passages accurately and identify foundational grammatical word forms.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Study classical kavya, prose narratives, samasa, and sentence-level translation methods.'],
        outcomes: ['Break down complex sentences and translate literary passages while preserving contextual meaning.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Explore philosophical, dramatic, and cultural traditions in Sanskrit textual heritage.'],
        outcomes: ['Compare commentaries and interpret classical texts for linguistics, heritage, or postgraduate study.'],
      },
    ],
  },
  history: {
    facultyFields: ['English'],
    heroPhoto: { src: '/images/gallery-drive/infra-1.webp', caption: 'SJR College for Women campus in Rajajinagar, Bengaluru' },
    gallery: [
      { src: '/images/gallery-drive/infra-1.webp', caption: 'Main academic building' },
      { src: '/images/gallery-drive/infra-2.webp', caption: 'Historical archives & reference books' },
      { src: '/images/departments-drive/classroom-229.webp', caption: 'Interactive history & map-work class' },
    ],
    stats: [
      { value: 'B.A.', label: 'History & Heritage' },
      { value: 'SEP', label: 'Source & Map Analysis' },
      { value: '1990', label: 'Founding Discipline' },
    ],
    facilities: [
      { title: 'Historical Geography & Map Work', description: 'Timeline, map, and primary-source exercises tracing Indian and world developments.' },
      { title: 'South Indian Heritage Focus', description: 'Special attention to Karnataka history, regional architecture, and cultural traditions.' },
      { title: 'Special Lectures & Competitive Prep', description: 'Guest lectures on historical themes supporting civil services and public-policy pathways.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Examine early Indian societies, archaeological evidence, and foundational historical sources.'],
        outcomes: ['Evaluate primary written and material remains and place developments on chronological timelines.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Study medieval Indian institutions, South Indian heritage, art, and regional architecture.'],
        outcomes: ['Use historical geography and map work to connect political shifts with cultural traditions.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Analyse modern Indian and European history, historiography, and evidence-based argument.'],
        outcomes: ['Construct well-documented historical essays suited for archives, education, and civil services.'],
      },
    ],
  },
  economics: {
    facultyFields: ['Commerce'],
    heroPhoto: { src: '/images/departments-drive/commerce-480.webp', caption: 'Students analysing economic indicators & policy data' },
    gallery: [
      { src: '/images/departments-drive/commerce-480.webp', caption: 'Data interpretation & group study' },
      { src: '/images/gallery-drive/infra-4.webp', caption: 'Financial & economic dailies in the reading room' },
      { src: '/images/departments-drive/classroom-229.webp', caption: 'Microeconomics & macroeconomics lecture' },
    ],
    stats: [
      { value: 'B.A.', label: 'Micro, Macro & Policy' },
      { value: 'SEP', label: 'Indian Economy Focus' },
      { value: 'Prep', label: 'Competitive Exam Sessions' },
    ],
    facilities: [
      { title: 'Data & Policy Interpretation', description: 'Working with economic indicators, national income tables, and graphical models.' },
      { title: 'Competitive Exam Orientation', description: 'Departmental sessions preparing students for banking, UPSC/KPSC, and analytical tests.' },
      { title: 'Periodicals & Economic Journals', description: 'Daily financial newspapers and economics journals in the library reading room.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Build microeconomic foundations covering consumer behaviour, demand, supply, and market structures.'],
        outcomes: ['Use graphs and equations to explain price determination and household or firm choices.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Study macroeconomics, national income accounting, monetary systems, and fiscal policy.'],
        outcomes: ['Interpret macroeconomic indicators, inflation trends, and employment data using standard tables.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Analyse Indian economic development, international trade, and public policy evaluation.'],
        outcomes: ['Evaluate policy trade-offs with empirical evidence for careers in research, banking, or public service.'],
      },
    ],
  },
  commerce: {
    facultyFields: ['Commerce'],
    heroPhoto: { src: '/images/gallery-drive/events-2.webp', caption: 'Department of Commerce academic & placement orientation' },
    gallery: [
      { src: '/images/departments-drive/commerce-480.webp', caption: 'Commerce students working on accounting & tax exercises' },
      { src: '/images/gallery-drive/events-2.webp', caption: 'Department of Commerce seminar session' },
      { src: '/images/submitted-infra/computer-lab-2.webp', caption: 'Tally Prime with GST & Excel computing lab' },
    ],
    stats: [
      { value: 'B.Com', label: 'Core & BDA (2026–27)' },
      { value: 'Lab', label: 'Business Laboratory' },
      { value: 'Add-On', label: 'Tally Prime + GST' },
    ],
    facilities: [
      { title: 'Functional Business Laboratory', description: 'Hands-on familiarity with banking instruments, invoices, vouchers, and corporate filings.' },
      { title: 'Tally Prime, GST & Excel Training', description: 'Industry-aligned accounting software and spreadsheet modelling certifications.' },
      { title: 'Employability & Disha Placement', description: 'Regular commerce seminars, BFSI training, and corporate campus recruitment drives.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Establish core foundations in financial accounting, business management, and commercial law.'],
        outcomes: ['Record business transactions accurately and prepare basic financial statements under accounting norms.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Develop competence in corporate accounting, cost accounting, banking workflows, and company law.'],
        outcomes: ['Calculate product and process costs and handle Business Lab commercial & banking documentation.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Master direct & indirect taxation (GST), auditing, financial management, and Tally Prime tools.'],
        outcomes: ['Prepare tax computations, audit reports, and financial analyses for corporate, CA/CMA, or M.Com roles.'],
      },
    ],
  },
  'business-administration': {
    facultyFields: ['Management'],
    heroPhoto: { src: '/images/gallery-drive/events-3.webp', caption: 'Applied management & skill-development workshop' },
    gallery: [
      { src: '/images/gallery-drive/events-3.webp', caption: 'Practical management & entrepreneurship workshop' },
      { src: '/images/gallery-drive/events-2.webp', caption: 'Business & management seminar' },
      { src: '/images/gallery-drive/events-4.webp', caption: 'Faculty & student leadership review' },
    ],
    stats: [
      { value: 'BBA', label: 'Management Programme' },
      { value: 'Forum', label: '“Enable” Forum' },
      { value: 'KSDC', label: 'Soft Skills & BFSI' },
    ],
    facilities: [
      { title: '“Enable” Management Forum', description: 'Student-driven platform for business quizzes, case studies, debates, and management games.' },
      { title: 'Event & Industry Workshops', description: 'Workshops on event management, marketing strategy, and structured industrial visits.' },
      { title: 'KSDC Employability Training', description: 'Soft skills, communication, and interview readiness in association with KSDC.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Introduce principles of management, organizational behaviour, business economics, and accounting.'],
        outcomes: ['Explain organizational structures, team dynamics, and foundational business financial records.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Explore marketing management, human resource practices, operations, and business communication.'],
        outcomes: ['Analyse customer needs, HR workflows, and business cases through Enable Management Forum exercises.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Focus on strategic management, entrepreneurship, corporate finance, and industry project exposure.'],
        outcomes: ['Formulate actionable business plans and lead teams for management roles or MBA/startup pathways.'],
      },
    ],
  },
  mcom: {
    facultyFields: ['M.Com'],
    heroPhoto: { src: '/images/gallery-drive/events-4.webp', caption: 'Postgraduate Commerce faculty & academic review' },
    gallery: [
      { src: '/images/gallery-drive/infra-2.webp', caption: 'PG reference & research library collection' },
      { src: '/images/gallery-drive/events-4.webp', caption: 'Departmental academic planning & mentoring' },
      { src: '/images/submitted-infra/computer-lab-1.webp', caption: 'Research & statistical analysis computing lab' },
    ],
    stats: [
      { value: '100%', label: 'Pass Record (Since 2014–15)' },
      { value: '90%+', label: 'Distinction (CGPA)' },
      { value: '40', label: 'Annual PG Intake' },
    ],
    facilities: [
      { title: 'Research Methodology & Stock Market Workshops', description: 'Focused workshops on empirical research design, statistical tools, and capital markets.' },
      { title: '“Utkarsha” Department Newsletter', description: 'Student-faculty publication showcasing articles, financial insights, and university toppers.' },
      { title: 'Industrial Visits & Final-Semester Report', description: 'Compulsory industrial exposure paired with structured project report mentoring.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Advance knowledge in corporate financial reporting, monetary economics, and organizational strategy.'],
        outcomes: ['Evaluate complex financial statements and macroeconomic trends using postgraduate analytical frameworks.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Specialize in Accounting & Taxation or Finance & Banking alongside Business Research Methodology and industrial study.'],
        outcomes: ['Design empirical research studies, prepare industrial project reports, and excel in finance, tax, or NET/Ph.D. paths.'],
      },
    ],
  },
  'physical-education': {
    facultyFields: ['Physical Education'],
    heroPhoto: { src: '/images/gallery-drive/sports-1.webp', caption: 'Outdoor throwball & team sports on the college ground' },
    gallery: [
      { src: '/images/gallery-drive/sports-2.webp', caption: 'Intercollegiate outdoor sports practice' },
      { src: '/images/gallery-drive/sports-3.webp', caption: 'College gymnasium & cardio equipment' },
      { src: '/images/gallery-drive/sports-4.webp', caption: 'Indoor fitness & strength training' },
    ],
    stats: [
      { value: '2025–26', label: 'Judo, Boxing & Yoga Medals' },
      { value: 'Indoor', label: 'Gym, TT, Chess & Carrom' },
      { value: 'Outdoor', label: 'Throwball, Kabaddi & Volleyball' },
    ],
    facilities: [
      { title: 'Indoor Sports & Gymnasium', description: 'Dedicated gymnasium, table tennis, chess, carrom, and guided yoga sessions.' },
      { title: 'Outdoor Courts & Grounds', description: 'Practice and competitive training for kabaddi, throwball, volleyball, and badminton.' },
      { title: 'University & National Representation', description: '2025–26 Gold Medals in Judo & Boxing and All India Inter-University Yoga representation.' },
    ],
    semesterOutcomes: [
      {
        semester: 'Semesters I & II',
        objectives: ['Build foundational physical fitness, movement mechanics, rules of indoor/outdoor games, and yoga basics.'],
        outcomes: ['Demonstrate safe warm-up, conditioning habits, and teamwork across campus sports disciplines.'],
      },
      {
        semester: 'Semesters III & IV',
        objectives: ['Develop sports psychology awareness, tactical coordination, and competitive game strategies.'],
        outcomes: ['Apply focus, stress-management, and team communication during intercollegiate tournaments.'],
      },
      {
        semester: 'Semesters V & VI',
        objectives: ['Strengthen training principles, officiating skills, fitness leadership, and athletic performance review.'],
        outcomes: ['Lead campus teams, organize sporting events, and pursue coaching, wellness, or university-level sport.'],
      },
    ],
  },
};
