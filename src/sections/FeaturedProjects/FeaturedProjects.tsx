import {
  ArrowRight,
  CheckSquare,
  Award,
  Github,
  Star,
  GitFork,
  Activity,
  ExternalLink,
} from 'lucide-react';
import {
  ADDITIONAL_GITHUB_PROJECTS,
  FEATURED_GITHUB_PROJECTS,
  ProjectItem,
} from '../../data/projects';
import { PROFILE } from '../../data/profile';
import { GITHUB_STATS } from '../../data/github';

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  onViewAllScroll?: () => void;
}

function heatCellClass(level: string): string {
  switch (level) {
    case '1':
      return 'bg-[#C7B293]';
    case '2':
      return 'bg-[#A66E5E]';
    case '3':
      return 'bg-[#8D413B]';
    case '4':
      return 'bg-[#762F2C]';
    default:
      return 'bg-[#DED4C1]/85';
  }
}

/**
 * Overlapping torn-paper Featured Projects broadsheet:
 * - Upper Fold: 5 Top Public GitHub Flagship Projects in crisp typographic editorial columns
 *   (no unnecessary project images) + tilted Verified Credentials clipping.
 * - Lower Dispatch: Verified GitHub Telemetry (45 Repos, 1,264 Contributions, 108 Earned Stars,
 *   11 Forks/Followers), 52-Week Ink Contribution Heatmap, and 4 additional public repositories.
 */
