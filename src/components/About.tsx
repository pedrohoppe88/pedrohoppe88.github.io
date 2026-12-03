import { Cpu, Gauge, GraduationCap, Server, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import type { PillarItem, PortfolioContent } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface AboutProps {
  content: PortfolioContent['about'];
}

const ACCENT_STYLES: Record<
  PillarItem['accent'],
  { iconWrap: string; tag: string; borderHover: string }
> = {
  emerald: {
    iconWrap: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    tag: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300',
    borderHover: 'hover:border-emerald-500/40',
  },
  sky: {
    iconWrap: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
    tag: 'border-sky-400/20 bg-sky-500/10 text-sky-300',
    borderHover: 'hover:border-sky-400/40',
  },
  indigo: {
    iconWrap: 'border-indigo-400/30 bg-indigo-500/10 text-indigo-300',
    tag: 'border-indigo-400/20 bg-indigo-500/10 text-indigo-300',
    borderHover: 'hover:border-indigo-400/40',
  },
};

function PillarIcon({ id }: { id: string }) {
  if (id === 'qa') return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
  if (id === 'performance') return <Gauge className="h-5 w-5" aria-hidden="true" />;
  return <Server className="h-5 w-5" aria-hidden="true" />;
}

export function About({ content }: AboutProps) {
  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="border-t border-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={content.eyebrow} title={content.title} titleId="about-heading" />

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base lg:col-span-7"
          >
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card flex min-w-0 flex-col justify-between rounded-2xl border border-sky-400/20 p-5 sm:p-6 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 font-mono text-xs font-medium text-sky-300">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>{content.jetHighlightTitle}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {content.jetHighlightText}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-xs text-zinc-400">
              <Cpu className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>HTML • CSS • JS • Hardware • Robótica / IoT</span>
            </div>
          </motion.aside>
        </div>

        {/* 3 Pillars Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {content.pillars.map((pillar, index) => {
            const styles = ACCENT_STYLES[pillar.accent];
            const tabletSpan = index === 2 ? 'md:col-span-2 lg:col-span-1' : '';
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`glass-card group flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 p-5 transition-all duration-300 sm:p-6 ${styles.borderHover} ${tabletSpan}`}
              >
                <div>
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${styles.iconWrap}`}
                  >
                    <PillarIcon id={pillar.id} />
                  </div>

                  <p className="mt-4 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    {pillar.subtitle}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-zinc-50">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{pillar.description}</p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item}
                      className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${styles.tag}`}
                    >
                      {item}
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
