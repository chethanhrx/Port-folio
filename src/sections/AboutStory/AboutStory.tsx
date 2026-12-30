import { Award, CheckCircle2, Compass, ShieldCheck, BookOpen, MapPin, HelpCircle } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { EditorialHeadline } from '../../components/EditorialHeadline/EditorialHeadline';

const BUILDER_PRINCIPLES = [
  {
    number: 'I',
    title: 'Architecture Before Boilerplate',
    detail: 'Define data models, service boundaries, and failure modes before writing endpoints.',
  },
  {
    number: 'II',
    title: 'Security as a Baseline',
    detail: 'Enforce strict validation, parameterized persistence, RBAC, and secret isolation by default.',
  },
  {
    number: 'III',
    title: 'Built for Real Operations',
    detail: 'Pair clean user interfaces with maintainable backend workflows that hold up in production.',
  },
];

const PRESS_FAQ = [
  {
    question: 'Who is Chethan Kumar H R?',
    answer:
      'Chethan Kumar H R (chethanhrx) is a Full-Stack Developer, System Designer, Security-Focused Engineer, and Founder of PactViz (pactviz.in), specializing in Java, Spring Boot, React, TypeScript, PostgreSQL, and resilient backend architecture.',
  },
  {
    question: 'Where is Chethan Kumar H R from and where is he based?',
    answer:
      'Chethan hails from Garthikere, Huttalli, Bidrahalli, Thirthahalli, and Hosanagara in Shivamogga (Shimogga), Karnataka, India, and operates out of Bengaluru for full-time engineering roles and collaborations.',
  },
  {
    question: 'What is PactViz (pactviz.in)?',
    answer:
      'PactViz is the software and product-engineering venture founded by Chethan Kumar H R, dedicated to building practical full-stack applications, security-conscious backend architectures, and AI-assisted workflows.',
  },
  {
    question: 'How can teams or recruiters contact Chethan Kumar H R?',
    answer:
      'Direct contact is available via chethan@pactviz.in, justpactviz@gmail.com, +91 9972454365, GitHub (github.com/chethanhrx), LinkedIn, or pactviz.in.',
  },
];

/**
 * Editorial biography section telling Chethan Kumar H R's authentic journey,
 * Malnad/Shivamogga & Bengaluru roots, Core Principles, Verified Dossier, and Press FAQ.
 */
export function AboutStory() {
  return (
    <section
      id="about-story"
      data-scroll-reveal
      aria-label="About the developer"
      className="px-4 sm:px-7 lg:px-9 py-8 sm:py-11 border-t border-[#201F1B]/25"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
        {/* Main Editorial Article */}
        <div className="lg:col-span-8">
          <EditorialHeadline
            badge="FEATURE EDITORIAL • STORY"
            title="BEHIND THE CODE, THERE IS A BUILDER."
            subtitle="Full-stack craft, architectural thinking, and security-conscious product building."
          />

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-[14.5px] leading-[1.72] text-[#201F1B]/90">
            <div className="space-y-4">
              <p className="dropcap-editorial">{PROFILE.aboutStoryParagraphs[0]}</p>
              <p>{PROFILE.aboutStoryParagraphs[1]}</p>
            </div>

            <div className="space-y-4">
              <p>{PROFILE.aboutStoryParagraphs[2]}</p>
              <div className="p-4 bg-[#EAE1CE]/85 border-l-4 border-[#762F2C]">
                <span className="editorial-kicker text-[#762F2C] block mb-1">
                  Engineering Ethos
                </span>
                <p className="font-editorial-serif italic text-[16.5px] leading-snug text-[#201F1B]">
                  “Great software isn’t merely shipped—it is architected to scale cleanly, verified against real threat models, and built to serve people reliably.”
                </p>
              </div>
            </div>
          </div>

          {/* Broadsheet Core Principles Strip */}
          <div className="mt-6 pt-5 border-t border-[#201F1B]/30 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {BUILDER_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="p-3.5 bg-[#ECE3D0]/70 border border-[#201F1B]/30"
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#201F1B] text-[#F1EBDD] font-display-serif font-bold text-xs flex items-center justify-center shrink-0">
                    {principle.number}
                  </span>
                  <h3 className="font-display-serif font-black text-sm text-[#201F1B] leading-tight">
                    {principle.title}
                  </h3>
                </div>
                <p className="mt-2 text-[12px] leading-snug text-[#434039]">{principle.detail}</p>
              </div>
            ))}
          </div>

          {/* Press Direct-Answer Q&A (AEO & Local GEO Context) */}
          <div className="mt-6 pt-5 border-t border-[#201F1B]/30">
            <div className="flex items-center gap-2 mb-3">
              <HelpCircle className="w-4 h-4 text-[#762F2C]" aria-hidden="true" />
              <span className="editorial-kicker text-[#762F2C]">
                Press Desk Q&amp;A — Quick Facts
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PRESS_FAQ.map((item) => (
                <div
                  key={item.question}
                  className="p-3.5 bg-[#F1EBDD] border border-[#201F1B]/30"
                >
                  <h3 className="font-display-serif font-bold text-[14px] text-[#201F1B] leading-snug">
                    {item.question}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#434039]">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side Editorial Dispatch Box */}
        <aside className="lg:col-span-4 paper-sheet-aged border-2 border-[#201F1B]/80 p-5 shadow-md">
          <div className="pb-2.5 border-b-2 border-[#201F1B] flex items-center justify-between">
            <span className="editorial-kicker text-[#762F2C]">Verified Dossier</span>
            <Award className="w-4 h-4 text-[#762F2C]" aria-hidden="true" />
          </div>

          <ul className="mt-3.5 space-y-3">
            {PROFILE.verifiedHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[13px] font-semibold text-[#201F1B]">
                <CheckCircle2 className="w-4 h-4 text-[#762F2C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Regional Roots & Work Base */}
          <div className="mt-4 pt-3.5 border-t border-[#201F1B]/25 p-3 bg-[#F1EBDD]/80 border border-[#201F1B]/25">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#762F2C]">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Geographic Roots &amp; Base</span>
            </div>
            <p className="mt-1.5 text-[12px] leading-snug text-[#201F1B]">
              <strong>Native:</strong> Garthikere, Huttalli, Bidrahalli, Thirthahalli &amp; Hosanagara — Shivamogga (Shimogga), Karnataka
            </p>
            <p className="mt-1 text-[12px] leading-snug text-[#434039]">
              <strong>Based in:</strong> Bengaluru, India • Open to Remote
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="p-2.5 bg-[#F1EBDD]/80 border border-[#201F1B]/25">
              <Compass className="w-4 h-4 text-[#762F2C] mb-1" aria-hidden="true" />
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#201F1B]">
                Builder Focus
              </div>
              <p className="text-[11.5px] text-[#434039] mt-0.5 leading-snug">
                Real-world software products &amp; clean APIs
              </p>
            </div>
            <div className="p-2.5 bg-[#F1EBDD]/80 border border-[#201F1B]/25">
              <ShieldCheck className="w-4 h-4 text-[#762F2C] mb-1" aria-hidden="true" />
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#201F1B]">
                Security Lens
              </div>
              <p className="text-[11.5px] text-[#434039] mt-0.5 leading-snug">
                AuthN/AuthZ, validation &amp; safe deployments
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#201F1B]/25 flex items-center justify-between gap-2 text-[11px] font-editorial-mono text-[#434039]">
            <div className="flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-[#762F2C] shrink-0" aria-hidden="true" />
              <span>{PROFILE.companyName} Venture</span>
            </div>
            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#762F2C] hover:underline"
            >
              {PROFILE.companyDomain}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
