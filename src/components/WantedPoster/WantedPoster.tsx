import React, { useRef, useState } from 'react';
import { PROFILE } from '../../data/profile';
import { computePaperTilt, INITIAL_TILT, TiltState } from '../../animations/paperInteractions';
import { prefersReducedMotion } from '../../animations/newspaperIntro';

interface WantedPosterProps {
  compact?: boolean;
  onInspectBio?: () => void;
}

/**
 * Signature floating newspaper clipping featuring Chethan Kumar H R's genuine portrait
 * treated as black-and-white halftone newsprint, distressed burgundy reward stamp,
 * and interactive 3D pointer tilt.
 */
export function WantedPoster({ compact = false, onInspectBio }: WantedPosterProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<TiltState>(INITIAL_TILT);
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || e.pointerType === 'touch') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTilt(computePaperTilt(e.clientX, e.clientY, rect, 5.5));
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt(INITIAL_TILT);
  };

  return (
    <div
      data-intro="wanted"
      className={`perspective-broadsheet relative ${
        compact ? 'w-full' : 'w-full max-w-[340px] mx-auto'
      }`}
    >
      <div
        ref={cardRef}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={onInspectBio}
        role={onInspectBio ? 'button' : undefined}
        tabIndex={onInspectBio ? 0 : undefined}
        onKeyDown={(e) => {
          if (onInspectBio && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onInspectBio();
          }
        }}
        aria-label={onInspectBio ? 'Wanted poster for Chethan Kumar H R. Activate to read developer story.' : undefined}
        style={{
          transform: hovered
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-4px) scale(1.012)`
            : compact
            ? 'rotate(1.3deg)'
            : 'rotate(-0.4deg)',
          boxShadow: hovered
            ? '0 32px 58px rgba(12, 10, 8, 0.62), 0 10px 20px rgba(12, 10, 8, 0.36)'
            : 'var(--shadow-wanted)',
        }}
        className={`paper-sheet-aged clipping-ragged relative transition-[transform,box-shadow] duration-300 ease-out border border-[#A89677] select-none ${
          onInspectBio ? 'cursor-pointer' : ''
        } ${compact ? 'px-2 pt-2 pb-2.5' : 'px-4 sm:px-5 pt-3 pb-3.5'}`}
      >
        {/* Subtle tea-stained edge shading matching reference Wanted Poster */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow: 'inset 0 0 26px rgba(145, 122, 86, 0.28)',
          }}
        />
        {/* Fine grain & subtle warm specular glare responding to pointer */}
        <div className="paper-grain-overlay" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 0.32 : 0,
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 250, 238, 0.72), transparent 60%)`,
          }}
        />

        {/* Aged inner frame */}
        <div className="relative z-[2] text-center">
          {/* Header */}
          <h2
            className={`font-display-serif font-black uppercase tracking-[0.06em] text-[#201F1B] leading-none ${
              compact ? 'text-[1.85rem]' : 'text-[2.65rem] sm:text-[3rem]'
            }`}
          >
            {PROFILE.wantedHeader}
          </h2>

          {/* Subtitle Quote */}
          <p
            className={`mt-1 font-editorial-serif italic font-semibold text-[#201F1B]/90 leading-tight ${
              compact ? 'text-[10px]' : 'text-[12.5px] sm:text-[13.5px]'
            }`}
          >
            {compact ? 'For turning ideas into digital reality.' : PROFILE.wantedQuote}
          </p>

          {/* Framed B&W Halftone Portrait */}
          <div
            className={`relative mx-auto bg-[#D8CDB8] border-2 border-[#201F1B]/80 p-[3px] shadow-inner ${
              compact ? 'mt-2' : 'mt-2.5'
            }`}
          >
            <div className="relative overflow-hidden border border-[#201F1B]/45 aspect-[4/4.1] bg-[#2D2C29]">
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.portraitAlt}
                loading="eager"
                className="w-full h-full object-cover object-top transition-transform duration-500 contrast-[1.03] sepia-[0.06]"
              />
              {/* Subtle warm newsprint border vignette without grid blur over face */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  boxShadow: 'inset 0 0 18px rgba(28, 24, 18, 0.34)',
                }}
              />
            </div>

            {/* Tilted Burgundy Stamp overlapping bottom-right corner */}
            <div
              className={`burgundy-stamp absolute z-10 -rotate-6 text-center uppercase tracking-[0.07em] font-display-serif font-extrabold leading-[1.05] shadow-md ${
                compact
                  ? 'right-[-5px] bottom-1.5 px-1.5 py-0.5 text-[8.5px]'
                  : 'right-[-8px] bottom-2 px-2.5 py-1 text-[11px] sm:text-[12px]'
              }`}
            >
              <span className="block text-[0.78em] tracking-[0.14em] opacity-90">
                {PROFILE.wantedRewardLine1}
              </span>
              <span className="block">{PROFILE.wantedRewardLine2}</span>
            </div>
          </div>

          {/* Name & Verified Identity Footer */}
          <div className={compact ? 'mt-2 pt-1.5 border-t border-[#201F1B]/45' : 'mt-3 pt-2 border-t border-[#201F1B]/45'}>
            <div
              className={`font-display-serif font-black tracking-[0.02em] text-[#201F1B] leading-tight whitespace-nowrap ${
                compact ? 'text-[10.5px] sm:text-[13px]' : 'text-[17px] sm:text-[18.5px]'
              }`}
            >
              {PROFILE.name}
            </div>
            <div
              className={`mt-0.5 font-editorial-sans font-bold uppercase tracking-[0.03em] text-[#434039] leading-tight ${
                compact ? 'text-[6.4px] sm:text-[7.5px]' : 'text-[8.8px] sm:text-[9.5px]'
              }`}
            >
              <span className="block whitespace-nowrap">FULL-STACK DEVELOPER</span>
              <span className="block whitespace-nowrap">SYSTEM DESIGNER • SECURITY ENGINEER</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
