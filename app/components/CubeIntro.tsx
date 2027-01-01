'use client';

import { useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import logo from '../icon.png';
import { achievements, focusItems, skillTree, stages } from '../data/content';

type CubeIntroProps = {
  activeIndex: number;
  onSelectFocus: (index: number) => void;
  onHeaderChange: (open: boolean) => void;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function CubeIntro({ activeIndex, onSelectFocus, onHeaderChange }: CubeIntroProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const frontShadeRef = useRef<HTMLDivElement>(null);
  const bottomShadeRef = useRef<HTMLDivElement>(null);
  const headerOpenRef = useRef(false);
  const progressRef = useRef(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      const cube = cubeRef.current;
      if (!track || !stage || !cube) return;

      const h = stage.clientHeight;
      const total = Math.max(1, track.offsetHeight - h);
      const p = clamp(-track.getBoundingClientRect().top / total);
      const eased = easeInOutCubic(p);
      // Pull the cube away from the viewer mid-turn so its edges read as a box.
      const zoom = Math.sin(Math.PI * p) * h * 0.9;

      progressRef.current = p;
      stage.style.setProperty('--half', `${h / 2}px`);
      cube.style.transform = `translateZ(${-h / 2 - zoom}px) rotateX(${eased * 90}deg)`;
      if (frontShadeRef.current) frontShadeRef.current.style.opacity = String(eased * 0.8);
      if (bottomShadeRef.current) bottomShadeRef.current.style.opacity = String((1 - eased) * 0.8);
      stage.classList.toggle('is-settled', p >= 0.999);

      const open = p > 0.88;
      if (open !== headerOpenRef.current) {
        headerOpenRef.current = open;
        onHeaderChange(open);
      }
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
  }, [onHeaderChange]);

  const pressStart = useCallback(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    window.scrollTo({ top: track.offsetTop + track.offsetHeight - stage.clientHeight, behavior: 'smooth' });
  }, []);

  // "Press Enter to start" while sitting on the title screen.
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || progressRef.current > 0.05) return;
      if (document.activeElement && document.activeElement !== document.body) return;
      event.preventDefault();
      pressStart();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pressStart]);

  const focus = focusItems[activeIndex];

  return (
    <div ref={trackRef} id="top" className="cube-track">
      <div ref={stageRef} className="cube-stage">
        <div ref={cubeRef} className="cube">
          {/* ---------- Front face: title screen ---------- */}
          <section className="cube-face cube-face--front" aria-label="Intro">
            <div className="hud-grid absolute inset-0" />
            <div className="scanlines absolute inset-0 opacity-60" />

            <div className="relative mx-auto flex h-full max-w-6xl flex-col px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
              <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.2em] text-(--text-muted)">
                <span className="text-(--text-primary)">Trey McGarity</span>
                <span className="text-(--accent)">Software Developer</span>
              </div>

              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <Image
                  src={logo}
                  alt="Trey McGarity logo"
                  width={96}
                  height={96}
                  priority
                  className="animate-floaty h-12 w-12 drop-shadow-[0_0_24px_rgba(143,179,198,0.35)] sm:h-24 sm:w-24"
                />

                <div className="mt-4 inline-flex items-center rounded-full border border-(--accent)/30 bg-(--panel)/85 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-(--accent) sm:text-xs">
                  Building secure, reliable software with a product mindset
                </div>

                <h1 className="mt-4 max-w-4xl text-[1.7rem] font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                  I build software that is thoughtful, dependable, and ready for real-world use.
                </h1>
                <p className="mt-4 hidden max-w-2xl text-base leading-7 text-(--text-muted) sm:block sm:text-lg [@media(max-height:720px)]:hidden">
                  From modern web experiences to service-driven platforms, I create solutions that are practical, secure, and genuinely useful to the people who rely on them.
                </p>

                <div className="brackets mt-5 w-full max-w-xl [@media(max-height:700px)]:hidden bg-(--panel)/85 px-4 py-3 sm:mt-6 sm:px-5 sm:py-4 text-left">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-(--accent)">Focus</div>
                  <div key={focus.title} className="animate-fade-up mt-1">
                    <span className="font-semibold text-white">{focus.title}</span>{' '}
                    <span className="text-sm text-(--text-muted)">{focus.body}</span>
                  </div>
                  <div className="mt-3 flex gap-1.5">
                    {focusItems.map((item, index) => (
                      <button
                        key={item.title}
                        type="button"
                        aria-label={`Show ${item.title}`}
                        onClick={() => onSelectFocus(index)}
                        className={`h-1.5 transition-all duration-500 ${index === activeIndex ? 'w-8 bg-(--accent)' : 'w-3 bg-white/20 hover:bg-white/45'}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-7">
                  <button
                    type="button"
                    onClick={pressStart}
                    className="group flex items-center gap-2 bg-(--accent) px-5 py-2.5 sm:px-6 sm:py-3 font-mono text-sm font-bold uppercase tracking-[0.18em] text-black shadow-[0_0_30px_rgba(143,179,198,0.35)] hover:-translate-y-0.5 hover:shadow-[0_0_44px_rgba(143,179,198,0.55)]"
                  >
                    Explore <span className="transition group-hover:translate-x-0.5">→</span>
                  </button>
                  <a
                    href="#contact"
                    className="border border-white/15 bg-(--panel)/70 px-5 py-2.5 sm:px-6 sm:py-3 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-(--text-primary) hover:-translate-y-0.5 hover:border-(--accent)/50 hover:text-(--accent)"
                  >
                    Let&apos;s connect
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-7">
                  <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-(--text-muted) sm:inline [@media(max-height:720px)]:hidden">
                    Certifications
                  </span>
                  {achievements.map((item) => (
                    <span key={item} className="flex items-center gap-1.5 border border-white/15 bg-(--panel)/85 px-2 py-0.5 text-xs text-(--text-primary) sm:px-2.5 sm:py-1 sm:text-xs">
                      <span className="h-1 w-1 bg-(--accent)" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-(--text-muted)">
                <span className="hidden sm:inline">Scroll or press Enter</span>
                <span className="sm:hidden">Scroll to start</span>
                <span className="flex h-8 w-5 justify-center rounded-full border border-white/25 pt-1.5">
                  <span className="animate-scroll-cue h-1.5 w-1 rounded-full bg-(--accent)" />
                </span>
              </div>
            </div>
            <div ref={frontShadeRef} className="cube-shade" />
          </section>

          {/* ---------- Bottom face: section overview (becomes the page) ---------- */}
          <section className="cube-face cube-face--bottom" aria-label="Sections">
            <div className="hud-grid absolute inset-0 opacity-60" />
            <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-4 pt-20 pb-6 sm:px-6 lg:px-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">Explore</p>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-4xl">Where do you want to go next?</h2>

              <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-3">
                {stages.map((stage) => (
                  <a
                    key={stage.id}
                    href={`#${stage.id}`}
                    className="group relative overflow-hidden border border-white/15 bg-(--panel)/85 p-3 hover:-translate-y-1 hover:border-(--accent)/50 sm:p-5"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-xs tracking-[0.2em] text-(--accent)">{stage.index}</span>
                      <span className="font-mono text-(--text-muted) transition group-hover:translate-x-1 group-hover:text-(--accent)">→</span>
                    </div>
                    <div className="mt-1 text-base font-semibold text-white sm:mt-2 sm:text-xl">{stage.title}</div>
                    <p className="mt-1 hidden text-sm text-(--text-muted) sm:block">{stage.body}</p>
                    <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-(--accent) transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                ))}
              </div>

              <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-(--text-muted) sm:mt-8">Core skills</p>
              <div className="mt-3 grid grid-cols-2 gap-3 xl:grid-cols-4">
                {skillTree.map((skill) => (
                  <div key={skill.title} className="border border-white/15 bg-(--panel)/85 p-3 sm:p-4">
                    <div className="text-sm font-semibold text-white sm:text-base">{skill.title}</div>
                    <div className="mt-1 hidden text-sm text-(--text-muted) md:block [@media(max-height:760px)]:hidden">{skill.body}</div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {skill.tags.map((tag) => (
                        <span key={tag} className="border border-(--accent)/20 bg-(--accent)/5 px-1.5 py-0.5 font-mono text-[11px] text-(--text-primary) sm:text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div ref={bottomShadeRef} className="cube-shade" />
          </section>
        </div>
      </div>
    </div>
  );
}
