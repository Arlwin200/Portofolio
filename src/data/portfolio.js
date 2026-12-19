/**
 * ============================================================
 *  PORTFOLIO DATA CENTER — EDIT THIS FILE TO CUSTOMIZE
 *  All personal details, education, focus areas, skills,
 *  and future projects live in this single file.
 * ============================================================
 */

export const PROFILE = {
  // Identity
  name: 'Ariel Leoyalen Ardana',
  firstName: 'Ariel',
  handle: '@arielleoyalen',
  roleBadge: 'CYBERSECURITY · AI',
  location: 'West Jakarta, Indonesia',
  availability: 'Active Student · Open to learning & collaboration',

  // Home Hero Headline (Space Grotesk + Instrument Serif italic)
  heroEyebrow: 'PORTFOLIO · YIN & YANG',
  heroTitleLine1: 'Building secure',
  heroTitleItalic: 'intelligence',
  heroTitleLine2: 'with clarity.',

  // Typewriter subtitles on Home
  roles: [
    'Informatics Engineering Student',
    'Cybersecurity & Networking Enthusiast',
    'Artificial Intelligence Explorer',
    'Linux & IT Helpdesk Learner',
  ],

  // Short intro paragraph on Home
  heroBio:
    'I am an Informatics Engineering student passionate about Cybersecurity and Artificial Intelligence — driven by curiosity to explore systems, solve problems, and craft innovative, secure digital solutions.',

  // Home CTA buttons
  ctaPrimary: 'Explore Skills & Work',
  ctaSecondary: 'Get in Touch',

  // Contact & Socials (only verified links provided)
  email: 'arilleojunior@gmail.com',
  githubUrl: 'https://github.com/',

  // About Section
  aboutTitleLine1: 'Driven by curiosity,',
  aboutTitleItalic: 'security',
  aboutTitleLine2: '& modern AI.',
  aboutBio: [
    "My name is Ariel Leoyalen Ardana, an Informatics Engineering student at Universitas Pamulang with a strong interest in Cybersecurity and Artificial Intelligence (AI).",
    "I have been actively exploring technology through web development, IT Helpdesk practice, networking, Linux environments, and AI prompting — continuously sharpening my technical skills to build innovative and secure technology solutions.",
  ],

  // Honest highlights (no fabricated project or award counts)
  highlights: [
    { value: '2024', label: 'Started B.Sc. Informatics' },
    { value: '02', label: 'Core Focus: Cyber & AI' },
    { value: '05', label: 'Domains Explored' },
  ],

  // Education
  education: [
    {
      period: '2024 — Present',
      title: 'B.Sc. in Informatics Engineering',
      place: 'Universitas Pamulang',
      detail: 'Focusing on computer science fundamentals, cybersecurity, AI, and web technologies.',
    },
  ],

  // Areas of Interest (replaces Experience until work/org experience is added)
  interests: [
    {
      tag: 'SECURITY',
      title: 'Cybersecurity & Networking',
      detail: 'Network fundamentals, system hardening, and secure computing practices.',
    },
    {
      tag: 'AI',
      title: 'Artificial Intelligence & Prompting',
      detail: 'AI prompting, intelligent workflows, and practical AI integration.',
    },
    {
      tag: 'SYSTEMS',
      title: 'Linux & IT Helpdesk',
      detail: 'Command-line workflows, troubleshooting, and technical support fundamentals.',
    },
    {
      tag: 'WEB',
      title: 'Web Development',
      detail: 'Clean, responsive, and interactive modern web interfaces.',
    },
  ],
};

// Categories shown when projects are added later
export const PROJECT_CATEGORIES = ['All', 'Cybersecurity', 'AI', 'Web App'];

/**
 * Projects list — intentionally empty for now.
 * To add your first project later, simply copy and uncomment the template below!
 *
 * {
 *   id: 'my-first-project',
 *   index: '01',
 *   title: 'Project Name',
 *   category: 'Web App', // 'Cybersecurity' | 'AI' | 'Web App'
 *   year: '2026',
 *   role: 'Creator',
 *   status: 'Completed',
 *   summary: 'Short one-sentence summary shown on the project card.',
 *   description: 'Detailed explanation displayed inside the modal.',
 *   highlights: [
 *     'Key feature or technical takeaway #1',
 *     'Key feature or technical takeaway #2',
 *   ],
 *   tech: ['React', 'Tailwind CSS'],
 *   demoUrl: 'https://your-demo-link.com',
 *   repoUrl: 'https://github.com/your-username/your-repo',
 *   visual: 'orbit', // 'ripple' | 'orbit' | 'grid' | 'waves'
 * }
 */
export const PROJECTS = [];

// Skills & tools currently being explored (based on Ariel's background)
export const TECH_STACK = [
  { name: 'Cybersecurity', tag: 'Core Interest', code: 'Sc' },
  { name: 'AI Prompting', tag: 'AI & LLM', code: 'AI' },
  { name: 'Linux', tag: 'Operating System', code: 'Lx' },
  { name: 'Networking', tag: 'Infrastructure', code: 'Nw' },
  { name: 'IT Helpdesk', tag: 'Support & Ops', code: 'IT' },
  { name: 'Web Development', tag: 'Engineering', code: 'Wb' },
  { name: 'HTML & CSS', tag: 'Frontend', code: 'HC' },
  { name: 'JavaScript', tag: 'Language', code: 'JS' },
  { name: 'React', tag: 'Library', code: 'Re' },
  { name: 'Tailwind CSS', tag: 'Styling', code: 'Tw' },
  { name: 'Git & GitHub', tag: 'Version Control', code: 'Gh' },
  { name: 'VS Code', tag: 'Workspace', code: 'VS' },
];
