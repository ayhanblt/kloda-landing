import React, { useState } from 'react';
import { Lang, TranslationDict } from '../data/i18n';
import { IMAGES } from '../data/klodaData';
import { SafeImage } from './KlodaPrimitives';

interface FeaturesSectionProps {
  lang: Lang;
  t: TranslationDict;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ lang, t }) => {
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [docsEnabled, setDocsEnabled] = useState(true);
  const [editingSchedule, setEditingSchedule] = useState(false);
  const [wifiOnly, setWifiOnly] = useState(true);
  const [chargingOnly, setChargingOnly] = useState(false);
  const [scheduleTime, setScheduleTime] = useState('23:00');
  const [tabletPaired, setTabletPaired] = useState(false);

  const anySourceActive = cameraEnabled || docsEnabled;

  const scheduleSummary = () => {
    const parts: string[] = [];
    if (wifiOnly) {
      parts.push(t.schedule_wifi_only);
    }
    if (chargingOnly) {
      parts.push(t.schedule_charging_only);
    }
    parts.push(lang === 'tr' ? `Her gün ${scheduleTime}` : `Daily at ${scheduleTime}`);
    return parts.join(' · ');
  };

  return (
    <section id="features" className="py-20 md:py-28 border-b border-dark-border">
      <div className="max-w-[1200px] mx-auto px-5 md:px-gutter-lg flex flex-col gap-20 md:gap-28">
        <div className="max-w-2xl">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-background mb-4 text-balance">
            {t.exp_title}
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-secondary text-pretty">{t.exp_subtitle}</p>
        </div>

        {/* Editorial Row 1: Automatic Backup & Photo/File Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary">{t.exp1_tag}</span>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-background text-balance">
              {t.exp1_title}
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-secondary text-pretty">{t.exp1_body}</p>
            <ul className="flex flex-col gap-gutter-sm pt-2">
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-dark-on-surface">
                <span className="material-symbols-outlined text-body-lg text-dark-primary" aria-hidden="true">
                  check_circle
                </span>
                <span>{t.exp1_b1}</span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-dark-on-surface">
                <span className="material-symbols-outlined text-body-lg text-dark-primary" aria-hidden="true">
                  check_circle
                </span>
                <span>{t.exp1_b2}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 rounded-xl bg-dark-surface/90 border border-dark-border p-5 md:p-8">
            <div className="rounded-lg bg-dark-background border border-dark-border-strong p-5 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-dark-border pb-3">
                <span className="font-headline text-headline-sm text-dark-on-surface">{t.mock_sources_title}</span>
                <span
                  className={`px-2.5 py-1 rounded-full bg-dark-surface-secondary font-label text-label-md ${
                    anySourceActive ? 'text-synced' : 'text-pending'
                  }`}
                >
                  {anySourceActive ? t.mock_auto_on : t.mock_auto_paused}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <div className="rounded-md bg-dark-surface border border-dark-border p-3.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <SafeImage
                      src={IMAGES.memoryCoastal}
                      alt={lang === 'tr' ? 'Kamera rulosu önizleme' : 'Camera roll preview'}
                      className="w-10 h-10 rounded object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-dark-on-surface truncate">{t.mock_src_camera}</p>
                      <p className="font-body text-body-sm text-dark-muted tabular-nums">18,4 GB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={cameraEnabled}
                    aria-label={t.mock_src_camera}
                    onClick={() => setCameraEnabled((prev) => !prev)}
                    className={`w-9 h-5 rounded-full flex items-center p-0.5 transition-colors duration-state-change shrink-0 ${
                      cameraEnabled ? 'bg-dark-primary justify-end' : 'bg-dark-border-strong justify-start'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-dark-on-primary" />
                  </button>
                </div>

                <div className="rounded-md bg-dark-surface border border-dark-border p-3.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <span className="w-10 h-10 rounded bg-dark-surface-secondary flex items-center justify-center text-dark-primary shrink-0">
                      <span className="material-symbols-outlined" aria-hidden="true">
                        description
                      </span>
                    </span>
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-dark-on-surface truncate">{t.mock_src_docs}</p>
                      <p className="font-body text-body-sm text-dark-muted tabular-nums">2,1 GB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={docsEnabled}
                    aria-label={t.mock_src_docs}
                    onClick={() => setDocsEnabled((prev) => !prev)}
                    className={`w-9 h-5 rounded-full flex items-center p-0.5 transition-colors duration-state-change shrink-0 ${
                      docsEnabled ? 'bg-dark-primary justify-end' : 'bg-dark-border-strong justify-start'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-dark-on-primary" />
                  </button>
                </div>
              </div>

              <div className="rounded-md bg-dark-surface border border-dark-border p-3.5 flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm text-dark-on-surface-secondary">
                    <span className="material-symbols-outlined text-body-lg text-dark-primary" aria-hidden="true">
                      schedule
                    </span>
                    <span className="font-body text-body-sm">{scheduleSummary()}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingSchedule((prev) => !prev)}
                    className="font-label text-label-md text-dark-primary hover:underline whitespace-nowrap"
                  >
                    {editingSchedule ? t.mock_save : t.mock_edit}
                  </button>
                </div>

                {editingSchedule && (
                  <div className="pt-3 border-t border-dark-border flex flex-wrap items-center gap-3 text-body-sm">
                    <label className="inline-flex items-center gap-2 text-dark-on-surface-secondary cursor-pointer">
                      <input
                        type="checkbox"
                        checked={wifiOnly}
                        onChange={(e) => setWifiOnly(e.target.checked)}
                        className="rounded border-dark-border-strong bg-dark-background text-dark-primary focus:ring-dark-primary"
                      />
                      <span>{t.schedule_wifi_only}</span>
                    </label>
                    <label className="inline-flex items-center gap-2 text-dark-on-surface-secondary cursor-pointer">
                      <input
                        type="checkbox"
                        checked={chargingOnly}
                        onChange={(e) => setChargingOnly(e.target.checked)}
                        className="rounded border-dark-border-strong bg-dark-background text-dark-primary focus:ring-dark-primary"
                      />
                      <span>{t.schedule_charging_only}</span>
                    </label>
                    <label className="inline-flex items-center gap-2 text-dark-on-surface-secondary ml-auto">
                      <span>{t.schedule_time_label}:</span>
                      <select
                        value={scheduleTime}
                        onChange={(e) => setScheduleTime(e.target.value)}
                        className="rounded bg-dark-background border border-dark-border px-2 py-1 text-dark-on-surface font-mono text-mono-sm"
                      >
                        <option value="21:00">21:00</option>
                        <option value="23:00">23:00</option>
                        <option value="02:00">02:00</option>
                      </select>
                    </label>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Row 2: Device Pairing & Local Network Transfers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 rounded-xl bg-dark-surface/90 border border-dark-border p-5 md:p-8">
            <div className="rounded-lg bg-dark-background border border-dark-border-strong p-5 grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center">
              {/* QR Code Card */}
              <div className="sm:col-span-5 rounded-md bg-dark-surface border border-dark-border p-4 flex flex-col items-center text-center gap-gutter-sm">
                <div className="w-28 h-28 rounded bg-light-surface p-2.5 flex items-center justify-center">
                  <svg viewBox="0 0 64 64" fill="none" className="w-full h-full text-light-on-background" aria-hidden="true">
                    <rect x="4" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="4" />
                    <rect x="10" y="10" width="6" height="6" fill="currentColor" />
                    <rect x="42" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="4" />
                    <rect x="48" y="10" width="6" height="6" fill="currentColor" />
                    <rect x="4" y="42" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="4" />
                    <rect x="10" y="48" width="6" height="6" fill="currentColor" />
                    <rect x="28" y="8" width="6" height="6" fill="currentColor" />
                    <rect x="28" y="20" width="6" height="6" fill="currentColor" />
                    <rect x="8" y="28" width="6" height="6" fill="currentColor" />
                    <rect x="20" y="28" width="14" height="6" fill="currentColor" />
                    <rect x="40" y="28" width="6" height="6" fill="currentColor" />
                    <rect x="52" y="28" width="8" height="6" fill="currentColor" />
                    <rect x="28" y="40" width="6" height="10" fill="currentColor" />
                    <rect x="40" y="42" width="10" height="6" fill="currentColor" />
                    <rect x="48" y="52" width="12" height="8" fill="currentColor" />
                  </svg>
                </div>
                <span className="font-label text-label-md text-dark-on-surface">{t.mock_qr_caption}</span>
              </div>

              {/* Paired Devices List */}
              <div className="sm:col-span-7 flex flex-col gap-gutter-sm">
                <p className="font-label text-label-md text-dark-muted">{t.mock_lan_devices}</p>
                <div className="rounded-md bg-dark-surface border border-dark-border p-3 flex items-center justify-between">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-dark-primary" aria-hidden="true">
                      smartphone
                    </span>
                    <div>
                      <p className="font-label text-label-md text-dark-on-surface">
                        {lang === 'tr' ? "Deniz'in Telefonu" : "Deniz's Phone"}
                      </p>
                      <p className="font-mono text-mono-sm text-dark-muted">192.168.1.24</p>
                    </div>
                  </div>
                  <span className="font-label text-label-md text-synced">{t.mock_paired_badge}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setTabletPaired((prev) => !prev)}
                  className="w-full text-left rounded-md bg-dark-surface border border-dark-border hover:border-dark-border-strong p-3 flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className={`material-symbols-outlined ${tabletPaired ? 'text-dark-primary' : 'text-dark-on-surface-secondary'}`}
                      aria-hidden="true"
                    >
                      tablet_mac
                    </span>
                    <div>
                      <p className="font-label text-label-md text-dark-on-surface">
                        {lang === 'tr' ? 'Çalışma Tableti' : 'Work Tablet'}
                      </p>
                      <p className="font-mono text-mono-sm text-dark-muted">192.168.1.31</p>
                    </div>
                  </div>
                  <span className={`font-label text-label-md ${tabletPaired ? 'text-synced' : 'text-dark-muted'}`}>
                    {tabletPaired ? t.mock_paired_badge : t.mock_ready_badge}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary">{t.exp2_tag}</span>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-background text-balance">
              {t.exp2_title}
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-secondary text-pretty">{t.exp2_body}</p>
          </div>
        </div>

        {/* Editorial Row 3: Multiple Destinations & Backup Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary">{t.exp3_tag}</span>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-background text-balance">
              {t.exp3_title}
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-secondary text-pretty">{t.exp3_body}</p>
          </div>

          <div className="lg:col-span-7 rounded-xl bg-dark-surface/90 border border-dark-border p-5 md:p-8">
            <div className="rounded-lg bg-dark-background border border-dark-border-strong p-5 flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between pb-2 border-b border-dark-border">
                <span className="font-headline text-headline-sm text-dark-on-surface">{t.mock_activity_title}</span>
                <span className="font-mono text-mono-sm text-dark-muted tabular-nums">42,8 MB/sn</span>
              </div>

              <div className="rounded-md bg-dark-surface border border-dark-border p-3 flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <SafeImage
                    src={IMAGES.memoryMountain}
                    alt="IMG_4821.HEIC"
                    className="w-9 h-9 rounded object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-mono-sm text-dark-on-surface truncate">IMG_4821.HEIC</p>
                    <p className="font-body text-body-sm text-dark-muted truncate">MacBook Pro · ~/Pictures/Kloda</p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-dark-background border border-dark-border font-label text-label-md text-synced shrink-0">
                  {t.status_synced}
                </span>
              </div>

              <div className="rounded-md bg-dark-surface border border-dark-border p-3 flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <SafeImage
                    src={IMAGES.memoryHome}
                    alt="Yaz_Tatili_2026.mov"
                    className="w-9 h-9 rounded object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-mono-sm text-dark-on-surface truncate">Yaz_Tatili_2026.mov</p>
                    <p className="font-body text-body-sm text-dark-muted truncate">Ev NAS (SMB) · smb://nas.local/foto</p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-dark-background border border-dark-border font-label text-label-md text-syncing shrink-0">
                  {t.status_syncing}
                </span>
              </div>

              <div className="rounded-md bg-dark-surface border border-dark-border p-3 flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="w-9 h-9 rounded bg-dark-surface-secondary flex items-center justify-center text-dark-muted shrink-0">
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      folder_zip
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-mono-sm text-dark-on-surface truncate">Vergi_Belgeleri_2025.zip</p>
                    <p className="font-body text-body-sm text-dark-muted truncate">Nextcloud · WebDAV</p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-dark-background border border-dark-border font-label text-label-md text-pending shrink-0">
                  {t.status_pending}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
