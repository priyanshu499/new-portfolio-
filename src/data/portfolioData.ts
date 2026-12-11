import { Project, Principle, ExperienceItem, Testimonial, ImpactMetric } from '../types.ts';

export const PERSONAL_INFO = {
  name: 'Priyanshu Singh',
  firstName: 'Priyanshu',
  lastName: 'Singh',
  role: 'Full Stack Developer | B.Tech CSE @ ABV-IIITM Gwalior',
  tagline: "I build modern web applications and explore AI/ML solutions to create impactful and scalable products.",
  shortBio: "Crafting cutting-edge digital experiences with robust full-stack architectures, high-performance distributed systems, and intelligent AI models.",
  email: 'bcs2024055@iiitm.ac.in',
  phone: '+91-8957832580',
  github: 'https://github.com/priyanshu499',
  linkedin: 'https://linkedin.com/in/priyanshu-s-055',
  institution: 'Indian Institute of Information Technology and Management (ABV-IIITM), Gwalior',
  degree: 'Bachelor of Technology (B.Tech), Computer Science and Engineering',
  batch: 'Aug 2024 – Jun 2028',
  coursework: 'Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Artificial Intelligence, Object-Oriented Programming',
  location: 'Gwalior, India',
  availableForWork: true,
  yearsOfExperience: '2+',
  completedProjects: '15+',
  githubCommits: '1,200+',
};

export const EDUCATION = {
  institution: 'Indian Institute of Information Technology and Management (ABV-IIITM), Gwalior',
  batch: 'Aug 2024 – Jun 2028',
  degree: 'Bachelor of Technology (B.Tech), Computer Science and Engineering',
  coursework: 'Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Artificial Intelligence, Object-Oriented Programming'
};

export const ACHIEVEMENTS = [
  'Solved 350+ DSA problems on LeetCode across Arrays, Trees, Graphs, Dynamic Programming, and Greedy Algorithms.',
  'Solved 220+ coding problems on Coding Ninjas, strengthening problem-solving and competitive programming skills.',
  'Built multiple full-stack web applications and distributed systems using modern software engineering practices.',
  'Participated in hackathons and software development competitions, collaborating on innovative technology solutions.'
];

export const TECHNICAL_SKILLS = {
  languages: ['C', 'C++', 'JavaScript', 'TypeScript'],
  technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Tailwind CSS'],
  tools: ['Git', 'GitHub', 'Docker', 'Linux', 'VS Code'],
  coreCS: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks']
};

