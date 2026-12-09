import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Language, PageRoute, translations } from './i18n/translations';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { AboutPage } from './pages/AboutPage';

function getInitialPage(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '');
  if (hash === 'product' || hash === 'about' || hash === 'home') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [page, setPage] = useState<PageRoute>(getInitialPage);

  const copy = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      setPage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (nextPage: PageRoute) => {
    setPage(nextPage);
    if (window.location.hash !== `#${nextPage}`) {
      window.history.pushState(null, '', `#${nextPage}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-dawn-100 text-dawn-900">
        <Header
          currentPage={page}
          onNavigate={handleNavigate}
          language={language}
          onLanguageChange={setLanguage}
          copy={copy.nav}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${page}-${language}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {page === 'home' && (
                <HomePage
                  copy={copy.home}
                  scene3dCopy={copy.scene3d}
                  onNavigate={handleNavigate}
                />
              )}
              {page === 'product' && (
                <ProductPage copy={copy.product} onNavigate={handleNavigate} />
              )}
              {page === 'about' && <AboutPage copy={copy.about} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={handleNavigate}
          language={language}
          onLanguageChange={setLanguage}
          navCopy={copy.nav}
          footerCopy={copy.footer}
        />
      </div>
    </MotionConfig>
  );
}
