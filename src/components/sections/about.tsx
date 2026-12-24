import Image from "next/image";
import { ABOUT } from "@/data/constants";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const AboutSection = () => (
  <SectionWrapper id="about" className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-24">
    <SectionHeader id="about" title="About me" className="static mb-10 md:mb-14" />
    <div className="pointer-events-auto w-full rounded-xl border border-border bg-background/85 p-6 backdrop-blur-sm md:w-[56%] md:p-8">
      <div className="flex items-center gap-5">
        <Image
          src="/assets/portrait.jpg"
          alt={`Portrait of ${config.author}`}
          width={400}
          height={400}
          className="size-24 shrink-0 rounded-xl object-cover md:size-32"
        />
        <div>
          <h3 className="text-xl font-bold md:text-2xl">{config.author}</h3>
          <p className="mt-2 text-sm text-muted-foreground md:text-base">{ABOUT.open}</p>
        </div>
      </div>
      {ABOUT.intro.map((paragraph) => (
        <p key={paragraph} className="mt-5 leading-relaxed">{paragraph}</p>
      ))}
      <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-border pt-6 sm:grid-cols-2">
        {ABOUT.facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </SectionWrapper>
);

export default AboutSection;
