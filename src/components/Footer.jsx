import { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="relative z-10 border-t border-white/[0.07] bg-[#0B0F0E]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 pt-8 pb-20 text-xs text-[#88928E] sm:flex-row sm:px-8 sm:py-8 sm:pr-20">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2A857]/35 bg-[#E2A857]/12 font-display text-[11px] font-bold text-[#E2A857]">
              {PROFILE.monogram}.
            </span>
            <span>
              &copy; {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full p-2 text-[#9BA5A0] transition-colors hover:bg-white/5 hover:text-[#E2A857]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full p-2 text-[#9BA5A0] transition-colors hover:bg-white/5 hover:text-[#E2A857]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.email}
              aria-label="Email"
              className="rounded-full p-2 text-[#9BA5A0] transition-colors hover:bg-white/5 hover:text-[#E2A857]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating back-to-top button */}
      <a
        href="#home"
        aria-label="Back to top"
        className={`fixed right-5 bottom-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2A857]/40 bg-[#131917]/90 text-[#E2A857] shadow-lg backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-[#E2A857] hover:text-[#111615] ${
          showTop ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </a>
    </>
  );
}
