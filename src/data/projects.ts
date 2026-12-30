export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortSubtitle: string;
  language: string;
  stars: number;
  forks: number;
  statusLabel: string;
  headline: string;
  summary: string;
  editorialLead: string;
  highlights: string[];
  architectureNotes: string;
  securityNotes: string;
  techStack: string[];
  repoUrl: string;
  liveUrl?: string;
}

/**
 * Top flagship public projects pulled directly from github.com/chethanhrx.
 * Presented in clean typographic newspaper format without unnecessary project thumbnails.
 */
export const FEATURED_GITHUB_PROJECTS: ProjectItem[] = [
  {
    id: 'onepad',
    number: 'PROJECT 01',
    title: 'OnePad',
    category: 'Security & Collaboration',
    shortSubtitle: 'Client-Side AES Encrypted Notepad',
    language: 'JavaScript',
    stars: 4,
    forks: 0,
    statusLabel: 'Live • Open Source',
    headline: 'Encrypted Real-Time Collaborative Notepad at Any URL',
    summary:
      'An enhanced collaborative notepad where every URL becomes a private workspace—featuring client-side AES encryption, version history, file attachments, and real-time multi-device sync.',
    editorialLead:
      'OnePad eliminates account friction without sacrificing confidentiality. Text is encrypted directly in the browser with AES before persistence or synchronization, keeping plain-text note payloads out of untrusted transport layers.',
    highlights: [
      'Client-side AES encryption protecting note contents before leaving the browser.',
      'Instant URL-addressed workspaces requiring zero signup overhead.',
      'Automatic version history snapshots and file attachment support.',
      'Real-time synchronization across connected devices.',
    ],
    architectureNotes:
      'Lightweight JavaScript client handling cryptographic operations locally before dispatching encrypted state updates to real-time sync storage.',
    securityNotes:
      'Browser-side AES encryption model minimizes server-side plaintext exposure, paired with safe attachment boundaries and clean input sanitization.',
    techStack: ['JavaScript', 'AES Encryption', 'Real-Time Sync', 'Version History', 'Web Storage'],
    repoUrl: 'https://github.com/chethanhrx/OnePad',
    liveUrl: 'https://one-pad-ten.vercel.app',
  },
  {
    id: 'mergebase',
    number: 'PROJECT 02',
    title: 'MergeBase',
    category: 'Database Tooling',
    shortSubtitle: 'Git for Your Database',
    language: 'Java',
    stars: 4,
    forks: 0,
    statusLabel: 'Open Source',
    headline: 'Branch, Diff, and Merge Database Schemas Like Code',
    summary:
      'A Java-based database versioning engine bringing Git-style branching, structural diffing, and deterministic merging workflows to relational databases.',
    editorialLead:
      'Application source code enjoys mature branching and diff workflows, yet database schema changes often remain fragile manual scripts. MergeBase brings structured revision control directly to database state and schema evolution.',
    highlights: [
      'Branching model allowing isolated database experiments without mutating main state.',
      'Deterministic schema diff calculation across revisions.',
      'Conflict-aware merge workflows inspired by Git semantics.',
      'Implemented in Java with clean modular command abstractions.',
    ],
    architectureNotes:
      'Modular Java CLI/engine separating schema introspection, snapshot serialization, diff graph generation, and transactional migration execution.',
    securityNotes:
      'Parameterized metadata inspection, safe transaction rollbacks on conflict, and strict isolation of connection credentials.',
    techStack: ['Java', 'Database Internals', 'Schema Diffing', 'CLI Architecture', 'SQL'],
    repoUrl: 'https://github.com/chethanhrx/mergebase',
  },
  {
    id: 'flintphp',
    number: 'PROJECT 03',
    title: 'FlintPHP & FlintCommerce',
    category: 'Backend Framework & API',
    shortSubtitle: 'Security-First PHP Framework',
    language: 'PHP',
    stars: 1,
    forks: 0,
    statusLabel: 'Open Source',
    headline: 'Security-First PHP Framework & WooCommerce v3 API Engine',
    summary:
      'A high-performance, security-first PHP framework paired with FlintCommerce API—a WooCommerce v3-compatible REST engine backed by 134 automated tests, PHPStan Level 8, and Docker readiness.',
    editorialLead:
      'Built from the ground up for clean modular APIs without heavy legacy bloat, FlintPHP enforces strict static typing and defense-in-depth defaults, proven in production-style commerce scenarios via FlintCommerce API.',
    highlights: [
      'Security-first routing, middleware pipeline, and structured request/response lifecycle.',
      'FlintCommerce companion implementing WooCommerce v3-compatible REST endpoints.',
      'Verified with 134 automated tests and strict PHPStan Level 8 static analysis.',
      'Containerized Docker setup for reproducible local and production deployments.',
    ],
    architectureNotes:
      'Clean layered PHP core featuring PSR-aligned routing, dependency boundaries, middleware guards, and REST resource controllers.',
    securityNotes:
      'Strict input validation, parameterized persistence, static type enforcement at PHPStan Level 8, and hardened API authentication headers.',
    techStack: ['PHP', 'REST APIs', 'PHPStan Level 8', 'Docker', 'Automated Testing'],
    repoUrl: 'https://github.com/chethanhrx/flintphp',
  },
  {
    id: 'commercecore',
    number: 'PROJECT 04',
    title: 'CommerceCore',
    category: 'Backend Systems',
    shortSubtitle: 'Transactional E-Commerce API',
    language: 'Python',
    stars: 1,
    forks: 0,
    statusLabel: 'Open Source',
    headline: 'Inventory-Safe API-First Commerce Backend on PostgreSQL',
    summary:
      'A production-oriented e-commerce backend engineered with Django REST Framework and PostgreSQL—featuring JWT auth, row-level locking checkout, price-snapshotted orders, and payment abstractions.',
    editorialLead:
      'Concurrency bugs during checkout—such as overselling limited inventory or trusting stale client prices—break real commerce platforms. CommerceCore enforces atomic PostgreSQL row locks and immutable price snapshots at order creation.',
    highlights: [
      'Inventory-safe checkout preventing race conditions via PostgreSQL row-level locking.',
      'Price-snapshotted order items preserving historical financial accuracy.',
      'JWT-authenticated API endpoints with modular payment-provider abstraction.',
      'API-first design cleanly decoupled from storefront clients.',
    ],
    architectureNotes:
      'Django REST Framework service layer backed by PostgreSQL ACID transactions (`SELECT FOR UPDATE`), clean serializers, and pluggable payment gateway interfaces.',
    securityNotes:
      'Server-side authoritative price calculation, JWT verification, atomic stock locks, and strict permission classes on order mutations.',
    techStack: ['Python', 'Django REST', 'PostgreSQL', 'JWT Auth', 'Row-Level Locking'],
    repoUrl: 'https://github.com/chethanhrx/commercecore',
  },
  {
    id: 'pocketverse',
    number: 'PROJECT 05',
    title: 'PocketVerse',
    category: 'AI Copilot & Graph',
    shortSubtitle: 'Story Memory Graph AI',
    language: 'JavaScript',
    stars: 3,
    forks: 2,
    statusLabel: 'Open Source',
    headline: 'Evidence-Backed Narrative Continuity Engine via Story Memory Graph',
    summary:
      'An AI Creator Copilot that extracts a structured Story Memory Graph from serialized episodes and validates new drafts for continuity, character evolution, and world consistency—with evidence, not guesses.',
    editorialLead:
      'Long-form storytellers struggle to track evolving facts across dozens of episodes. PocketVerse turns unstructured narrative episodes into a structured entity-relationship graph so continuity checks cite exact canon evidence.',
    highlights: [
      'Builds an evolving Story Memory Graph tracking characters, timelines, and world rules.',
      'Validates incoming episode drafts against established story canon.',
      'Flags contradictions with concrete evidence references instead of opaque guesses.',
      'Built for serialized content creators and structured narrative tooling.',
    ],
    architectureNotes:
      'JavaScript application parsing serialized story segments into graph nodes/edges and running cross-episode consistency verification passes.',
    securityNotes:
      'Structured schema extraction preventing ungrounded hallucinated edits and maintaining deterministic audit links back to source episodes.',
    techStack: ['JavaScript', 'AI Memory Graph', 'LLM Integration', 'Continuity Validation'],
    repoUrl: 'https://github.com/chethanhrx/pocketverse',
  },
];

