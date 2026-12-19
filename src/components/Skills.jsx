import { Cpu, Layers, Terminal } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import Reveal from './Reveal';

const GROUP_ICONS = {
  frontend: Layers,
  languages: Terminal,
  workflow: Cpu,
};

const ACCENT_STYLES = {
  amber: {
    iconBg: 'bg-[#E2A857]/14 border-[#E2A857]/30 text-[#E2A857]',
    primaryPill: 'border-[#E2A857]/35 bg-[#E2A857]/12 text-[#F5E7CE]',
  },
  teal: {
    iconBg: 'bg-[#4FA8A4]/14 border-[#4FA8A4]/30 text-[#6BC7C2]',
    primaryPill: 'border-[#4FA8A4]/35 bg-[#4FA8A4]/12 text-[#D2F2F0]',
  },
  slate: {
    iconBg: 'bg-white/[0.08] border-white/15 text-[#EDE7DC]',
    primaryPill: 'border-white/20 bg-white/[0.09] text-[#F3EFE6]',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#4FA8A4] uppercase">
            Skills &amp; Tech Stack
          </p>
          <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F3EFE6] sm:text-4xl">
              Tools I build and ship with.
            </h2>
            <p className="max-w-md text-sm text-[#8F9995]">
              Focused on modern React &amp; TypeScript interfaces backed by solid CS fundamentals
              and practical web AI.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] || Layers;
            const style = ACCENT_STYLES[group.accent] || ACCENT_STYLES.amber;

            return (
              <Reveal key={group.id} delay={idx * 80}>
                <div className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-3xl p-6">
                  <div>
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${style.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-[#F3EFE6]">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#98A39E]">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                    {group.items.map((item) => (
                      <span
                        key={item.name}
                        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                          item.primary
                            ? style.primaryPill
                            : 'border-white/[0.09] bg-[#0F1413]/90 text-[#D4DBD7]'
                        }`}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: item.color }}
                          aria-hidden="true"
                        />
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
