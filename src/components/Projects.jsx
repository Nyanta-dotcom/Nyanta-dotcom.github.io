import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import Reveal from './Reveal';

function ProjectVisual({ type }) {
  if (type === 'signlingo') {
    return (
      <div className="relative h-40 w-full overflow-hidden border-b border-white/[0.07] bg-gradient-to-br from-[#102424] via-[#131C1B] to-[#1A1A16] p-5">
        <svg className="absolute inset-0 h-full w-full opacity-25" aria-hidden="true">
          <defs>
            <pattern id="grid-sl" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#4FA8A4" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-sl)" />
        </svg>
        {/* Minimalist hand landmark nodes visual */}
        <svg
          viewBox="0 0 220 110"
          className="absolute right-4 bottom-2 h-28 w-52 opacity-90"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M72 95 L72 54 L64 28 M72 54 L88 22 M72 54 L106 26 M72 54 L120 42 M72 76 L48 64"
            stroke="#4FA8A4"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {[
            [72, 95], [72, 76], [72, 54], [48, 64],
            [64, 28], [88, 22], [106, 26], [120, 42],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={i === 2 ? 4.5 : 3.2}
              fill={i === 2 ? '#E2A857' : '#7EE0DB'}
            />
          ))}
          <rect
            x="140"
            y="24"
            width="66"
            height="48"
            rx="8"
            fill="rgba(14,22,21,0.85)"
            stroke="rgba(79,168,164,0.45)"
          />
          <text x="152" y="45" fill="#9BA5A0" fontSize="9" fontFamily="monospace">
            ONNX
          </text>
          <text x="152" y="61" fill="#E2A857" fontSize="13" fontWeight="700" fontFamily="monospace">
            98.4%
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'uniwork') {
    return (
      <div className="relative h-40 w-full overflow-hidden border-b border-white/[0.07] bg-gradient-to-br from-[#122026] via-[#141A1C] to-[#171A17] p-5">
        <svg
          viewBox="0 0 240 115"
          className="absolute right-4 bottom-2 h-28 w-56 opacity-90"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="12"
            y="18"
            width="126"
            height="82"
            rx="10"
            fill="rgba(16,24,27,0.88)"
            stroke="rgba(79,168,164,0.35)"
          />
          <rect x="24" y="34" width="44" height="10" rx="4" fill="#4FA8A4" fillOpacity="0.35" />
          <rect x="74" y="34" width="52" height="10" rx="4" fill="#E2A857" fillOpacity="0.45" />
          <rect x="24" y="54" width="76" height="10" rx="4" fill="#4FA8A4" fillOpacity="0.22" />
          <rect x="24" y="74" width="56" height="10" rx="4" fill="#EDE7DC" fillOpacity="0.16" />
          <circle
            cx="186"
            cy="58"
            r="30"
            fill="rgba(79,168,164,0.12)"
            stroke="rgba(79,168,164,0.5)"
            strokeWidth="1.5"
          />
          <path
            d="M186 42 L200 48 V59 C200 68 194 74 186 77 C178 74 172 68 172 59 V48 L186 42 Z"
            stroke="#E2A857"
            strokeWidth="2"
            fill="rgba(226,168,87,0.12)"
          />
          <path
            d="M180 58 L184.5 62.5 L193 54"
            stroke="#F3EFE6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (type === 'songhan') {
    return (
      <div className="relative h-40 w-full overflow-hidden border-b border-white/[0.07] bg-gradient-to-br from-[#1C1412] via-[#141418] to-[#0E1318] p-5">
        <svg
          viewBox="0 0 240 115"
          className="absolute right-4 bottom-2 h-28 w-56 opacity-95"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="182" cy="36" r="24" fill="rgba(226,168,87,0.18)" />
          <circle cx="182" cy="36" r="11" fill="#E2A857" fillOpacity="0.85" />
          {/* Pixel skyline + bridge silhouette */}
          <rect x="20" y="76" width="200" height="4" fill="#3A3F45" />
          <rect x="34" y="54" width="18" height="22" fill="#1E2329" />
          <rect x="39" y="60" width="4" height="4" fill="#E2A857" />
          <rect x="60" y="42" width="24" height="34" fill="#232830" />
          <rect x="66" y="48" width="4" height="4" fill="#E2A857" />
          <rect x="74" y="58" width="4" height="4" fill="#E2A857" fillOpacity="0.6" />
          <rect x="100" y="60" width="28" height="16" fill="#1B2026" />
          <path d="M138 76 Q174 44 210 76" stroke="#E2A857" strokeOpacity="0.55" strokeWidth="2" />
          {/* Soundwave bars */}
          {[14, 24, 18, 32, 20, 12, 26, 16].map((h, i) => (
            <rect
              key={i}
              x={24 + i * 8}
              y={96 - h * 0.45}
              width="4"
              height={h * 0.45}
              rx="1"
              fill="#E2A857"
              fillOpacity={0.35 + (i % 3) * 0.2}
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-40 w-full overflow-hidden border-b border-white/[0.07] bg-gradient-to-br from-[#191914] via-[#131817] to-[#11191D] p-5">
      <svg
        viewBox="0 0 240 115"
        className="absolute right-4 bottom-2 h-28 w-56 opacity-90"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="18"
          y="16"
          width="204"
          height="86"
          rx="10"
          fill="rgba(15,20,19,0.9)"
          stroke="rgba(226,168,87,0.34)"
        />
        <circle cx="34" cy="30" r="3" fill="#E2A857" />
        <circle cx="45" cy="30" r="3" fill="#4FA8A4" />
        <circle cx="56" cy="30" r="3" fill="#5C6460" />
        <line x1="18" y1="42" x2="222" y2="42" stroke="rgba(255,255,255,0.08)" />
        <rect x="32" y="54" width="76" height="8" rx="3" fill="#E2A857" fillOpacity="0.65" />
        <rect x="32" y="69" width="118" height="6" rx="3" fill="#EDE7DC" fillOpacity="0.22" />
        <rect x="32" y="81" width="90" height="6" rx="3" fill="#4FA8A4" fillOpacity="0.35" />
      </svg>
    </div>
  );
}

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'team', label: 'VNUK & Team' },
  { id: 'personal', label: 'Personal' },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#4FA8A4] uppercase">
            Selected Work
          </p>
          <div className="mt-2 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F3EFE6] sm:text-4xl">
              Featured Projects
            </h2>

            {/* Compact filter pills */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#121716] p-1"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857] ${
                      active
                        ? 'bg-[#E2A857] text-[#111615] font-semibold'
                        : 'text-[#9BA5A0] hover:text-[#F3EFE6]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleProjects.map((project) => {
              const isTeal = project.accent === 'teal';
              return (
                <article
                  key={project.id}
                  className="glass-panel glass-panel-hover flex h-full flex-col overflow-hidden rounded-3xl"
                >
                  <div className="relative">
                    <ProjectVisual type={project.visual} />
                    <span
                      className={`absolute top-4 left-5 inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-md ${
                        isTeal
                          ? 'border-[#4FA8A4]/40 bg-[#0F2424]/80 text-[#9CE5E1]'
                          : 'border-[#E2A857]/40 bg-[#221A10]/80 text-[#F0C684]'
                      }`}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#F3EFE6]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A5AFA9]">
                        {project.description}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {project.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs text-[#C8CFCB]"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                isTeal ? 'text-[#4FA8A4]' : 'text-[#E2A857]'
                              }`}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.09] bg-[#0E1312] px-2.5 py-1 font-mono text-[11px] text-[#D3DAD6]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/[0.07] pt-4">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#E2A857] px-4 py-2 text-xs font-semibold text-[#111615] transition-colors hover:bg-[#F0BD72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857]"
                        >
                          <span>{project.liveLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#E5DFD3] transition-colors hover:border-[#EDE7DC]/35 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