export const ADDITIONAL_GITHUB_PROJECTS: ProjectItem[] = [
  {
    id: 'reviewguard',
    number: 'PROJECT 06',
    title: 'ReviewGuard NLP',
    category: 'AI / NLP Web App',
    shortSubtitle: 'Fake Review Detection Engine',
    language: 'Python',
    stars: 4,
    forks: 0,
    statusLabel: 'Open Source',
    headline: 'Rule-Based NLP Engine Detecting Computer-Generated Reviews',
    summary:
      'Full-stack Django web application that scores product reviews via a custom rule-based NLP engine to distinguish computer-generated text from authentic human reviews.',
    editorialLead:
      'Automated synthetic reviews undermine marketplace trust. ReviewGuard inspects linguistic markers—sentence cadence, pronoun distributions, repetition, and structural heuristics—to produce interpretable authenticity assessments.',
    highlights: [
      'Custom rule-based NLP scoring pipeline inspecting linguistic patterns.',
      'Clear classification distinguishing Computer Generated (CG) vs Original (OR) reviews.',
      'Full-stack Django interface for submitting and inspecting review diagnostics.',
    ],
    architectureNotes:
      'Django backend executing modular NLP feature extractors and returning structured breakdown scores to the template/API layer.',
    securityNotes:
      'Sanitized text input handling, bounded review length validation, and CSRF-protected Django forms.',
    techStack: ['Python', 'Django', 'NLP', 'Text Analysis'],
    repoUrl: 'https://github.com/chethanhrx/Fake-Review-Detection-System',
  },
  {
    id: 'career-guidance',
    number: 'PROJECT 07',
    title: 'Career Guidance System',
    category: 'Full-Stack Web App',
    shortSubtitle: 'Intelligence Career Matching',
    language: 'PHP',
    stars: 5,
    forks: 1,
    statusLabel: 'Live • Open Source',
    headline: 'Aptitude & Interest-Driven Career Exploration Platform',
    summary:
      'An intelligence-driven career guidance web application helping students discover aligned career paths based on structured aptitude and interest evaluations.',
    editorialLead:
      'Choosing an academic or technical trajectory without structured feedback leaves students guessing. Career Guidance System matches user profiles and assessments to practical career tracks.',
    highlights: [
      'Most-starred public repository (★5) with live deployed web interface.',
      'Structured aptitude and interest evaluation flows.',
      'Data-backed career path recommendations and comparison views.',
    ],
    architectureNotes:
      'PHP server-side engine evaluating structured questionnaire vectors against curated career domain definitions.',
    securityNotes:
      'Input validation across assessment submissions and safe session handling.',
    techStack: ['PHP', 'Web Architecture', 'Assessment Engine', 'HTML/CSS'],
    repoUrl: 'https://github.com/chethanhrx/careerGuidenceSystem',
    liveUrl: 'https://career-guidence-system.vercel.app',
  },
  {
    id: 'campus-genie',
    number: 'PROJECT 08',
    title: 'Campus Genie',
    category: 'Data & AI Intelligence',
    shortSubtitle: 'Databricks Genie Platform',
    language: 'Python',
    stars: 1,
    forks: 1,
    statusLabel: 'Live • Open Source',
    headline: 'Turning Fragmented Campus Data Into Personalized Opportunity Paths',
    summary:
      'Databricks Genie-powered intelligence platform unifying scattered campus notices, academic tracks, and opportunities into personalized student guidance.',
    editorialLead:
      'Campus opportunities are often buried across disjointed portals and PDFs. Campus Genie structures campus datasets and pairs them with conversational Databricks Genie intelligence.',
    highlights: [
      'Powered by Databricks Genie data intelligence workflows.',
      'Surfaces personalized opportunities tailored to student profiles.',
      'Deployed live web experience backed by Python.',
    ],
    architectureNotes:
      'Python intelligence backend querying structured campus datasets through Databricks Genie APIs.',
    securityNotes:
      'Scoped API credential management and safe query boundary validation.',
    techStack: ['Python', 'Databricks Genie', 'AI Search', 'Data Pipelines'],
    repoUrl: 'https://github.com/chethanhrx/Campus-Genie',
    liveUrl: 'https://campus-genie-nu.vercel.app',
  },
  {
    id: 'traffic-monitoring',
    number: 'PROJECT 09',
    title: 'Traffic Object Detection',
    category: 'Computer Vision & ML',
    shortSubtitle: 'Real-Time Vehicle Vision',
    language: 'Python',
    stars: 4,
    forks: 0,
    statusLabel: 'Open Source',
    headline: 'Computer Vision & Deep Learning Pipeline for Traffic Monitoring',
    summary:
      'A Python computer vision system applying deep learning object detection models to identify, classify, and track vehicles in traffic video streams.',
    editorialLead:
      'Manual traffic auditing cannot scale across dense urban intersections. This computer vision pipeline automates real-time vehicle detection and classification across multi-class traffic footage.',
    highlights: [
      'Real-time object detection classifying vehicles across traffic streams.',
      'Deep learning inference pipeline built in Python.',
      'Designed for traffic flow analytics and automated road monitoring.',
    ],
    architectureNotes:
      'Modular Python computer vision pipeline ingesting video frames, running object detection inference, and rendering bounding classifications.',
    securityNotes:
      'Local/controlled frame processing without leaking raw video feeds to untrusted endpoints.',
    techStack: ['Python', 'Computer Vision', 'Deep Learning', 'Object Detection'],
    repoUrl: 'https://github.com/chethanhrx/Object-Detection-for-Traffic-Monitoring-',
  },
];

export const ALL_PUBLIC_PROJECTS: ProjectItem[] = [
  ...FEATURED_GITHUB_PROJECTS,
  ...ADDITIONAL_GITHUB_PROJECTS,
];
