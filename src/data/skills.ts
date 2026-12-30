export type FocusIconKey =
  | 'code'
  | 'server'
  | 'database'
  | 'layers'
  | 'shield'
  | 'sparkles';

export interface FrontPageSkillItem {
  title: string;
  subtitle: string;
  icon: FocusIconKey;
}

export interface EngineeringGroup {
  label: string;
  items: string[];
}

export interface EngineeringPillar {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  icon: FocusIconKey;
  groups: EngineeringGroup[];
}

export const FRONT_PAGE_SIDEBAR_SKILLS: FrontPageSkillItem[] = [
  { title: 'React & TS', subtitle: 'Frontend', icon: 'code' },
  { title: 'Spring Boot', subtitle: 'Backend', icon: 'server' },
  { title: 'PostgreSQL', subtitle: 'Databases', icon: 'database' },
  { title: 'AI & LLMs', subtitle: 'Intelligence', icon: 'sparkles' },
  { title: 'System Design', subtitle: 'Architecture', icon: 'layers' },
  { title: 'App Security', subtitle: 'Protection', icon: 'shield' },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: 'fullstack',
    code: 'DESK A',
    title: 'Full-Stack Development',
    tagline: 'End-to-end interfaces, resilient APIs, and relational/document persistence.',
    description:
      'Building clean, accessible user interfaces backed by structured REST services, strong data modeling, and consistent auth boundaries.',
    icon: 'code',
    groups: [
      {
        label: 'Frontend',
        items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
      },
      {
        label: 'Backend',
        items: [
          'Java',
          'Spring Boot',
          'REST APIs',
          'PHP',
          'Authentication',
          'Authorization',
          'Backend Architecture',
        ],
      },
      {
        label: 'Databases',
        items: ['PostgreSQL', 'MySQL', 'MongoDB'],
      },
    ],
  },
  {
    id: 'system-design',
    code: 'DESK B',
    title: 'System Design & Architecture',
    tagline: 'Practical scalability, clear service boundaries, and reliable infrastructure.',
    description:
      'Designing systems that start modular and grow cleanly—balancing database performance, caching strategies, proxies, and observability.',
    icon: 'layers',
    groups: [
      {
        label: 'Core Architecture',
        items: [
          'Scalable System Architecture',
          'Monolithic & Microservice Architectures',
          'API Architecture',
          'Database Design',
          'AuthN & AuthZ Architecture',
        ],
      },
      {
        label: 'Scale & Infrastructure',
        items: [
          'Caching',
          'Load Balancing',
          'Reverse Proxies',
          'Distributed Systems',
          'Cloud Infrastructure',
          'Performance & Scalability',
          'Reliability & Observability',
        ],
      },
    ],
  },
  {
    id: 'security',
    code: 'DESK C',
    title: 'Application Security',
    tagline: 'Defense-in-depth woven directly into code, APIs, and deployments.',
    description:
      'Treating security as an architectural baseline rather than an afterthought—protecting identities, inputs, tokens, and service edges.',
    icon: 'shield',
    groups: [
      {
        label: 'Identity & Access',
        items: [
          'Secure Authentication',
          'Role-Based Access Control',
          'Token Security',
          'Secrets Management',
        ],
      },
      {
        label: 'Web & API Hardening',
        items: [
          'SQL Injection Prevention',
          'XSS Protection',
          'CSRF Protection',
          'Rate Limiting',
          'API Security',
          'Input Validation',
          'Secure Deployment Practices',
          'Security Testing',
        ],
      },
    ],
  },
  {
    id: 'ai-tech',
    code: 'DESK D',
    title: 'AI & Advanced Technology',
    tagline: 'Practical LLM capabilities and intelligent workflows inside real software.',
    description:
      'Exploring and integrating language models where they genuinely elevate discovery, developer velocity, and intelligent product automation.',
    icon: 'sparkles',
    groups: [
      {
        label: 'Applied AI Focus',
        items: [
          'LLM Integrations',
          'AI-Powered Applications',
          'AI-Assisted Development Workflows',
          'Intelligent Search Experiences',
          'Automation',
        ],
      },
    ],
  },
];
