import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin, SiFacebook } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "px-5 pt-16 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-muted-foreground",
                    "cursor-default sm:text-xl md:text-xl lg:whitespace-nowrap bg-clip-text "
                  )}
                >
                  Hi, I am
                  <br className="md:hidden" />
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <h1
                  className={cn(
                    "-ml-[6px] leading-[1.15] text-foreground text-left",
                    "font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl",
                    "cursor-default text-edge-outline font-display"
                  )}
                >
                  {config.author.split(" ").map((word) => (
                    <span key={word} className="block">{word}{" "}</span>
                  ))}
                </h1>
              </Blur>
              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start md:mt-4 font-medium text-md text-primary",
                    "cursor-default sm:text-xl md:text-xl lg:whitespace-nowrap bg-clip-text "
                  )}
                >
                  {config.tagline}
                </p>
                <p className="mt-2 text-sm sm:text-base text-foreground">{config.award}</p>
              </Blur>
            </div>
            <div className="mt-8 flex flex-col gap-3 w-fit">
              <Link href="#projects" className="flex-1">
                <Box animate={!isLoading} delay={2}>
                  <Button className="flex items-center gap-2 w-full">View projects</Button>
                </Box>
              </Link>
              <div className="md:self-start flex gap-3">
                <Link href="#contact">
                  <Button variant="outline">Contact me</Button>
                </Link>
                <div className="flex items-center h-full gap-2">
                  <Link
                    href={config.social.facebook}
                    target="_blank"
                    aria-label="Facebook"
                  >
                    <Button variant={"outline"}>
                      <SiFacebook size={24} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.github}
                    target="_blank"
                    aria-label="GitHub"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <SiGithub size={24} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.linkedin}
                    target="_blank"
                    aria-label="LinkedIn"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <SiLinkedin size={24} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
