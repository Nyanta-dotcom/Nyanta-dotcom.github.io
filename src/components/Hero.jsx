import { useEffect, useState } from 'react';
import { ArrowDownRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

function FacebookIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  );
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState(PROFILE.roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTyped(PROFILE.roles[0]);
      return;
    }

    const current = PROFILE.roles[roleIdx];
    let timeout;

    if (!deleting && typed === current) {
      timeout = setTimeout(() => setDeleting(true), 2400);
    } else if (deleting && typed === '') {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % PROFILE.roles.length);
    } else {
      const speed = deleting ? 28 : 54;
      timeout = setTimeout(() => {
        setTyped((prev) =>
          deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [typed, deleting, roleIdx]);

  const socialLinks = [
    { label: 'GitHub', href: PROFILE.socials.github, icon: <Github className="h-4 w-4" /> },
    { label: 'LinkedIn', href: PROFILE.socials.linkedin, icon: <Linkedin className="h-4 w-4" /> },
    { label: 'Facebook', href: PROFILE.socials.facebook, icon: <FacebookIcon className="h-4 w-4" /> },
    { label: 'Email', href: PROFILE.socials.email, icon: <Mail className="h-4 w-4" /> },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Intro & CTAs */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#4FA8A4]/30 bg-[#4FA8A4]/10 px-3.5 py-1.5 text-xs font-medium text-[#AEE3E0]">
            <span className="h-2 w-2 rounded-full bg-[#4FA8A4] shadow-[0_0_8px_#4FA8A4]" />
            <span>Open to team projects &amp; hackathons</span>
            <span className="text-[#4FA8A4]/50">·</span>
            <span className="inline-flex items-center gap-1 text-[#D3ECEA]">
              <MapPin className="h-3 w-3" /> Da Nang
            </span>
          </div>

          <p className="mt-7 font-mono text-sm tracking-wide text-[#9BA5A0]">
            Hello, I&apos;m
          </p>

          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F3EFE6] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]">
            {PROFILE.fullName}
            <span className="text-[#E2A857]">.</span>
          </h1>

          <div className="mt-4 flex min-h-[2rem] items-center font-display text-lg font-medium text-[#E2A857] sm:text-xl">
            <span>{typed}</span>
            <span className="cursor-blink ml-1 inline-block h-5 w-[2px] bg-[#E2A857]" aria-hidden="true" />
          </div>

          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-[#A7B1AC] sm:text-base">
            {PROFILE.heroSummary}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#E2A857] px-6 py-3 text-sm font-semibold text-[#111615] shadow-[0_10px_28px_rgba(226,168,87,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#F0BD72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F0E]"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#EDE7DC]/16 bg-[#161D1B]/80 px-6 py-3 text-sm font-semibold text-[#F3EFE6] transition-all hover:-translate-y-0.5 hover:border-[#E2A857]/45 hover:text-[#E2A857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857]"
            >
              Contact Me
            </a>
          </div>

          {/* Social row */}
          <div className="mt-8 flex items-center gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={s.label}
                title={s.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE7DC]/12 bg-[#141A18] text-[#B8C1BC] transition-all hover:-translate-y-0.5 hover:border-[#E2A857]/50 hover:bg-[#E2A857]/12 hover:text-[#E2A857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857]"
              >
                {s.icon}
              </a>
            ))}
            <span className="ml-2 font-mono text-xs text-[#7D8783]">@{PROFILE.handle}</span>
          </div>
        </div>

        {/* Right column: Portrait with rotating halo */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative flex items-center justify-center">
            {/* Soft warm ambient backdrop */}
            <div
              className="absolute -inset-6 rounded-full opacity-45 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 40% 35%, rgba(226,168,87,0.34), rgba(79,168,164,0.18) 55%, transparent 75%)',
              }}
              aria-hidden="true"
            />

            {/* Rotating conic halo ring */}
            <div className="relative h-64 w-64 rounded-full p-[3px] sm:h-76 sm:w-76 lg:h-[330px] lg:w-[330px]">
              <div
                className="halo-spin absolute inset-0 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 0deg, #E2A857 0deg, rgba(226,168,87,0.12) 115deg, #4FA8A4 205deg, rgba(79,168,164,0.1) 300deg, #E2A857 360deg)',
                }}
                aria-hidden="true"
              />

              {/* Inner portrait circle */}
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#111615] p-1.5">
                <img
                  src="./portrait.jpg"
                  alt="Portrait of Nguyễn Tuấn Hưng"
                  className="h-full w-full rounded-full object-cover object-[center_18%] transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Clean floating info pill */}
            <div className="glass-panel absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2 text-xs">
              <span className="h-2 w-2 rounded-full bg-[#E2A857]" />
              <span className="font-semibold text-[#F3EFE6]">{PROFILE.university}</span>
              <span className="text-[#6E7874]">·</span>
              <span className="text-[#9BA5A0]">{PROFILE.major}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
