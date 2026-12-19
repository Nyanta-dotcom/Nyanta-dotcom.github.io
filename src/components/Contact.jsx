import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import Reveal from './Reveal';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = PROFILE.socials.email;
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-8 text-center sm:p-12">
            {/* Subtle top glow */}
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full opacity-35 blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(226,168,87,0.45), transparent 70%)' }}
              aria-hidden="true"
            />

            <p className="relative font-mono text-xs font-medium tracking-[0.18em] text-[#4FA8A4] uppercase">
              Get in Touch
            </p>
            <h2 className="relative mt-3 font-display text-3xl font-bold tracking-tight text-[#F3EFE6] sm:text-4xl">
              Let&apos;s build something meaningful.
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A5AFA9] sm:text-base">
              I&apos;m open to student team projects, hackathons, frontend or web AI collaborations,
              and honest feedback on my code. Feel free to reach out anytime.
            </p>

            {/* Email display badge */}
            <div className="relative mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#4FA8A4]/30 bg-[#4FA8A4]/10 px-4 py-2 font-mono text-sm text-[#CBEFEC]">
              <Mail className="h-4 w-4 text-[#4FA8A4]" />
              <span>{PROFILE.email}</span>
            </div>

            {/* Action buttons */}
            <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={PROFILE.socials.email}
                className="inline-flex items-center gap-2 rounded-full bg-[#E2A857] px-6 py-3 text-sm font-semibold text-[#111615] shadow-[0_10px_28px_rgba(226,168,87,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#F0BD72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857]"
              >
                <Mail className="h-4 w-4" />
                <span>Send an Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-[#F3EFE6] transition-all hover:-translate-y-0.5 hover:border-[#E2A857]/45 hover:text-[#E2A857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#4FA8A4]" />
                    <span className="text-[#AEE3E0]">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#131918] px-5 py-3 text-sm font-semibold text-[#D6DCD9] transition-all hover:-translate-y-0.5 hover:border-[#EDE7DC]/35 hover:text-[#F3EFE6]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#131918] px-5 py-3 text-sm font-semibold text-[#D6DCD9] transition-all hover:-translate-y-0.5 hover:border-[#EDE7DC]/35 hover:text-[#F3EFE6]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
