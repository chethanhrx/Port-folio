import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Layers,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Github,
  ExternalLink,
  Star,
  GitFork,
} from 'lucide-react';
import { ALL_PUBLIC_PROJECTS, ProjectItem } from '../../data/projects';

interface ProjectArticleProps {
  project: ProjectItem | null;
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
  onRequestBrief: (projectTitle: string) => void;
}

/**
 * Typographic newspaper article modal opened when a user selects any public GitHub project.
 * Displays repository telemetry, full editorial overview, system architecture, security posture,
 * verified repository/live links, and Prev/Next issue navigation without image clutter.
 */
export function ProjectArticle({
  project,
  onSelectProject,
  onClose,
  onRequestBrief,
}: ProjectArticleProps) {
  const currentIndex = project
    ? ALL_PUBLIC_PROJECTS.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIndex >= 0
      ? ALL_PUBLIC_PROJECTS[
          (currentIndex - 1 + ALL_PUBLIC_PROJECTS.length) % ALL_PUBLIC_PROJECTS.length
        ]
      : null;
  const nextProject =
    currentIndex >= 0
      ? ALL_PUBLIC_PROJECTS[(currentIndex + 1) % ALL_PUBLIC_PROJECTS.length]
      : null;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevProject) onSelectProject(prevProject);
      if (e.key === 'ArrowRight' && nextProject) onSelectProject(nextProject);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, prevProject, nextProject, onSelectProject, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-article-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#100e0b]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={onClose}
        >
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="paper-sheet relative w-full max-w-4xl max-h-[90vh] overflow-y-auto editorial-scroll border-2 border-[#201F1B] shadow-2xl my-auto"
          >
            <div className="paper-grain-overlay" aria-hidden="true" />

            <div className="relative z-[2] p-5 sm:p-8 lg:p-10">
              {/* Top Publication Bar */}
              <div className="flex items-start justify-between gap-4 pb-3 border-b-2 border-[#201F1B]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="bg-[#762F2C] text-[#F1EBDD] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em]">
                      {project.number}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#434039]">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-editorial-mono font-semibold text-[#201F1B]">
                      <Star className="w-3.5 h-3.5 text-[#762F2C] fill-[#762F2C]" />
                      {project.stars}
                      {project.forks > 0 && (
                        <>
                          <span className="mx-1 text-[#434039]">•</span>
                          <GitFork className="w-3.5 h-3.5 text-[#434039]" />
                          {project.forks}
                        </>
                      )}
                    </span>
                  </div>
                  <h2
                    id="article-modal-title"
                    className="mt-2 font-display-serif font-black text-2xl sm:text-4xl text-[#201F1B] leading-tight"
                  >
                    {project.title} — {project.headline}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project article"
                  className="p-2 border border-[#201F1B] bg-[#EDE4D2] text-[#201F1B] hover:bg-[#762F2C] hover:text-[#F1EBDD] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Typographic Spec Sheet + Editorial Lead Story (No Image Clutter) */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5 space-y-4">
                  <div className="p-4 bg-[#EAE1CE]/90 border-2 border-[#201F1B] shadow-sm">
                    <div className="flex items-center justify-between pb-2 border-b border-[#201F1B]/30">
                      <span className="editorial-kicker text-[#762F2C]">Repository Dossier</span>
                      <span className="px-2 py-0.5 text-[10px] font-editorial-mono font-bold bg-[#201F1B] text-[#F1EBDD]">
                        {project.language}
                      </span>
                    </div>

                    <div className="mt-3 space-y-2 text-[12.5px] text-[#201F1B]">
                      <div className="flex justify-between">
                        <span className="text-[#434039]">Status</span>
                        <span className="font-semibold">{project.statusLabel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#434039]">GitHub Stars</span>
                        <span className="font-editorial-mono font-semibold">{project.stars}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#434039]">Forks</span>
                        <span className="font-editorial-mono font-semibold">{project.forks}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#201F1B]/25 flex flex-col gap-2">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#201F1B] hover:bg-[#762F2C] text-[#F1EBDD] px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        View Source on GitHub
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 border border-[#762F2C] bg-[#F1EBDD] hover:bg-[#762F2C] text-[#762F2C] hover:text-[#F1EBDD] px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Open Live Deployment
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="p-3.5 bg-[#EAE1CE]/75 border border-[#201F1B]/30">
                    <span className="editorial-kicker text-[#762F2C] block mb-2">
                      Technical Direction
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[11px] font-medium bg-[#F1EBDD] border border-[#201F1B]/30 text-[#201F1B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Multi-paragraph Editorial Column */}
                <div className="md:col-span-7 space-y-4">
                  <p className="font-editorial-serif italic text-lg sm:text-xl leading-snug text-[#201F1B] border-l-2 border-[#762F2C] pl-3.5">
                    {project.summary}
                  </p>

                  <p className="dropcap-editorial text-[14.5px] leading-[1.7] text-[#201F1B]/90">
                    {project.editorialLead}
                  </p>

                  <div>
                    <h3 className="editorial-kicker text-[#201F1B] mb-2">Key Capabilities &amp; Scope</h3>
                    <ul className="space-y-2">
                      {project.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-[#434039]">
                          <CheckCircle2 className="w-4 h-4 text-[#762F2C] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Architecture & Security Breakdown */}
              <div className="mt-6 pt-5 border-t border-[#201F1B]/35 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#EAE1CE]/70 border border-[#201F1B]/30">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#201F1B] mb-1.5">
                    <Layers className="w-4 h-4 text-[#762F2C]" />
                    System Architecture
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#434039]">{project.architectureNotes}</p>
                </div>

                <div className="p-4 bg-[#EAE1CE]/70 border border-[#201F1B]/30">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#201F1B] mb-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#762F2C]" />
                    Security Posture
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#434039]">{project.securityNotes}</p>
                </div>
              </div>

              {/* Issue Switcher & Action Bar */}
              <div className="mt-6 pt-4 border-t-2 border-[#201F1B] flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onRequestBrief(project.title);
                    }}
                    className="inline-flex items-center gap-2 bg-[#762F2C] hover:bg-[#5B2220] text-[#F1EBDD] px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Discuss This Build
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border border-[#201F1B] text-xs font-semibold uppercase tracking-wider text-[#201F1B] hover:bg-[#DED4C1] transition-colors cursor-pointer"
                  >
                    Close Article
                  </button>
                </div>

                {prevProject && nextProject && (
                  <div className="pt-3 border-t border-[#201F1B]/20 flex items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectProject(prevProject)}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#201F1B] hover:text-[#762F2C] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Prev: {prevProject.title}
                    </button>
                    <span className="font-editorial-mono text-[10.5px] text-[#656055]">
                      PROJECT {currentIndex + 1} OF {ALL_PUBLIC_PROJECTS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(nextProject)}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#201F1B] hover:text-[#762F2C] transition-colors cursor-pointer"
                    >
                      Next: {nextProject.title}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
