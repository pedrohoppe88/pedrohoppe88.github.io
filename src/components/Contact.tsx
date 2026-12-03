import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE_LINKS, type PortfolioContent } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { SectionHeader } from './SectionHeader';

interface ContactProps {
  content: PortfolioContent['contact'];
  footer: PortfolioContent['footer'];
}

function ContactIcon({ id }: { id: 'email' | 'github' | 'linkedin' }) {
  if (id === 'email') return <Mail className="h-5 w-5 text-emerald-300" aria-hidden="true" />;
  if (id === 'github') return <GitHubIcon className="h-5 w-5 text-sky-300" />;
  return <LinkedInIcon className="h-5 w-5 text-indigo-300" />;
}

export function Contact({ content, footer }: ContactProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const textArea = document.createElement('textarea');
      textArea.value = value;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    }
  };

  return (
    <>
      <section
        id="contato"
        aria-labelledby="contact-heading"
        className="border-t border-white/10 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow={content.eyebrow}
              title={content.title}
              subtitle={content.subtitle}
              titleId="contact-heading"
            />

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-start gap-3 lg:items-end"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {content.location} • {content.availabilityNote}
                </span>
              </div>

              <a
                href={`mailto:${PROFILE_LINKS.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-300"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{content.directEmailCta}</span>
              </a>
            </motion.div>
          </div>

          {/* Copyable Contact Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {content.cards.map((card, index) => {
              const isCopied = copiedId === card.id;
              return (
                <motion.article
                  key={card.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="glass-card flex flex-col justify-between rounded-2xl border border-white/10 p-6 transition-colors hover:border-sky-400/35"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                        <ContactIcon id={card.id} />
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                        {card.label}
                      </span>
                    </div>

                    <p className="mt-4 break-all font-mono text-sm font-semibold text-zinc-100">
                      {card.displayValue}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">{card.helper}</p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => void handleCopy(card.id, card.value)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-xs font-medium transition-colors ${
                        isCopied
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                          : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{content.copiedAction}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{content.copyAction}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={card.href}
                      target={card.id === 'email' ? undefined : '_blank'}
                      rel={card.id === 'email' ? undefined : 'noopener noreferrer'}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-sky-500/20"
                    >
                      <span>{content.openAction}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#07070A] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-xs font-semibold text-zinc-200">
              {PROFILE_LINKS.fullName}
            </p>
            <p className="mt-1 text-xs text-zinc-500">{footer.roleLine}</p>
          </div>
          <p className="font-mono text-xs text-zinc-500">{footer.builtWith}</p>
        </div>
      </footer>
    </>
  );
}
