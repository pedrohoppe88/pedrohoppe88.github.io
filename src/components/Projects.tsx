import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  FolderGit2,
  Layers,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import type { FeaturedProject, PortfolioContent } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  content: PortfolioContent['projects'];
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

export function Projects({ content }: ProjectsProps) {
  const primaryProjects = content.featured.filter((project) => project.featured);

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

        {/* Pinned Featured Projects */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 ${
            primaryProjects.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          }`}
        >
          {primaryProjects.map((project, index) => {
            const toneClass = BADGE_TONES[project.badgeTone ?? 'sky'];
            const tabletSpan =
              primaryProjects.length === 3 && index === 2 ? 'md:col-span-2 lg:col-span-1' : '';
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

                  <h3 className="mt-4 text-lg font-bold leading-snug text-zinc-50 transition-colors group-hover:text-sky-200">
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
      </div>
    </section>
  );
}
