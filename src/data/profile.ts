export interface ProfileData {
  publicationName: string;
  tagline: string;
  editionLabel: string;
  locationLabel: string;
  editionDate: string;
  motto: string;
  heroHeadlineLines: [string, string];
  heroSupportingHeadline: string;
  heroIntro: string;
  name: string;
  roles: [string, string, string];
  wantedHeader: string;
  wantedQuote: string;
  wantedRewardLine1: string;
  wantedRewardLine2: string;
  portraitSrc: string;
  portraitAlt: string;
  aboutBadge: string;
  aboutHeadline: string;
  aboutSummary: string;
  aboutStoryParagraphs: string[];
  aboutQuote: string;
  verifiedHighlights: string[];
  signOffNote: string;
  email: string;
  secondaryEmail: string;
  phoneDisplay: string;
  phoneHref: string;
  companyName: string;
  companyUrl: string;
  companyDomain: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinLabel: string;
}

export const PROFILE: ProfileData = {
  publicationName: 'The Developer Times',
  tagline: 'A SPECIAL EDITION — THE STORY OF A DIGITAL BUILDER',
  editionLabel: 'VOL. 001',
  locationLabel: 'BENGALURU & SHIVAMOGGA, INDIA',
  editionDate: 'SPECIAL EDITION • 2026',
  motto: 'Build • Innovate • Inspire',
  heroHeadlineLines: ['BUILD SECURE.', 'SCALE BIG.'],
  heroSupportingHeadline:
    'Crafting modern solutions with strong architecture, security and performance.',
  heroIntro:
    'I build modern web applications, scalable backend systems, and secure digital products—uniting practical engineering craft with resilient system design.',
  name: 'CHETHAN KUMAR H R',
  roles: ['FULL-STACK DEVELOPER', 'SYSTEM DESIGNER', 'SECURITY-FOCUSED ENGINEER'],
  wantedHeader: 'WANTED',
  wantedQuote: 'For turning ambitious ideas into digital reality.',
  wantedRewardLine1: 'REWARD:',
  wantedRewardLine2: 'GREAT IDEAS',
  portraitSrc: '/images/chethan-portrait.jpg',
  portraitAlt: 'Portrait of Chethan Kumar H R, Full-Stack Developer and System Designer',
  aboutBadge: 'ABOUT THE DEVELOPER',
  aboutHeadline: 'Behind the Code, There is a Builder.',
  aboutSummary:
    "I'm Chethan Kumar H R, a Full-Stack Developer, System Designer, and Security-Focused Engineer. Founder of PactViz, building practical real-world software with clean architecture.",
  aboutStoryParagraphs: [
    'Rooted in the Malnad hills across Garthikere, Huttalli, Bidrahalli, Thirthahalli, and Hosanagara in Shivamogga (Shimogga), Karnataka—and working out of Bengaluru—my path in software engineering has been shaped by curiosity for how real-world systems actually hold up under pressure.',
    'A graduate of Kuvempu University, I gained early production-oriented backend experience during a PHP backend internship at Spacec Foundation, followed by intensive Java full-stack engineering training through JSPiders in Bengaluru.',
    'As the founder of PactViz (pactviz.in), I design and build full-stack web platforms, database and developer tooling, and security-first workflows—approaching every build with disciplined system architecture and clean, maintainable engineering.'
  ],
  aboutQuote: '“Dream. Code. Build. Repeat.”',
  verifiedHighlights: [
    'Kuvempu University Graduate',
    'PHP Backend Intern — Spacec Foundation',
    'Java Full-Stack Training — JSPiders',
    'Founder — PactViz (pactviz.in)',
    '45 Public Repos • 108★ • 1,264 Commits'
  ],
  signOffNote: "Let's Build Something Great...!",
  email: 'chethan@pactviz.in',
  secondaryEmail: 'justpactviz@gmail.com',
  phoneDisplay: '+91 9972454365',
  phoneHref: 'tel:+919972454365',
  companyName: 'PactViz',
  companyUrl: 'https://pactviz.in',
  companyDomain: 'pactviz.in',
  githubUrl: 'https://github.com/chethanhrx',
  githubHandle: 'github.com/chethanhrx',
  linkedinUrl: 'https://www.linkedin.com/in/chethan-kumar-h-r-648bab33a',
  linkedinLabel: 'linkedin.com/in/chethan-kumar-h-r-648bab33a',
};
