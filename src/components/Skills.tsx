import { Award, BookOpen, Database, FlaskConical, GraduationCap, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import type { EducationItem, PortfolioContent, StackCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface SkillsProps {
  content: PortfolioContent['skills'];
}

const CATEGORY_STYLES: Record<
  StackCategory['accent'],
  { iconBg: string; badge: string; borderHover: string }
> = {
  emerald: {
    iconBg: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    badge: 'border-emerald-500/20 bg-emerald-500/[0.07] text-emerald-200',
    borderHover: 'hover:border-emerald-500/35',
  },
  sky: {
    iconBg: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
    badge: 'border-sky-400/20 bg-sky-500/[0.07] text-sky-200',
    borderHover: 'hover:border-sky-400/35',
  },
  indigo: {
    iconBg: 'border-indigo-400/30 bg-indigo-500/10 text-indigo-300',
    badge: 'border-indigo-400/20 bg-indigo-500/[0.07] text-indigo-200',
    borderHover: 'hover:border-indigo-400/35',
  },
};

function CategoryIcon({ id }: { id: string }) {
  if (id === 'qa-perf') return <FlaskConical className="h-5 w-5" aria-hidden="true" />;
  if (id === 'backend-data') return <Database className="h-5 w-5" aria-hidden="true" />;
  return <Terminal className="h-5 w-5" aria-hidden="true" />;
}

function EducationIcon({ kind }: { kind: EducationItem['kind'] }) {
  if (kind === 'degree') return <GraduationCap className="h-4 w-4 text-sky-300" aria-hidden="true" />;
  if (kind === 'technical') return <BookOpen className="h-4 w-4 text-indigo-300" aria-hidden="true" />;
  return <Award className="h-4 w-4 text-emerald-300" aria-hidden="true" />;
}

export function Skills({ content }: SkillsProps) {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-t border-white/10 bg-white/[0.01] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          subtitle={content.subtitle}
          titleId="stack-heading"
        />

        {/* Categorized Tech Stack Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {content.categories.map((category, index) => {
            const styles = CATEGORY_STYLES[category.accent];
            const tabletSpan = index === 2 ? 'md:col-span-2 lg:col-span-1' : '';
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`glass-card min-w-0 rounded-2xl border border-white/10 p-5 transition-colors sm:p-6 ${styles.borderHover} ${tabletSpan}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${styles.iconBg}`}
                  >
                    <CategoryIcon id={category.id} />
                  </span>
                  <h3 className="text-lg font-bold text-zinc-50">{category.title}</h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-medium ${styles.badge}`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Education & Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-14"
        >
          <div className="mb-6">
            <h3 className="text-xl font-bold text-zinc-100 sm:text-2xl">
              {content.educationTitle}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">{content.educationSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {content.education.map((item) => (
              <article
                key={item.id}
                className="glass-card flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 p-5 transition-colors hover:border-white/20"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                      <EducationIcon kind={item.kind} />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-zinc-400">
                      {item.institution}
                    </span>
                  </div>

                  <h4 className="mt-3 text-base font-bold text-zinc-100">{item.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
