import { Lock, ShieldAlert, CheckCircle2, Layers } from 'lucide-react';
import { ArchNode, ArchitectureBlueprint } from '../../data/architecture';

interface ArchitectureDiagramProps {
  blueprint: ArchitectureBlueprint;
  selectedNodeId: string;
  showSecurityBoundaries: boolean;
  traceFlow: boolean;
  onSelectNode: (nodeId: string) => void;
}

function getLayerTint(layer: ArchNode['layer'], isSelected: boolean): {
  bg: string;
  border: string;
  badge: string;
} {
  if (isSelected) {
    return {
      bg: '#FAF5EA',
      border: '#762F2C',
      badge: '#762F2C',
    };
  }
  switch (layer) {
    case 'edge':
      return { bg: '#F1EBDD', border: '#201F1B', badge: '#434039' };
    case 'gateway':
      return { bg: '#F4E8E6', border: '#762F2C', badge: '#762F2C' };
    case 'compute':
      return { bg: '#ECE3D0', border: '#201F1B', badge: '#201F1B' };
    case 'data':
      return { bg: '#E6DEC9', border: '#201F1B', badge: '#2C5C7D' };
    case 'ops':
      return { bg: '#E8E0CD', border: '#434039', badge: '#434039' };
  }
}

/**
 * Interactive SVG + DOM architectural blueprint diagram allowing users to inspect
 * client apps, reverse proxies, load balancers, API gateways, auth layers,
 * backend services, caches, databases, cloud infra, and trust boundaries.
 */
