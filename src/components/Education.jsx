import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#4FA8A4] uppercase">
            Academic Background
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3EFE6] sm:text-4xl">
            Education
          </h2>
        </Reveal>

        <div className="mt-8 space-y-5">
          {EDUCATION.map((edu) => (
            <Reveal key={edu.institution} delay={80}>
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#4FA8A4]/35 bg-[#4FA8A4]/12 px-3.5 py-1 text-xs font-medium text-[#AEE3E0]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>{edu.period}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8F9995]">
                    <MapPin className="h-3.5 w-3.5 text-[#E2A857]" />
                    {edu.location}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="font-display text-2xl font-bold text-[#F3EFE6]">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#E2A857]">
                    {edu.degree} <span className="text-[#6F7975]">·</span>{' '}
                    <span className="text-[#9BA5A0]">{edu.subtitle}</span>
                  </p>
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#AEB7B2]">
                    {edu.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                  {edu.courses.map((course) => (
                    <span
                      key={course}
                      className="rounded-lg border border-white/[0.09] bg-[#0F1413] px-3 py-1.5 text-xs font-medium text-[#D5DCD8]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
