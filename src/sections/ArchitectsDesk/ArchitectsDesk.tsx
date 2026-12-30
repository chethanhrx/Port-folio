import { useState } from 'react';
import { ShieldCheck, Lock, CheckCircle2, ArrowRight, Activity } from 'lucide-react';
import { ARCHITECTURE_BLUEPRINTS } from '../../data/architecture';
import { EditorialHeadline } from '../../components/EditorialHeadline/EditorialHeadline';
import { ArchitectureDiagram } from '../../components/ArchitectureDiagram/ArchitectureDiagram';

/**
 * "THE ARCHITECT'S DESK" — Dedicated System Design & Application Security Showcase.
 * Pairs a mobile philosophy summary matching ui/android-view.png with an interactive
 * multi-blueprint system architecture & trust-boundary workbench.
 */
export function ArchitectsDesk() {
  const [activeBlueprintId, setActiveBlueprintId] = useState<string>(
    ARCHITECTURE_BLUEPRINTS[0].id
  );
  const activeBlueprint =
    ARCHITECTURE_BLUEPRINTS.find((b) => b.id === activeBlueprintId) ??
    ARCHITECTURE_BLUEPRINTS[0];

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    activeBlueprint.nodes[0].id
  );
  const [showSecurityBoundaries, setShowSecurityBoundaries] = useState<boolean>(true);
  const [traceFlow, setTraceFlow] = useState<boolean>(true);
  const [mobileShowWorkbench, setMobileShowWorkbench] = useState<boolean>(false);

  const handleSelectBlueprint = (id: string) => {
    setActiveBlueprintId(id);
    const next = ARCHITECTURE_BLUEPRINTS.find((b) => b.id === id);
    if (next && next.nodes.length > 0) {
      setSelectedNodeId(next.nodes[0].id);
    }
  };

  return (
    <section
      id="architects-desk"
      data-scroll-reveal
      aria-label="The Architect's Desk system design showcase"
      className="px-4 sm:px-7 lg:px-9 py-8 sm:py-11 border-t border-[#201F1B]/30"
    >
      {/* Mobile Philosophy Summary Card matching ui/android-view.png bottom sheet */}
      <div className="md:hidden mb-6 pb-5 border-b border-[#201F1B]/30">
        <span className="inline-block bg-[#762F2C] text-[#F1EBDD] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] mb-2">
          SYSTEM DESIGN PHILOSOPHY
        </span>
        <div className="grid grid-cols-12 gap-2.5 items-start">
          <div className="col-span-5">
            <h2 className="font-display-serif font-black text-[1.28rem] leading-[1.06] text-[#201F1B]">
              Designing for Scale, Securing for Tomorrow.
            </h2>
            <p className="mt-2 text-[11px] leading-relaxed text-[#434039]">
              Clean monoliths to distributed services built with caching, boundaries, and zero-trust validation.
            </p>
            <button
              type="button"
              onClick={() => setMobileShowWorkbench((prev) => !prev)}
              className="mt-3 inline-flex items-center gap-1 bg-[#201F1B] text-[#F1EBDD] px-2.5 py-1.5 text-[10.5px] font-semibold cursor-pointer"
            >
              {mobileShowWorkbench ? 'Hide Blueprints' : 'Learn More'}
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Mini SVG Architecture Diagram matching ui/android-view.png */}
          <div className="col-span-4 pt-1">
            <svg
              viewBox="0 0 130 128"
              className="w-full h-auto text-[#201F1B]"
              aria-hidden="true"
            >
              <rect x="28" y="4" width="74" height="24" rx="12" fill="#EAE1CE" stroke="#201F1B" strokeWidth="1.5" />
              <text x="65" y="19" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#201F1B">CDN / Edge</text>
              <line x1="65" y1="28" x2="65" y2="42" stroke="#201F1B" strokeWidth="1.4" />
              <rect x="15" y="43" width="100" height="24" rx="3" fill="#F1EBDD" stroke="#201F1B" strokeWidth="1.5" />
              <text x="65" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="#201F1B">Load Balancer</text>
              <path d="M65,67 L65,78 M22,78 L108,78 M22,78 L22,88 M65,78 L65,88 M108,78 L108,88" fill="none" stroke="#201F1B" strokeWidth="1.3" />
              <rect x="4" y="89" width="36" height="24" rx="2" fill="#EAE1CE" stroke="#201F1B" strokeWidth="1.2" />
              <text x="22" y="104" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#201F1B">Auth</text>
              <rect x="47" y="89" width="36" height="24" rx="2" fill="#EAE1CE" stroke="#201F1B" strokeWidth="1.2" />
              <text x="65" y="104" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#201F1B">API</text>
              <rect x="90" y="89" width="36" height="24" rx="2" fill="#EAE1CE" stroke="#201F1B" strokeWidth="1.2" />
              <text x="108" y="104" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#201F1B">Data</text>
            </svg>
          </div>

          <div className="col-span-3 flex flex-col items-center">
            {/* Compact Shield & Pillar Badge matching android-view.png */}
            <div className="w-full p-2 bg-[#EAE1CE] border border-[#201F1B]/45 text-center">
              <div className="w-8 h-8 mx-auto rounded-full bg-[#201F1B] text-[#F1EBDD] flex items-center justify-center mb-1.5">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <ul className="space-y-1 text-[9.5px] font-bold text-[#201F1B] text-left">
                <li className="flex items-center gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5 text-[#762F2C] shrink-0" />
                  Secure
                </li>
                <li className="flex items-center gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5 text-[#762F2C] shrink-0" />
                  Scalable
                </li>
                <li className="flex items-center gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5 text-[#762F2C] shrink-0" />
                  Reliable
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Header + Blueprint Controls */}
      <div className="hidden md:flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b-2 border-[#201F1B]">
        <EditorialHeadline
          badge="THE ARCHITECT'S DESK"
          title="DESIGNING FOR SCALE. SECURING FOR TOMORROW."
          subtitle={activeBlueprint.context}
        />

        <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setTraceFlow((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
              traceFlow
                ? 'bg-[#201F1B] text-[#F1EBDD] border-[#201F1B]'
                : 'bg-[#EDE4D2] text-[#201F1B] border-[#201F1B]'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            Trace Flow: {traceFlow ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => setShowSecurityBoundaries((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
              showSecurityBoundaries
                ? 'bg-[#762F2C] text-[#F1EBDD] border-[#762F2C]'
                : 'bg-[#EDE4D2] text-[#201F1B] border-[#201F1B]'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            Security Boundaries: {showSecurityBoundaries ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Blueprint Switcher + Interactive Diagram (Always visible >= md, toggled on mobile) */}
      <div className={`${mobileShowWorkbench ? 'block' : 'hidden md:block'} mt-5`}>
        <div
          className="flex flex-wrap gap-2 mb-4"
          role="tablist"
          aria-label="System architecture blueprints"
        >
          {ARCHITECTURE_BLUEPRINTS.map((bp) => {
            const active = bp.id === activeBlueprint.id;
            return (
              <button
                key={bp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectBlueprint(bp.id)}
                className={`px-3.5 py-2 text-left border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#201F1B] text-[#F1EBDD] border-[#201F1B] shadow-sm'
                    : 'bg-[#EAE1CE]/80 text-[#201F1B] border-[#201F1B]/35 hover:border-[#201F1B]'
                }`}
              >
                <div className="text-[11.5px] font-bold tracking-wide">{bp.title}</div>
                <div className="text-[10px] opacity-80 hidden sm:block">{bp.subtitle}</div>
              </button>
            );
          })}
        </div>

        <ArchitectureDiagram
          blueprint={activeBlueprint}
          selectedNodeId={selectedNodeId}
          showSecurityBoundaries={showSecurityBoundaries}
          traceFlow={traceFlow}
          onSelectNode={setSelectedNodeId}
        />
      </div>
    </section>
  );
}
