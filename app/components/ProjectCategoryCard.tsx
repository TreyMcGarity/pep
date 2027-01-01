const themeClasses: Record<string, string> = {
  javascript: '!border-amber-400/70 shadow-[inset_0_0_0_1px_rgba(251,191,36,0.35)]',
  react: '!border-cyan-400/70 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.35)]',
  fullstack: '!border-emerald-400/70 shadow-[inset_0_0_0_1px_rgba(74,222,128,0.35)]',
  java: '!border-orange-500/70 shadow-[inset_0_0_0_1px_rgba(249,115,22,0.35)]',
  cpp: '!border-violet-400/70 shadow-[inset_0_0_0_1px_rgba(167,139,250,0.35)]',
  python: '!border-sky-400/70 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.35)]',
  default: '!border-white/20 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]',
};

export default function ProjectCard({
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
}: {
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
}) {
  const themeClass = themeClasses[theme ?? 'default'] ?? themeClasses.default;

  return (
    <article className={`group relative flex flex-col border border-white/15 bg-(--panel)/85 p-6 shadow-lg shadow-black/40 backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:bg-(--panel) ${themeClass}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-(--accent)">{accent}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>
        </div>
        <span className="border border-white/15 px-2.5 py-0.5 font-mono text-xs text-(--text-muted)">{year}</span>
      </div>

      <p className="mt-4 text-[15px] leading-7 text-(--text-muted)">{description}</p>

      {metrics ? (
        <div className="mt-4 inline-flex self-start border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs text-(--text-primary)">
          {metrics}
        </div>
      ) : null}

      {stack && stack.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {stack.map((item) => (
            <span key={item} className="border border-(--accent)/15 bg-(--accent)/5 px-2 py-0.5 font-mono text-xs text-(--text-muted)">
              {item}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6 text-sm">
        {liveUrl ? (
          <a href={liveUrl} target="_blank" rel="noreferrer" className="font-semibold text-(--accent) transition hover:text-white">
            Open live app
          </a>
        ) : null}
        {repoUrl ? (
          <a href={repoUrl} target="_blank" rel="noreferrer" className="font-semibold text-(--accent) transition hover:text-white">
            {secondaryRepoUrl ? 'Open frontend repo' : 'Open repo'}
          </a>
        ) : null}
        {secondaryRepoUrl ? (
          <>
            <span className="text-(--text-muted)">•</span>
            <a href={secondaryRepoUrl} target="_blank" rel="noreferrer" className="text-(--text-muted) transition hover:text-white">
              Open backend repo
            </a>
          </>
        ) : null}
      </div>
    </article>
  );
}
