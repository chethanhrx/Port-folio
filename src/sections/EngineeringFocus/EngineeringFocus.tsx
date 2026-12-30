import { useState } from 'react';
import {
  ArrowRight,
  Code2,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ENGINEERING_PILLARS, FocusIconKey } from '../../data/skills';
import { EditorialHeadline } from '../../components/EditorialHeadline/EditorialHeadline';
import { NavSectionId } from '../../components/NewspaperNavigation/NewspaperNavigation';

interface EngineeringFocusProps {
  onNavigate: (id: NavSectionId) => void;
}

function PillarIcon({ icon, className = 'w-5 h-5' }: { icon: FocusIconKey; className?: string }) {
  switch (icon) {
    case 'code':
      return <Code2 className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
  }
}

const MOBILE_FOCUS_ROWS: Array<{
  title: string;
  subtitle: string;
  icon: FocusIconKey;
}> = [
  { title: 'System Architecture & Scalability', subtitle: 'Monoliths, Microservices, Caching & Proxies', icon: 'layers' },
  { title: 'Application Security & Defense', subtitle: 'RBAC, SQLi/XSS/CSRF, Rate Limiting & Tokens', icon: 'shield' },
  { title: 'Backend Engineering', subtitle: 'Java, Spring Boot, REST APIs & PHP', icon: 'server' },
  { title: 'Frontend Excellence', subtitle: 'React, TypeScript, HTML, CSS & Tailwind', icon: 'code' },
  { title: 'Database Systems', subtitle: 'PostgreSQL, MySQL & MongoDB', icon: 'database' },
  { title: 'AI & Advanced Tech', subtitle: 'LLM Integrations, Search & Automation', icon: 'sparkles' },
];

/**
 * Android/mobile dark-desk interlude band ("MY FOCUS") placed between the Hero
 * and Featured Projects torn sheets, closely matching ui/android-view.png.
 */
