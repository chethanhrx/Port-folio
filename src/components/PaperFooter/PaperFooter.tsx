import { ArrowUp, Github, Globe, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { NAV_ITEMS, NavSectionId } from '../NewspaperNavigation/NewspaperNavigation';

interface PaperFooterProps {
  onNavigate: (id: NavSectionId) => void;
  onScrollTop: () => void;
}

/**
 * Broadsheet colophon & footer resting at the bottom edge of the final paper sheet.
 */
export function PaperFooter({ onNavigate, onScrollTop }: PaperFooterProps) {
  return (
    <footer className="px-4 sm:px-7 lg:px-9 py-6 border-t-2 border-[#201F1B] bg-[#E8DFCB]/65">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <div className="font-masthead text-2xl text-[#201F1B]">{PROFILE.publicationName}</div>
          <p className="text-[11px] font-editorial-mono uppercase tracking-wider text-[#434039] mt-0.5">
            © 2026 {PROFILE.name} •{' '}
            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#762F2C] underline decoration-[#762F2C]/40"
            >
              {PROFILE.companyDomain}
            </a>{' '}
            • {PROFILE.phoneDisplay}
          </p>
        </div>

        <nav aria-label="Footer sections" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="text-xs font-semibold text-[#201F1B] hover:text-[#762F2C] transition-colors cursor-pointer"
            >
              {item.desktopLabel}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="PactViz"
            className="p-2 border border-[#201F1B]/35 bg-[#F1EBDD] text-[#201F1B] hover:bg-[#762F2C] hover:text-[#F1EBDD] transition-colors"
          >
            <Globe className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 border border-[#201F1B]/35 bg-[#F1EBDD] text-[#201F1B] hover:bg-[#762F2C] hover:text-[#F1EBDD] transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 border border-[#201F1B]/35 bg-[#F1EBDD] text-[#201F1B] hover:bg-[#762F2C] hover:text-[#F1EBDD] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.phoneHref}
            aria-label="Call Chethan"
            className="p-2 border border-[#201F1B]/35 bg-[#F1EBDD] text-[#201F1B] hover:bg-[#762F2C] hover:text-[#F1EBDD] transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="p-2 border border-[#201F1B]/35 bg-[#F1EBDD] text-[#201F1B] hover:bg-[#762F2C] hover:text-[#F1EBDD] transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onScrollTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 px-3 py-2 border border-[#201F1B] bg-[#201F1B] text-[#F1EBDD] hover:bg-[#762F2C] hover:border-[#762F2C] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
