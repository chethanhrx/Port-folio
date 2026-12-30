import { useEffect, useRef, useState } from 'react';
import { FEATURED_GITHUB_PROJECTS, ProjectItem } from './data/projects';
import { animateNewspaperIntro } from './animations/newspaperIntro';
import { initSectionScrollReveals } from './animations/scrollAnimations';
import { NewspaperPaper } from './components/NewspaperPaper/NewspaperPaper';
import { NewspaperMasthead } from './components/NewspaperMasthead/NewspaperMasthead';
import {
  MobileBottomNav,
  MobileEditionDrawer,
  NAV_ITEMS,
  NavSectionId,
} from './components/NewspaperNavigation/NewspaperNavigation';
import { FrontPage } from './sections/FrontPage/FrontPage';
import { FeaturedProjects } from './sections/FeaturedProjects/FeaturedProjects';
import { AboutStory } from './sections/AboutStory/AboutStory';
import {
  EngineeringFocus,
  MobileFocusInterlude,
} from './sections/EngineeringFocus/EngineeringFocus';
import { ArchitectsDesk } from './sections/ArchitectsDesk/ArchitectsDesk';
import { ExperienceTimeline } from './sections/ExperienceTimeline/ExperienceTimeline';
import { Classifieds } from './sections/Classifieds/Classifieds';
import { ProjectArticle } from './components/ProjectArticle/ProjectArticle';
import { PaperFooter } from './components/PaperFooter/PaperFooter';

/**
 * Root composition for THE DEVELOPER TIMES — recreating the layered torn-paper
 * broadsheet resting on a warm-lit dark desk, with tailored desktop and Android flows.
 */
export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<NavSectionId>('front-page');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [inquiryTopic, setInquiryTopic] = useState<string>('');

  // Run GSAP front-page newspaper opening & scroll reveal choreography
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const introCtx = animateNewspaperIntro(el);
    const scrollCtx = initSectionScrollReveals(el);
    return () => {
      introCtx.revert();
      scrollCtx.revert();
    };
  }, []);

  // Track active broadsheet section and scroll-to-top visibility
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);

      let current: NavSectionId = 'front-page';
      for (const id of sectionIds) {
        const node = document.getElementById(id);
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigateToSection = (id: NavSectionId) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestProjectBrief = (projectTitle: string) => {
    setInquiryTopic(projectTitle);
    navigateToSection('classifieds');
  };

  return (
    <div
      ref={rootRef}
      className="paper-backdrop min-h-screen py-2 sm:py-3.5 lg:py-3 px-1.5 sm:px-3 lg:px-4 relative overflow-x-hidden"
    >
      {/* Subtle Paper Grain & Warm Sunlight Wash Across Full Desktop & Mobile Canvas */}
      <div className="paper-grain-overlay fixed inset-0 z-0 opacity-20" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 12% 8%, rgba(255, 248, 228, 0.45) 0%, transparent 42%)',
        }}
      />

      {/* Main Newspaper Broadsheet Stack — Edge-to-Edge Paper Weight on Desktop */}
      <main className="relative z-10 max-w-[1420px] mx-auto space-y-3.5 sm:space-y-4 lg:space-y-0">
        {/* SHEET 1: MASTHEAD + HERO FRONT PAGE (Desktop 3-col / Mobile Hero+Wanted) */}
        <NewspaperPaper
          dataIntro="broadsheet"
          tornTop
          tornBottom
          showCenterFold
          className="z-10 pb-2 lg:pb-6"
        >
          <NewspaperMasthead
            activeSection={activeSection}
            onNavigate={navigateToSection}
            mobileMenuOpen={mobileMenuOpen}
            onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
          />
          <FrontPage onNavigate={navigateToSection} />
        </NewspaperPaper>

        {/* Mobile dark-desk interlude matching ui/android-view.png between Hero & Projects */}
        <MobileFocusInterlude onNavigate={navigateToSection} />

        {/* SHEET 2: OVERLAPPING FEATURED PROJECTS + CREDENTIALS CLIPPING */}
        <NewspaperPaper
          variant="aged"
          tornTop
          tornBottom
          className="z-20 lg:-mt-6 shadow-[0_-6px_20px_rgba(48,37,24,0.16)]"
        >
          <FeaturedProjects
            onSelectProject={setSelectedProject}
            onViewAllScroll={() => setSelectedProject(FEATURED_GITHUB_PROJECTS[0])}
          />
        </NewspaperPaper>

        {/* SHEET 3: ABOUT STORY + ENGINEERING FOCUS + ARCHITECT'S DESK */}
        <NewspaperPaper
          tornTop
          tornBottom
          showCenterFold
          showHorizontalCrease
          folioLeft="PAGE 02 — BUILDER STORY, TECHNICAL DESK & SYSTEM ARCHITECTURE"
          folioRight="THE DEVELOPER TIMES"
          className="z-10 lg:mt-4"
        >
          <AboutStory />
          <EngineeringFocus />
          <ArchitectsDesk />
        </NewspaperPaper>

        {/* SHEET 4: MILESTONES + CLASSIFIEDS CONTACT + FOOTER */}
        <NewspaperPaper
          tornTop
          tornBottom
          showCenterFold
          folioLeft="PAGE 03 — CHRONICLES, MILESTONES & CLASSIFIEDS"
          folioRight="VOL. 001 • 2026"
          className="z-10 lg:mt-4"
        >
          <ExperienceTimeline />
          <Classifieds prefilledTopic={inquiryTopic} />
          <PaperFooter onNavigate={navigateToSection} onScrollTop={scrollToTop} />
        </NewspaperPaper>
      </main>

      {/* Responsive Tablet/Mobile Edition Drawer & Android Sticky Bottom Nav */}
      <MobileEditionDrawer
        open={mobileMenuOpen}
        activeSection={activeSection}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={navigateToSection}
      />
      <MobileBottomNav
        activeSection={activeSection}
        showScrollTop={showScrollTop}
        onNavigate={navigateToSection}
        onScrollTop={scrollToTop}
      />

      {/* Newspaper Project Article Modal */}
      <ProjectArticle
        project={selectedProject}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestBrief={handleRequestProjectBrief}
      />
    </div>
  );
}

export default App;
