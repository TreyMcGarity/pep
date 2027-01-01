import ProjectCategoryCard from './ProjectCategoryCard';
import StageHeading from './StageHeading';

export default function ProjectsSection() {
  const projects = [
    {
      title: 'Advisedly',
      year: '2026',
      accent: 'Cybersecurity / GRC platform',
      description: 'A full-stack cybersecurity and GRC platform for defense and government contractors, built around CMMC 2.0 compliance. I’m a co-founder, defining the core architecture: a shared Assets & CMDB foundation and a traceability chain linking assets, findings, remediation tickets, and framework/control tags.',
      stack: ['Full-stack', 'Cybersecurity', 'GRC', 'CMMC 2.0', 'CMDB'],
      metrics: 'Live company product',
      liveUrl: 'https://advisedly.ai/',
      theme: 'security',
      featured: true,
    },
    {
      title: 'Decorem',
      year: '2026',
      accent: 'Full-stack shopping application',
      description: 'A retro decor and apparel shopping experience where patrons can browse products, manage saved items and carts, and simulate purchases, with vendor-facing product and order management.',
      stack: ['React', 'Vite', 'Express', 'Knex', 'PostgreSQL'],
      metrics: 'Live app + GitHub repo',
      repoUrl: 'https://github.com/TreyMcGarity/Decorem',
      liveUrl: 'https://dev-shop-site-treymcgarity99.vercel.app/',
      theme: 'fullstack',
    },
    {
      title: 'The Reven',
      year: '2026',
      accent: 'Multi-agent AI orchestration',
      description: 'A multi-agent AI system for building a fantasy canon and writing book-ready story material, with YAML-defined pipelines for lore ingestion, canon and contradiction checks, and human approval gates on every major decision.',
      stack: ['Python', 'AI Agents', 'YAML Pipelines', 'PowerShell'],
      metrics: 'GitHub repo',
      repoUrl: 'https://github.com/TreyMcGarity/the-reven',
      theme: 'python',
    },
    {
      title: 'Game of Life',
      year: '2026',
      accent: 'Interactive logic',
      description: 'A classic cellular automaton build that highlights algorithmic thinking and interactive UI implementation.',
      stack: ['JavaScript', 'Algorithms', 'UI'],
      metrics: 'Live app + GitHub repo',
      repoUrl: 'https://github.com/TreyMcGarity/Game_Of_Life',
      liveUrl: 'https://treymcgarity.github.io/Game_Of_Life/',
      theme: 'javascript',
    },
    {
      title: 'Airline Reservation System',
      year: '2025',
      accent: 'Full-stack project',
      description: 'A connected reservation experience split across frontend and backend work, reflecting a full-stack approach to building an app end to end.',
      stack: ['React', 'JavaScript', 'Node.js', 'API'],
      metrics: 'Frontend + backend repos',
      repoUrl: 'https://github.com/TreyMcGarity/airline-reservation-frontend',
      secondaryRepoUrl: 'https://github.com/TreyMcGarity/airline-reservation-backend',
      theme: 'fullstack',
    },
    {
      title: 'Coach Me',
      year: '2024',
      accent: 'Full-stack project',
      description: 'A coaching-focused app experience that spans a polished interface and supporting backend services.',
      stack: ['React', 'Frontend', 'Backend', 'Services'],
      metrics: 'Frontend + backend repos',
      repoUrl: 'https://github.com/TreyMcGarity/coach-me-fe',
      secondaryRepoUrl: 'https://github.com/TreyMcGarity/coach-me-be',
      theme: 'fullstack',
    },
    {
      title: 'VillageGuard',
      year: '2025',
      accent: 'Java project',
      description: 'A Java-based project that reflects a broader software engineering focus and structured implementation work.',
      stack: ['Java', 'OOP', 'Engineering'],
      metrics: 'Live app + GitHub repo',
      repoUrl: 'https://github.com/TreyMcGarity/VillageGuard',
      liveUrl: 'https://treymcgarity.github.io/VillageGuard/',
      theme: 'java',
    },
    {
      title: 'Runner',
      year: '2024',
      accent: 'C++ terminal game',
      description: 'A terminal-based game project that demonstrates systems thinking, game logic, and C++ implementation skills.',
      stack: ['C++', 'Terminal Game', 'Systems'],
      metrics: 'GitHub repo',
      repoUrl: 'https://github.com/TreyMcGarity/Runner',
      theme: 'cpp',
    },
    {
      title: 'CS379_ML',
      year: '2024',
      accent: 'LLM and training with Python',
      description: 'A machine learning project focused on LLM-related experimentation and Python-based training workflows.',
      stack: ['Python', 'LLM', 'Machine Learning'],
      metrics: 'GitHub repo',
      repoUrl: 'https://github.com/TreyMcGarity/CS379_ML',
      theme: 'python',
    },
  ];

  return (
    <section id="projects" className="scroll-mt-24">
      <StageHeading
        index="01"
        label="Featured projects"
        title="Projects that reflect my engineering profile"
        description="These projects highlight frontend work, service-layer projects, and a range of web development experiments shaped by product thinking. Hover or tap a card to see the details."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCategoryCard
            key={project.title}
            index={index}
            title={project.title}
            year={project.year}
            accent={project.accent}
            description={project.description}
            stack={project.stack}
            metrics={project.metrics}
            repoUrl={project.repoUrl}
            secondaryRepoUrl={project.secondaryRepoUrl}
            liveUrl={project.liveUrl}
            theme={project.theme}
            featured={project.featured}
          />
        ))}
      </div>
    </section>
  );
}
