import React, { useEffect } from 'react';
import {
  Home,
  BookOpen,
  Layers,
  Briefcase,
  Award,
  Mail,
  Phone,
  Globe,
  ArrowUp,
  Github,
  Linkedin,
  X,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';

export type NavSectionId =
  | 'front-page'
  | 'about-story'
  | 'engineering-focus'
  | 'featured-projects'
  | 'architects-desk'
  | 'milestones'
  | 'classifieds';

export interface NavItem {
  id: NavSectionId;
  desktopLabel: string;
  mobileLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'front-page', desktopLabel: 'Home', mobileLabel: 'Home' },
  { id: 'about-story', desktopLabel: 'My Story', mobileLabel: 'Story' },
  { id: 'engineering-focus', desktopLabel: 'Tech Desk', mobileLabel: 'Tech' },
  { id: 'featured-projects', desktopLabel: 'Projects', mobileLabel: 'Projects' },
  { id: 'architects-desk', desktopLabel: 'Architecture', mobileLabel: 'Desk' },
  { id: 'milestones', desktopLabel: 'Milestones', mobileLabel: 'Career' },
  { id: 'classifieds', desktopLabel: 'Contact', mobileLabel: 'Contact' },
];

const MOBILE_BOTTOM_ITEMS: Array<{
  id: NavSectionId;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'front-page', label: 'Home', Icon: Home },
  { id: 'about-story', label: 'Story', Icon: BookOpen },
  { id: 'engineering-focus', label: 'Tech', Icon: Layers },
  { id: 'featured-projects', label: 'Projects', Icon: Briefcase },
  { id: 'milestones', label: 'Milestones', Icon: Award },
  { id: 'classifieds', label: 'Contact', Icon: Mail },
];

interface MobileEditionDrawerProps {
  open: boolean;
  activeSection: NavSectionId;
  onClose: () => void;
  onNavigate: (id: NavSectionId) => void;
}

/**
 * Responsive edition drawer triggered by the masthead menu icon on tablet and mobile viewports.
 */
export function MobileEditionDrawer({
  open,
  activeSection,
  onClose,
  onNavigate,
}: MobileEditionDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-[#100e0b]/80 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Edition sections menu"
      onClick={onClose}
    >
      <div
        className="w-[82%] max-w-xs h-full bg-[#F1EBDD] border-l-2 border-[#201F1B] p-6 flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-3 border-b-2 border-[#201F1B]">
            <div>
              <span className="editorial-kicker text-[#762F2C] block">Edition Index</span>
              <span className="font-masthead text-2xl text-[#201F1B]">{PROFILE.publicationName}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-1.5 border border-[#201F1B]/30 text-[#201F1B] hover:bg-[#762F2C] hover:text-[#F1EBDD] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <ul className="mt-5 space-y-1.5">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 text-left border transition-colors ${
                      isActive
                        ? 'bg-[#762F2C] text-[#F1EBDD] border-[#762F2C]'
                        : 'bg-[#EDE4D2]/70 text-[#201F1B] border-[#C7BDA8] hover:border-[#201F1B]'
                    }`}
                  >
                    <span className="font-display-serif font-bold text-base">
                      {item.desktopLabel}
                    </span>
                    <span className="font-editorial-mono text-[11px] opacity-75">
                      0{idx + 1}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="pt-4 border-t border-[#201F1B]/25 space-y-2.5">
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-[#201F1B] text-xs font-semibold text-[#201F1B] hover:bg-[#201F1B] hover:text-[#F1EBDD] transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              {PROFILE.companyDomain}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-[#201F1B] text-xs font-semibold text-[#201F1B] hover:bg-[#201F1B] hover:text-[#F1EBDD] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-[#201F1B] text-xs font-semibold text-[#201F1B] hover:bg-[#201F1B] hover:text-[#F1EBDD] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
          </div>
          <a
            href={PROFILE.phoneHref}
            className="w-full flex items-center justify-center gap-2 py-2 border border-[#201F1B] text-xs font-semibold text-[#201F1B]"
          >
            <Phone className="w-3.5 h-3.5 text-[#762F2C]" />
            {PROFILE.phoneDisplay}
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#201F1B] text-[#F1EBDD] text-xs font-semibold tracking-wider uppercase"
          >
            <Mail className="w-3.5 h-3.5" />
            {PROFILE.email}
          </a>
        </div>
      </div>
    </div>
  );
}

interface MobileBottomNavProps {
  activeSection: NavSectionId;
  showScrollTop: boolean;
  onNavigate: (id: NavSectionId) => void;
  onScrollTop: () => void;
}

/**
 * Sticky Android/mobile bottom navigation matching the dark editorial dock
 * in the mobile reference design, paired with a quick scroll-to-top control.
 */
export function MobileBottomNav({
  activeSection,
  showScrollTop,
  onNavigate,
  onScrollTop,
}: MobileBottomNavProps) {
  return (
    <>
      {showScrollTop && (
        <button
          type="button"
          onClick={onScrollTop}
          aria-label="Scroll back to top"
          className="md:hidden fixed right-4 bottom-20 z-40 w-10 h-10 rounded-full bg-[#201F1B]/95 border border-[#C7BDA8]/60 text-[#F1EBDD] flex items-center justify-center shadow-lg active:scale-95 transition-transform"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#181612] border-t border-[#3b352c] shadow-[0_-8px_24px_rgba(0,0,0,0.65)]"
      >
        <div className="grid grid-cols-6 px-1 py-1.5">
          {MOBILE_BOTTOM_ITEMS.map(({ id, label, Icon }) => {
            const isActive =
              activeSection === id ||
              (id === 'engineering-focus' && activeSection === 'architects-desk');
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`flex flex-col items-center justify-center py-1 px-0.5 rounded transition-colors ${
                  isActive
                    ? 'text-[#D65A54]'
                    : 'text-[#C7BDA8]/80 hover:text-[#F1EBDD]'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="text-[10px] font-medium tracking-tight leading-none">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
