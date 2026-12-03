import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE_LINKS, type Language, type PortfolioContent } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  content: PortfolioContent['nav'];
}

export function Navbar({ lang, onToggleLang, content }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('sobre');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const sectionIds = content.items.map((item) => item.id);
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveId(sectionIds[i]);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [content.items]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#09090B]/85 backdrop-blur-xl shadow-lg shadow-black/30'
          : 'border-b border-transparent bg-[#09090B]/55 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label={lang === 'pt' ? 'Navegação principal' : 'Main navigation'}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="group inline-flex min-w-0 items-center gap-2 rounded-lg py-1 pr-2 text-zinc-100 transition-colors hover:text-white sm:gap-2.5"
          aria-label="Pedro Hoppe — Início"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/10 font-mono text-xs font-bold tracking-tight text-sky-300 transition-colors group-hover:border-sky-400/60 group-hover:bg-sky-500/20">
            PH.
          </span>
          <span className="truncate font-mono text-xs font-semibold tracking-tight text-zinc-200 sm:text-sm">
            <span className="text-sky-400">&lt;</span>
            PedroHoppe
            <span className="text-zinc-500"> /&gt;</span>
          </span>
        </a>

        {/* Desktop Links (lg+ to avoid crowding on 768px tablets) */}
        <ul className="hidden items-center gap-1 lg:flex">
          {content.items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-sky-300'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-sky-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'pt' ? 'Switch language to English' : 'Mudar idioma para Português'
            }
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-300 transition-colors hover:border-sky-400/40 hover:bg-white/[0.06] hover:text-white"
          >
            <Globe className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>{lang === 'pt' ? 'PT-BR' : 'EN'}</span>
          </button>

          <a
            href={PROFILE_LINKS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-9 items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 text-sm font-semibold text-sky-300 transition-all hover:border-sky-400/60 hover:bg-sky-500/20 hover:text-white sm:inline-flex"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>{content.githubCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? content.closeMenuLabel : content.openMenuLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:text-white lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 bg-[#09090B]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {content.items.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PROFILE_LINKS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/10 px-4 py-2.5 text-sm font-semibold text-sky-300 sm:hidden"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{content.githubCta}</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
