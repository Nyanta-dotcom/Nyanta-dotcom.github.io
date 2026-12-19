import { ArrowUpRight, Code2, Compass, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import Reveal from './Reveal';

export default function About() {
  const details = [
    { label: 'Full Name', value: PROFILE.fullName },
    { label: 'GitHub', value: `@${PROFILE.handle}`, accent: true },
    { label: 'University', value: 'VNUK University' },
    { label: 'Location', value: PROFILE.location },
    { label: 'Focus', value: 'React · TypeScript · Web AI' },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#4FA8A4] uppercase">
            About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3EFE6] sm:text-4xl">
            Building real products to grow every day.
          </h2>
        </Reveal>

        <Reveal delay={80} className="mt-8">
          <div className="glass-panel grid grid-cols-1 gap-8 rounded-3xl p-6 sm:p-9 lg:grid-cols-12 lg:gap-10">
            {/* Narrative bio */}
            <div className="flex flex-col justify-between gap-7 lg:col-span-7">
              <div className="space-y-4 text-[15.5px] leading-relaxed text-[#B7C0BC]">
                <p>
                  I&apos;m a Software Engineering undergraduate at{' '}
                  <strong className="font-semibold text-[#F3EFE6]">VNUK University</strong> in Da
                  Nang, Vietnam. Rather than stopping at classroom assignments, I learn fastest by
                  designing, coding, and shipping working web applications from scratch.
                </p>
                <p>
                  My recent work spans{' '}
                  <strong className="font-semibold text-[#F3EFE6]">
                    privacy-first browser AI
                  </strong>{' '}
                  (scoring American Sign Language gestures locally with MediaPipe &amp; ONNX
                  Runtime), human-centered student platforms, and code-generated browser games.
                </p>
                <p>
                  I care about clean interfaces, reliable architecture, and honest feedback — and
                  I&apos;m always glad to team up on meaningful projects or hackathons.
                </p>
              </div>

              {/* 3 compact pillars */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/[0.07] bg-[#0F1413]/80 p-4">
                  <GraduationCap className="h-4 w-4 text-[#4FA8A4]" />
                  <div className="mt-2.5 font-display text-sm font-semibold text-[#F3EFE6]">
                    VNUK Student
                  </div>
                  <p className="mt-0.5 text-xs text-[#8E9894]">Software Engineering</p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-[#0F1413]/80 p-4">
                  <Code2 className="h-4 w-4 text-[#E2A857]" />
                  <div className="mt-2.5 font-display text-sm font-semibold text-[#F3EFE6]">
                    Real Projects
                  </div>
                  <p className="mt-0.5 text-xs text-[#8E9894]">Web Apps &amp; Browser AI</p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-[#0F1413]/80 p-4">
                  <Compass className="h-4 w-4 text-[#E2A857]" />
                  <div className="mt-2.5 font-display text-sm font-semibold text-[#F3EFE6]">
                    Collaborative
                  </div>
                  <p className="mt-0.5 text-xs text-[#8E9894]">Teams &amp; Hackathons</p>
                </div>
              </div>
            </div>

            {/* Structured quick-profile panel */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E1312]/85 p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                  <span className="font-display text-sm font-semibold text-[#F3EFE6]">
                    Quick Profile
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2A857]/30 bg-[#E2A857]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#E2A857]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E2A857]" />
                    Available
                  </span>
                </div>

                <dl className="mt-5 space-y-3.5 text-sm">
                  {details.map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-4">
                      <dt className="text-[#85908B]">{row.label}</dt>
                      <dd
                        className={`text-right font-medium ${
                          row.accent ? 'font-mono text-[#E2A857]' : 'text-[#EDE7DC]'
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5 border-t border-white/[0.07] pt-5">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E2A857]/16 border border-[#E2A857]/35 px-4 py-2.5 text-xs font-semibold text-[#F3EFE6] transition-colors hover:bg-[#E2A857] hover:text-[#111615]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-[#D6DCD9] transition-colors hover:border-[#4FA8A4]/45 hover:text-[#F3EFE6]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
