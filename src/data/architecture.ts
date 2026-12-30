export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'edge' | 'gateway' | 'compute' | 'data' | 'ops';
  x: number;
  y: number;
  w: number;
  h: number;
  securityBoundary?: boolean;
  responsibilities: string[];
  controls: string[];
  stackTags: string[];
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
  secure?: boolean;
}

export interface ArchitectureBlueprint {
  id: string;
  title: string;
  subtitle: string;
  context: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
  keyTakeaways: string[];
}

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: 'core-scale-security',
    title: 'Production Web & Zero-Trust Blueprint',
    subtitle: 'Full-stack reference architecture balancing scale, caching, and defense-in-depth.',
    context:
      'Illustrates how client requests flow through edge filtering, reverse proxy/load balancing, stateless token validation, service boundaries, Redis caching, and PostgreSQL persistence.',
    nodes: [
      {
        id: 'client',
        label: 'Client Apps',
        sublabel: 'React / TypeScript SPA',
        layer: 'edge',
        x: 30,
        y: 120,
        w: 145,
        h: 72,
        responsibilities: [
          'Responsive UI delivery with strict CSP and sanitized rendering',
          'Optimistic interaction with clean error/retry boundaries',
        ],
        controls: ['XSS output encoding', 'CSRF / SameSite token posture', 'Client schema checks'],
        stackTags: ['React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        id: 'proxy',
        label: 'Reverse Proxy & LB',
        sublabel: 'TLS • Load Balancer • Rate Limit',
        layer: 'edge',
        x: 225,
        y: 120,
        w: 165,
        h: 72,
        securityBoundary: true,
        responsibilities: [
          'TLS termination and HTTP header hardening',
          'Distributes traffic across stateless backend instances',
          'Absorbs abusive bursts via edge rate limiting',
        ],
        controls: ['Rate Limiting', 'Header Hardening', 'DDoS / Flood Throttling'],
        stackTags: ['Reverse Proxy', 'Load Balancer', 'TLS'],
      },
      {
        id: 'gateway',
        label: 'API Gateway & Auth',
        sublabel: 'JWT • RBAC • Validation',
        layer: 'gateway',
        x: 440,
        y: 120,
        w: 165,
        h: 72,
        securityBoundary: true,
        responsibilities: [
          'Centralized routing, request schema validation, and payload bounds',
          'Stateless JWT verification and Role-Based Access Control enforcement',
        ],
        controls: ['JWT Verification', 'RBAC Policies', 'Strict Input Validation'],
        stackTags: ['Spring Security', 'JWT', 'REST API'],
      },
      {
        id: 'services',
        label: 'Backend Services',
        sublabel: 'Java Spring Boot Core',
        layer: 'compute',
        x: 655,
        y: 65,
        w: 165,
        h: 72,
        responsibilities: [
          'Modular domain logic (modular monolith or microservice boundaries)',
          'Idempotent mutations and structured domain exceptions',
        ],
        controls: ['Parameterized SQL', 'Least-Privilege Service Roles', 'Secrets Isolation'],
        stackTags: ['Java', 'Spring Boot', 'Microservices'],
      },
      {
        id: 'ai-worker',
        label: 'AI & Async Layer',
        sublabel: 'LLM Orchestration / Jobs',
        layer: 'compute',
        x: 655,
        y: 185,
        w: 165,
        h: 72,
        responsibilities: [
          'Handles LLM queries, intelligent search enrichment, and background automation',
          'Isolates high-latency model calls from core CRUD paths',
        ],
        controls: ['Prompt Boundary Guardrails', 'Timeout & Circuit Breakers', 'API Key Vaulting'],
        stackTags: ['LLM Integration', 'Automation'],
      },
      {
        id: 'cache',
        label: 'Distributed Cache',
        sublabel: 'Hot Reads & Rate Counters',
        layer: 'data',
        x: 870,
        y: 55,
        w: 155,
        h: 68,
        responsibilities: [
          'Caches frequent read queries and geospatial/session metadata',
          'Backs sliding-window rate limiters with low-latency counters',
        ],
        controls: ['TTL Expiration', 'Namespaced Keys', 'Private Subnet Only'],
        stackTags: ['Caching', 'Low Latency'],
      },
      {
        id: 'db',
        label: 'Primary Database',
        sublabel: 'PostgreSQL / MySQL / MongoDB',
        layer: 'data',
        x: 870,
        y: 150,
        w: 155,
        h: 72,
        securityBoundary: true,
        responsibilities: [
          'ACID transactional state, indexed relational queries, and audit logs',
          'Strict connection pooling and backup snapshots',
        ],
        controls: ['SQL Injection Prevention', 'Encrypted at Rest', 'Least-Privilege DB User'],
        stackTags: ['PostgreSQL', 'MySQL', 'Indexing'],
      },
      {
        id: 'observability',
        label: 'Cloud & Observability',
        sublabel: 'Logs • Metrics • Health',
        layer: 'ops',
        x: 440,
        y: 255,
        w: 380,
        h: 54,
        responsibilities: [
          'Structured correlation IDs across gateway, services, and DB latency',
          'Zero-secret structured logging and readiness/liveness health probes',
        ],
        controls: ['PII/Secret Log Redaction', 'Alerting on Auth Anomalies'],
        stackTags: ['Cloud Infra', 'Observability', 'Reliability'],
      },
    ],
    edges: [
      { from: 'client', to: 'proxy', label: 'HTTPS', secure: true },
      { from: 'proxy', to: 'gateway', label: 'Filtered', secure: true },
      { from: 'gateway', to: 'services', label: 'Verified JWT', secure: true },
      { from: 'gateway', to: 'ai-worker', label: 'Scoped Task', secure: true },
      { from: 'services', to: 'cache', label: 'Cache Hit/Miss' },
      { from: 'services', to: 'db', label: 'Parameterized', secure: true },
      { from: 'ai-worker', to: 'db', label: 'Read Context' },
      { from: 'services', to: 'observability', label: 'Telemetry' },
    ],
    keyTakeaways: [
      'Public clients never touch backend services or databases directly—every request crosses TLS, proxy rate-limiting, and API auth verification.',
      'Caching absorbs repetitive read load while PostgreSQL handles durable transactional writes with strict SQL injection protection.',
      'Observability ties gateway, compute, and database health together without exposing secrets or PII in logs.',
    ],
  },
  {
    id: 'commercecore-case-study',
    title: 'Case Study: CommerceCore Transactional API',
    subtitle: 'Inventory-safe checkout with PostgreSQL row-level locking and price snapshots.',
    context:
      'Built to prevent race-condition overselling and client-side price tampering using JWT auth, atomic PostgreSQL row locks, and immutable order snapshots.',
    nodes: [
      {
        id: 'api-client',
        label: 'Storefront Client',
        sublabel: 'React / TypeScript SPA',
        layer: 'edge',
        x: 20,
        y: 120,
        w: 155,
        h: 72,
        responsibilities: [
          'Renders catalog state and submits idempotent checkout requests',
          'Attaches bearer JWT and handles conflict/retry states cleanly',
        ],
        controls: ['XSS Protection', 'Idempotency Key Header'],
        stackTags: ['REST Client', 'HTTPS'],
      },
      {
        id: 'jwt-guard',
        label: 'API & JWT Guard',
        sublabel: 'AuthN • Permissions • Validation',
        layer: 'gateway',
        x: 285,
        y: 120,
        w: 165,
        h: 72,
        securityBoundary: true,
        responsibilities: [
          'Verifies JWT claims and enforces customer/admin permission scopes',
          'Validates SKU quantities and checkout payloads prior to transaction start',
        ],
        controls: ['JWT Verification', 'Input Validation', 'Rate Limiting'],
        stackTags: ['Django REST', 'JWT Auth'],
      },
      {
        id: 'checkout-svc',
        label: 'Checkout & Pricing Core',
        sublabel: 'Atomic Lock & Snapshot Engine',
        layer: 'compute',
        x: 560,
        y: 65,
        w: 185,
        h: 72,
        responsibilities: [
          'Ignores client totals and computes authoritative prices from DB catalog',
          'Freezes line-item price snapshots onto created order records',
        ],
        controls: ['Server-Side Price Truth', 'Atomic Transaction Scope'],
        stackTags: ['Python', 'Order Engine'],
      },
      {
        id: 'payment-adapter',
        label: 'Payment Abstraction',
        sublabel: 'Pluggable Gateway Adapter',
        layer: 'compute',
        x: 560,
        y: 185,
        w: 185,
        h: 72,
        responsibilities: [
          'Decouples core order lifecycle from concrete payment providers',
          'Verifies webhook signatures before marking orders settled',
        ],
        controls: ['Signed Webhook Check', 'Timeout & Retry Guards'],
        stackTags: ['Provider Adapter', 'Webhooks'],
      },
      {
        id: 'pg-rowlock',
        label: 'PostgreSQL ACID Store',
        sublabel: 'Row-Level Locking (FOR UPDATE)',
        layer: 'data',
        x: 840,
        y: 120,
        w: 185,
        h: 82,
        securityBoundary: true,
        responsibilities: [
          'Acquires row-level inventory locks during concurrent checkouts',
          'Stores immutable price-snapshotted orders and audit logs',
        ],
        controls: ['SELECT FOR UPDATE', 'Parameterized SQL', 'ACID Rollback'],
        stackTags: ['PostgreSQL', 'Row Locking'],
      },
    ],
    edges: [
      { from: 'api-client', to: 'jwt-guard', label: 'Checkout Req', secure: true },
      { from: 'jwt-guard', to: 'checkout-svc', label: 'Verified User', secure: true },
      { from: 'jwt-guard', to: 'payment-adapter', label: 'Intent', secure: true },
      { from: 'payment-adapter', to: 'checkout-svc', label: 'Verified Pay' },
      { from: 'checkout-svc', to: 'pg-rowlock', label: 'Row Lock', secure: true },
    ],
    keyTakeaways: [
      'PostgreSQL row-level locking prevents two concurrent buyers from claiming the last unit of inventory.',
      'Price-snapshotted order rows ensure later catalog price edits never alter historical invoices.',
    ],
  },
  {
    id: 'onepad-case-study',
    title: 'Case Study: OnePad Encrypted Sync Flow',
    subtitle: 'Browser-side AES cryptography paired with real-time state & version history.',
    context:
      'Designed so URL-addressed collaborative workspaces encrypt content client-side before transport, limiting server-side plaintext exposure.',
    nodes: [
      {
        id: 'browser-aes',
        label: 'Client & AES Engine',
        sublabel: 'Browser Crypto • Editor UI',
        layer: 'edge',
        x: 25,
        y: 120,
        w: 175,
        h: 72,
        securityBoundary: true,
        responsibilities: [
          'Encrypts and decrypts note text locally using client-side AES before network I/O',
          'Manages attachment prep and clean collaborative editor state',
        ],
        controls: ['Client-Side AES', 'Zero Plaintext Transit', 'XSS Sanitization'],
        stackTags: ['JavaScript', 'Web Crypto / AES'],
      },
      {
        id: 'sync-gateway',
        label: 'Sync & URL Router',
        sublabel: 'Channel Guard • Payload Caps',
        layer: 'gateway',
        x: 280,
        y: 120,
        w: 170,
        h: 72,
        securityBoundary: true,
        responsibilities: [
          'Routes encrypted state updates to URL-scoped collaborative channels',
          'Enforces attachment size limits and abuse rate throttling',
        ],
        controls: ['Rate Limiting', 'Blob Size Bounds', 'Path Validation'],
        stackTags: ['Real-Time Sync', 'API Guard'],
      },
      {
        id: 'version-svc',
        label: 'Sync & Version Engine',
        sublabel: 'Revision Diffs • Broadcast',
        layer: 'compute',
        x: 530,
        y: 120,
        w: 175,
        h: 72,
        responsibilities: [
          'Broadcasts ciphertext updates across active connected devices',
          'Persists automatic encrypted revision snapshots for rollback',
        ],
        controls: ['Channel Isolation', 'Safe Concurrency Merge'],
        stackTags: ['Version History', 'Event Sync'],
      },
      {
        id: 'cipher-store',
        label: 'Encrypted Note Store',
        sublabel: 'Ciphertext • Attachments',
        layer: 'data',
        x: 780,
        y: 120,
        w: 185,
        h: 72,
        securityBoundary: true,
        responsibilities: [
          'Persists encrypted note blobs, revision snapshots, and file metadata',
          'Serves ciphertext payloads back to authorized workspace URLs',
        ],
        controls: ['Ciphertext at Rest', 'MIME Type Restrictions'],
        stackTags: ['Encrypted Storage', 'Attachments'],
      },
    ],
    edges: [
      { from: 'browser-aes', to: 'sync-gateway', label: 'AES Cipher', secure: true },
      { from: 'sync-gateway', to: 'version-svc', label: 'Validated', secure: true },
      { from: 'version-svc', to: 'cipher-store', label: 'Snapshot', secure: true },
    ],
    keyTakeaways: [
      'Encryption happens at the client boundary so transport and sync layers only handle ciphertext.',
      'Automatic revision snapshots preserve recoverability even across rapid real-time multi-device edits.',
    ],
  },
];
