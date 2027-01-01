export default function StageHeading({
  index,
  label,
  title,
  description,
  children,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">
          <span className="border border-(--accent)/40 px-2 py-0.5">{index}</span>
          {label}
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      </div>
      {description ? <p className="max-w-xl text-[15px] leading-7 text-(--text-muted)">{description}</p> : null}
      {children}
    </div>
  );
}
