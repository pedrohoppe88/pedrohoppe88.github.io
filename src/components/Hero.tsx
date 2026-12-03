import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE_LINKS, type Language, type PortfolioContent } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroProps {
  lang: Language;
  content: PortfolioContent['hero'];
}

export function Hero({ lang, content }: HeroProps) {
  const [activeTab, setActiveTab] = useState<'benchmark' | 'pipeline'>('benchmark');

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Ambient background glow + subtle engineering grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-sky-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-1/6 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="inline-flex max-w-full items-start gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium leading-snug text-emerald-300 sm:items-center sm:rounded-full">
            <span className="relative mt-1 flex h-2 w-2 shrink-0 sm:mt-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{content.statusBadge}</span>
          </div>

          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 sm:text-xs sm:tracking-[0.18em]">
            {PROFILE_LINKS.fullName}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 text-[1.85rem] font-extrabold leading-[1.15] tracking-tight text-zinc-50 sm:text-4xl md:text-5xl lg:text-[3.1rem]"
          >
            {content.headline}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:mt-5 sm:text-lg">
            {content.subheadline}
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href="#projetos"
              className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-300 sm:w-auto"
            >
              <span>{content.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contato"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-white/25 hover:bg-white/[0.08] sm:w-auto"
            >
              <span>{content.secondaryCta}</span>
            </a>
          </div>

          {/* Social Links & Location */}
          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-2">
              <a
                href={PROFILE_LINKS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (pedrohoppe88)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE_LINKS.email}`}
                aria-label={`Email: ${PROFILE_LINKS.email}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <span className="hidden h-4 w-px bg-white/10 sm:inline-block" aria-hidden="true" />

            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>{content.locationLabel}</span>
            </p>
          </div>
        </motion.div>

        {/* Right Column: Telemetry / Terminal Dashboard Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-5"
        >
          <div className="glass-card relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/60">
            {/* Terminal Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.02] px-3.5 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>

              <div role="tablist" aria-label="Telemetry views" className="flex items-center gap-1">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'benchmark'}
                  onClick={() => setActiveTab('benchmark')}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    activeTab === 'benchmark'
                      ? 'bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {content.terminal.tabBenchmark}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'pipeline'}
                  onClick={() => setActiveTab('pipeline')}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    activeTab === 'pipeline'
                      ? 'bg-indigo-400/15 text-indigo-300 ring-1 ring-indigo-400/30'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {content.terminal.tabPipeline}
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              {/* Command line */}
              <div className="flex min-w-0 items-center gap-2 rounded-lg border border-white/5 bg-black/50 px-3 py-2 font-mono text-[11px] text-zinc-300 sm:text-xs">
                <Terminal className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                <span className="min-w-0 truncate">
                  {activeTab === 'benchmark'
                    ? content.terminal.commandBenchmark
                    : content.terminal.commandPipeline}
                </span>
              </div>

              {activeTab === 'benchmark' ? (
                <div className="mt-4 space-y-4">
                  {/* Latency Reduction Hero Box */}
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-3.5 sm:p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                        <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        http_req_duration p(95)
                      </span>
                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                        {content.terminal.improvement}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono">
                      <span className="text-xs text-zinc-500 line-through sm:text-sm">
                        {content.terminal.metricBefore}
                      </span>
                      <span className="text-zinc-500">→</span>
                      <span className="text-xl font-bold text-emerald-300 sm:text-2xl">
                        {content.terminal.metricAfter}
                      </span>
                    </div>

                    {/* Visual comparison bar */}
                    <div className="mt-3 space-y-1.5">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div className="h-full w-full rounded-full bg-zinc-600/70" />
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div className="h-full w-[4%] min-w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.7)]" />
                      </div>
                    </div>
                  </div>

                  {/* Telemetry Mini Grid */}
                  <div className="grid grid-cols-1 gap-2.5 font-mono min-[360px]:grid-cols-2 sm:gap-3">
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                      <p className="text-[11px] text-zinc-400">{content.terminal.vusLabel}</p>
                      <p className="mt-1 text-base font-bold text-zinc-100 sm:text-lg">200 VUs</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                      <p className="text-[11px] text-zinc-400">{content.terminal.errorRateLabel}</p>
                      <p className="mt-1 text-base font-bold text-emerald-400 sm:text-lg">0.00%</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                      <p className="text-[11px] text-zinc-400">{content.terminal.checksLabel}</p>
                      <p className="mt-1 text-sm font-semibold text-sky-300">100% PASS</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                      <p className="text-[11px] text-zinc-400">{content.terminal.throughputLabel}</p>
                      <p className="mt-1 text-sm font-semibold text-zinc-200">FastAPI + Docker</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Activity className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      InfluxDB → Grafana Live
                    </span>
                    <span className="text-emerald-400">STATUS: HEALTHY</span>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-2.5 font-mono text-xs">
                  {[
                    {
                      stage: lang === 'pt' ? '1. Lint & Typecheck (TS / Ruff)' : '1. Lint & Typecheck (TS / Ruff)',
                      duration: '12s',
                      status: 'PASS',
                    },
                    {
                      stage: lang === 'pt' ? '2. Testes de Contrato & API' : '2. API & Contract Tests',
                      duration: '24s',
                      status: 'PASS',
                    },
                    {
                      stage: lang === 'pt' ? '3. Suíte E2E (Cypress Headless)' : '3. E2E Suite (Cypress Headless)',
                      duration: '48s',
                      status: 'PASS',
                    },
                    {
                      stage: lang === 'pt' ? '4. Smoke & Load Gate (k6)' : '4. Smoke & Load Gate (k6)',
                      duration: '60s',
                      status: 'PASS',
                    },
                  ].map((step) => (
                    <div
                      key={step.stage}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 sm:px-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span className="break-words text-[11px] text-zinc-200 sm:text-xs">
                          {step.stage}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden text-zinc-500 sm:inline">{step.duration}</span>
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                          {step.status}
                        </span>
                      </div>
                    </div>
                  ))}

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-2.5 text-[11px] text-indigo-200">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-indigo-300" aria-hidden="true" />
                      {lang === 'pt'
                        ? 'Quality Gate aprovado para produção'
                        : 'Quality Gate approved for production'}
                    </span>
                    <span className="font-semibold text-emerald-300">4/4 GREEN</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
