import { HONORS, type Honor } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const HonorsSection = () => (
  <SectionWrapper id="honors" className="flex min-h-screen flex-col items-center justify-center py-24">
    <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
      <SectionHeader
        id="honors"
        title={<>Education<br />&amp; Honors</>}
        className="static mb-12 md:mb-16"
      />
      <div className="flex flex-col gap-8">
        {HONORS.map((honor, index) => (
          <HonorCard key={honor.id} honor={honor} index={index} />
        ))}
      </div>
    </div>
  </SectionWrapper>
);

const HonorCard = ({ honor, index }: { honor: Honor; index: number }) => {
  const { isLoading } = usePreloader();
  return (
    // under preloader: no hidden start style so server html shows the text; remount -> reveal
    <motion.div
      key={isLoading ? "static" : "reveal"}
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card className="pointer-events-auto shadow-sm transition-colors duration-300 hover:border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold tracking-tight">{honor.title}</CardTitle>
              <p className="text-base font-medium text-muted-foreground">{honor.place}</p>
            </div>
            <p className="flex shrink-0 items-center gap-2 pt-1 text-sm">
              <span className={cn("size-2 rounded-full", honor.current ? "bg-ring" : "bg-primary")} />
              {honor.period}
            </p>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <ul className="ml-4 list-outside list-disc space-y-2 text-base leading-relaxed text-muted-foreground">
            {honor.description.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {honor.links && (
            <div className="flex flex-wrap gap-5 text-sm">
              {honor.links.map(({ label, href }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4 hover:no-underline">
                  {label}
                </a>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default HonorsSection;
