import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);

      if (scrollTop < 120) {
        setActive('home');
        return;
      }
      if (docHeight > 0 && scrollTop >= docHeight - 60) {
        setActive('contact');
        return;
      }

      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = item.id;
        }
      }
      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      {/* Top scroll progress indicator */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/[0.04]" aria-hidden="true">
        <div
          className="h-full transition-[width] duration-150 ease-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #4FA8A4 0%, #E2A857 100%)',
          }}
        />
      </div>

      {/* Floating glass pill navigation */}
      <header className="fixed top-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between rounded-full border border-[#EDE7DC]/12 bg-[#111615]/82 px-3 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          <a
            href="#home"
            className="flex items-center gap-2.5 rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E2A857]/16 border border-[#E2A857]/40 font-display text-xs font-bold tracking-tight text-[#E2A857]">
              {PROFILE.monogram}.
            </span>
            <span className="font-display text-sm font-semibold text-[#F3EFE6] sm:hidden">
              {PROFILE.shortName}
            </span>
          </a>

          <ul className="hidden items-center gap-1 sm:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857] ${
                      isActive
                        ? 'bg-[#E2A857]/18 text-[#F3EFE6] border border-[#E2A857]/35'
                        : 'text-[#9BA5A0] hover:text-[#F3EFE6] border border-transparent'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-[#EDE7DC]/12 bg-[#1A211F] px-3.5 py-1.5 text-xs font-medium text-[#E5DFD3] transition-colors hover:border-[#E2A857]/40 hover:text-[#E2A857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857] sm:inline-flex"
          >
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#EDE7DC] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A857] sm:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>

        {/* Mobile slide-down menu */}
        {menuOpen && (
          <div className="mt-2 rounded-2xl border border-[#EDE7DC]/12 bg-[#111615]/95 p-2 shadow-2xl backdrop-blur-xl sm:hidden">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#E2A857]/16 text-[#E2A857]'
                          : 'text-[#C8CFCB] hover:bg-white/5 hover:text-[#F3EFE6]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
