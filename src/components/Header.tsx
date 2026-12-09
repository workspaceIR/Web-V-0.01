import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Language, PageRoute, TranslationContent } from '../i18n/translations';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  copy: TranslationContent['nav'];
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  language,
  onLanguageChange,
  copy,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: copy.home },
    { id: 'product', label: copy.product },
    { id: 'about', label: copy.about },
  ];

  const handleSelectPage = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-dawn-200">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-md py-1 shrink-0"
          aria-label="WaveloT.tech"
        >
          <BrandLogo size="header" />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm ${
                  isActive
                    ? 'text-wave-700'
                    : 'text-dawn-600 hover:text-dawn-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-wave-700 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single EN / NL language selector */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={copy.languageLabel}
            className="inline-flex items-center p-0.5 rounded-lg bg-dawn-200 border border-dawn-300"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 ${
                language === 'en'
                  ? 'bg-dawn-50 text-wave-800 shadow-xs'
                  : 'text-dawn-600 hover:text-dawn-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('nl')}
              aria-pressed={language === 'nl'}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 ${
                language === 'nl'
                  ? 'bg-dawn-50 text-wave-800 shadow-xs'
                  : 'text-dawn-600 hover:text-dawn-900'
              }`}
            >
              NL
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-dawn-700 hover:bg-dawn-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? copy.menuClose : copy.menuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-dawn-200 bg-white px-5 py-4 flex flex-col gap-1"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-wave-100 text-wave-800'
                    : 'text-dawn-700 hover:bg-dawn-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