export const PROJECTS: Project[] = [
  {
    id: 'crave-ai',
    title: 'CraveAI',
    description: 'AI-powered food recommendation and delivery platform.',
    longDescription: 'An intelligent food recommendation ecosystem that leverages user dietary preferences, culinary genetics, and local restaurant inventories to curate hyper-personalized meal deliveries in real time.',
    category: 'AI / ML',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
    iconName: 'leaf',
    accentColor: '#4ADE80',
    githubUrl: 'https://github.com/priyanshu499',
    liveUrl: 'https://craveai.example.com',
    featured: true,
    metrics: '99.4% recommendation satisfaction rate',
    keyFeatures: [
      'Nutritional & culinary preference vector embeddings',
      'Real-time order routing and live delivery tracking',
      'Instant allergen detection from ingredient lists',
      'Seamless stripe payment gateway with crypto checkout'
    ]
  },
  {
    id: 'forgelog',
    title: 'ForgeLog',
    description: 'High Throughput Message Broker with ring-buffer architecture.',
    longDescription: 'High-performance multi-threaded message broker built in C using a ring-buffer architecture and non-blocking TCP networking modules with JSON telemetry for real-time monitoring.',
    category: 'Tools',
    tags: ['C', 'TCP Networking', 'Multithreading', 'JSON Telemetry'],
    iconName: 'music',
    accentColor: '#F59E0B',
    githubUrl: 'https://github.com/priyanshu499',
    liveUrl: 'https://forgelog.example.com',
    featured: true,
    metrics: 'Sub-millisecond packet broker latency',
    keyFeatures: [
      'Designed and developed a high-performance message broker using a ring-buffer architecture',
      'Implemented multi-threaded producer-consumer workflows using synchronization primitives',
      'Built non-blocking TCP networking modules for efficient communication',
      'Added JSON-based telemetry and monitoring for performance diagnostics',
      'Optimized concurrent message processing for scalable distributed systems'
    ]
  },
  {
    id: 'ledgercore',
    title: 'LedgerCore',
    description: 'Double Entry Ledger Wallet Platform for financial transactions.',
    longDescription: 'Financial transaction platform based on double-entry accounting principles featuring immutable append-only journals, reverse-entry refund mechanisms, and idempotency handling.',
    category: 'Full Stack',
    tags: ['TypeScript', 'PostgreSQL', 'Redis', 'Kafka', 'Docker'],
    iconName: 'scan',
    accentColor: '#A855F7',
    githubUrl: 'https://github.com/priyanshu499',
    liveUrl: 'https://ledgercore.example.com',
    featured: true,
    metrics: '100% idempotent ledger transaction safety',
    keyFeatures: [
      'Developed a financial transaction platform based on double-entry accounting principles',
      'Designed immutable append-only journals and reverse-entry refund mechanisms',
      'Implemented idempotency handling to prevent duplicate transaction processing',
      'Integrated PostgreSQL, Redis, Kafka, Docker, and Kubernetes',
      'Applied distributed systems concepts for high-volume financial operations'
    ]
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    description: 'Upload your resume, get ATS score, skills & job matching.',
    longDescription: 'A talent evaluation tool that parses resumes through ATS heuristic algorithms, provides actionable keyword recommendations, and maps candidate strengths to tech roles.',
    category: 'AI / ML',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    iconName: 'scan',
    accentColor: '#8B5CF6',
    githubUrl: 'https://github.com/priyanshu499',
    liveUrl: 'https://resumelytics.example.com',
    featured: true,
    metrics: '85,000+ resumes evaluated',
    keyFeatures: [
      'Deep semantic ATS scoring with missing keyword heatmaps',
      'Bullet point rewrite suggestions with quantifiable impact metrics',
      'Job description match comparison percentage',
      'Instant export to ATS-optimized PDF and LaTeX formats'
    ]
  },
  {
    id: 'clearcode',
    title: 'Clearcode',
    description: 'Mini LeetCode for beginners and DSA practice.',
    longDescription: 'An intuitive platform designed to help students master Data Structures and Algorithms with step-by-step visual debuggers and curated coding interview patterns.',
    category: 'Full Stack',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
    iconName: 'code',
    accentColor: '#10B981',
    githubUrl: 'https://github.com/priyanshu499',
    liveUrl: 'https://clearcode.example.com',
    featured: true,
    metrics: '350+ curated DSA patterns',
    keyFeatures: [
      'Isolated sandbox runners for C++, C, JavaScript, and Python',
      'Interactive visual execution step debugger for trees and graphs',
      'Time & Space complexity analyzer against test suites',
      'Gamified daily challenges and peer leaderboards'
    ]
  },
  {
    id: 'stream-flix',
    title: 'Stream Flix',
    description: 'Movie & series streaming platform with AI recommendations.',
    longDescription: 'Cinema-grade entertainment streaming portal featuring responsive 4K previews, movie matching, and real-time synchronized watch parties.',
    category: 'Frontend',
    tags: ['React.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    iconName: 'play',
    accentColor: '#EF4444',
    githubUrl: 'https://github.com/priyanshu499',
    liveUrl: 'https://streamflix.example.com',
    featured: true,
    metrics: '10,000+ active movie titles indexed',
    keyFeatures: [
      'Adaptive bitrate video player with keyboard shortcut control',
      'Synchronized watch party rooms with live chat',
      'Mood-based natural language search filter',
      'Offline caching using service workers and IndexedDB'
    ]
  }
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '500K+',
    label: 'Happy Users',
    sublabel: 'Worldwide',
    iconName: 'users'
  },
  {
    value: '180+',
    label: 'Countries',
    sublabel: 'Reached',
    iconName: 'globe'
  },
  {
    value: '10+',
    label: 'Products',
    sublabel: 'Launched',
    iconName: 'rocket'
  }
];

