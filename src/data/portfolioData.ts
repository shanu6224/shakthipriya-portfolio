/**
 * Centralized Editable Portfolio Data
 * -----------------------------------------------------------------------------
 * Edit this single file to update personal details, LinkedIn URL, projects,
 * internship dates, certificate preview files, or research entries.
 * Leave optional URLs as empty strings ('') to hide unavailable links cleanly.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'code' | 'brain' | 'chart' | 'database' | 'layers' | 'wrench';
  skills: string[];
}

export type ProjectStatus =
  | 'Deployed PWA'
  | 'Completed'
  | 'In Development'
  | 'Ongoing'
  | 'Prototype'
  | 'Research & Prototype'
  | 'Editable Placeholder';

export interface ProjectItem {
  id: string;
  name: string;
  title: string;
  description: string;
  objective?: string;
  overview: string;
  features: string[];
  technologies: string[];
  status: ProjectStatus;
  /** Optional image path inside `public/` (e.g., '/projects/vayunet.png'). Falls back to a clean custom visual if omitted. */
  image?: string;
  visualTheme: 'environment' | 'verification' | 'automotive' | 'water' | 'career' | 'fire';
  /** Leave empty ('') if not yet available; unavailable buttons are automatically hidden. */
  githubUrl?: string;
  liveUrl?: string;
  /** Optional note shown for editable placeholder or unconfirmed technical fields. */
  editableNote?: string;
}

export interface InternshipItem {
  id: string;
  organization: string;
  roleOrProjectLabel: string;
  roleOrProjectValue: string;
  description: string;
  /** Keep editable until exact dates are added. */
  dateLabel?: string;
  statusLabel?: string;
  certificateUrl?: string;
  locationOrMode?: string;
  highlights?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  duration?: string;
  description: string;
  /**
   * Optional path to a certificate image or PDF inside `public/`
   * (e.g., '/certificates/java-springboard.pdf' or '/certificates/java.png').
   * When provided, a "View Certificate" button appears automatically.
   */
  certificateUrl?: string;
}

export interface ResearchItem {
  id: string;
  acronym: string;
  conferenceTitle: string;
  date: string;
  venue?: string;
  contributionLabel: string;
  contributionTitle: string;
  isbn?: string;
}

