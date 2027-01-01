'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import logo from '../icon.png';
import ResumePreviewModal from './ResumePreviewModal';
import { focusItems, links, stages } from '../data/content';

type HeaderProps = {
  open: boolean;
  activeIndex: number;
};

export default function Header({ open, activeIndex }: HeaderProps) {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  // Progress bar: how far through the page you are.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleOpenResume = () => {
    setIsResumeOpen(true);
    setIsMobileMenuOpen(false);
  };

  const menuOpen = open && isMobileMenuOpen;
  const focus = focusItems[activeIndex];

  return (
    <>
      <div className={`hinge-top fixed inset-x-0 top-0 z-40 ${open ? 'is-open' : 'pointer-events-none'}`} aria-hidden={!open}>
        <header className="hinge-panel border-b border-(--accent)/20 bg-(--panel)/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
            <a href="#top" className="flex min-w-0 items-center gap-3" tabIndex={open ? 0 : -1}>
              <Image src={logo} alt="logo" width={40} height={40} className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  Trey McGarity
                </div>
                <div key={focus.title} className="animate-fade-up truncate font-mono text-xs text-(--text-muted)">
                  <span className="text-(--accent)">Focus:</span> {focus.title}
                </div>
              </div>
            </a>

            <nav className="hidden items-center gap-1 lg:flex">
              {stages.map((stage) => (
                <a
                  key={stage.id}
                  href={`#${stage.id}`}
                  tabIndex={open ? 0 : -1}
                  className="px-3 py-2 font-mono text-xs uppercase tracking-[0.2em] text-(--text-muted) hover:text-(--accent)"
                >
                  <span className="text-(--accent)/70">{stage.index}</span> {stage.title}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-2 md:flex">
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                tabIndex={open ? 0 : -1}
                className="border border-white/15 px-3 py-1.5 text-sm font-medium text-(--text-primary) hover:border-(--accent)/50 hover:text-(--accent)"
              >
                GitHub
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                tabIndex={open ? 0 : -1}
                className="border border-white/15 px-3 py-1.5 text-sm font-medium text-(--text-primary) hover:border-(--accent)/50 hover:text-(--accent)"
              >
                LinkedIn
              </a>
              <button
                type="button"
                onClick={handleOpenResume}
                tabIndex={open ? 0 : -1}
                className="bg-(--accent) px-3 py-1.5 text-sm font-semibold text-black hover:shadow-[0_0_20px_rgba(143,179,198,0.45)]"
              >
                View Resume
              </button>
            </div>

            <div className="relative md:hidden">
              <button
                type="button"
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                tabIndex={open ? 0 : -1}
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="border border-white/15 p-2 text-(--text-primary) hover:border-(--accent)/50 hover:text-(--accent)"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {menuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                </svg>
              </button>

              {menuOpen && (
                <div className="animate-scale-in absolute right-0 top-12 z-50 w-56 border border-white/15 bg-(--panel) p-2 shadow-2xl shadow-black/60">
                  {stages.map((stage) => (
                    <a
                      key={stage.id}
                      href={`#${stage.id}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-3 py-2 text-sm font-medium text-(--text-primary) hover:bg-white/5 hover:text-(--accent)"
                    >
                      <span className="font-mono text-xs text-(--accent)">{stage.index}</span> {stage.title}
                    </a>
                  ))}
                  <div className="my-1 h-px bg-white/10" />
                  <a href={links.github} target="_blank" rel="noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium text-(--text-primary) hover:bg-white/5 hover:text-(--accent)">
                    GitHub
                  </a>
                  <a href={links.linkedin} target="_blank" rel="noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium text-(--text-primary) hover:bg-white/5 hover:text-(--accent)">
                    LinkedIn
                  </a>
                  <button type="button" onClick={handleOpenResume} className="block w-full px-3 py-2 text-left text-sm font-medium text-(--text-primary) hover:bg-white/5 hover:text-(--accent)">
                    View Resume
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="h-0.5 w-full bg-white/5">
            <div ref={progressRef} className="h-full origin-left bg-(--accent) shadow-[0_0_10px_rgba(143,179,198,0.8)]" style={{ transform: 'scaleX(0)' }} />
          </div>
        </header>
      </div>

      <ResumePreviewModal open={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}
