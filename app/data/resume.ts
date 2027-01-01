export const resume = {
  name: 'Trey McGarity',
  title: 'Software Developer',
  tagline: 'Secret Clearance • Security+ • RMF & eMASS',
  summary:
    'Software Developer with an active DoD Secret clearance, CompTIA Security+, RMF/eMASS experience, and 5 years of technical experience spanning C++ enterprise applications, full-stack development, enterprise database/SQL work, and IT operations. ServiceNow Certified System Administrator (CSA) and Certified Application Developer (CAD) building secure, role-based enterprise applications, workflows, and integrations in regulated environments. Proven track record translating business and compliance requirements into scalable technical solutions across engineering, security, and operations teams.',
  certifications: [
    'Active U.S. Government Secret Clearance',
    'CompTIA Security+ (renewed, current)',
    'ServiceNow Certified System Administrator (CSA)',
    'ServiceNow Certified Application Developer (CAD)',
    'RMF (Risk Management Framework) & eMASS',
  ],
  skills: [
    ['Languages', 'C++, JavaScript (ES6+), Python, SQL, Java'],
    ['ServiceNow', 'Custom applications, ACLs, UI Builder, workflows, data models, integrations'],
    ['Frontend', 'React, Next.js, Redux, Tailwind, HTML/CSS'],
    ['Backend & Data', 'Node.js, Express, Knex, PostgreSQL, SQL reporting & analytics, REST APIs, JWT/Auth'],
    ['Security & Compliance', 'RMF, eMASS, IAM concepts, secure system design, ACL/role-based access'],
    ['Platforms & Tools', 'Git, GitHub, Docker, Jira, Agile/Scrum, Azure, AWS (fundamentals), Linux, Windows'],
  ] as [string, string][],
  experience: [
    {
      role: 'Software Developer',
      company: 'Koniag (USASAC)',
      dates: 'Nov 2026 – Present',
      points: [
        'Develop and maintain software supporting USASAC’s security assistance and Foreign Military Sales mission.',
        'Build secure, role-based applications and integrations that meet DoD cybersecurity and RMF requirements.',
        'Turn mission and business requirements into reliable, maintainable solutions with government stakeholders.',
      ],
    },
    {
      role: 'Senior Software Developer (Part-Time)',
      company: 'Advisedly',
      dates: 'Mar 2026 – Present',
      points: [
        'Co-founding and building a cybersecurity/GRC platform for defense and government contractors, with a focus on CMMC 2.0 compliance needs.',
        'Define core architecture, including a shared Assets & CMDB foundation and a traceability chain linking assets, findings, remediation tickets, and framework/control tags.',
        'Plan phased ITSM module upgrades and produce structured handoff documentation for AI-assisted development workflows.',
      ],
    },
    {
      role: 'Software Developer',
      company: 'TekSynap',
      dates: 'Oct 2025 – Nov 2026',
      points: [
        'Developed and maintained custom ServiceNow applications, tables, and workflows for enterprise IT and operations.',
        'Configured ACLs, UI Builder components, and data models to enforce secure, role-based access across environments.',
        'Worked with architects and senior developers to analyze requirements, debug access issues, and improve usability.',
      ],
    },
    {
      role: 'Customer Support Representative',
      company: 'Carrier Corporation',
      dates: 'Dec 2024 – Sep 2025',
      points: [
        'Supported high-volume, time-sensitive operations by managing order workflows and technical inquiries using SAP.',
        'Improved process efficiency through accurate data entry, issue triage, and system-level troubleshooting.',
      ],
    },
    {
      role: 'Engineering Support Associate',
      company: 'TPG Inc.',
      dates: 'May 2021 – Dec 2024',
      points: [
        'Built and maintained SQL-based reporting and analytics that engineering and product teams used to track releases.',
        'Supported feature validation and release coordination for C++ enterprise applications across a 3.5-year span, developing deep familiarity with the C++ codebase, database structures, and enterprise data workflows.',
        'Partnered with product and QA teams to track defects and support production releases, contributing to sprint planning and Jira-based workflow analysis to improve team visibility and delivery speed.',
      ],
    },
    {
      role: 'Helpdesk Analyst',
      company: 'Hexagon Safety & Infrastructure',
      dates: 'Dec 2020 – May 2021',
      points: [
        'Delivered Tier-1 support for mission-critical public safety software across Windows and Linux environments.',
        'Resolved access, VPN, and authentication issues while maintaining strict uptime requirements.',
        'Authored internal knowledge base documentation to improve resolution consistency.',
      ],
    },
  ],
  education: [
    'Bachelor of Science, Computer Science — Colorado Technical University, March 2025',
    'Full Stack Web Development Bootcamp — Bloom Institute of Technology, December 2021',
  ],
};