export interface AchievementItem {
  id: string;
  category: 'winner' | 'participant';
  badge: string;
  title: string;
  event: string;
  detail: string;
  skills?: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    targetRoles: string[];
    email: string;
    location: string;
    githubUrl: string;
    githubHandle: string;
    /** Add your LinkedIn profile URL when ready (e.g., 'https://www.linkedin.com/in/your-handle'). */
    linkedinUrl: string;
    linkedinPlaceholderText: string;
    resumePath: string;
  };
  navigation: NavLink[];
  hero: {
    heading: string;
    introduction: string;
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
  };
  about: {
    degree: string;
    institution: string;
    duration: string;
    cgpa: string;
    paragraphs: string[];
    focusAreas: string[];
  };
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  internships: InternshipItem[];
  certifications: CertificationItem[];
  research: ResearchItem[];
  achievements: AchievementItem[];
  footer: {
    tagline: string;
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    name: 'G. Shakthipriya',
    title: 'AI & Machine Learning Engineer',
    targetRoles: [
      'AI Engineer',
      'Machine Learning Engineer',
      'AI/ML Developer',
      'Junior Data Scientist',
      'AI Software Developer',
    ],
    email: 'shakthip883@gmail.com',
    location: 'Madurai, Tamil Nadu, India',
    githubUrl: 'https://github.com/shanu6224',
    githubHandle: 'github.com/shanu6224',
    linkedinUrl: 'https://www.linkedin.com/in/shakthipriya-g-15ab13381/',
    linkedinPlaceholderText: 'LinkedIn',
    // Path to resume PDF inside `public/`
    resumePath: 'documents/G. SHAKTHIPRIYA resume.pdf',
  },

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Research', href: '#research' },
    { label: 'Resume', href: '#resume' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    heading: 'Building Intelligent Solutions with AI & Machine Learning',
    introduction:
      'Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, passionate about developing intelligent applications, data-driven solutions and real-world AI systems.',
    primaryCta: 'Explore Projects',
    secondaryCta: 'Download Resume',
    tertiaryCta: 'Contact Me',
  },

  about: {
    degree: 'B.E. Computer Science and Engineering – Artificial Intelligence and Machine Learning',
    institution: 'Mangayarkarasi College of Engineering',
    duration: '2024–2028',
    cgpa: '8.68 (up to 4th semester)',
    paragraphs: [
      'I am an undergraduate Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Mangayarkarasi College of Engineering, maintaining a CGPA of 8.68 up to the 4th semester.',
      'My technical work bridges software engineering and applied AI—spanning REST-based web applications, Progressive Web Apps, AI-assisted data workflows, and machine learning projects built with Python, Java, React, and modern analytical tooling.',
      'Through academic research presentations, virtual and industry internships, and national-level hackathons, I focus on creating practical, reliable, and socially impactful systems ranging from geospatial air quality monitoring to IoT-assisted accident severity prediction.',
    ],
    focusAreas: [
      'Software Development & REST-Based Applications',
      'AI-Assisted Data Workflows & Generative AI Integration',
      'Machine Learning Fundamentals & Sensor-Driven Modeling',
      'Data Analysis, Visualization & Progressive Web Apps',
    ],
  },

  skillCategories: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for software & AI workflows',
      icon: 'code',
      skills: ['Python', 'Java', 'C (Basics)', 'JavaScript'],
    },
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning',
      subtitle: 'Applied intelligence & generative systems',
      icon: 'brain',
      skills: [
        'Artificial Intelligence',
        'Machine Learning fundamentals',
        'AI-assisted data workflows',
        'Generative AI integration',
      ],
    },
    {
      id: 'data-viz',
      title: 'Data Analysis & Visualization',
      subtitle: 'Analytical processing & visual storytelling',
      icon: 'chart',
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Microsoft Excel', 'Tableau'],
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: 'Structured data querying & management',
      icon: 'database',
      skills: ['SQL'],
    },
    {
      id: 'software-dev',
      title: 'Software Development',
      subtitle: 'Engineering architecture & web concepts',
      icon: 'layers',
      skills: [
        'Object-Oriented Programming',
        'Basic Data Structures',
        'REST API concepts',
        'Progressive Web Applications',
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      subtitle: 'Development environments & version control',
      icon: 'wrench',
      skills: ['VS Code', 'Google Colab', 'IntelliJ IDEA', 'GitHub'],
    },
  ],

  projects: [
    {
      id: 'vayunet-ai',
      name: 'VayuNet AI',
      title: 'AI-Powered Air Quality & Pollution Monitoring Platform',
      description:
        'A location-aware environmental intelligence platform that monitors and analyzes air pollution using satellite, weather and environmental data.',
      overview:
        'VayuNet AI integrates satellite observations, meteorological context, and Gemini AI-assisted analysis into an accessible Progressive Web App to help users understand local air quality, locate pollution hotspots, and receive actionable guidance.',
      features: [
        'Geospatial environmental data integration',
        'Pollution hotspot identification',
        'Interactive map visualization',
        'AI-assisted pollution analysis',
        'User-oriented recommendations',
        'Publicly deployed Progressive Web App',
      ],
      technologies: [
        'Python',
        'Google Earth Engine',
        'Sentinel-5P',
        'Gemini AI',
        'JavaScript',
        'PWA',
        'REST API',
      ],
      status: 'Deployed PWA',
      visualTheme: 'environment',
      githubUrl: 'https://github.com/shanu6224/vayunet',
      liveUrl: '',
    },
    {
      id: 'oruviral',
      name: 'ORUVIRAL',
      title: 'One Voter, One Legitimate Vote',
      description:
        'ORUVIRAL is an election-integrity software prototype developed to explore legitimate voter verification and duplicate-vote prevention. It aims to support trustworthy and transparent voting processes through a digital verification workflow.',
      objective:
        'To demonstrate a software-based approach to voter legitimacy verification and duplicate-vote prevention.',
      overview:
        'ORUVIRAL is an election-integrity software prototype developed to explore legitimate voter verification and duplicate-vote prevention. It aims to support trustworthy and transparent voting processes through a digital verification workflow.',
      features: [],
      technologies: [],
      status: 'Prototype',
      visualTheme: 'verification',
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'small-vehicle-black-box',
      name: 'AI-Based Small Vehicle Black Box',
      title: 'AI-Based Small Vehicle Black Box for Accident Severity Prediction and Emergency Response',
      description:
        'An intelligent vehicle safety project using sensor data and machine learning techniques to predict accident severity and generate emergency alerts.',
      overview:
        'Presented at the AICTE–VAANI National Conference, this safety system captures real-time motion and impact telemetry via ESP32 sensor hardware and applies a machine learning workflow to evaluate accident severity and initiate timely emergency alerts.',
      features: [
        'Sensor-based data collection',
        'Accident severity prediction',
        'Machine learning workflow',
        'Emergency alert generation',
      ],
      technologies: ['Machine Learning', 'ESP32', 'IoT', 'Sensor-Based Systems'],
      status: 'Research & Prototype',
      visualTheme: 'automotive',
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'smart-water-monitoring',
      name: 'Smart Water Usage Monitoring and Automated Billing Management Platform',
      title: 'Smart Water Usage Monitoring and Automated Billing Management Platform',
      description:
        'A full-stack application developed during the Infosys Virtual Internship to monitor water usage and automate billing management.',
      overview:
        'Built during the Infosys Virtual Internship, this full-stack web platform connects a React frontend with a Java and Spring Boot REST backend backed by PostgreSQL to track water consumption records and automate billing workflows.',
      features: [
        'Water consumption monitoring workflow',
        'Automated billing calculation and management',
        'REST API backend architecture with PostgreSQL persistence',
      ],
      technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'REST APIs'],
      status: 'Completed',
      visualTheme: 'water',
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'careerpilot-ai',
      name: 'CareerPilot AI',
      title: 'Intelligent Career Readiness & Skill Transformation Platform',
      description:
        'An AI-powered career intelligence platform designed to analyze career readiness, identify skill gaps and generate personalized learning roadmaps.',
      overview:
        'CareerPilot AI is currently in active development. It aims to help learners evaluate their current capabilities against target roles, surface priority skill gaps, and build structured, personalized upskilling roadmaps.',
      features: [
        'Career readiness analysis',
        'Skill gap identification',
        'Personalized learning roadmap generation',
      ],
      technologies: [],
      status: 'In Development',
      visualTheme: 'career',
      githubUrl: '',
      liveUrl: '',
      editableNote: 'Currently marked as In Development; technical stack and links can be added upon release.',
    },
    {
      id: 'fireguard-ai',
      name: 'FireGuard AI',
      title: 'AI-Powered Fire Risk Prevention and Early Warning System',
      description:
        'FireGuard AI is an ongoing AI-based project exploring intelligent fire-risk identification and early warning. It aims to identify potential fire hazards through data-driven analysis and support timely preventive decisions.',
      objective:
        'To develop an intelligent platform that supports early fire-risk detection, risk assessment and preventive safety awareness.',
      overview:
        'FireGuard AI is an ongoing AI-based project exploring intelligent fire-risk identification and early warning. It aims to identify potential fire hazards through data-driven analysis and support timely preventive decisions.',
      features: [],
      technologies: [],
      status: 'Ongoing',
      visualTheme: 'fire',
      githubUrl: '',
      liveUrl: '',
    },
  ],

  internships: [
    {
      id: 'infosys-virtual-internship',
      organization: 'Infosys Virtual Internship',
      roleOrProjectLabel: 'Project',
      roleOrProjectValue: 'Smart Water Usage Monitoring and Automated Billing Management Platform',
      description:
        'Worked on a full-stack application using Java, Spring Boot, React and PostgreSQL. Successfully completed the Infosys Virtual Internship. The completion certificate has not yet been issued.',
      dateLabel: 'Dates editable in portfolioData.ts',
      statusLabel: 'Completed — Certificate Pending',
      highlights: ['Java & Spring Boot REST APIs', 'React Frontend', 'PostgreSQL Database'],
    },
    {
      id: 'upskill-internship',
      organization: 'Upskill Internship',
      roleOrProjectLabel: 'Role',
      roleOrProjectValue: 'Java Development Intern',
      description:
        'Completed internship training in Java development, covering Java programming and application development fundamentals.',
      dateLabel: 'Dates editable in portfolioData.ts',
      certificateUrl: 'documents/G Shakthipriya upskill certificate.pdf',
      highlights: ['Java Programming', 'Application Development Fundamentals'],
    },
  ],

  certifications: [
    {
      id: 'cert-java-concepts',
      title: 'Java Programming Concepts',
      issuer: 'Infosys Springboard',
      description:
        'Foundational Java programming concepts, object-oriented programming, classes, objects, methods and application development principles.',
      certificateUrl: '',
    },
    {
      id: 'cert-dsa',
      title: 'Data Structures & Algorithms',
      issuer: 'Infosys Springboard',
      description:
        'Fundamental data structures, algorithmic thinking, problem-solving techniques and computational efficiency.',
      certificateUrl: '',
    },
    {
      id: 'cert-python-ds',
      title: 'Python for Data Science',
      issuer: 'Infosys Springboard',
      description:
        'Python programming for data analysis, data manipulation, visualization and foundational data science workflows.',
      certificateUrl: '',
    },
    {
      id: 'cert-genai-basics',
      title: 'Generative AI Basics',
      issuer: 'Microsoft Learn',
      description:
        'Introduction to generative AI, large language models, prompts and practical AI applications.',
      certificateUrl: '',
    },
    {
      id: 'cert-intro-ai',
      title: 'Introduction to Artificial Intelligence',
      issuer: 'Microsoft Learn',
      description:
        'Foundational artificial intelligence concepts, machine learning principles and real-world AI applications.',
      certificateUrl: '',
    },
    {
      id: 'cert-cyber-security',
      title: 'Fundamentals of Cyber Security',
      issuer: 'Microsoft Learn',
      description:
        'Foundational awareness of cybersecurity principles, digital threats and information protection.',
      certificateUrl: '',
    },
    {
      id: 'cert-iot-specialist',
      title: 'IoT Network Specialist Certified Program',
      issuer: 'Skill India Digital Hub',
      duration: '60 hours',
      description:
        'Internet of Things fundamentals, connected devices, sensor integration and IoT networking concepts.',
      certificateUrl: '',
    },
  ],

  research: [
    {
      id: 'aicte-vaani-2025',
      acronym: 'AICTE–VAANI',
      conferenceTitle: '2-Day National Conference on Artificial Intelligence and Data Science in Tamil',
      date: '18–19 December 2025',
      venue: 'SRM Madurai College for Engineering and Technology',
      contributionLabel: 'Presented',
      contributionTitle:
        'AI Based Small Vehicle Black Box for Accident Severity Prediction and Emergency Response.',
      isbn: '978-93-49543-33-1',
    },
    {
      id: 'icpmsai-2026',
      acronym: 'ICPMSAI-26',
      conferenceTitle:
        'International E-Conference on Management Paradigm Shifts: Co-Creating Value through AI',
      date: '14 March 2026',
      contributionLabel: 'Research contribution',
      contributionTitle: 'SMARTSHIELD AI – Smart Scam Surveillance System (SSS).',
      isbn: '978-93-47785-26-9',
    },
  ],

  achievements: [
    {
      id: 'ach-codemaze',
      category: 'winner',
      badge: 'Second Prize Winner',
      title: 'Second Prize – CodeMaze',
      event: 'Competitive Programming',
      detail:
        'Secured second prize in CodeMaze, a competitive programming competition involving Python-based problem-solving and coding challenges sourced from HackerRank.',
      skills: ['Python', 'Problem Solving', 'Competitive Programming', 'Algorithmic Thinking'],
    },
    {
      id: 'ach-ut-26',
      category: 'winner',
      badge: 'Second Place Winner',
      title: "Utsav '26 – Crowd-Based Detection",
      event: "Utsav '26, SRMMCET",
      detail: 'Awarded Second Place for crowd-based detection solution.',
    },
    {
      id: 'ach-techtalk-25',
      category: 'winner',
      badge: 'Third Place Winner',
      title: 'Techtalk 25 – AI-Based Accident Detection',
      event: 'Techtalk 25',
      detail: 'Awarded Third Place for AI-based accident detection system.',
    },
    {
      id: 'ach-thinqathon-25',
      category: 'participant',
      badge: 'Participant',
      title: "THINQATHON-MCE '25",
      event: 'AI for Social Good',
      detail: 'Participated in AI for Social Good hackathon.',
    },
    {
      id: 'ach-infinix-26',
      category: 'participant',
      badge: 'Participant',
      title: "INFINIX '26 (32-Hour Hackathon)",
      event: 'Ramco Institute of Technology',
      detail: 'Completed 32-hour intensive hackathon challenge.',
    },
    {
      id: 'ach-roboroots',
      category: 'participant',
      badge: 'Participant',
      title: 'ROBOROOTS Symposium',
      event: 'Poster Presentation',
      detail: 'Presented technical poster at the ROBOROOTS Symposium.',
    },
  ],

  footer: {
    tagline: 'Designed and developed as a personal portfolio.',
  },
};
