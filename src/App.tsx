import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { PORTFOLIO_CONTENT, type Language } from './data/portfolioData';

export function App() {
  const [lang, setLang] = useState<Language>('pt');
  const content = PORTFOLIO_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = content.meta.title;
  }, [lang, content.meta.title]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'pt' ? 'en' : 'pt'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-zinc-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-sky-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
        >
          {lang === 'pt' ? 'Pular para o conteúdo principal' : 'Skip to main content'}
        </a>

        <Navbar lang={lang} onToggleLang={toggleLang} content={content.nav} />

        <main id="main-content">
          <Hero lang={lang} content={content.hero} />
          <About content={content.about} />
          <Experience content={content.experience} />
          <Projects lang={lang} content={content.projects} />
          <Skills content={content.skills} />
          <Contact content={content.contact} footer={content.footer} />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
