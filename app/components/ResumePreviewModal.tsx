'use client';

import { useEffect } from 'react';
import { resume } from '../data/resume';

// GitHub Pages serves the site under /pep (see next.config.ts), so public files need that prefix in production.
const basePath = process.env.NODE_ENV === 'production' ? '/pep' : '';

type ResumePreviewModalProps = {
  open: boolean;
  onClose: () => void;
};

function SectionHeading({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="border border-(--accent)/40 px-1.5 py-0.5 font-mono text-[11px] text-(--accent)">{index}</span>
      <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--accent)">{children}</h4>
      <span className="h-px flex-1 bg-white/10" />
    </div>
  );
}

export default function ResumePreviewModal({ open, onClose }: ResumePreviewModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    // Keep the page behind the popup from scrolling (and turning the cube) while it is open.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Resume"
      onClick={onClose}
    >
      <div
        className="animate-scale-in brackets flex max-h-[92vh] w-full max-w-4xl flex-col border border-(--accent)/30 bg-(--panel) shadow-[0_0_60px_rgba(143,179,198,0.12)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* ---------- Top bar ---------- */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-5 py-4 sm:px-6">
          <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--accent)">
            <span className="h-1.5 w-1.5 bg-(--accent)" />
            Resume
          </h2>

          <div className="flex items-center gap-2">
            <a
              href={`${basePath}/Trey%20McGarity%20Resume.docx`}
              download
              className="bg-(--accent) px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-black shadow-[0_0_20px_rgba(143,179,198,0.3)] hover:-translate-y-0.5"
            >
              Download ↓
            </a>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close resume"
              className="border border-white/20 px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-(--text-primary) hover:border-(--accent)/60 hover:text-(--accent)"
            >
              ✕ Close
            </button>
          </div>
        </div>

        {/* ---------- Document ---------- */}
        <div className="overflow-y-auto bg-(--panel-2) px-5 py-6 sm:px-10 sm:py-8">
          <div className="mx-auto max-w-3xl">
            <header className="border-b border-white/15 pb-6">
              <h3 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{resume.name}</h3>
              <p className="mt-2 text-lg text-(--accent)">{resume.title}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.15em] text-(--text-muted)">{resume.tagline}</p>
            </header>

            <div className="mt-8 space-y-10 text-[15px] leading-7 text-(--text-muted)">
              <section>
                <SectionHeading index="01">Summary</SectionHeading>
                <p className="mt-4">{resume.summary}</p>
              </section>

              <section>
                <SectionHeading index="02">Certifications & Clearance</SectionHeading>
                <div className="mt-4 flex flex-wrap gap-2">
                  {resume.certifications.map((item) => (
                    <span key={item} className="flex items-center gap-2 border border-white/15 bg-(--panel) px-3 py-1.5 text-sm text-(--text-primary)">
                      <span className="h-1 w-1 shrink-0 bg-(--accent)" />
                      {item}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <SectionHeading index="03">Technical Skills</SectionHeading>
                <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
                  {resume.skills.map(([label, value]) => (
                    <div key={label} className="grid gap-1 py-3 sm:grid-cols-[180px_1fr] sm:gap-4">
                      <dt className="font-mono text-xs uppercase tracking-[0.15em] text-(--accent) sm:pt-1">{label}</dt>
                      <dd className="text-(--text-primary)">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <SectionHeading index="04">Experience</SectionHeading>
                <ol className="mt-5 border-l border-white/15">
                  {resume.experience.map((job) => (
                    <li key={`${job.role}-${job.company}`} className="relative pb-8 pl-6 last:pb-0">
                      <span className="absolute top-2 -left-[5px] h-2.5 w-2.5 border border-(--accent) bg-(--panel-2)" />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="font-semibold text-white">
                          {job.role} <span className="font-normal text-(--accent)">— {job.company}</span>
                        </p>
                        <p className="font-mono text-xs text-(--text-muted)">{job.dates}</p>
                      </div>
                      <ul className="mt-2 space-y-1.5">
                        {job.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span className="mt-3 h-1 w-1 shrink-0 bg-white/40" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <SectionHeading index="05">Education</SectionHeading>
                <ul className="mt-4 space-y-2">
                  {resume.education.map((item) => {
                    const [degree, rest] = item.split(' — ');
                    return (
                      <li key={item} className="border border-white/15 bg-(--panel) px-4 py-3">
                        <p className="font-semibold text-white">{degree}</p>
                        {rest ? <p className="text-sm text-(--text-muted)">{rest}</p> : null}
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
