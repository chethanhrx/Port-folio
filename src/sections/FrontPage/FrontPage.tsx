import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { FRONT_PAGE_SIDEBAR_SKILLS, FocusIconKey } from '../../data/skills';
import { WantedPoster } from '../../components/WantedPoster/WantedPoster';
import { NavSectionId } from '../../components/NewspaperNavigation/NewspaperNavigation';

interface FrontPageProps {
  onNavigate: (id: NavSectionId) => void;
}

function SidebarSkillIcon({ icon }: { icon: FocusIconKey }) {
  const cls = 'w-5 h-5 text-[#201F1B] shrink-0';
  switch (icon) {
    case 'code':
      return <Code2 className={cls} />;
    case 'server':
      return <Server className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
  }
}

/**
 * Front-page broadsheet layout:
 * - Desktop: Faithful 3-column composition matching ui/desktop-view.png
 *   (Left stacked display headline + 3-pillar baseline | Center overlapping Wanted Poster |
 *    Right About teaser + vertical Tech Index sidebar + editorial pull quote).
 * - Mobile (Android): Faithful split hero + angled Wanted Poster + horizontal 3-pillar strip
 *   matching ui/android-view.png.
 */
export function FrontPage({ onNavigate }: FrontPageProps) {
  return (
    <section
      id="front-page"
      aria-label="Front page introduction"
      className="px-4 sm:px-7 lg:px-8 pt-3 sm:pt-4 pb-5 lg:pb-6"
    >
      {/* ================= DESKTOP BROADSHEET FRONT PAGE ================= */}
      <div className="hidden lg:grid grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN (Cols 1-4): Big Display Headline + Supporting Subheadline + 3-Pillar Strip */}
        <div className="col-span-4 flex flex-col justify-between pt-1">
          <div data-intro="hero-text">
            <span className="inline-block bg-[#762F2C] text-[#F1EBDD] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] mb-2">
              SPECIAL EDITION
            </span>
            <h1 className="headline-broadsheet text-[3.35rem] xl:text-[3.85rem] uppercase leading-[0.9]">
              <span className="block">{PROFILE.heroHeadlineLines[0]}</span>
              <span className="block text-[#762F2C] mt-0.5">{PROFILE.heroHeadlineLines[1]}</span>
            </h1>

            <p className="mt-3 font-editorial-serif italic font-semibold text-[1.14rem] leading-[1.28] text-[#201F1B]/95">
              {PROFILE.heroSupportingHeadline}
            </p>

            <p className="mt-2 text-[12.5px] leading-[1.48] text-[#434039]">
              {PROFILE.heroIntro}
            </p>
          </div>

          {/* 3-Column Baseline Identity & Verified GitHub Strip */}
          <div
            data-intro="hero-text"
            className="mt-4 pt-3 border-t border-[#201F1B]/75 grid grid-cols-3 divide-x divide-[#201F1B]/35 text-center"
          >
            <button
              type="button"
              onClick={() => onNavigate('featured-projects')}
              className="px-1.5 hover:text-[#762F2C] transition-colors cursor-pointer group"
            >
              <Code2 className="w-4 h-4 mx-auto mb-1 text-[#762F2C]" aria-hidden="true" />
              <div className="font-display-serif font-extrabold text-[15px] leading-tight text-[#201F1B] group-hover:text-[#762F2C]">
                45 Repos
              </div>
              <div className="text-[11px] font-medium text-[#434039]">108★ • 1,264 Contribs</div>
            </button>
            <div className="px-1.5">
              <Cpu className="w-4 h-4 mx-auto mb-1 text-[#762F2C]" aria-hidden="true" />
              <div className="font-display-serif font-extrabold text-[15px] leading-tight text-[#201F1B]">
                Full-Stack
              </div>
              <div className="text-[11px] font-medium text-[#434039]">System Designer</div>
            </div>
            <div className="px-1.5">
              <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-[#762F2C]" aria-hidden="true" />
              <div className="font-display-serif font-extrabold text-[15px] leading-tight text-[#201F1B]">
                Security
              </div>
              <div className="text-[11px] font-medium text-[#434039]">Focused Engineer</div>
            </div>
          </div>
        </div>

        {/* CENTER COLUMN (Cols 5-8): Floating Wanted Poster overlapping upward slightly */}
        <div className="col-span-4 -mt-4 z-20 px-1">
          <WantedPoster onInspectBio={() => onNavigate('about-story')} />
        </div>

        {/* RIGHT COLUMN (Cols 9-12): About Teaser + Tech Index Box + Bottom Editorial Quote */}
        <div className="col-span-4 flex flex-col justify-between pt-0.5">
          <div className="grid grid-cols-12 gap-3 items-start">
            {/* About the Developer Teaser */}
            <div data-intro="hero-text" className="col-span-7 pr-0.5">
              <span className="inline-block bg-[#762F2C] text-[#F1EBDD] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] mb-2">
                {PROFILE.aboutBadge}
              </span>
              <h2 className="font-display-serif font-black text-[1.52rem] xl:text-[1.68rem] leading-[1.06] text-[#201F1B]">
                {PROFILE.aboutHeadline}
              </h2>
              <p className="mt-2 text-[12px] leading-[1.5] text-[#434039]">
                {PROFILE.aboutSummary}
              </p>

              <button
                type="button"
                onClick={() => onNavigate('about-story')}
                className="mt-3 inline-flex items-center gap-2 bg-[#201F1B] hover:bg-[#762F2C] text-[#F1EBDD] px-3.5 py-1.5 text-[11.5px] font-semibold tracking-wide transition-colors shadow-sm cursor-pointer"
              >
                Know More
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Vertical Tech Stack Index Box matching desktop-view.png */}
            <aside
              data-intro="hero-text"
              aria-label="Core technology focus"
              className="col-span-5 border border-[#201F1B]/45 bg-[#EAE1CE]/70 divide-y divide-[#201F1B]/25"
            >
              {FRONT_PAGE_SIDEBAR_SKILLS.map((skill) => (
                <button
                  key={skill.title}
                  type="button"
                  onClick={() => onNavigate('engineering-focus')}
                  className="w-full flex items-center gap-2 px-2 py-1.5 text-left hover:bg-[#DED4C1] transition-colors cursor-pointer group"
                >
                  <SidebarSkillIcon icon={skill.icon} />
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-bold text-[#201F1B] leading-tight group-hover:text-[#762F2C]">
                      {skill.title}
                    </div>
                    <div className="text-[9.5px] italic font-editorial-serif text-[#434039] leading-tight">
                      {skill.subtitle}
                    </div>
                  </div>
                </button>
              ))}
            </aside>
          </div>

          {/* Editorial Pull-Quote Banner with Sketch Ink Rule & Vintage Etching */}
          <div
            data-intro="hero-text"
            className="mt-4 pt-3 border-t border-[#201F1B]/65 relative"
          >
            <blockquote className="font-editorial-serif italic font-bold text-[1.42rem] xl:text-[1.56rem] text-[#201F1B] tracking-tight text-center">
              {PROFILE.aboutQuote}
            </blockquote>
            <svg
              aria-hidden="true"
              viewBox="0 0 320 14"
              className="w-48 h-3 mx-auto mt-1 text-[#201F1B]/70"
              fill="none"
            >
              <path
                d="M6 8C84 3 218 4 314 9"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M36 12C118 8 214 9 282 11"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </svg>
            {/* Subtle Vintage Drafting Compass Sketch Accent matching desktop-view.png */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 48"
              className="hidden xl:block absolute -right-1 -bottom-2 w-14 h-11 text-[#201F1B]/20 pointer-events-none"
              fill="none"
            >
              <path d="M12 42L30 8L48 42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="30" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M18 30C26 33 34 33 42 30" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
              <path d="M4 44H56" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </div>

      {/* ================= ANDROID / MOBILE & TABLET FRONT PAGE ================= */}
      <div className="lg:hidden relative">
        <div className="grid grid-cols-12 gap-3 sm:gap-5 items-start">
          {/* Left Side: Hero Headline + Subhead */}
          <div className="col-span-6 sm:col-span-7 pt-1 relative" data-intro="hero-text">
            <span className="inline-block bg-[#762F2C] text-[#F1EBDD] px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] mb-2">
              SPECIAL EDITION
            </span>

            <h1 className="headline-broadsheet text-[2.05rem] sm:text-[3.1rem]">
              <span className="block">BUILD</span>
              <span className="block text-[#762F2C]">SECURE.</span>
              <span className="block">SCALE BIG.</span>
            </h1>

            <p className="mt-2.5 font-editorial-serif italic font-semibold text-[13px] sm:text-base leading-snug text-[#201F1B]/90">
              {PROFILE.heroSupportingHeadline}
            </p>

            {/* Decorative Ink Sketch Line + Heritage Etching neatly below text */}
            <div className="mt-2 flex items-end justify-between gap-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 180 12"
                className="w-24 sm:w-32 h-2.5 text-[#201F1B]/65 shrink-0 mb-1"
                fill="none"
              >
                <path
                  d="M2 7C46 2 112 3 176 8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 140 80"
                className="w-16 h-10 text-[#201F1B]/22 shrink-0"
                fill="none"
              >
                <path
                  d="M15 74H125M25 74V46H115V74M45 46V30C45 20 95 20 95 30V46M70 10V20"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M35 74V54M55 74V54M70 74V54M85 74V54M105 74V54"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </div>
          </div>

          {/* Right Side: Tilted Wanted Poster Clipping */}
          <div className="col-span-6 sm:col-span-5 -mr-1 sm:mr-0">
            <WantedPoster compact onInspectBio={() => onNavigate('about-story')} />
          </div>
        </div>

        {/* Short Authentic Summary */}
        <p className="mt-3 text-[12.5px] sm:text-sm leading-relaxed text-[#434039]" data-intro="hero-text">
          {PROFILE.heroIntro}
        </p>

        {/* Mobile 3-Pillar Strip matching android-view.png bottom hero */}
        <div
          data-intro="hero-text"
          className="mt-4 pt-3 border-t border-[#201F1B]/45 grid grid-cols-3 divide-x divide-[#201F1B]/30 text-center"
        >
          <button
            type="button"
            onClick={() => onNavigate('featured-projects')}
            className="px-1 cursor-pointer"
          >
            <Code2 className="w-4 h-4 mx-auto mb-1 text-[#201F1B]" aria-hidden="true" />
            <div className="font-display-serif font-extrabold text-[13px] sm:text-base text-[#201F1B] leading-tight">
              45 Repos
            </div>
            <div className="text-[9.5px] text-[#434039]">108★ • 1,264/yr</div>
          </button>
          <div className="px-1">
            <Layers className="w-4 h-4 mx-auto mb-1 text-[#201F1B]" aria-hidden="true" />
            <div className="font-display-serif font-extrabold text-[13px] sm:text-base text-[#201F1B] leading-tight">
              Full-Stack
            </div>
            <div className="text-[9.5px] text-[#434039]">System Designer</div>
          </div>
          <div className="px-1">
            <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-[#201F1B]" aria-hidden="true" />
            <div className="font-display-serif font-extrabold text-[13px] sm:text-base text-[#201F1B] leading-tight">
              Security
            </div>
            <div className="text-[9.5px] text-[#434039]">Engineer</div>
          </div>
        </div>
      </div>
    </section>
  );
}