export function ArchitectureDiagram({
  blueprint,
  selectedNodeId,
  showSecurityBoundaries,
  traceFlow,
  onSelectNode,
}: ArchitectureDiagramProps) {
  const nodeMap = new Map<string, ArchNode>(blueprint.nodes.map((n) => [n.id, n]));
  const selectedNode = nodeMap.get(selectedNodeId) ?? blueprint.nodes[0];

  // Calculate responsive SVG viewBox width based on blueprint rightmost node
  const maxX = Math.max(...blueprint.nodes.map((n) => n.x + n.w)) + 30;
  const maxY = Math.max(...blueprint.nodes.map((n) => n.y + n.h)) + 35;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* Interactive Schematic Canvas */}
      <div className="xl:col-span-8 border-2 border-[#201F1B] bg-[#EFE8D6] p-3 sm:p-4 relative overflow-hidden">
        {/* Subtle Engineering Blueprint Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(32,31,27,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(32,31,27,0.08) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative z-[2] flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[#201F1B]/25">
          <span className="font-editorial-mono text-[10.5px] font-semibold uppercase tracking-widest text-[#434039]">
            Interactive System Schematic • Click any component to inspect
          </span>
          {showSecurityBoundaries && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#762F2C]">
              <Lock className="w-3 h-3" />
              Trust Boundaries Highlighted
            </span>
          )}
        </div>

        <div className="relative z-[2] overflow-x-auto editorial-scroll pb-1">
          <svg
            viewBox={`0 0 ${maxX} ${maxY}`}
            className="w-full min-w-[660px] h-auto select-none"
            role="img"
            aria-label={`${blueprint.title} interactive architecture diagram`}
          >
            <defs>
              <marker
                id="arch-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path d="M0,1 L7,4 L0,7 Z" fill="#201F1B" />
              </marker>
              <marker
                id="arch-arrow-sec"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path d="M0,1 L7,4 L0,7 Z" fill="#762F2C" />
              </marker>
            </defs>

            {/* Trust Boundary Perimeter Overlay when toggled */}
            {showSecurityBoundaries && (
              <g>
                <rect
                  x={210}
                  y={32}
                  width={maxX - 235}
                  height={maxY - 52}
                  rx="6"
                  fill="rgba(118, 47, 44, 0.04)"
                  stroke="#762F2C"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                <text
                  x={222}
                  y={48}
                  fill="#762F2C"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="1.2"
                >
                  AUTHENTICATED &amp; VALIDATED TRUST PERIMETER
                </text>
              </g>
            )}

            {/* Directed Connections */}
            {blueprint.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;

              const startX = from.x + from.w;
              const startY = from.y + from.h / 2;
              const endX = to.x;
              const endY = to.y + to.h / 2;

              // Handle vertical telemetry connection cleanly
              const isVertical = Math.abs(from.x - to.x) < 120 && to.y > from.y + from.h;
              const pathD = isVertical
                ? `M ${from.x + from.w / 2} ${from.y + from.h} L ${from.x + from.w / 2} ${to.y}`
                : `M ${startX} ${startY} C ${startX + 26} ${startY}, ${endX - 26} ${endY}, ${endX} ${endY}`;

              const midX = isVertical ? from.x + from.w / 2 + 6 : (startX + endX) / 2;
              const midY = isVertical ? (from.y + from.h + to.y) / 2 : (startY + endY) / 2 - 6;

              const strokeColor =
                showSecurityBoundaries && edge.secure ? '#762F2C' : '#201F1B';

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={showSecurityBoundaries && edge.secure ? 2 : 1.5}
                    strokeDasharray={traceFlow ? undefined : edge.secure ? undefined : '4 3'}
                    className={traceFlow ? 'arch-flow-animate' : undefined}
                    markerEnd={
                      showSecurityBoundaries && edge.secure
                        ? 'url(#arch-arrow-sec)'
                        : 'url(#arch-arrow)'
                    }
                    opacity={0.85}
                  />
                  {edge.label && (
                    <g>
                      <rect
                        x={midX - 46}
                        y={midY - 9}
                        width={92}
                        height={14}
                        rx="2"
                        fill="#EFE8D6"
                        opacity={0.94}
                      />
                      <text
                        x={midX}
                        y={midY + 1}
                        textAnchor={isVertical ? 'start' : 'middle'}
                        fill={showSecurityBoundaries && edge.secure ? '#762F2C' : '#434039'}
                        fontSize="8.5"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {edge.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Interactive System Nodes */}
            {blueprint.nodes.map((node) => {
              const isSelected = node.id === selectedNode.id;
              const tint = getLayerTint(node.layer, isSelected);
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${node.label}: ${node.sublabel}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectNode(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectNode(node.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Hard offset ink drop shadow */}
                  <rect
                    x={node.x + 3}
                    y={node.y + 3}
                    width={node.w}
                    height={node.h}
                    rx="3"
                    fill={isSelected ? 'rgba(118,47,44,0.28)' : 'rgba(32,31,27,0.16)'}
                  />
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx="3"
                    fill={tint.bg}
                    stroke={tint.border}
                    strokeWidth={isSelected ? 2.4 : 1.5}
                  />

                  {/* Top accent bar */}
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={6}
                    rx="2"
                    fill={tint.badge}
                  />

                  {/* Security boundary marker */}
                  {showSecurityBoundaries && node.securityBoundary && (
                    <g transform={`translate(${node.x + node.w - 18}, ${node.y + 12})`}>
                      <circle cx="6" cy="6" r="7" fill="#762F2C" />
                      <text
                        x="6"
                        y="9"
                        textAnchor="middle"
                        fill="#F1EBDD"
                        fontSize="8.5"
                        fontWeight="700"
                      >
                        ✓
                      </text>
                    </g>
                  )}

                  <text
                    x={node.x + 12}
                    y={node.y + 29}
                    fill="#201F1B"
                    fontSize="13"
                    fontWeight="800"
                    fontFamily="Bodoni Moda, Georgia, serif"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + 12}
                    y={node.y + 47}
                    fill="#434039"
                    fontSize="9.5"
                    fontWeight="500"
                    fontFamily="IBM Plex Sans, sans-serif"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Key Blueprint Notes */}
        <div className="relative z-[2] mt-3 pt-3 border-t border-[#201F1B]/25 grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {blueprint.keyTakeaways.map((note) => (
            <div key={note} className="flex items-start gap-2 text-[11.5px] leading-snug text-[#434039]">
              <Layers className="w-3.5 h-3.5 text-[#762F2C] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{note}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Inspection Ledger for Selected Node */}
      <aside
        aria-label="Selected architecture node details"
        className="xl:col-span-4 paper-sheet-aged border-2 border-[#201F1B] p-4 sm:p-5 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b-2 border-[#201F1B]">
            <div>
              <span className="editorial-kicker text-[#762F2C] block">
                Component Dossier
              </span>
              <h3 className="font-display-serif font-black text-2xl text-[#201F1B] leading-tight">
                {selectedNode.label}
              </h3>
            </div>
            {selectedNode.securityBoundary && (
              <span className="inline-flex items-center gap-1 bg-[#762F2C] text-[#F1EBDD] px-2 py-1 text-[9.5px] font-bold uppercase tracking-wider shrink-0">
                <Lock className="w-3 h-3" />
                Trust Edge
              </span>
            )}
          </div>

          <p className="mt-2 font-editorial-mono text-[11.5px] text-[#434039]">
            {selectedNode.sublabel}
          </p>

          <div className="mt-4">
            <h4 className="editorial-kicker text-[#201F1B] mb-2">
              Architectural Responsibilities
            </h4>
            <ul className="space-y-2">
              {selectedNode.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[12.5px] leading-snug text-[#201F1B]/90">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#762F2C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#201F1B]/25">
            <h4 className="editorial-kicker text-[#762F2C] flex items-center gap-1.5 mb-2">
              <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
              Security &amp; Resilience Controls
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedNode.controls.map((control) => (
                <span
                  key={control}
                  className="px-2 py-1 text-[11px] font-semibold bg-[#F1EBDD] border border-[#762F2C]/45 text-[#201F1B]"
                >
                  {control}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 pt-3 border-t border-[#201F1B]/25">
          <span className="block text-[10px] font-bold uppercase tracking-widest text-[#434039] mb-1.5">
            Applied Technologies
          </span>
          <div className="flex flex-wrap gap-1.5">
            {selectedNode.stackTags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[10.5px] font-editorial-mono bg-[#201F1B] text-[#F1EBDD]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
