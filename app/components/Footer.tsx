'use client';

import { useEffect, useRef } from 'react';
import { links, stages } from '../data/content';

export default function Footer() {
  const hingeRef = useRef<HTMLDivElement>(null);

  // Fold the footer up from the bottom edge as it scrolls into view.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const hinge = hingeRef.current;
      if (!hinge) return;
      const rect = hinge.getBoundingClientRect();
      const fold = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / Math.max(1, rect.height)));
      hinge.style.setProperty('--fold', fold.toFixed(3));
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

  return (
    <div ref={hingeRef} className="footer-hinge relative z-10">
      <footer className="footer-panel relative border-t border-(--accent)/30 bg-(--panel) shadow-[0_-1px_30px_rgba(143,179,198,0.12)]">
        <div className="hud-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">Trey McGarity</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Thanks for visiting.</h2>
            <p className="mt-2 max-w-sm text-[15px] leading-7 text-(--text-muted)">
              Secure, reliable software built with a product mindset.
            </p>
            <a
              href="#top"
              className="mt-5 inline-flex items-center gap-2 border border-(--accent)/40 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-(--accent) hover:bg-(--accent) hover:text-black"
            >
              ↑ Back to top
            </a>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--text-muted)">Sections</p>
            <ul className="mt-3 space-y-2 text-sm">
              {stages.map((stage) => (
                <li key={stage.id}>
                  <a href={`#${stage.id}`} className="text-(--text-primary) hover:text-(--accent)">
                    <span className="font-mono text-xs text-(--accent)/70">{stage.index}</span> {stage.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--text-muted)">Links</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={links.github} target="_blank" rel="noreferrer" className="text-(--text-primary) hover:text-(--accent)">GitHub ↗</a>
              </li>
              <li>
                <a href={links.linkedin} target="_blank" rel="noreferrer" className="text-(--text-primary) hover:text-(--accent)">LinkedIn ↗</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative border-t border-white/15">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 font-mono text-xs text-(--text-muted) sm:px-6 lg:px-8">
            <span>© {new Date().getFullYear()} Trey McGarity</span>
            <span>Built with Next.js.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