export function MobileFocusInterlude({ onNavigate }: EngineeringFocusProps) {
  return (
    <div
      aria-label="Engineering focus summary"
      className="md:hidden desk-surface text-[#F1EBDD] px-4 py-8 relative overflow-hidden"
    >
      <div className="grid grid-cols-12 gap-3 items-start relative z-[2]">
        <div className="col-span-5 pr-1 min-w-0">
          <span className="inline-block bg-[#762F2C] text-[#F1EBDD] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.15em] mb-2">
            MY FOCUS
          </span>
          <h2 className="font-display-serif font-extrabold text-[1.22rem] leading-[1.08] text-[#F1EBDD] break-words">
            Full-Stack Development &amp; System Design
          </h2>
          <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#DED4C1]/85">
            Building scalable, secure, and high-performance applications with disciplined architecture.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('engineering-focus')}
            className="mt-4 inline-flex items-center gap-1.5 border border-[#C7BDA8]/65 px-2.5 py-1.5 text-[10.5px] font-semibold text-[#F1EBDD] hover:bg-[#762F2C] hover:border-[#762F2C] transition-colors cursor-pointer"
          >
            Explore Full Desk
            <ArrowRight className="w-3 h-3" />
          </button>

          <div className="mt-5 p-2.5 bg-[#12100d] border border-[#3d362c] text-center shadow-lg">
            <div className="font-editorial-mono text-[10px] font-semibold tracking-[0.18em] text-[#DED4C1]">
              DESIGN
            </div>
            <div className="font-editorial-mono text-[10px] font-semibold tracking-[0.18em] text-[#D65A54]">
              DEVELOP
            </div>
            <div className="font-editorial-mono text-[10px] font-semibold tracking-[0.18em] text-[#DED4C1]">
              DEPLOY
            </div>
            <div className="mt-1 text-[10px] font-editorial-mono text-[#C7BDA8]/60">&lt;/&gt;</div>
          </div>
        </div>

        <div className="col-span-7 space-y-2.5 pl-1">
          {MOBILE_FOCUS_ROWS.map((row) => (
            <div
              key={row.title}
              className="flex items-start gap-2.5 pb-2 border-b border-[#F1EBDD]/12 last:border-none"
            >
              <div className="p-1.5 bg-[#26221c] border border-[#C7BDA8]/25 text-[#F1EBDD] shrink-0 mt-0.5">
                <PillarIcon icon={row.icon} className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11.5px] font-bold text-[#F1EBDD] leading-tight">
                  {row.title}
                </div>
                <div className="text-[10px] text-[#C7BDA8]/80 leading-snug mt-0.5">
                  {row.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Full 4-pillar interactive Engineering Focus broadsheet section covering Full-Stack
 * Development, System Design & Architecture, Application Security, and AI & Advanced Tech.
 */
export function EngineeringFocus() {
  const [activePillarId, setActivePillarId] = useState<string>(ENGINEERING_PILLARS[0].id);

  return (
    <section
      id="engineering-focus"
      data-scroll-reveal
      aria-label="Engineering focus and technical capabilities"
      className="px-4 sm:px-7 lg:px-9 py-8 sm:py-11 border-t border-[#201F1B]/30"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-[#201F1B]">
        <EditorialHeadline
          badge="THE TECHNICAL DESK"
          title="ENGINEERING FOCUS & DISCIPLINES."
          subtitle="Practical full-stack execution anchored in system architecture, application security, and applied AI."
        />

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Engineering pillars">
          {ENGINEERING_PILLARS.map((pillar) => {
            const active = activePillarId === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePillarId(pillar.id)}
                className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#762F2C] text-[#F1EBDD] border-[#762F2C]'
                    : 'bg-[#EDE4D2] text-[#201F1B] border-[#201F1B]/35 hover:border-[#201F1B]'
                }`}
              >
                {pillar.code}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {ENGINEERING_PILLARS.map((pillar) => {
          const isSelected = activePillarId === pillar.id;
          return (
            <div
              key={pillar.id}
              onClick={() => setActivePillarId(pillar.id)}
              className={`p-5 border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#FAF5EA] border-2 border-[#762F2C] shadow-md'
                  : 'bg-[#ECE3D0]/65 border-[#201F1B]/35 hover:border-[#201F1B]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-editorial-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#762F2C]">
                    {pillar.code}
                  </span>
                  <h3 className="mt-0.5 font-display-serif font-black text-xl sm:text-2xl text-[#201F1B]">
                    {pillar.title}
                  </h3>
                </div>
                <div
                  className={`p-2 border ${
                    isSelected
                      ? 'bg-[#762F2C] text-[#F1EBDD] border-[#762F2C]'
                      : 'bg-[#F1EBDD] text-[#201F1B] border-[#201F1B]/30'
                  }`}
                >
                  <PillarIcon icon={pillar.icon} className="w-5 h-5" />
                </div>
              </div>

              <p className="mt-2 font-editorial-serif italic text-[15px] text-[#201F1B]">
                {pillar.tagline}
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#434039]">
                {pillar.description}
              </p>

              <div className="mt-4 pt-3.5 border-t border-[#201F1B]/20 space-y-3">
                {pillar.groups.map((group) => (
                  <div key={group.label}>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#434039] mb-1.5">
                      {group.label}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-2 py-0.5 text-[11px] font-medium bg-[#F1EBDD] border border-[#201F1B]/30 text-[#201F1B]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Broadsheet Production & Security Baseline Table */}
      <div className="mt-6 border-2 border-[#201F1B] bg-[#EDE4D2]/85 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#201F1B]/35">
          <span className="editorial-kicker text-[#762F2C]">
            Production Engineering &amp; Security Baseline
          </span>
          <span className="font-editorial-mono text-[10px] uppercase tracking-wider text-[#434039]">
            Applied Across Builds
          </span>
        </div>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[12px]">
          <div className="p-3 bg-[#F1EBDD] border border-[#201F1B]/25">
            <div className="font-bold text-[#201F1B]">API &amp; Input Defense</div>
            <p className="mt-1 text-[#434039] leading-snug">
              Strict schema validation, parameterized SQL queries, and bounded payload sizes.
            </p>
          </div>
          <div className="p-3 bg-[#F1EBDD] border border-[#201F1B]/25">
            <div className="font-bold text-[#201F1B]">Identity &amp; Access</div>
            <p className="mt-1 text-[#434039] leading-snug">
              Scoped JWT/session verification, RBAC boundaries, and token lifecycle hygiene.
            </p>
          </div>
          <div className="p-3 bg-[#F1EBDD] border border-[#201F1B]/25">
            <div className="font-bold text-[#201F1B]">Abuse &amp; Browser Guard</div>
            <p className="mt-1 text-[#434039] leading-snug">
              Rate limiting, XSS output encoding, CSRF protection, and secure HTTP headers.
            </p>
          </div>
          <div className="p-3 bg-[#F1EBDD] border border-[#201F1B]/25">
            <div className="font-bold text-[#201F1B]">Scale &amp; Observability</div>
            <p className="mt-1 text-[#434039] leading-snug">
              Caching, reverse proxies, load balancing, secrets management, and structured logging.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
