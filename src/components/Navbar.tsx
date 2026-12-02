import React, { useState } from 'react';
import { Lang, TranslationDict } from '../data/i18n';
import { GITHUB_REPO_URL } from '../data/klodaData';
import { KlodaLogo } from './KlodaPrimitives';

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: TranslationDict;
  isHome: boolean;
  onNavigateHome: (sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, t, isHome, onNavigateHome }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    closeMenu();
    if (!isHome) {
      e.preventDefault();
      onNavigateHome(sectionId);
    } else if (!sectionId) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-light-border dark:border-dark-border bg-light-background/90 dark:bg-dark-background/90 backdrop-blur-sm">
      <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => handleSectionClick(e)}
          className="flex items-center gap-gutter-sm text-light-on-background dark:text-dark-on-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded shrink-0"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-dark-surface border border-dark-border">
            <KlodaLogo className="w-6 h-6" animated />
          </span>
          <span className="font-headline text-headline-sm tracking-tight whitespace-nowrap">Kloda</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-gutter-xl" aria-label={lang === 'tr' ? 'Ana gezinme' : 'Main navigation'}>
          <a
            href="/#features"
            onClick={(e) => handleSectionClick(e, 'features')}
            className="font-label text-label-lg text-light-on-surface-secondary dark:text-dark-on-surface-secondary hover:text-light-on-background dark:hover:text-dark-on-background transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            {t.nav_features}
          </a>
          <a
            href="/#how-it-works"
            onClick={(e) => handleSectionClick(e, 'how-it-works')}
            className="font-label text-label-lg text-light-on-surface-secondary dark:text-dark-on-surface-secondary hover:text-light-on-background dark:hover:text-dark-on-background transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            {t.nav_how}
          </a>
          <a
            href="/#privacy"
            onClick={(e) => handleSectionClick(e, 'privacy')}
            className="font-label text-label-lg text-light-on-surface-secondary dark:text-dark-on-surface-secondary hover:text-light-on-background dark:hover:text-dark-on-background transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            {t.nav_privacy}
          </a>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-lg text-light-on-surface-secondary dark:text-dark-on-surface-secondary hover:text-light-on-background dark:hover:text-dark-on-background transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            GitHub
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          {/* Language Toggle */}
          <div
            className="inline-flex items-center rounded-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-0.5"
            role="group"
            aria-label={lang === 'tr' ? 'Dil seçimi' : 'Language selection'}
          >
            <button
              type="button"
              onClick={() => setLang('tr')}
              aria-pressed={lang === 'tr'}
              className={`px-2.5 py-1 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                lang === 'tr'
                  ? 'bg-dark-surface-secondary text-dark-on-surface'
                  : 'text-dark-muted hover:text-dark-on-surface'
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-dark-surface-secondary text-dark-on-surface'
                  : 'text-dark-muted hover:text-dark-on-surface'
              }`}
            >
              EN
            </button>
          </div>

          {/* Primary Nav CTA */}
          <a
            href="/#download"
            onClick={(e) => handleSectionClick(e, 'download')}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-opacity duration-state-change hover:opacity-90 whitespace-nowrap shrink-0"
          >
            <span>{t.nav_cta}</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={lang === 'tr' ? 'Menüyü aç' : 'Toggle menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded bg-dark-surface border border-dark-border text-dark-on-surface"
          >
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-dark-border bg-dark-surface px-5 py-4">
          <nav className="flex flex-col gap-gutter-md">
            <a
              href="/#features"
              onClick={(e) => handleSectionClick(e, 'features')}
              className="font-label text-label-lg text-dark-on-surface"
            >
              {t.nav_features}
            </a>
            <a
              href="/#how-it-works"
              onClick={(e) => handleSectionClick(e, 'how-it-works')}
              className="font-label text-label-lg text-dark-on-surface"
            >
              {t.nav_how}
            </a>
            <a
              href="/#privacy"
              onClick={(e) => handleSectionClick(e, 'privacy')}
              className="font-label text-label-lg text-dark-on-surface"
            >
              {t.nav_privacy}
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="font-label text-label-lg text-dark-on-surface"
            >
              GitHub
            </a>
            <a
              href="/#download"
              onClick={(e) => handleSectionClick(e, 'download')}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg"
            >
              {t.nav_cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
