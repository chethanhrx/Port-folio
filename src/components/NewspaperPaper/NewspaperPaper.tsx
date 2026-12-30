import React from 'react';

interface TornEdgeProps {
  position: 'top' | 'bottom';
  fill?: string;
}

/**
 * Asymmetric, organic paper-fiber edge tear matching deckled newsprint edges.
 */
function TornEdgeStrip({ position, fill = '#F1EBDD' }: TornEdgeProps) {
  const isTop = position === 'top';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 12"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 right-0 w-full h-[8px] sm:h-[11px] ${
        isTop ? '-top-[7px] sm:-top-[10px]' : '-bottom-[7px] sm:-bottom-[10px] rotate-180'
      }`}
      style={{
        filter: isTop
          ? 'drop-shadow(0 -2px 3px rgba(56, 44, 28, 0.22))'
          : 'drop-shadow(0 2px 3px rgba(56, 44, 28, 0.18))',
      }}
    >
      <path
        d="M0,12 L0,6 L14,4 L27,7 L41,3 L58,6 L73,5 L88,8 L104,3 L121,6 L139,4 L156,7 L173,2 L191,6 L208,5 L226,8 L244,4 L261,6 L279,3 L296,7 L315,4 L334,6 L352,2 L371,6 L389,5 L408,7 L426,3 L445,6 L464,4 L483,8 L502,3 L521,6 L540,5 L559,7 L578,3 L597,6 L616,4 L635,7 L654,2 L673,6 L692,4 L711,8 L730,3 L749,6 L768,5 L787,7 L806,3 L825,6 L844,4 L863,8 L882,3 L901,6 L920,5 L939,7 L958,3 L977,6 L996,4 L1015,7 L1034,2 L1053,6 L1072,5 L1091,8 L1110,4 L1129,6 L1148,3 L1167,7 L1184,4 L1200,6 L1200,12 Z"
        fill={fill}
      />
      <path
        d="M0,6 L14,4 L27,7 L41,3 L58,6 L73,5 L88,8 L104,3 L121,6 L139,4 L156,7 L173,2 L191,6 L208,5 L226,8 L244,4 L261,6 L279,3 L296,7 L315,4 L334,6 L352,2 L371,6 L389,5 L408,7 L426,3 L445,6 L464,4 L483,8 L502,3 L521,6 L540,5 L559,7 L578,3 L597,6 L616,4 L635,7 L654,2 L673,6 L692,4 L711,8 L730,3 L749,6 L768,5 L787,7 L806,3 L825,6 L844,4 L863,8 L882,3 L901,6 L920,5 L939,7 L958,3 L977,6 L996,4 L1015,7 L1034,2 L1053,6 L1072,5 L1091,8 L1110,4 L1129,6 L1148,3 L1167,7 L1184,4 L1200,6"
        fill="none"
        stroke="rgba(165, 150, 122, 0.45)"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/**
 * Vertical deckled edge tear strips on left & right sheet margins for physical paper depth.
 */
function TornSideEdge({ side, fill = '#F1EBDD' }: { side: 'left' | 'right'; fill?: string }) {
  const isLeft = side === 'left';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 800"
      preserveAspectRatio="none"
      className={`pointer-events-none hidden sm:block absolute top-0 bottom-0 h-full w-[6px] ${
        isLeft ? '-left-[5px]' : '-right-[5px] rotate-180'
      }`}
    >
      <path
        d="M10,0 L5,0 L3,22 L6,44 L2,68 L5,92 L3,118 L6,144 L2,172 L5,198 L3,224 L6,252 L2,278 L5,306 L3,332 L6,360 L2,388 L5,416 L3,444 L6,472 L2,500 L5,528 L3,556 L6,584 L2,612 L5,640 L3,668 L6,696 L2,724 L5,752 L3,778 L5,800 L10,800 Z"
        fill={fill}
      />
    </svg>
  );
}

interface NewspaperPaperProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'ivory' | 'aged';
  tornTop?: boolean;
  tornBottom?: boolean;
  showCenterFold?: boolean;
  showHorizontalCrease?: boolean;
  folioLeft?: string;
  folioRight?: string;
  id?: string;
  dataIntro?: string;
}

/**
 * Renders a layered physical newspaper broadsheet surface with paper grain,
 * vertical & horizontal fold creases, optional folio header bar, and 4-sided deckled edges.
 */
export function NewspaperPaper({
  children,
  className = '',
  variant = 'ivory',
  tornTop = true,
  tornBottom = true,
  showCenterFold = false,
  showHorizontalCrease = false,
  folioLeft,
  folioRight,
  id,
  dataIntro,
}: NewspaperPaperProps) {
  const surfaceClass = variant === 'aged' ? 'paper-sheet-aged' : 'paper-sheet';
  const edgeFill = variant === 'aged' ? '#ebe2ce' : '#F1EBDD';

  return (
    <div
      id={id}
      data-intro={dataIntro}
      className={`${surfaceClass} relative w-full border-x border-[#C7BDA8]/75 ${className}`}
    >
      {tornTop && <TornEdgeStrip position="top" fill={edgeFill} />}
      {tornBottom && <TornEdgeStrip position="bottom" fill={edgeFill} />}
      <TornSideEdge side="left" fill={edgeFill} />
      <TornSideEdge side="right" fill={edgeFill} />

      <div className="paper-grain-overlay" aria-hidden="true" />

      {showCenterFold && (
        <div
          aria-hidden="true"
          className="paper-fold-vertical pointer-events-none hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-[1]"
        />
      )}

      {showHorizontalCrease && (
        <div
          aria-hidden="true"
          className="paper-fold-horizontal pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-6 z-[1]"
        />
      )}

      <div className="relative z-[2]">
        {(folioLeft || folioRight) && (
          <div className="px-4 sm:px-7 lg:px-9 pt-3.5 pb-1.5 flex items-center justify-between gap-2 border-b border-[#201F1B]/30 text-[10px] font-editorial-mono uppercase tracking-[0.14em] text-[#434039]">
            <span>{folioLeft}</span>
            <span>{folioRight}</span>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
