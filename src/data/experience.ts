export interface MilestoneItem {
  id: string;
  stage: string;
  category: 'Education' | 'Internship' | 'Training' | 'Venture' | 'Product Engineering';
  title: string;
  organization: string;
  summary: string;
  details: string[];
}

export const MILESTONES: MilestoneItem[] = [
  {
    id: 'kuvempu-university',
    stage: 'FOUNDATION',
    category: 'Education',
    title: 'University Computer Science Graduate',
    organization: 'Kuvempu University',
    summary:
      'Completed undergraduate academic foundations, grounding my engineering practice in programming fundamentals, data structures, relational databases, and software systems.',
    details: [
      'Built strong academic foundations across core programming, database concepts, and structured problem solving.',
      'Transitioned classroom theory into real-world backend and web product experimentation.',
    ],
  },
  {
    id: 'spacec-foundation',
    stage: 'INDUSTRY EXPOSURE',
    category: 'Internship',
    title: 'PHP Backend Developer Intern',
    organization: 'Spacec Foundation',
    summary:
      'Gained hands-on server-side engineering experience during a PHP backend internship—building server endpoints, database integrations, and maintainable backend workflows.',
    details: [
      'Implemented backend PHP business logic and database-backed features for real organizational workflows.',
      'Practiced server-side validation, relational query structuring, and clean request-response handling.',
    ],
  },
  {
    id: 'jspiders',
    stage: 'SPECIALIZATION',
    category: 'Training',
    title: 'Java Full-Stack Engineering Program',
    organization: 'JSPiders',
    summary:
      'Completed structured full-stack engineering training through JSPiders, deepening expertise in Java, Spring Boot, SQL databases, REST API design, and modern frontend development.',
    details: [
      'Strengthened core Java object-oriented architecture, Spring Boot backend development, and RESTful service design.',
      'Connected backend APIs with modern frontend JavaScript/React workflows and relational data modeling.',
    ],
  },
  {
    id: 'pactviz-founding',
    stage: 'BUILDER VENTURE',
    category: 'Venture',
    title: 'Founder — PactViz',
    organization: 'PactViz (pactviz.in)',
    summary:
      'Founded PactViz as a dedicated software and product-engineering vehicle focused on building real-world digital products, disciplined system architectures, and security-first workflows.',
    details: [
      'Created PactViz Kova as a reusable engineering skill for architecture rigor, security analysis, and production readiness.',
      'Initiated PactViz Chit ERP planning for structured Indian chit fund business operations and transparent ledgers.',
    ],
  },
  {
    id: 'product-builds',
    stage: 'CURRENT FOCUS',
    category: 'Product Engineering',
    title: 'Open-Source Tools, Encrypted Apps & Backend Systems',
    organization: 'OnePad • MergeBase • FlintPHP • CommerceCore',
    summary:
      'Actively engineering real-world software across client-side encrypted collaboration (OnePad), database versioning tools (MergeBase), security-first frameworks (FlintPHP), transactional commerce APIs (CommerceCore), and AI continuity tooling (PocketVerse).',
    details: [
      'Shipping open-source full-stack, Java/PHP/Python backend, and AI-assisted platforms across 45 public repositories on GitHub.',
      'Focusing deeply on scalable system architecture, OWASP-aware security engineering, and reliable real-world software craft.',
    ],
  },
];