export const PRINCIPLES: Principle[] = [
  {
    id: 'latest-tech',
    number: '01',
    title: 'Latest Tech',
    subtitle: 'Stay updated with modern tools.',
    iconName: 'code',
    description: 'Adopting the most efficient, battle-tested modern frameworks and distributed systems to build resilient software.',
    deepDive: 'I continuously evaluate cutting-edge tooling—from React.js and TypeScript to distributed Kafka queues, TCP networking, and high-performance C brokers—to give systems maximum reliability and speed.'
  },
  {
    id: 'responsive',
    number: '02',
    title: 'Responsive',
    subtitle: 'Work seamlessly across devices.',
    iconName: 'monitor',
    description: 'Flawless adaptability across phones, tablets, ultra-wide monitors, and foldable displays.',
    deepDive: 'Responsive design encompasses touch ergonomics, mobile-first layouts, adaptive asset loading, low-latency mobile interactions, and zero layout shift across every viewport.'
  },
  {
    id: 'performance',
    number: '03',
    title: 'Performance',
    subtitle: 'Fast, optimized and efficient.',
    iconName: 'zap',
    description: 'Obsessive optimization for sub-millisecond response times, low memory overhead, and efficient algorithms.',
    deepDive: 'Through multi-threaded synchronization, ring-buffer architectures, non-blocking TCP networking, and lazy loading, every application is engineered for maximum throughput.'
  },
  {
    id: 'beautiful-ui',
    number: '04',
    title: 'Beautiful UI',
    subtitle: 'Clean, modern interfaces.',
    iconName: 'palette',
    description: 'Crafting pixel-perfect layouts, harmonious typography, and purposeful dark-mode aesthetics.',
    deepDive: 'Design communicates respect for the user. I employ strict mathematical spacing grids, elegant typography pairings, restrained cybernetic glows, and accessible WCAG contrast standards.'
  },
  {
    id: 'beautiful-ux',
    number: '05',
    title: 'Beautiful UX',
    subtitle: 'Intuitive and user-friendly.',
    iconName: 'heart',
    description: 'Frictionless user journeys where complex workflows feel effortless, logical, and satisfying.',
    deepDive: 'Every interaction is backed by cognitive ergonomics: informative feedback states, graceful error recoveries, keyboard navigation, and Delight-Driven micro-animations that feel natural.'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'iiitm-gwalior',
    role: 'B.Tech in Computer Science and Engineering',
    company: 'Indian Institute of Information Technology and Management (ABV-IIITM), Gwalior',
    period: 'Aug 2024 – Jun 2028',
    location: 'Gwalior, India',
    type: 'Education',
    description: 'Bachelor of Technology (B.Tech), Computer Science and Engineering at Indian Institute of Information Technology and Management (ABV-IIITM), Gwalior.',
    achievements: [
      'Relevant Coursework: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Artificial Intelligence, Object-Oriented Programming',
      '350+ LeetCode DSA problems solved across DP, Trees, Graphs, and Greedy Algorithms'
    ],
    techStack: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks', 'Artificial Intelligence', 'OOP'],
    badgeColor: '#10B981'
  },
  {
    id: 'innovate-loop',
    role: 'Web Development Intern',
    company: 'Innovate Loop',
    period: 'May 2026 – Jul 2026',
    location: 'Remote',
    type: 'Internship',
    description: 'Engineered responsive web applications and scalable user interfaces using modern full-stack web standards.',
    achievements: [
      'Developed responsive web applications using React.js, JavaScript, HTML, CSS, and Tailwind CSS.',
      'Built reusable React components to improve maintainability and scalability.',
      'Integrated REST APIs and managed application state for interactive user experiences.',
      'Improved website performance through optimization, lazy loading, and responsive design techniques.'
    ],
    techStack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'REST APIs'],
    badgeColor: '#A47246'
  },
  {
    id: 'fiverr-freelance',
    role: 'Freelance Web Developer',
    company: 'Fiverr',
    period: '2026',
    location: 'Remote',
    type: 'Freelance',
    description: 'Delivered bespoke web applications, interactive dashboards, and custom web solutions for international clients.',
    achievements: [
      'Delivered responsive websites and custom web solutions for clients.',
      'Developed modern user interfaces using React.js and JavaScript.',
      'Worked directly with clients to gather requirements and implement features.',
      'Optimized performance and ensured cross-device compatibility.'
    ],
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Web Performance'],
    badgeColor: '#2E4235'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'John Doe',
    role: 'UI/UX Designer',
    company: 'Studio Pixel',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    quote: "Priyanshu's work on CraveAI was outstanding. He understood the requirements perfectly and delivered a smooth, user-friendly experience. Highly recommended!",
    rating: 5,
    date: 'August 2026'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Engineering Lead',
    company: 'Apex Cloud Labs',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    quote: "Exceptional developer who bridges complex backend architectures and sleek UI design effortlessly. He delivered ForgeLog ahead of schedule with remarkable test coverage.",
    rating: 5,
    date: 'June 2026'
  },
  {
    id: '3',
    name: 'Marcus Vance',
    role: 'CTO & Co-Founder',
    company: 'NeuralStream',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    quote: "Priyanshu delivered our AI Resume Analyzer MVP with laser focus. His deep knowledge of LLM integrations and fast prototyping saved us months of engineering time.",
    rating: 5,
    date: 'March 2026'
  }
];