export function FeaturedProjects({ onSelectProject, onViewAllScroll }: FeaturedProjectsProps) {
  const weeks: string[][] = [];
  for (let i = 0; i < GITHUB_STATS.heatmapLevels.length; i += 7) {
    weeks.push(GITHUB_STATS.heatmapLevels.slice(i, i + 7).split(''));
  }

  return (
    <section
      id="featured-projects"
      aria-label="Featured public projects and GitHub telemetry"
      data-intro="projects-sheet"
      className="px-4 sm:px-7 lg:px-8 py-4 sm:py-6"
    >
      {/* ================= DESKTOP 3-ZONE PROJECTS & CREDENTIALS BROADSHEET ================= */}
      <div className="hidden lg:grid grid-cols-12 gap-5 items-stretch">
        {/* LEFT COLUMN (Cols 1-3): Editorial Intro */}
        <div className="col-span-3 flex flex-col justify-between pr-2">
          <div>
            <span className="inline-block bg-[#762F2C] text-[#F1EBDD] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5">
              FEATURED PROJECTS
            </span>
            <h2 className="font-display-serif font-black text-[2rem] xl:text-[2.25rem] leading-[0.98] text-[#201F1B] uppercase">
              THE WORK SPEAKS FOR ITSELF.
            </h2>
            <p className="mt-3 text-[12.5px] leading-[1.55] text-[#434039]">
              Top shipped public builds from GitHub—covering encrypted collaboration, database versioning, security-first frameworks, and AI workflows.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(FEATURED_GITHUB_PROJECTS[0])}
            className="mt-4 self-start inline-flex items-center gap-2 bg-[#201F1B] hover:bg-[#762F2C] text-[#F1EBDD] px-4 py-2 text-[12px] font-semibold tracking-wide transition-colors cursor-pointer"
          >
            Read Lead Feature
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* CENTER (Cols 4-10): 5-Column Ruled Typographic Newspaper Project Grid (No Images) */}
        <div className="col-span-7 border-2 border-[#201F1B]/85 bg-[#ECE3D0]/65 grid grid-cols-5 divide-x divide-[#201F1B]/45">
          {FEATURED_GITHUB_PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group flex flex-col justify-between text-left p-3 hover:bg-[#F7F2E6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F2C]"
            >
              <div>
                <div className="flex items-center justify-between gap-1 pb-1.5 border-b border-[#201F1B]/25">
                  <span className="font-editorial-mono text-[9.5px] font-bold uppercase tracking-wider text-[#762F2C]">
                    {project.language}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-editorial-mono font-semibold text-[#201F1B]">
                    <Star className="w-3 h-3 text-[#762F2C] fill-[#762F2C]" />
                    {project.stars}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display-serif font-black text-[15.5px] leading-tight text-[#201F1B] group-hover:text-[#762F2C] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-wide text-[#656055]">
                  {project.shortSubtitle}
                </p>

                <div className="w-7 h-[2px] bg-[#762F2C]/75 my-2" />

                <p className="text-[11px] leading-[1.45] text-[#434039] line-clamp-4">
                  {project.summary}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#201F1B]/25 flex items-center justify-between gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#201F1B] group-hover:text-[#762F2C]">
                  {project.liveUrl ? 'Live • Read' : 'Read Brief'}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#201F1B] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>

        {/* RIGHT CLIPPING (Cols 11-12): Tilted Credentials / Verified Highlights Sheet */}
        <aside
          aria-label="Verified credentials and milestones"
          className="col-span-2 paper-sheet-aged clipping-ragged border border-[#B5A992] p-3 flex flex-col justify-between rotate-[0.65deg] shadow-lg"
        >
          <div>
            <div className="bg-[#762F2C] text-[#F1EBDD] text-center py-1 px-1.5 text-[10px] font-bold uppercase tracking-[0.14em]">
              CREDENTIALS
            </div>

            <div className="my-2 flex justify-center">
              <div className="w-10 h-10 rounded-full border border-[#201F1B]/35 bg-[#F1EBDD]/70 flex items-center justify-center">
                <Award className="w-5 h-5 text-[#762F2C]" aria-hidden="true" />
              </div>
            </div>

            <ul className="space-y-1.5 border-t border-[#201F1B]/25 pt-2">
              {PROFILE.verifiedHighlights.map((item) => (
                <li key={item} className="flex items-start gap-1.5 text-[10px] leading-snug font-semibold text-[#201F1B]">
                  <CheckSquare className="w-3 h-3 text-[#762F2C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-2.5 pt-2 border-t border-[#201F1B]/25 font-editorial-serif italic font-bold text-center text-[12.5px] leading-tight text-[#201F1B]">
            {PROFILE.signOffNote}
          </p>
        </aside>
      </div>

      {/* ================= ANDROID / MOBILE HORIZONTAL SCROLLABLE PROJECTS (NO IMAGES) ================= */}
      <div className="lg:hidden">
        <div className="flex items-end justify-between gap-2 pb-2 border-b-2 border-[#201F1B]">
          <div>
            <span className="editorial-kicker text-[#762F2C] block mb-0.5">Public Builds</span>
            <h2 className="font-display-serif font-black text-2xl sm:text-3xl text-[#201F1B] uppercase leading-none">
              FEATURED PROJECTS
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onViewAllScroll ? onViewAllScroll() : onSelectProject(FEATURED_GITHUB_PROJECTS[0])
            }
            className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#762F2C] shrink-0 cursor-pointer"
          >
            Read All
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 editorial-scroll">
          {FEATURED_GITHUB_PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="snap-start shrink-0 w-[74%] sm:w-[46%] border border-[#201F1B]/55 bg-[#F1EBDD] p-3.5 text-left flex flex-col justify-between shadow-sm active:scale-[0.99] transition-transform cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#201F1B]/25">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#762F2C]">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-editorial-mono font-semibold text-[#201F1B]">
                    <Star className="w-3 h-3 text-[#762F2C] fill-[#762F2C]" />
                    {project.stars}
                  </span>
                </div>
                <h3 className="mt-2 font-display-serif font-black text-lg text-[#201F1B] leading-tight">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[11px] font-semibold text-[#656055]">
                  {project.shortSubtitle}
                </p>
                <p className="mt-2 text-[12px] leading-snug text-[#434039] line-clamp-3">
                  {project.summary}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#201F1B]/25 flex items-center justify-between text-[11px] font-semibold">
                <span className="px-2 py-0.5 text-[10px] font-editorial-mono bg-[#EAE1CE] border border-[#201F1B]/25 text-[#201F1B]">
                  {project.language}
                </span>
                <span className="inline-flex items-center gap-1 text-[#762F2C]">
                  Read Brief
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <p className="text-[10.5px] font-editorial-mono text-[#656055] text-right">
          Swipe &amp; tap any project card to read the full engineering article →
        </p>
      </div>

      {/* ================= VERIFIED GITHUB TELEMETRY & MORE PUBLIC REPOSITORIES ================= */}
      <div id="github-open-source" className="mt-7 pt-6 border-t-2 border-[#201F1B]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[#201F1B]/35">
          <div>
            <span className="inline-block bg-[#201F1B] text-[#F1EBDD] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] mb-2">
              GITHUB TELEMETRY &amp; MORE PUBLIC BUILDS • @{GITHUB_STATS.username.toUpperCase()}
            </span>
            <h3 className="font-display-serif font-black text-2xl sm:text-3xl text-[#201F1B] leading-tight">
              VERIFIED CONTRIBUTION LEDGER &amp; NOTABLE REPOSITORIES.
            </h3>
          </div>

          <a
            href={GITHUB_STATS.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start lg:self-auto inline-flex items-center gap-2 border border-[#201F1B] bg-[#F1EBDD] hover:bg-[#762F2C] hover:text-[#F1EBDD] hover:border-[#762F2C] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#201F1B] transition-colors shrink-0"
          >
            <Github className="w-4 h-4" />
            View @{GITHUB_STATS.username}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Verified GitHub Stats Bar + Real 52-Week Contribution Heatmap */}
        <div className="mt-4 grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
          <div className="xl:col-span-5 grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-2 gap-2.5">
            <div className="p-3 bg-[#F1EBDD] border border-[#201F1B]/45">
              <div className="flex items-center justify-between text-[10px] font-editorial-mono uppercase tracking-wider text-[#434039]">
                <span>Contributions</span>
                <Activity className="w-3.5 h-3.5 text-[#762F2C]" aria-hidden="true" />
              </div>
              <div className="mt-1 font-display-serif font-black text-2xl sm:text-[1.7rem] text-[#201F1B] leading-none">
                {GITHUB_STATS.contributionsLastYear.toLocaleString()}
              </div>
              <div className="mt-1 text-[10.5px] text-[#434039]">Past 12 months</div>
            </div>

            <div className="p-3 bg-[#F1EBDD] border border-[#201F1B]/45">
              <div className="flex items-center justify-between text-[10px] font-editorial-mono uppercase tracking-wider text-[#434039]">
                <span>Public Repos</span>
                <Github className="w-3.5 h-3.5 text-[#762F2C]" aria-hidden="true" />
              </div>
              <div className="mt-1 font-display-serif font-black text-2xl sm:text-[1.7rem] text-[#201F1B] leading-none">
                {GITHUB_STATS.publicRepos}
              </div>
              <div className="mt-1 text-[10.5px] text-[#434039]">Public repositories</div>
            </div>

            <div className="p-3 bg-[#F1EBDD] border border-[#201F1B]/45">
              <div className="flex items-center justify-between text-[10px] font-editorial-mono uppercase tracking-wider text-[#434039]">
                <span>Earned Stars</span>
                <Star className="w-3.5 h-3.5 text-[#762F2C]" aria-hidden="true" />
              </div>
              <div className="mt-1 font-display-serif font-black text-2xl sm:text-[1.7rem] text-[#201F1B] leading-none">
                {GITHUB_STATS.earnedStars}
              </div>
              <div className="mt-1 text-[10.5px] text-[#434039]">Across public repos</div>
            </div>

            <div className="p-3 bg-[#F1EBDD] border border-[#201F1B]/45">
              <div className="flex items-center justify-between text-[10px] font-editorial-mono uppercase tracking-wider text-[#434039]">
                <span>Forks &amp; Peers</span>
                <GitFork className="w-3.5 h-3.5 text-[#762F2C]" aria-hidden="true" />
              </div>
              <div className="mt-1 font-display-serif font-black text-2xl sm:text-[1.7rem] text-[#201F1B] leading-none">
                {GITHUB_STATS.totalForks}{' '}
                <span className="text-sm font-semibold text-[#434039]">
                  / {GITHUB_STATS.followers} followers
                </span>
              </div>
              <div className="mt-1 text-[10.5px] text-[#434039]">Verified snapshot</div>
            </div>
          </div>

          {/* 52-Week Ink Contribution Activity Graph */}
          <div className="xl:col-span-7 p-3.5 bg-[#F1EBDD] border border-[#201F1B]/45 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#201F1B]/20">
              <span className="text-[10.5px] font-editorial-mono font-semibold uppercase tracking-wider text-[#201F1B]">
                Contribution Activity Ledger • {GITHUB_STATS.contributionsLastYear.toLocaleString()}{' '}
                Contributions
              </span>
              <div className="flex items-center gap-1 text-[9.5px] font-editorial-mono text-[#434039]">
                <span>Less</span>
                {['0', '1', '2', '3', '4'].map((lvl) => (
                  <span
                    key={lvl}
                    className={`w-2.5 h-2.5 border border-[#201F1B]/20 ${heatCellClass(lvl)}`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>

            <div
              className="mt-2.5 overflow-x-auto editorial-scroll pb-1"
              aria-label="52-week GitHub contribution intensity chart"
            >
              <div className="inline-flex gap-[3px]">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((lvl, dIdx) => (
                      <span
                        key={`${wIdx}-${dIdx}`}
                        className={`w-[9px] h-[9px] sm:w-[10px] sm:h-[10px] border border-[#201F1B]/10 ${heatCellClass(
                          lvl
                        )}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-1.5 flex items-center justify-between text-[10px] font-editorial-mono text-[#656055]">
              <span>Dec 2025</span>
              <span>
                Synced from github.com/{GITHUB_STATS.username} ({GITHUB_STATS.snapshotDate})
              </span>
              <span>Dec 2026</span>
            </div>
          </div>
        </div>

        {/* Remaining 4 High-Signal Public GitHub Projects (Typographic, No Images) */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ADDITIONAL_GITHUB_PROJECTS.map((repo) => (
            <article
              key={repo.id}
              className="p-4 bg-[#F1EBDD] border border-[#201F1B]/45 hover:border-[#762F2C] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#201F1B]/20">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#762F2C]">
                      {repo.category}
                    </span>
                    <h4 className="font-display-serif font-black text-lg text-[#201F1B] leading-tight mt-0.5">
                      {repo.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-editorial-mono font-semibold text-[#201F1B] shrink-0">
                    <span className="inline-flex items-center gap-0.5" title={`${repo.stars} stars`}>
                      <Star className="w-3.5 h-3.5 text-[#762F2C] fill-[#762F2C]" />
                      {repo.stars}
                    </span>
                    {repo.forks > 0 && (
                      <span className="inline-flex items-center gap-0.5 text-[#434039]" title={`${repo.forks} forks`}>
                        <GitFork className="w-3.5 h-3.5" />
                        {repo.forks}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-2.5 text-[12px] leading-relaxed text-[#434039]">{repo.summary}</p>
              </div>

              <div className="mt-3.5 pt-2.5 border-t border-[#201F1B]/20 flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 text-[10px] font-editorial-mono font-semibold bg-[#EAE1CE] border border-[#201F1B]/25 text-[#201F1B]">
                  {repo.language}
                </span>

                <div className="flex items-center gap-2">
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#762F2C] hover:underline"
                    >
                      Live
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(repo)}
                    className="inline-flex items-center gap-1 bg-[#201F1B] hover:bg-[#762F2C] text-[#F1EBDD] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Read
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
