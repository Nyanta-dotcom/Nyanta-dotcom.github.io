import { FOCUS, SKILLS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const FocusSection = () => (
  <SectionWrapper id="focus" className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-24">
    <SectionHeader id="focus" title="Focus" className="static mb-10 md:mb-14" />
    <div className="grid gap-4 md:grid-cols-2 md:gap-6">
      {FOCUS.map(({ title, text, skills }) => (
        <article key={title} className="pointer-events-auto rounded-xl border border-border bg-background/85 p-6 backdrop-blur-sm md:p-8">
          <h3 className="text-xl font-bold md:text-2xl">{title}</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {skills.map((name) => (
              <li key={name} className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={SKILLS[name].icon} alt="" className="size-4" />
                {SKILLS[name].label}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </SectionWrapper>
);

export default FocusSection;
