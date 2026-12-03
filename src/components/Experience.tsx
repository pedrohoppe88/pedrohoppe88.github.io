import { useState } from 'react';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PortfolioContent } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface ExperienceProps {
  content: PortfolioContent['experience'];
}

export function Experience({ content }: ExperienceProps) {
  const [selectedId, setSelectedId] = useState<string>(content.items[0]?.id ?? 'jet');
  const activeExperience =
    content.items.find((item) => item.id === selectedId) ?? content.items[0];

  return (
    <section
      id="experiencia"
      aria-labelledby="experience-heading"
      className="border-t border-white/10 bg-white/[0.01] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          subtitle={content.subtitle}
          titleId="experience-heading"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Interactive Timeline Selector (Left) */}
          <div
            role="tablist"
            aria-label={content.title}
            className="relative space-y-3 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="absolute top-5 bottom-5 left-[1.15rem] hidden w-px bg-white/10 sm:block"
            />

            {content.items.map((item, idx) => {
              const isSelected = item.id === activeExperience.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`exp-panel-${item.id}`}
                  id={`exp-tab-${item.id}`}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  onClick={() => setSelectedId(item.id)}
                  className={`relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-sky-400/45 bg-sky-500/[0.08] shadow-lg shadow-sky-950/30'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-1 hidden h-3 w-3 shrink-0 rounded-full border-2 transition-colors sm:block ${
                      isSelected
                        ? 'border-sky-300 bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]'
                        : 'border-zinc-600 bg-zinc-900'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[11px] font-medium text-sky-400">
                      {item.period}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-zinc-100 sm:text-base">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-zinc-400">{item.company}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Experience Detail Panel (Right) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeExperience.id}
                role="tabpanel"
                id={`exp-panel-${activeExperience.id}`}
                aria-labelledby={`exp-tab-${activeExperience.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="glass-card flex h-full flex-col justify-between rounded-2xl border border-white/10 p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-300">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeExperience.domain}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                      <Calendar className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      {activeExperience.period}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-zinc-50 sm:text-2xl">
                    {activeExperience.role}
                  </h3>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-400">
                    <span className="font-semibold text-sky-300">{activeExperience.company}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeExperience.location}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {activeExperience.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    {activeExperience.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm text-zinc-300">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {activeExperience.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
