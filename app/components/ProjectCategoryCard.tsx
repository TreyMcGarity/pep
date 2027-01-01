'use client';

import { CSSProperties, PointerEvent, useEffect, useRef, useState } from 'react';

const themeColors: Record<string, string> = {
  javascript: '#fbbf24',
  react: '#22d3ee',
  fullstack: '#4ade80',
  java: '#f97316',
  cpp: '#f87171',
  security: '#c084fc',
  python: '#38bdf8',
  default: '#8FB3C6',
};

export default function ProjectCard({
  index,
  title,
  year,
  description,
  accent,
  stack,
  metrics,
  repoUrl,
  secondaryRepoUrl,
  liveUrl,
  theme,
  featured = false,
}: {
  index: number;
  title: string;
  year?: string | number;
  description?: string;
  accent?: string;
  stack?: string[];
  metrics?: string;
  repoUrl?: string;
  secondaryRepoUrl?: string;
  liveUrl?: string;
  theme?: string;
  featured?: boolean;
}) {
  const [flipped, setFlipped] = useState(false);
  // settled: the flip has finished and the 3D transforms are dropped so links are clickable.
  const [settled, setSettled] = useState(false);
  const [noAnim, setNoAnim] = useState(false);
  const wantFlippedRef = useRef(false);
  const focusBackRef = useRef(false);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const detailsButtonRef = useRef<HTMLButtonElement>(null);
  const color = themeColors[theme ?? 'default'] ?? themeColors.default;
  const number = String(index + 1).padStart(2, '0');

  // When flipped with a button (keyboard or tap), move focus to the face now showing.
  useEffect(() => {
    if (!focusBackRef.current) return;
    focusBackRef.current = false;
    (flipped ? backButtonRef : detailsButtonRef).current?.focus({ preventScroll: true });
  }, [flipped]);

  const flip = (next: boolean) => {
    wantFlippedRef.current = next;
    if (next || !settled) {
      setFlipped(next);
      return;
    }
    // Put the 3D transforms back without animating, then turn back on the next frame.
    setNoAnim(true);
    setSettled(false);
    window.requestAnimationFrame(() =>
      window.requestAnimationFrame(() => {
        setNoAnim(false);
        setFlipped(wantFlippedRef.current);
      }),
    );
  };

  const flipWithButton = (next: boolean) => {
    focusBackRef.current = true;
    flip(next);
  };

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') flip(true);
  };
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') flip(false);
  };

  const linkClass =
    'inline-flex items-center gap-1.5 border px-3 py-2 text-sm font-semibold transition hover:-translate-y-0.5';

  return (
    <article
      className={`flip-card ${featured ? 'flip-card--featured md:col-span-2' : ''} ${flipped ? 'is-flipped' : ''} ${settled ? 'is-settled' : ''} ${noAnim ? 'no-anim' : ''}`}
      style={{ '--theme': color } as CSSProperties}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      aria-label={title}
    >
      <div
        className="flip-prism"
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget && event.propertyName === 'transform' && wantFlippedRef.current) setSettled(true);
        }}
      >
        {/* ---------- Front ---------- */}
        <div
          className="flip-face flip-face--front cursor-pointer"
          onClick={() => flip(true)}
          inert={flipped}
        >
          <div className={`pointer-events-none absolute -top-24 -right-24 rounded-full bg-(--theme) blur-3xl ${featured ? 'h-96 w-96 opacity-25' : 'h-64 w-64 opacity-15'}`} />
          {featured ? <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-(--theme) opacity-10 blur-3xl" /> : null}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-(--theme) opacity-80" />
          <span className="pointer-events-none absolute top-12 right-5 font-mono text-[7.5rem] font-bold leading-none text-(--theme) opacity-[0.08] select-none">
            {number}
          </span>

          <div className="relative flex h-full flex-col p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {featured ? (
                  <span className="bg-(--theme) px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-black">Company product</span>
                ) : null}
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-(--theme)">{accent}</p>
              </div>
              <span className="border border-white/15 px-2.5 py-0.5 font-mono text-xs text-(--text-muted)">{year}</span>
            </div>

            <h3 className={`mt-4 pr-16 font-semibold tracking-tight text-white ${featured ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}>{title}</h3>

            {stack && stack.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {stack.map((item) => (
                  <span key={item} className="border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-xs text-(--text-primary)">
                    {item}
                  </span>
                ))}
              </div>
            ) : null}

            {description ? (
              <p className="mt-5 line-clamp-2 text-[15px] leading-7 text-(--text-muted)">{description}</p>
            ) : null}

            <div className="mt-auto flex items-center justify-between gap-3 pt-6">
              {metrics ? <span className="font-mono text-xs text-(--text-muted)">{metrics}</span> : <span />}
              <button
                ref={detailsButtonRef}
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  flipWithButton(true);
                }}
                className="flex items-center gap-2 border border-(--theme)/50 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-(--theme) hover:bg-(--theme) hover:text-black"
              >
                Details <span aria-hidden="true">↥</span>
              </button>
            </div>
          </div>
          <div className="flip-shade flip-shade--front" />
        </div>

        {/* ---------- Bottom face: details ---------- */}
        <div className="flip-face flip-face--bottom" inert={!flipped}>
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-(--theme) opacity-10 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-(--theme) opacity-80" />

          <div className="relative flex h-full flex-col p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-baseline gap-3">
                <span className="font-mono text-xs text-(--theme)">{number}</span>
                <h3 className="truncate text-xl font-semibold text-white">{title}</h3>
              </div>
              <button
                ref={backButtonRef}
                type="button"
                onClick={() => flipWithButton(false)}
                className="shrink-0 border border-white/15 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.15em] text-(--text-muted) hover:border-(--theme)/60 hover:text-(--theme)"
              >
                ↧ Back
              </button>
            </div>

            <p className="mt-4 text-[15px] leading-7 text-(--text-muted)">{description}</p>

            <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
              {liveUrl ? (
                <a href={liveUrl} target="_blank" rel="noreferrer" className={`${linkClass} border-(--theme) bg-(--theme) text-black hover:shadow-[0_0_20px_var(--theme)]`}>
                  Live app <span aria-hidden="true">↗</span>
                </a>
              ) : null}
              {repoUrl ? (
                <a href={repoUrl} target="_blank" rel="noreferrer" className={`${linkClass} border-(--theme)/50 text-(--theme) hover:bg-(--theme)/10`}>
                  {secondaryRepoUrl ? 'Frontend repo' : 'GitHub repo'} <span aria-hidden="true">↗</span>
                </a>
              ) : null}
              {secondaryRepoUrl ? (
                <a href={secondaryRepoUrl} target="_blank" rel="noreferrer" className={`${linkClass} border-white/20 text-(--text-primary) hover:border-(--theme)/50 hover:text-(--theme)`}>
                  Backend repo <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </div>
          </div>
          <div className="flip-shade flip-shade--bottom" />
        </div>
      </div>
    </article>
  );
}
