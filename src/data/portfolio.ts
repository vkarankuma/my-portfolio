export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
  spanClass?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  label: string;
  subtitle: string;
  description: string;
  problemHeading: string;
  problem: string;
  keyFeatures?: string[];
  contributions: string[];
  techStack?: string[];
  focusAreas?: string[];
  transparencyNote: string;
  githubUrl?: string;
  demoUrl?: string;
  researchReportUrl?: string;
  researchReportFileName?: string;
  researchReportPendingNote?: string;
  ctaLabel?: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imageCaption?: string;
  imageAspectClass?: string;
  imageStageBg?: string;
  accent: 'emerald' | 'cyan';
}

export interface LearningGoal {
  number: string;
  title: string;
  description: string;
  focusAreas: readonly string[];
}

export interface InterestItem {
  label: string;
  targetId: string;
  targetHint: string;
}

export interface ConceptFlowStep {
  id: string;
  label: string;
  challenge: string;
}

/**
 * Central portfolio content configuration.
 * - Update `contact.email` with your real email address when ready.
 * - Place your actual Wispr Flow PDF at `/public/certificates/wispr-flow-certificate.pdf`
 *   and set `experience.event.certificateUrl` to `"/certificates/wispr-flow-certificate.pdf"`.
 */
export const portfolioData = {
  monogram: 'KV',
  name: 'Karan Vishwakarma',
  tagline: 'Building. Exploring. Learning.',
  availability: 'Open to Learning Opportunities',

  // Navigation ordered to match the reorganized portfolio flow:
  // Home -> Projects -> Experience -> Skills -> About -> Learning Journey -> Contact
  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'learning-journey', label: 'Learning Journey', href: '#learning-journey' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] as NavItem[],

  footerNavItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] as NavItem[],

  hero: {
    eyebrow: "HELLO, WORLD! I'M",
    heading: 'Karan Vishwakarma',
    rotatingHeadlines: [
      'Computer Science Student',
      'AI/ML Enthusiast',
      'Aspiring Software Engineer',
      'Technology Explorer',
    ],
    introduction:
      "I'm a B.Tech student passionate about technology, artificial intelligence, and building solutions for real-world problems. Currently exploring AI-powered applications while strengthening my software engineering fundamentals.",
    primaryCta: {
      label: 'Explore My Work',
      href: '#projects',
    },
    secondaryCta: {
      label: "Let's Connect",
      href: '#contact',
    },
  },

  projects: {
    heading: 'Featured Projects',
    subtitle: 'Projects, experiments and ideas driven by curiosity.',
    items: [
      {
        id: 'ecovoice',
        index: '01',
        title: 'EcoVoice',
        category: 'Hackathon Project',
        label: 'AI-Assisted Development',
        subtitle: 'Voice-Based Waste Segregation Assistant',
        description:
          'EcoVoice is a multilingual, voice-first waste segregation assistant designed to help people identify appropriate disposal methods for household, electronic, and hazardous waste.',
        problemHeading: 'Problem',
        problem:
          'People often struggle to identify the correct disposal methods for different types of waste, particularly electronic and hazardous waste.',
        keyFeatures: [
          'Voice-based waste-related queries.',
          'Multilingual interface supporting English, Hindi and Telugu.',
          'AI-powered waste segregation assistance.',
          'Collection-centre discovery.',
          'Activity history and user profile.',
        ],
        contributions: [
          'Used AI-assisted development to build the application.',
          'Handled project setup and configuration.',
          'Worked on integration and application testing.',
          'Performed troubleshooting during development.',
        ],
        techStack: [
          'Python',
          'React',
          'TypeScript',
          'FastAPI',
          'Google Gemini API',
          'Docker',
        ],
        transparencyNote:
          'Primarily AI-generated code (AI-assisted development), with my involvement focused on project setup, configuration, integration, testing, and troubleshooting.',
        githubUrl: 'https://github.com/vkarankuma/Eco_Voice',
        demoUrl: 'https://youtu.be/SZ1MVsADla0?si=P2iGoY4Vn8Bumk-X',
        ctaLabel: 'GitHub Repository',
        imageSrc: '/assets/aistudio/image_05de6102.png',
        imageAlt:
          'Actual EcoVoice application screenshot showing the Collection Centres map view across India, language selector (English, Hindi, Telugu), demo facility listings, and bottom navigation bar.',
        imageWidth: 1501,
        imageHeight: 886,
        imageCaption: 'Actual EcoVoice application screenshot — Collection Centres view',
        imageAspectClass: 'aspect-[1501/886]',
        imageStageBg: 'bg-[#F3FAF6]',
        accent: 'emerald',
      },
      {
        id: 'medinova',
        index: '02',
        title: 'MediNova',
        category: 'Research & Concept',
        label: 'Research & Proposal Stage',
        subtitle: 'AI-Assisted Emergency Triage & Coordination Platform',
        description:
          'MediNova is a research-based concept exploring how AI-assisted emergency triage can be combined with real-time hospital and ambulance coordination. My research examines delays in emergency assessment, hospital discovery, and coordination, and proposes an integrated platform to help address these challenges. The report also reviews existing systems, proposed modules, and the potential impact on emergency healthcare.',
        problemHeading: 'Problem Explored',
        problem:
          'Emergency situations require timely assessment and prioritization of patients to support appropriate emergency response.',
        contributions: [
          'Idea development and research.',
          'Reviewed existing systems and identified coordination delays.',
          'Proposed integrated triage, hospital discovery, and ambulance coordination modules.',
        ],
        focusAreas: [
          'Healthcare Technology',
          'Emergency Response',
          'Patient Triage',
          'Applied Research',
        ],
        transparencyNote:
          'This is a research and proposal-stage concept. I have not developed or deployed the complete application.',
        researchReportUrl:
          '/assets/aistudio/AI-Emergency-Triage-Coordination-Platform-Research-Report_e84b824c.pdf',
        researchReportFileName: 'AI-Emergency-Triage-Coordination-Platform-Research-Report.pdf',
        researchReportPendingNote: '',
        imageSrc: '/assets/aistudio/image_889494fd.png',
        imageAlt:
          'Conceptual illustration for MediNova depicting an ambulance, emergency hospital response, and AI-assisted patient triage workflow stages.',
        imageWidth: 1536,
        imageHeight: 1024,
        imageCaption: 'Conceptual illustration — not an actual application screenshot',
        imageAspectClass: 'aspect-[3/2]',
        imageStageBg: 'bg-[#070E1A]',
        accent: 'cyan',
      },
    ] as ProjectItem[],
    mediNovaFlow: [
      {
        id: 'triage',
        label: 'Patient Triage',
        challenge:
          'Exploring timely emergency assessment and prioritization of patients before hospital arrival.',
      },
      {
        id: 'hospital',
        label: 'Hospital Discovery',
        challenge:
          'Addressing delays in identifying suitable hospitals equipped for urgent emergency care.',
      },
      {
        id: 'ambulance',
        label: 'Ambulance Sync',
        challenge:
          'Examining real-time coordination between ambulances and receiving hospital teams.',
      },
    ] as ConceptFlowStep[],
  },

  ecoVoiceDetails: {
    id: 'ecovoice-details',
    heading: 'EcoVoice – Project Overview',
    category: 'Hackathon Project',
    label: 'AI-Assisted Development',
    subtitle: 'Voice-Based Waste Segregation Assistant',
    description:
      'EcoVoice is a multilingual, voice-first waste segregation assistant designed to help people identify appropriate disposal methods for household, electronic, and hazardous waste.',
    problemStatement:
      'People often struggle to identify the correct disposal methods for different types of waste, particularly electronic and hazardous waste.',
    keyFeatures: [
      'Voice-based waste-related queries.',
      'Multilingual interface supporting English, Hindi, and Telugu.',
      'AI-powered waste segregation assistance.',
      'Collection-centre discovery.',
      'Activity history and user profile.',
    ],
    contributions: [
      'Used AI-assisted development to build the application.',
      'Handled project setup and configuration.',
      'Worked on integration and application testing.',
      'Performed troubleshooting during development.',
    ],
    techStack: [
      'Python',
      'React',
      'TypeScript',
      'FastAPI',
      'Google Gemini API',
      'Docker',
    ],
    developmentApproach:
      'Primarily AI-generated code (AI-assisted development), with my involvement focused on project setup, configuration, integration, testing, and troubleshooting.',
    stackDisclaimer:
      'Listing these technologies describes the EcoVoice project stack and does not imply independent proficiency in every technology.',
    githubUrl: 'https://github.com/vkarankuma/Eco_Voice',
    demoUrl: 'https://youtu.be/SZ1MVsADla0?si=P2iGoY4Vn8Bumk-X',
    imageSrc: '/assets/aistudio/Screenshot_2026-12-20_191223_10de3a27.png',
    imageAlt:
      'Actual EcoVoice voice assistant screenshot displaying the EcoVoice branding, multilingual EN/Hindi/Telugu selector, Ask EcoVoice microphone interface, and bottom navigation.',
    imageCaption: 'Actual EcoVoice application screenshot — Voice interface',
  },

  experience: {
    heading: 'Experience & Hackathons',
    subtitle: 'Events where I explored ideas and built with emerging technology.',
    event: {
      title: 'Wispr Flow × Scaler – India Runs on Voice Grand Finale',
      participation: 'Certificate of Participation',
      date: '13 December 2026',
      description:
        'Participated in the India Runs on Voice Grand Finale, submitting the EcoVoice voice-based waste segregation assistant and contributing ideas focused on voice-based technology and its real-world possibilities.',
      eventImageSrc: '/assets/aistudio/Screenshot_2026-12-20_190311_1cc7788b.png',
      eventImageAlt:
        'SCALER × Flow India Runs on Voice hackathon landing page showing the tagline India has a billion voices, Build for them, event dates, and a voice-map of India.',
      eventImageCaption: 'Wispr Flow × Scaler — India Runs on Voice Hackathon',
      certificatePreviewSrc: '/certificates/wispr-flow-certificate-preview.jpg',
      certificatePreviewAlt:
        'Wispr Flow × Scaler Certificate of Participation awarded to Karan Vishwakarma for the India Runs on Voice Grand Finale, dated 13 December 2026.',
      certificateUrl: '/certificates/Participation-certificate-Karan-Vishwakarma.pdf',
      certificateFileName: 'Participation-certificate-Karan-Vishwakarma.pdf',
    },
  },

  skills: {
    heading: 'Technical Skills',
    subtitle: "The fundamentals I'm building my engineering journey on.",
    categories: [
      {
        id: 'programming',
        title: 'Programming',
        items: ['Python', 'C'],
      },
      {
        id: 'database',
        title: 'Database',
        items: ['MySQL'],
      },
      {
        id: 'fundamentals',
        title: 'Computer Science Fundamentals',
        items: ['Programming Fundamentals', 'Basic Data Structures and Algorithms'],
      },
      {
        id: 'tools',
        title: 'Development Tools',
        items: ['Git', 'GitHub'],
      },
    ] as SkillCategory[],
    currentlyLearningHeading: 'Currently Learning',
    currentlyLearning: [
      'Java',
      'Advanced Python Problem Solving',
      'Data Structures and Algorithms',
      'Database Management Concepts',
    ],
  },

  about: {
    heading: 'About Me',
    subtitle: 'A brief look at my background and what drives my curiosity.',
    shortParagraphs: [
      "I'm Karan Vishwakarma, a second-year B.Tech student specializing in Computer Science and Engineering (AI & ML) at Swami Vivekananda Institute of Technology.",
      "I'm interested in artificial intelligence, software development and exploring how technology can solve real-world problems.",
      "Currently, I'm focused on strengthening my programming fundamentals, problem-solving abilities and understanding of AI/ML.",
    ],
    readMoreLabel: 'Read More About Me',
    paragraphs: [
      "I'm Karan Vishwakarma, a second-year B.Tech student pursuing Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at Swami Vivekananda Institute of Technology.",
      "I'm interested in artificial intelligence, software development, and exploring how technology can solve practical problems.",
      'My interest in technology has encouraged me to participate in hackathons, experiment with AI-assisted development, and explore ideas across different domains.',
      "I've worked on a voice-based waste segregation assistant called EcoVoice and explored an emergency ambulance triage concept through MediNova.",
      "Currently, I'm focused on strengthening my programming fundamentals, Data Structures and Algorithms, database concepts, and independent problem-solving abilities.",
      'My long-term interests include AI/ML engineering, open-source development, and applied research.',
    ],
    education: {
      institution: 'Swami Vivekananda Institute of Technology',
      degree: 'Bachelor of Technology (B.Tech)',
      branch: 'Computer Science and Engineering – Artificial Intelligence and Machine Learning',
      expectedGraduation: '2029',
      status: 'Second-Year Undergraduate',
    },
  },

  aboutPage: {
    heading: 'More About Me',
    eyebrow: 'About Karan Vishwakarma',
    subtitle:
      'Background, academic focus, areas of curiosity, and the foundations guiding my journey in computer science and AI/ML.',
    interestsHeading: 'Areas of Interest',
    interests: [
      'Artificial Intelligence and Machine Learning',
      'AI Agents and Agentic Systems',
      'Software Engineering',
      'Data Structures and Algorithms',
      'Open-Source Development',
      'Applied Research',
      'Healthcare and Environmental Technology',
    ],
    learningHeading: 'Current Learning Journey',
    learningItems: [
      'Strengthening Python and Java programming.',
      'Improving Data Structures and Algorithms.',
      'Developing database and SQL knowledge.',
      'Exploring AI/ML through practical implementation.',
      'Preparing for Google Summer of Code 2027.',
      'Exploring research internship opportunities.',
    ],
  },

  learningJourney: {
    heading: 'Currently on My Learning Journey',
    subtitle: 'Building strong technical foundations, one step at a time.',
    introduction:
      "I'm currently prioritizing the fundamentals required to become a capable software engineer and eventually work in AI/ML.",
    imageSrc: '/src/assets/images/learning_journey_visual_1797773264021.jpg',
    imageAlt:
      'Minimalist dark stepped glass architecture blocks connected by subtle violet and cyan pathways representing technical growth.',
    goals: [
      {
        number: '01',
        title: 'Programming Fundamentals',
        description: 'Strengthening Python and Java programming.',
        focusAreas: ['Python', 'Java', 'Programming Fundamentals'],
      },
      {
        number: '02',
        title: 'Problem Solving',
        description: 'Improving Data Structures and Algorithms and independent problem-solving.',
        focusAreas: [
          'Basic Data Structures and Algorithms',
          'Advanced Python Problem Solving',
          'Independent problem-solving',
        ],
      },
      {
        number: '03',
        title: 'Database Fundamentals',
        description: 'Developing SQL and database knowledge.',
        focusAreas: ['MySQL', 'Database Management Concepts', 'SQL'],
      },
      {
        number: '04',
        title: 'AI and Machine Learning',
        description: 'Exploring AI/ML through practical implementation.',
        focusAreas: [
          'Artificial Intelligence and Machine Learning',
          'AI Agents and Agentic Systems',
          'EcoVoice exploration',
        ],
      },
      {
        number: '05',
        title: 'Open Source',
        description: 'Preparing for Google Summer of Code 2027.',
        focusAreas: ['Git', 'GitHub', 'Open-Source Development'],
      },
      {
        number: '06',
        title: 'Research',
        description: 'Exploring research internship opportunities.',
        focusAreas: [
          'Applied Research',
          'Healthcare & Environmental Technology',
          'MediNova concept research',
        ],
      },
    ] as LearningGoal[],
  },

  interests: {
    heading: "What I'm Curious About",
    items: [
      {
        label: 'Artificial Intelligence and Machine Learning',
        targetId: 'projects',
        targetHint: 'Jump to Featured Projects',
      },
      {
        label: 'AI Agents and Agentic Systems',
        targetId: 'project-ecovoice',
        targetHint: 'Jump to EcoVoice',
      },
      {
        label: 'Software Engineering',
        targetId: 'skills',
        targetHint: 'Jump to Technical Skills',
      },
      {
        label: 'Data Structures and Algorithms',
        targetId: 'skills',
        targetHint: 'Jump to Technical Skills',
      },
      {
        label: 'Open-Source Development',
        targetId: 'learning-journey',
        targetHint: 'Jump to Learning Journey',
      },
      {
        label: 'Applied Research',
        targetId: 'project-medinova',
        targetHint: 'Jump to MediNova',
      },
      {
        label: 'Healthcare Technology',
        targetId: 'project-medinova',
        targetHint: 'Jump to MediNova',
      },
      {
        label: 'Environmental Technology',
        targetId: 'project-ecovoice',
        targetHint: 'Jump to EcoVoice',
      },
    ] as InterestItem[],
  },

  contact: {
    heading: "Let's Connect",
    description:
      "I'm always interested in connecting with people who enjoy technology, learning, building and exploring new ideas.",
    github: {
      label: 'GitHub',
      handle: 'github.com/vkarankuma',
      url: 'https://github.com/vkarankuma',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'karan-vishwakarma',
      url: 'https://www.linkedin.com/in/karan-vishwakarma-12445234b',
    },
    // Configurable email address: update here whenever needed.
    email: 'v.karankumar02@gmail.com',
    emailPlaceholderLabel: 'Email address not yet configured',
    emailPlaceholderHint: 'Update in portfolio configuration to enable direct email',
  },

  footer: {
    copyright: '© 2026 Karan Vishwakarma. All rights reserved.',
  },
} as const;
