import SlideShow from "@/components/slide-show";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";
import { SkillNames, SKILLS } from "./constants";

const IMAGES = "/assets/projects";

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

/** The white logo is used as a mask, so it takes the colour of the text around it. */
const icon = (name: SkillNames): Skill => {
  const mask = `url(${SKILLS[name].keyboardIcon}) center / contain no-repeat`;
  return {
    title: SKILLS[name].label,
    bg: "black",
    fg: "white",
    icon: (
      <span
        role="img"
        aria-label={SKILLS[name].label}
        className="block bg-current"
        style={{ width: "1em", height: "1em", WebkitMask: mask, mask }}
      />
    ),
  };
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode;
  github?: string;
  live: string;
};

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <>
    <TypographyH3 className="my-4 mt-8">{title}</TypographyH3>
    <p className="mb-4">{children}</p>
  </>
);

const projects: Project[] = [
  {
    id: "signlingo",
    category: "AI web app",
    title: "SignLingo AI",
    src: `${IMAGES}/signlingo.jpg`,
    skills: {
      frontend: [SkillNames.TS, SkillNames.REACT, SkillNames.TAILWIND, SkillNames.VITE].map(icon),
      backend: [SkillNames.PYTHON, SkillNames.MEDIAPIPE, SkillNames.ONNX, SkillNames.SUPABASE].map(icon),
    },
    live: "https://signlingo-vn.vercel.app",
    github: "https://github.com/Nyanta-dotcom/SignLingo",
    content: (
      <div>
        <TypographyP>
          Learn the American Sign Language alphabet and the numbers 0 to 10 with your camera.
          The app looks at your hand and tells you if the sign is right.
        </TypographyP>
        <Part title="What I did">
          I led a team of five in our Introduction to AI course. I trained the hand sign model,
          brought it into the browser, and built the lesson path, the AI Lab, accounts and the
          leaderboard.
        </Part>
        <SlideShow images={[`${IMAGES}/signlingo-learn.jpg`, `${IMAGES}/signlingo-alphabet.jpg`]} />
        <Part title="How it works">
          MediaPipe finds 21 points on your hand. An ONNX model reads those points on your own
          device, so camera images are never sent anywhere.
        </Part>
      </div>
    ),
  },
  {
    id: "focuspace",
    category: "Study room",
    title: "FocuSpace",
    src: `${IMAGES}/focuspace.jpg`,
    skills: {
      frontend: [SkillNames.TS, SkillNames.REACT, SkillNames.TAILWIND, SkillNames.VITE].map(icon),
      backend: [SkillNames.EXPRESS, SkillNames.PRISMA, SkillNames.POSTGRES].map(icon),
    },
    live: "https://focuspace-iota.vercel.app",
    github: "https://github.com/CaoLePhucThinh2203/FocuSpace",
    content: (
      <div>
        <TypographyP>
          Pixel-art rooms that help you focus: pick a room, choose the weather and sounds,
          arrange a few items and start the timer.
        </TypographyP>
        <Part title="What I did">
          In a team of four, I built the rules for dragging and placing items, the sound system
          and the item catalog API, and worked on page speed.
        </Part>
        <SlideShow images={[`${IMAGES}/focuspace.jpg`, `${IMAGES}/focuspace-home.jpg`]} />
        <Part title="A detail I like">
          Items know where they can stand. A lamp only slides along the desk, a big plant stays on
          the floor, and the cat climbs into its bed when you drop it nearby.
        </Part>
      </div>
    ),
  },
  {
    id: "uniwork-safe",
    category: "Third Prize, InTE – VNUK",
    title: "UniWork Safe",
    src: `${IMAGES}/uniwork-safe.jpg`,
    skills: {
      frontend: [SkillNames.TS, SkillNames.REACT, SkillNames.TAILWIND, SkillNames.VITE].map(icon),
      backend: [],
    },
    live: "https://uniwork-safe.vercel.app",
    github: "https://github.com/Nyanta-dotcom/UniworkSafe",
    content: (
      <div>
        <TypographyP>
          Safer part-time jobs for university students. Our team of three won Third Prize with it at
          InTE – VNUK 2026–2027.
        </TypographyP>
        <Part title="What I did">
          I built the web platform, for the competition and for our Design Thinking course.
        </Part>
        <SlideShow images={[`${IMAGES}/uniwork-safe.jpg`, `${IMAGES}/uniwork-safe-check.jpg`]} />
        <Part title="How it protects students">
          It checks a job post for risks, puts the shift terms in a one-page A4 agreement with no
          deposit, and warns you when work starts to eat into study time.
        </Part>
        <Part title="Good to know">
          This is a demo. The jobs, businesses and people in it are sample data.
        </Part>
      </div>
    ),
  },
];

export default projects;
