import { Github, Globe, Linkedin, Mail, Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { NAV_ITEMS, NavSectionId } from '../NewspaperNavigation/NewspaperNavigation';

interface NewspaperMastheadProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

function FeatherQuillMark({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M52 8C37 10 23 22 15 41L10 56L17 48C27 45 41 34 48 21C50 17 51 12 52 8Z"
        fill="#201F1B"
      />
      <path
        d="M12 52C21 38 34 24 49 11"
        stroke="#F1EBDD"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M27 28L20 26M34 21L27 19M41 15L35 13M23 36L31 37M30 29L38 30"
        stroke="#F1EBDD"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Broadsheet masthead with quill emblem, Blackletter publication title,
 * desktop editorial navigation, social utilities, and classic double dateline bar.
 */
export function NewspaperMasthead({
  activeSection,
  onNavigate,
  mobileMenuOpen,
  onToggleMobileMenu,
}: NewspaperMastheadProps) {
  return (
    <header data-intro="masthead" className="px-4 sm:px-7 lg:px-8 pt-3 sm:pt-4 pb-1.5">
      {/* Upper Masthead Band */}
      <div className="flex items-center justify-between gap-3 pb-2">
        {/* Brand Emblem & Publication Name */}
        <a
          href="#front-page"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('front-page');
          }}
          className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0"
        >
          <FeatherQuillMark className="w-8 h-8 sm:w-11 sm:h-11 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
          <div className="min-w-0">
            <div className="font-masthead text-[1.5rem] sm:text-[2.15rem] lg:text-[2.7rem] leading-none text-[#201F1B] tracking-normal whitespace-nowrap">
              {PROFILE.publicationName}
            </div>
            <div className="mt-1 flex items-center gap-1.5 sm:gap-2">
              <span className="hidden sm:block h-px w-4 bg-[#201F1B]/50 shrink-0" />
              <p className="font-editorial-sans text-[7.5px] sm:text-[9.5px] lg:text-[10px] font-semibold tracking-[0.07em] sm:tracking-[0.12em] uppercase text-[#434039] whitespace-nowrap">
                {PROFILE.tagline}
              </p>
              <span className="hidden sm:block h-px w-4 bg-[#201F1B]/50 shrink-0" />
            </div>
          </div>
        </a>

        {/* Desktop Editorial Nav Links */}
        <nav aria-label="Primary newspaper sections" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-1.5 text-[13px] font-semibold tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#762F2C] text-[#F1EBDD] shadow-sm'
                    : 'text-[#201F1B] hover:bg-[#DED4C1]/80 hover:text-[#762F2C]'
                }`}
              >
                {item.desktopLabel}
              </button>
            );
          })}
        </nav>

        {/* Desktop Social & Motto Strip */}
        <div className="hidden md:flex items-center gap-3 pl-3 border-l border-[#201F1B]/25 shrink-0">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2.5 text-[#201F1B]">
              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PactViz Website"
                className="p-1 hover:text-[#762F2C] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-1 hover:text-[#762F2C] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-1 hover:text-[#762F2C] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Chethan"
                className="p-1 hover:text-[#762F2C] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <span className="mt-1 font-editorial-serif italic text-[11px] font-semibold text-[#434039] tracking-wide">
              {PROFILE.motto}
            </span>
          </div>
        </div>

        {/* Tablet & Mobile Hamburger Menu Trigger */}
        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close edition menu' : 'Open edition menu'}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden p-2 border border-[#201F1B]/30 bg-[#EAE1CE]/70 text-[#201F1B] hover:bg-[#762F2C] hover:text-[#F1EBDD] transition-colors shrink-0"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Classic Broadsheet Dateline Rule */}
      <div className="double-rule-heavy">
        <div className="flex items-center justify-between py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-[#201F1B] border-b border-[#201F1B]/75">
          {/* Desktop Dateline */}
          <div className="hidden md:flex items-center gap-3">
            <span>{PROFILE.editionLabel}</span>
            <span className="text-[#201F1B]/40">|</span>
            <span>{PROFILE.locationLabel}</span>
          </div>

          <div className="hidden lg:block font-editorial-mono text-[10px] tracking-[0.16em] text-[#434039]">
            {PROFILE.name} — ENGINEERING PORTFOLIO
          </div>

          <div className="hidden md:block">{PROFILE.editionDate}</div>

          {/* Android/Mobile Edition Ticker Bar matching android-view.png */}
          <div className="flex md:hidden items-center gap-1.5 w-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#762F2C] shrink-0" aria-hidden="true" />
            <p className="text-[9.5px] font-semibold tracking-[0.02em] normal-case text-[#201F1B] whitespace-nowrap">
              Full-Stack Developer • System Designer • Security Engineer
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
