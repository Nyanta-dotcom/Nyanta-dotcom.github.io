// order = keycap layout, 6 per row
export enum SkillNames {
  JS = "js",
  TS = "ts",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  VITE = "vite",
  HTML = "html",
  CSS = "css",
  PYTHON = "python",
  JAVA = "java",
  CPP = "cpp",
  GIT = "git",
  EXPRESS = "express",
  POSTGRES = "postgres",
  PRISMA = "prisma",
  SUPABASE = "supabase",
  ZOD = "zod",
  VITEST = "vitest",
  ONNX = "onnx",
  MEDIAPIPE = "mediapipe",
  FLUTTER = "flutter",
  ANDROID = "android",
  GITHUB = "github",
  VERCEL = "vercel",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

/** Keycap colours, by group: web, languages and AI, backend, tools and mobile. */
const CAP = { amber: "#e2a857", teal: "#4fa8a4", cream: "#ede7dc", moss: "#27332f" };

/** Icons live in /assets/skills (coloured) and /assets/keyboard/logos (for the 3D keys). */
const skill = (id: number, name: string, label: string, color: string, shortDescription: string): Skill => ({
  id,
  name,
  label,
  shortDescription,
  color,
  icon: `/assets/skills/${name}.svg`,
  keyboardIcon: `/assets/keyboard/logos/${name}.svg`,
  keyboardColor: color,
});

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: skill(1, "js", "JavaScript", CAP.amber, "Where my web projects started"),
  [SkillNames.TS]: skill(2, "ts", "TypeScript", CAP.amber, "My default for SignLingo, FocuSpace and UniWork Safe"),
  [SkillNames.REACT]: skill(3, "react", "React", CAP.amber, "The interface layer of all three projects"),
  [SkillNames.NEXTJS]: skill(4, "nextjs", "Next.js", CAP.amber, "Learned by building a dashboard app"),
  [SkillNames.TAILWIND]: skill(5, "tailwind", "Tailwind", CAP.amber, "Styling for every project here"),
  [SkillNames.VITE]: skill(6, "vite", "Vite", CAP.amber, "Fast dev server and builds"),
  [SkillNames.HTML]: skill(7, "html", "HTML", CAP.amber, "Clean structure before anything else"),
  [SkillNames.CSS]: skill(8, "css", "CSS", CAP.amber, "Layouts for any screen size"),
  [SkillNames.PYTHON]: skill(9, "python", "Python", CAP.teal, "Trains the SignLingo hand sign model"),
  [SkillNames.JAVA]: skill(10, "java", "Java", CAP.teal, "Android labs in the mobile course"),
  [SkillNames.CPP]: skill(11, "cpp", "C++", CAP.teal, "For learning how things work underneath"),
  [SkillNames.GIT]: skill(12, "git", "Git", CAP.moss, "How our teams share code"),
  [SkillNames.EXPRESS]: skill(13, "express", "Express", CAP.cream, "The FocuSpace API"),
  [SkillNames.POSTGRES]: skill(14, "postgres", "PostgreSQL", CAP.cream, "Data behind FocuSpace"),
  [SkillNames.PRISMA]: skill(15, "prisma", "Prisma", CAP.cream, "Typed database access in FocuSpace"),
  [SkillNames.SUPABASE]: skill(16, "supabase", "Supabase", CAP.cream, "SignLingo accounts and leaderboard"),
  [SkillNames.ZOD]: skill(17, "zod", "Zod", CAP.cream, "Checks the data that comes in"),
  [SkillNames.VITEST]: skill(18, "vitest", "Vitest", CAP.moss, "Unit tests for the tricky parts"),
  [SkillNames.ONNX]: skill(19, "onnx", "ONNX", CAP.teal, "Runs the SignLingo model in the browser"),
  [SkillNames.MEDIAPIPE]: skill(20, "mediapipe", "MediaPipe", CAP.teal, "Finds 21 hand points per frame"),
  [SkillNames.FLUTTER]: skill(21, "flutter", "Flutter", CAP.moss, "Mobile course labs"),
  [SkillNames.ANDROID]: skill(22, "android", "Android", CAP.moss, "Mobile course labs"),
  [SkillNames.GITHUB]: skill(23, "github", "GitHub", CAP.moss, "Where all my code lives"),
  [SkillNames.VERCEL]: skill(24, "vercel", "Vercel", CAP.moss, "Hosts my live demos"),
};

export const ABOUT = {
  intro: [
    "I'm Hưng, a Software Engineering student in Da Nang. I learn best by building real projects that people can open and use, and I want to become a stronger engineer every day.",
    "So far that means an AI app that reads hand signs, a pixel-art study room, and UniWork Safe, the student job platform that won our team a prize.",
  ],
  facts: [
    { label: "Major", value: "Software Engineering" },
    { label: "School", value: "VNUK, The University of Danang" },
    { label: "Based in", value: "Da Nang, Vietnam" },
    { label: "Recognition", value: "Third Prize, InTE – VNUK" },
  ],
  open: "Open to team projects, hackathons and feedback.",
};

export const FOCUS: { title: string; text: string; skills: SkillNames[] }[] = [
  {
    title: "AI in the browser",
    text: "Training a model, then running it on the visitor's own device. SignLingo reads hand signs this way, so camera images stay private.",
    skills: [SkillNames.PYTHON, SkillNames.MEDIAPIPE, SkillNames.ONNX],
  },
  {
    title: "Web interfaces",
    text: "Clear pages that work on a phone and a laptop, from lesson paths to drag-and-drop rooms.",
    skills: [SkillNames.REACT, SkillNames.TS, SkillNames.TAILWIND, SkillNames.VITE],
  },
  {
    title: "APIs and databases",
    text: "The part behind the page: the FocuSpace item catalog, and accounts and the leaderboard in SignLingo.",
    skills: [SkillNames.EXPRESS, SkillNames.PRISMA, SkillNames.POSTGRES, SkillNames.SUPABASE],
  },
  {
    title: "Mobile",
    text: "Learning the basics through course labs, in native Android and in cross-platform tools.",
    skills: [SkillNames.JAVA, SkillNames.ANDROID, SkillNames.FLUTTER],
  },
];

export type Honor = {
  id: number;
  period: string;
  current?: boolean;
  title: string;
  place: string;
  description: string[];
  links?: { label: string; href: string }[];
};

export const HONORS: Honor[] = [
  {
    id: 1,
    period: "2026–2027",
    title: "Third Prize, InTE – VNUK",
    place: "Student Innovation & Technology Thinking Competition · Team of 3",
    description: [
      "Awarded for UniWork Safe, a platform that makes part-time jobs safer for university students.",
      "It checks job posts for risks, puts shift terms in a one-page A4 agreement and protects study time.",
      "I built the web platform.",
    ],
    links: [
      { label: "Open UniWork Safe", href: "https://uniwork-safe.vercel.app" },
      { label: "Source code", href: "https://github.com/Nyanta-dotcom/UniworkSafe" },
    ],
  },
  {
    id: 2,
    period: "Present",
    current: true,
    title: "VN-UK Institute for Research and Executive Education",
    place: "The University of Danang · Software Engineering",
    description: [
      "Introduction to AI: SignLingo AI, where I led a team of five.",
      "Web Design and Development: FocuSpace, in a team of four.",
      "Design Thinking: UniWork Safe.",
      "Mobile labs with Android, Flutter, React Native and Jetpack Compose.",
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
