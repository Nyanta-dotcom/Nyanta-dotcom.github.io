export const PROFILE = {
  fullName: 'Nguyễn Tuấn Hưng',
  shortName: 'Tuan Hung',
  handle: 'Nyanta-dotcom',
  monogram: 'TH',
  email: 'hungba253@gmail.com',
  location: 'Da Nang, Vietnam',
  university: 'VNUK University',
  universityFull: 'VN-UK Institute for Research and Executive Education (VNUK)',
  major: 'Software Engineering',
  roles: [
    'Software Engineering Student @ VNUK',
    'Frontend & Web AI Developer',
    'React & TypeScript Builder',
  ],
  heroSummary:
    'Building real-world web applications with React, TypeScript, and on-device browser AI — learning fast by shipping projects that people can actually use.',
  socials: {
    github: 'https://github.com/Nyanta-dotcom',
    linkedin: 'https://www.linkedin.com/in/hung-nguyen-0b4410453/',
    facebook: 'https://www.facebook.com/nguyen.hung.932128',
    email: 'mailto:hungba253@gmail.com',
  },
};

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend & Web UI',
    accent: 'amber',
    description:
      'Responsive interfaces, component architecture, and clean interaction design in modern web stacks.',
    items: [
      { name: 'React', color: '#61DAFB', primary: true },
      { name: 'TypeScript', color: '#3178C6', primary: true },
      { name: 'JavaScript', color: '#F7DF1E' },
      { name: 'Next.js', color: '#F3EFE6' },
      { name: 'Vite', color: '#8274FF' },
      { name: 'Tailwind CSS', color: '#38BDF8' },
      { name: 'HTML5', color: '#E34F26' },
      { name: 'CSS3', color: '#2993E0' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    accent: 'teal',
    description:
      'Solid foundations in algorithms, OOP, data structures, and multi-paradigm problem solving.',
    items: [
      { name: 'TypeScript', color: '#3178C6', primary: true },
      { name: 'Python', color: '#4B8BBE', primary: true },
      { name: 'Java', color: '#ED8B00' },
      { name: 'C++', color: '#659AD2' },
      { name: 'JavaScript', color: '#F7DF1E' },
    ],
  },
  {
    id: 'workflow',
    title: 'Applied AI, Cloud & Tools',
    accent: 'slate',
    description:
      'Running inference right in the browser, shipping with Git/Vercel, and wiring backend services cleanly.',
    items: [
      { name: 'Supabase', color: '#3FCF8E', primary: true },
      { name: 'ONNX Runtime', color: '#CBD5E1', primary: true },
      { name: 'MediaPipe', color: '#E2A857' },
      { name: 'Web Audio API', color: '#F0BD72' },
      { name: 'Git & GitHub', color: '#F05032' },
      { name: 'Vercel', color: '#F3EFE6' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'signlingo',
    title: 'SignLingo AI',
    category: 'team',
    badge: 'VNUK Team · On-Device AI',
    description:
      'Duolingo-style web app for learning the American Sign Language alphabet with a webcam. Hand signs are scored locally in the browser using on-device AI so video never leaves the user’s device.',
    highlights: [
      'Real-time hand landmark tracking with MediaPipe',
      'Private browser-side inference via ONNX Runtime',
    ],
    tags: ['React', 'TypeScript', 'MediaPipe', 'ONNX Runtime', 'Supabase'],
    liveUrl: 'https://signlingo-vn.vercel.app',
    liveLabel: 'Live Demo',
    repoUrl: 'https://github.com/Nyanta-dotcom/SignLingo',
    accent: 'teal',
    visual: 'signlingo',
  },
  {
    id: 'uniwork',
    title: 'UniWork Safe',
    category: 'team',
    badge: 'Design Thinking · VNUK InTE 2026',
    description:
      'Student platform for discovering vetted part-time jobs near campus. Combines employer screening, a transparent one-page work agreement, and a weekly planner that balances shifts with class hours.',
    highlights: [
      'Structured employer safety verification flow',
      'Conflict-aware study & shift schedule planner',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    liveUrl: 'https://uniwork-safe.vercel.app',
    liveLabel: 'Live Demo',
    repoUrl: 'https://github.com/Nyanta-dotcom/UniworkSafe',
    accent: 'teal',
    visual: 'uniwork',
  },
  {
    id: 'songhan',
    title: 'Sông Hàn: Bảy Đêm',
    category: 'personal',
    badge: 'Personal · 2D Pixel Horror Game',
    description:
      'Vietnamese detective horror game playable right in the browser. Search for clues while the lights stay on and hide when darkness falls — with all pixel art and soundscapes generated purely in code.',
    highlights: [
      'Zero external sprite or audio library dependencies',
      'Procedural sound effects synthesized via Web Audio API',
    ],
    tags: ['JavaScript', 'Web Audio API', 'Vite'],
    liveUrl: 'https://diem-danh-7-ngay-dem.vercel.app',
    liveLabel: 'Play Now',
    repoUrl: 'https://github.com/Nyanta-dotcom/diem-danh-7-ngay-dem',
    accent: 'amber',
    visual: 'songhan',
  },
  {
    id: 'web-lab',
    title: 'Next.js & Web Engineering Lab',
    category: 'personal',
    badge: 'Personal · Open Source',
    description:
      'Collection of full-stack web experiments, custom animated SVG profile work, and coursework apps built while mastering App Router patterns, responsive layouts, and clean UI architecture.',
    highlights: [
      'Includes Next.js dashboard, blog & custom SVG systems',
      'Public repositories documenting steady day-by-day progress',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://github.com/Nyanta-dotcom',
    liveLabel: 'GitHub Profile',
    repoUrl: 'https://github.com/Nyanta-dotcom?tab=repositories',
    accent: 'amber',
    visual: 'weblab',
  },
];

export const EDUCATION = [
  {
    period: 'Undergraduate · Present',
    location: 'Da Nang, Vietnam',
    institution: 'VNUK University',
    subtitle: 'VN-UK Institute for Research and Executive Education',
    degree: 'B.Sc. in Software Engineering',
    summary:
      'Building a strong foundation in software architecture, web engineering, algorithms, and human-centered Design Thinking while collaborating on team products and campus innovation showcases like VNUK InTE 2026.',
    courses: [
      'Advanced Web Design',
      'Mobile Frameworks',
      'Software Engineering',
      'Design Thinking',
      'Applied Web AI',
    ],
  },
];
