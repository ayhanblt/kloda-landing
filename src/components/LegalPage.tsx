import React from 'react';
import { Lang, TranslationDict } from '../data/i18n';
import { GITHUB_REPO_URL } from '../data/klodaData';
import { LEGAL_DOCUMENTS, LegalDocType } from '../data/legalContent';
import { KlodaLogo } from './KlodaPrimitives';

interface LegalPageProps {
  docType: LegalDocType;
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: TranslationDict;
  onNavigateHome: (sectionId?: string) => void;
  onSelectDoc: (doc: LegalDocType) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({
  docType,
  lang,
  setLang,
  t,
  onNavigateHome,
  onSelectDoc,
}) => {
  const doc = LEGAL_DOCUMENTS[docType][lang];

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)]">
      <main className="flex-1 py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg">
          {/* Top Breadcrumb & Document Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-8 mb-10 border-b border-dark-border">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="inline-flex items-center gap-2 font-label text-label-lg text-dark-on-surface-secondary hover:text-dark-on-background transition-colors"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                arrow_back
              </span>
              <span>{t.legal_back_home}</span>
            </button>

            <div
              className="inline-flex items-center rounded-md bg-dark-surface border border-dark-border p-1 gap-1"
              role="tablist"
              aria-label={lang === 'tr' ? 'Yasal belgeler' : 'Legal documents'}
            >
              <button
                type="button"
                role="tab"
                aria-selected={docType === 'privacy'}
                onClick={() => onSelectDoc('privacy')}
                className={`px-3 py-1.5 rounded font-label text-label-md transition-colors whitespace-nowrap ${
                  docType === 'privacy'
                    ? 'bg-dark-surface-secondary text-dark-on-surface'
                    : 'text-dark-muted hover:text-dark-on-surface'
                }`}
              >
                {t.footer_privacy}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={docType === 'terms'}
                onClick={() => onSelectDoc('terms')}
                className={`px-3 py-1.5 rounded font-label text-label-md transition-colors whitespace-nowrap ${
                  docType === 'terms'
                    ? 'bg-dark-surface-secondary text-dark-on-surface'
                    : 'text-dark-muted hover:text-dark-on-surface'
                }`}
              >
                {t.footer_terms}
              </button>
            </div>
          </div>

          {/* Editorial Two-Column Document Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Table of Contents Sidebar (4 cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-lg bg-dark-surface border border-dark-border p-5 flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1 pb-3 border-b border-dark-border">
                <span className="font-label text-label-md text-dark-primary">{t.legal_toc}</span>
                <span className="font-body text-body-sm text-dark-muted">
                  {t.legal_last_updated}: {doc.updatedDate}
                </span>
              </div>
              <nav aria-label={t.legal_toc} className="flex flex-col gap-2">
                {doc.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="font-body text-body-sm text-dark-on-surface-secondary hover:text-dark-primary transition-colors py-1"
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Long-Form Document Body (8 cols) */}
            <article className="lg:col-span-8 flex flex-col gap-10 max-w-3xl">
              <header className="flex flex-col gap-gutter-md pb-8 border-b border-dark-border">
                <h1 className="font-display text-display-md-mobile md:text-display-md text-dark-on-background text-balance">
                  {doc.title}
                </h1>
                <p className="font-body text-body-lg text-dark-on-surface-secondary text-pretty">
                  {doc.subtitle}
                </p>
              </header>

              <div className="flex flex-col gap-10">
                {doc.sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-24 flex flex-col gap-gutter-md">
                    <h2 className="font-headline text-headline-md text-dark-on-background">{section.heading}</h2>
                    {section.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="font-body text-body-md text-dark-on-surface-secondary leading-7 text-pretty"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="flex flex-col gap-2.5 pl-5 list-disc marker:text-dark-primary text-dark-on-surface-secondary">
                        {section.bullets.map((item, idx) => (
                          <li key={idx} className="font-body text-body-md leading-7">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </article>
          </div>
        </div>
      </main>

      {/* Quiet Legal Page Footer */}
      <footer className="border-t border-dark-border bg-dark-surface/50 py-10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <KlodaLogo className="w-5 h-5" />
            <span className="font-body text-body-sm text-dark-muted">{t.footer_copy}</span>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-dark-on-surface-secondary hover:text-dark-on-background"
            >
              GitHub
            </a>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-body text-body-sm text-dark-muted">{t.footer_lang_label}</span>
              <button
                type="button"
                onClick={() => setLang('tr')}
                className={`font-label text-label-md hover:text-dark-primary ${
                  lang === 'tr' ? 'text-dark-on-surface' : 'text-dark-on-surface-secondary'
                }`}
              >
                Türkçe
              </button>
              <span className="text-dark-border-strong">/</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`font-label text-label-md hover:text-dark-primary ${
                  lang === 'en' ? 'text-dark-on-surface' : 'text-dark-on-surface-secondary'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
