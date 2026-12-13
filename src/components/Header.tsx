import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ExternalLink, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { LANGUAGE_OPTIONS, type LanguageCode, type TranslationContent } from '../data/translations';

interface HeaderProps {
  t: TranslationContent;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activeSection: string;
  scrollProgress: number;
}

export function Header({
  t,
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
  activeSection,
  scrollProgress,
}: HeaderProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    { id: 'education', label: t.nav.education },
    { id: 'certs', label: t.nav.certifications },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    setLangMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectLanguage = (code: LanguageCode) => {
    onChangeLanguage(code);
    setLangMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-neutral-200/80 dark:border-neutral-800/80 bg-[#faf8f2]/90 dark:bg-[#060608]/90 backdrop-blur-xl transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="font-display text-xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2efe6] hover:text-[#9a7b0a] dark:hover:text-[#d4b43f] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4b43f] rounded-sm"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4b43f] rounded-sm ${
                  isActive
                    ? 'text-[#9a7b0a] dark:text-[#d4b43f]'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-[#f2efe6]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#9a7b0a] dark:bg-[#d4b43f]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language selector + Primary action + Mobile menu button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Dropdown */}
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={`${t.nav.languageMenuTitle}: ${currentLang.nativeName}`}
              className="inline-flex items-center gap-2 min-h-[40px] px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111115] text-sm font-medium text-neutral-800 dark:text-[#f2efe6] hover:border-[#9a7b0a]/60 dark:hover:border-[#d4b43f]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4b43f]"
            >
              <Globe className="w-4 h-4 text-[#9a7b0a] dark:text-[#d4b43f] shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{currentLang.nativeName}</span>
              <span className="sm:hidden">{currentLang.shortCode}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-200 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  role="listbox"
                  aria-label={t.nav.languageMenuTitle}
                  className="absolute right-0 mt-2 w-60 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111115] shadow-2xl p-1.5 z-50"
                >
                  <div className="px-3 py-1.5 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 border-b border-neutral-100 dark:border-neutral-800/80 mb-1">
                    <span>{t.nav.languageMenuTitle}</span>
                    <span>{t.nav.languageCount}</span>
                  </div>
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = opt.code === language;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => handleSelectLanguage(opt.code)}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#d4b43f]/15 text-[#8a6d06] dark:text-[#d4b43f] font-semibold'
                            : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800/70'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono-num text-xs font-semibold text-neutral-500 dark:text-neutral-400 w-6 shrink-0">
                            {opt.shortCode}
                          </span>
                          <span className="flex flex-col min-w-0">
                            <span className="text-sm leading-tight truncate">{opt.nativeName}</span>
                            {opt.nativeName !== opt.englishName && (
                              <span className="text-xs text-neutral-500 dark:text-neutral-400 leading-tight">
                                {opt.englishName}
                              </span>
                            )}
                          </span>
                        </span>
                        {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Primary Action: Resume PDF */}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#9a7b0a] dark:bg-[#d4b43f] text-white dark:text-[#08080a] text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4b43f]"
          >
            <span>{t.nav.resume}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.menuLabel}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111115] text-neutral-800 dark:text-[#f2efe6] hover:border-[#9a7b0a]/60 dark:hover:border-[#d4b43f]/60 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Line */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#8a6d10] via-[#d4b43f] to-[#f0d56a] transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden border-t border-neutral-200 dark:border-neutral-800 bg-[#faf8f2] dark:bg-[#0c0c10] px-4 py-4 shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`min-h-[44px] px-3 py-2.5 rounded-lg flex items-center justify-between text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#d4b43f]/15 text-[#8a6d06] dark:text-[#d4b43f] font-semibold'
                        : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/60'
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Direct Language Switcher Buttons in Mobile Drawer */}
            <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2 px-1">
                {t.nav.languageMenuTitle}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {LANGUAGE_OPTIONS.map((opt) => {
                  const selected = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        onChangeLanguage(opt.code);
                        setMobileMenuOpen(false);
                      }}
                      className={`min-h-[44px] px-2 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer text-center ${
                        selected
                          ? 'border-[#9a7b0a] dark:border-[#d4b43f] bg-[#d4b43f]/15 text-[#8a6d06] dark:text-[#d4b43f] font-semibold'
                          : 'border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60'
                      }`}
                    >
                      {opt.nativeName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Drawer Actions: Theme & Resume */}
            <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#131318] text-sm font-medium text-neutral-800 dark:text-neutral-200 cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-[#d4b43f]" />
                ) : (
                  <Moon className="w-4 h-4 text-[#9a7b0a]" />
                )}
                <span>{theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}</span>
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#9a7b0a] dark:bg-[#d4b43f] text-white dark:text-[#08080a] text-sm font-semibold"
              >
                <span>{t.nav.resume}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
