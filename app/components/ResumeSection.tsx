import StageHeading from './StageHeading';

const perks = [
  'Active Secret clearance, CompTIA Security+, RMF & eMASS, and ServiceNow CSA/CAD credentials',
  'Building DoD software for USASAC’s security assistance and Foreign Military Sales mission',
  'Co-founding a cybersecurity/GRC platform for CMMC 2.0 compliance',
];

export default function ResumeSection() {
  return (
    <section id="resume" className="scroll-mt-24">
      <StageHeading index="02" label="Resume snapshot" title="A practical mix of product, systems, and teamwork">
        <a
          href="#contact"
          className="border border-white/15 bg-(--panel)/85 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--text-primary) hover:border-(--accent)/50 hover:text-(--accent)"
        >
          Let&apos;s connect
        </a>
      </StageHeading>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="brackets border border-white/15 bg-(--panel)/85 p-6 backdrop-blur-sm sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">About</p>
          <p className="mt-3 text-[15px] leading-7 text-(--text-muted)">
            I’m a security-minded software developer with 5 years of experience across C++ enterprise applications, full-stack development, SQL/data work, and IT operations. I build secure, role-based applications and integrations for regulated environments, turning business and compliance requirements into reliable, maintainable software.
          </p>
        </div>
        <div className="border border-white/15 bg-(--panel)/85 p-6 backdrop-blur-sm sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">Highlights</p>
          <ul className="mt-3 space-y-3 text-[15px] leading-7 text-(--text-muted)">
            {perks.map((perk) => (
              <li key={perk} className="flex gap-3">
                <span className="mt-3 h-1 w-1 shrink-0 bg-(--accent)" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
