import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  FolderGit2,
  GitFork,
  Layers,
  Loader2,
  RefreshCw,
  ShieldAlert,
  Star,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  PROFILE_LINKS,
  type FeaturedProject,
  type Language,
  type PortfolioContent,
} from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  lang: Language;
  content: PortfolioContent['projects'];
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  updated_at: string;
}

const BADGE_TONES: Record<NonNullable<FeaturedProject['badgeTone']>, string> = {
  emerald: 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300',
  sky: 'border-sky-400/35 bg-sky-500/12 text-sky-300',
  indigo: 'border-indigo-400/35 bg-indigo-500/12 text-indigo-300',
};

function ProjectBadgeIcon({ id }: { id: string }) {
  if (id === 'perf-lab') return <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  if (id === 'nexa') return <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  if (id === 'payment-idempotency') {
    return <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
  return <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
}

export function Projects({ lang, content }: ProjectsProps) {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loadingRepos, setLoadingRepos] = useState<boolean>(true);
  const [repoError, setRepoError] = useState<boolean>(false);
  const [showAllRepos, setShowAllRepos] = useState<boolean>(false);
  const [reloadCount, setReloadCount] = useState<number>(0);

  const pinnedSlugs = useMemo(() => {
    const slugs = new Set(
      content.featured
        .map((project) => project.repoSlug?.toLowerCase())
        .filter((slug): slug is string => Boolean(slug))
    );
    slugs.add(PROFILE_LINKS.githubUsername.toLowerCase());
    return slugs;
  }, [content.featured]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const loadRepositories = async () => {
      try {
        const response = await fetch(PROFILE_LINKS.githubReposApi, {
          headers: {
            Accept: 'application/vnd.github+json',
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`GitHub API HTTP ${response.status}`);
        }

        const data = (await response.json()) as GitHubRepo[];
        if (!active) return;

        setRepos(data.filter((repo) => !pinnedSlugs.has(repo.name.toLowerCase())));
        setRepoError(false);
        setLoadingRepos(false);
      } catch (error) {
        if (!active || (error instanceof DOMException && error.name === 'AbortError')) {
          return;
        }
        setRepoError(true);
        setLoadingRepos(false);
      }
    };

    void loadRepositories();

    return () => {
      active = false;
      controller.abort();
    };
  }, [pinnedSlugs, reloadCount]);

  const handleReloadRepos = () => {
    setLoadingRepos(true);
    setRepoError(false);
    setReloadCount((prev) => prev + 1);
  };

  const primaryProjects = content.featured.filter((project) => project.featured);
  const secondaryProjects = content.featured.filter((project) => !project.featured);
  const visibleRepos = showAllRepos ? repos : repos.slice(0, 6);

  const formatDate = (isoDate: string) =>
    new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(isoDate));

  return (
    <section
      id="projetos"
      aria-labelledby="projects-heading"
      className="border-t border-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          subtitle={content.subtitle}
          titleId="projects-heading"
        />

        {/* Pinned Top 3 Featured Projects */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {primaryProjects.map((project, index) => {
            const toneClass = BADGE_TONES[project.badgeTone ?? 'sky'];
            const tabletSpan = index === 2 ? 'md:col-span-2 lg:col-span-1' : '';
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`glass-card group flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/35 hover:shadow-2xl hover:shadow-sky-950/30 sm:p-6 ${tabletSpan}`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-300">
                      <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${content.viewRepoLabel}: ${project.title}`}
                      className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                    >
                      <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{content.viewRepoLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  {project.badge ? (
                    <div
                      className={`mt-4 inline-flex max-w-full items-start gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold leading-snug ${toneClass}`}
                    >
                      <ProjectBadgeIcon id={project.id} />
                      <span>{project.badge}</span>
                    </div>
                  ) : null}

                  <h3 className="mt-4 text-lg font-bold leading-snug text-zinc-50 group-hover:text-sky-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-zinc-400">{project.subtitle}</p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">{project.description}</p>

                  <div className="mt-4 rounded-xl border border-white/5 bg-black/30 p-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                      {content.problemLabel}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{project.problem}</p>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Secondary Card: RoleApp / PulseSM */}
        {secondaryProjects.map((project) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-card mt-6 flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-white/10 p-5 transition-colors hover:border-sky-400/30 sm:p-6 lg:flex-row lg:items-center"
          >
            <div className="min-w-0 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md border border-zinc-700 bg-zinc-800/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-300">
                  {content.secondaryLabel}
                </span>
                {project.badge ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                    {project.badge}
                  </span>
                ) : null}
              </div>

              <h3 className="mt-3 text-lg font-bold text-zinc-50 sm:text-xl">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.description}</p>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-zinc-200 transition-colors hover:border-sky-400/50 hover:text-sky-300 sm:w-auto"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{content.viewProfileLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.article>
        ))}

        {/* Live GitHub Public Repositories Explorer */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:mt-12 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <h3 className="flex items-center gap-2 text-base font-bold text-zinc-100 sm:text-lg">
                <Code2 className="h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{content.githubExplorer.title}</span>
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {content.githubExplorer.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {repos.length > 6 ? (
                <button
                  type="button"
                  onClick={() => setShowAllRepos((prev) => !prev)}
                  className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-sky-400/50 hover:text-sky-300 sm:flex-initial"
                >
                  <span>
                    {showAllRepos
                      ? content.githubExplorer.hideButton
                      : `${content.githubExplorer.loadButton} (${repos.length})`}
                  </span>
                  {showAllRepos ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              ) : null}

              <button
                type="button"
                onClick={handleReloadRepos}
                aria-label={content.githubExplorer.retryLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-sky-400/40 hover:text-sky-300"
              >
                <RefreshCw
                  className={`h-4 w-4 ${loadingRepos ? 'animate-spin text-sky-400' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {loadingRepos ? (
            <div className="mt-6 flex items-center gap-2.5 font-mono text-xs text-zinc-400">
              <Loader2 className="h-4 w-4 animate-spin text-sky-400" aria-hidden="true" />
              <span>{content.githubExplorer.loadingLabel}</span>
            </div>
          ) : repoError ? (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
              <span>{content.githubExplorer.errorLabel}</span>
              <button
                type="button"
                onClick={handleReloadRepos}
                className="rounded-md border border-amber-400/40 px-2.5 py-1 font-mono font-medium hover:bg-amber-400/15"
              >
                {content.githubExplorer.retryLabel}
              </button>
            </div>
          ) : visibleRepos.length === 0 ? (
            <p className="mt-6 text-xs text-zinc-400">{content.githubExplorer.emptyLabel}</p>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#0A0A0F]/80 p-4 transition-all hover:border-sky-400/40 hover:bg-white/[0.04]"
                >
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="min-w-0 truncate font-mono text-xs font-semibold text-zinc-100 group-hover:text-sky-300">
                        {repo.name}
                      </h4>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      {repo.description || content.githubExplorer.noDescription}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-3 font-mono text-[11px] text-zinc-500">
                    <div className="flex items-center gap-2">
                      {repo.language ? (
                        <span className="rounded bg-white/[0.05] px-2 py-0.5 text-sky-300">
                          {repo.language}
                        </span>
                      ) : null}
                      {repo.fork ? (
                        <span className="inline-flex items-center gap-1 text-zinc-400">
                          <GitFork className="h-3 w-3" aria-hidden="true" />
                          {content.githubExplorer.forkBadge}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-2.5">
                      {repo.stargazers_count > 0 ? (
                        <span className="inline-flex items-center gap-1 text-amber-300">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                      ) : null}
                      <span>
                        {content.githubExplorer.updatedLabel} {formatDate(repo.updated_at)}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
