import React from 'react';
import { Lang, TranslationDict } from '../data/i18n';
import { destData, DestinationKey } from '../data/klodaData';

interface StorageSectionProps {
  lang: Lang;
  t: TranslationDict;
  selectedDest: DestinationKey;
  onSelectDest: (dest: DestinationKey) => void;
}

export const StorageSection: React.FC<StorageSectionProps> = ({
  lang,
  t,
  selectedDest,
  onSelectDest,
}) => {
  const activeDest = destData[selectedDest];

  const tabs: { key: DestinationKey; icon: string; title: string; desc: string }[] = [
    { key: 'pc', icon: 'laptop_mac', title: t.dest_pc_title, desc: t.dest_pc_desc },
    { key: 'nas', icon: 'dns', title: t.dest_nas_title, desc: t.dest_nas_desc },
    { key: 'external', icon: 'hard_drive', title: t.dest_ext_title, desc: t.dest_ext_desc },
    { key: 'cloud', icon: 'cloud_queue', title: t.dest_cloud_title, desc: t.dest_cloud_desc },
  ];

  return (
    <section id="storage" className="py-20 md:py-28 border-b border-dark-border">
      <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-background mb-4 text-balance">
            {t.storage_title}
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-secondary text-pretty">
            {t.storage_subtitle}
          </p>
        </div>

        {/* Interactive Destination Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Left: Destination Selector List (5 cols) */}
          <div
            className="lg:col-span-5 flex flex-col gap-gutter-sm"
            role="tablist"
            aria-label={lang === 'tr' ? 'Depolama hedefleri' : 'Storage destinations'}
          >
            {tabs.map((tab) => {
              const active = selectedDest === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectDest(tab.key)}
                  className={`text-left rounded-md border p-4 flex items-center justify-between gap-gutter-md transition-colors duration-state-change ${
                    active
                      ? 'bg-dark-surface-secondary border-dark-primary'
                      : 'bg-dark-surface border-dark-border hover:border-dark-border-strong'
                  }`}
                >
                  <div className="flex items-center gap-gutter-md">
                    <span
                      className={`w-10 h-10 rounded bg-dark-background border border-dark-border flex items-center justify-center shrink-0 ${
                        active ? 'text-dark-primary' : 'text-dark-on-surface-secondary'
                      }`}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        {tab.icon}
                      </span>
                    </span>
                    <div>
                      <h3 className="font-headline text-headline-sm text-dark-on-surface">{tab.title}</h3>
                      <p className="font-body text-body-sm text-dark-on-surface-secondary">{tab.desc}</p>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined shrink-0 ${active ? 'text-dark-primary' : 'text-dark-muted'}`}
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Connection Path Diagram (7 cols) */}
          <div className="lg:col-span-7 rounded-lg bg-dark-surface border border-dark-border p-6 md:p-8 flex flex-col justify-between gap-gutter-xl">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-surface-secondary border border-dark-border font-label text-label-md text-dark-primary">
                {activeDest.badge[lang]}
              </span>
              <span className="font-mono text-mono-sm text-dark-muted">{activeDest.protocol}</span>
            </div>

            {/* Live Animated Path Visual */}
            <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
              {/* Source Node */}
              <div className="w-full sm:w-44 rounded-md bg-dark-background border border-dark-border p-4 flex flex-col items-center text-center gap-gutter-sm">
                <span className="w-11 h-11 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center text-dark-on-surface">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    smartphone
                  </span>
                </span>
                <div>
                  <p className="font-label text-label-lg text-dark-on-surface">{t.diagram_source_title}</p>
                  <p className="font-body text-body-sm text-dark-muted">{t.diagram_source_sub}</p>
                </div>
              </div>

              {/* Animated Path */}
              <div className="sm:flex-1 flex flex-col items-center gap-1.5 w-full sm:w-auto shrink-0">
                <svg viewBox="0 0 180 28" fill="none" className="hidden sm:block w-full max-w-[180px] h-7" aria-hidden="true">
                  <path d="M6 14 H174" stroke="#2E2B28" strokeWidth="2" />
                  <path d="M6 14 H174" stroke="#E8C3A1" strokeWidth="2" strokeLinecap="round" className="transfer-path-anim" />
                  <circle cx="90" cy="14" r="4" fill="#E8C3A1" />
                </svg>
                <svg viewBox="0 0 28 48" fill="none" className="sm:hidden w-7 h-12" aria-hidden="true">
                  <path d="M14 4 V44" stroke="#2E2B28" strokeWidth="2" />
                  <path d="M14 4 V44" stroke="#E8C3A1" strokeWidth="2" strokeLinecap="round" className="transfer-path-anim" />
                  <circle cx="14" cy="24" r="4" fill="#E8C3A1" />
                </svg>
                <span className="font-mono text-mono-sm text-dark-on-surface-secondary">
                  {activeDest.routeLabel[lang]}
                </span>
              </div>

              {/* Target Node */}
              <div className="w-full sm:w-48 rounded-md bg-dark-background border border-dark-primary p-4 flex flex-col items-center text-center gap-gutter-sm">
                <span className="w-11 h-11 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center text-dark-primary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {activeDest.icon}
                  </span>
                </span>
                <div>
                  <p className="font-label text-label-lg text-dark-on-surface">{activeDest.targetTitle}</p>
                  <p className="font-mono text-mono-sm text-dark-muted truncate max-w-[160px]">
                    {activeDest.targetPath}
                  </p>
                </div>
              </div>
            </div>

            {/* Destination Details & Supported List */}
            <div className="pt-4 border-t border-dark-border flex flex-col gap-gutter-sm">
              <p className="font-body text-body-md text-dark-on-surface-secondary">{activeDest.explanation[lang]}</p>
              <div className="flex flex-wrap items-center gap-gutter-xs pt-1">
                {activeDest.chips.map((chip) => (
                  <span
                    key={chip}
                    className="px-2.5 py-1 rounded-full bg-dark-background border border-dark-border font-label text-label-md text-dark-on-surface-secondary"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
