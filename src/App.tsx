import { useEffect, useState } from 'react';
import { i18n, Lang } from './data/i18n';
import { DestinationKey } from './data/klodaData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StorageSection } from './components/StorageSection';
import { FeaturesSection } from './components/FeaturesSection';
import { WorkflowAndTrustSections } from './components/WorkflowAndTrustSections';

export default function App() {
  const [lang, setLang] = useState<Lang>('tr');
  const [selectedDest, setSelectedDest] = useState<DestinationKey>('pc');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'tr'
        ? 'Kloda — Anıların ve dosyaların güvende, kontrol sende.'
        : 'Kloda — Your memories and files, safe and in your control.';
  }, [lang]);

  const t = i18n[lang];

  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background font-body antialiased selection:bg-dark-primary selection:text-dark-on-primary relative">
      {/* Animated Warm Editorial Background Layer */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(#2E2B28 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          className="ambient-drift-1 absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(232, 195, 161, 0.075) 0%, rgba(18, 17, 16, 0) 70%)',
          }}
        />
        <div
          className="ambient-drift-2 absolute top-1/3 -right-32 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(154, 102, 64, 0.08) 0%, rgba(18, 17, 16, 0) 70%)',
          }}
        />
        <svg viewBox="0 0 400 400" fill="none" className="ring-orbit-slow absolute -top-24 right-8 w-[420px] h-[420px] opacity-25">
          <circle cx="200" cy="200" r="150" stroke="#2E2B28" strokeWidth="1.5" strokeDasharray="280 90" strokeLinecap="round" />
          <circle cx="200" cy="200" r="110" stroke="#3E3A36" strokeWidth="1" strokeDasharray="160 70" strokeLinecap="round" />
        </svg>
      </div>

      {/* Navigation */}
      <Navbar lang={lang} setLang={setLang} t={t} />

      <main id="top" className="relative z-10">
        <HeroSection lang={lang} t={t} onSelectDestination={setSelectedDest} />
        <StorageSection lang={lang} t={t} selectedDest={selectedDest} onSelectDest={setSelectedDest} />
        <FeaturesSection lang={lang} t={t} />
        <WorkflowAndTrustSections lang={lang} setLang={setLang} t={t} />
      </main>
    </div>
  );
}
