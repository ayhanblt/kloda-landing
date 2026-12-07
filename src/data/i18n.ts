export type Lang = 'tr' | 'en';

export interface TranslationDict {
  nav_features: string;
  nav_how: string;
  nav_privacy: string;
  nav_cta: string;
  hero_eyebrow: string;
  hero_title: string;
  hero_subtitle: string;
  hero_cta_primary: string;
  hero_cta_secondary: string;
  mock_mobile_album: string;
  mock_mobile_count: string;
  mock_local_wifi: string;
  status_synced: string;
  status_syncing: string;
  status_pending: string;
  mock_desktop_title: string;
  mock_nav_receiver: string;
  mock_nav_home: string;
  mock_nav_pair: string;
  mock_nav_incoming: string;
  mock_nav_backups: string;
  mock_receiver_ready: string;
  mock_desktop_heading: string;
  mock_desktop_sub: string;
  mock_folder_label: string;
  mock_paired_device: string;
  mock_paired_status: string;
  mock_recent_count: string;
  mock_recent_time: string;
  hero_direct_note: string;
  dest_pc_short: string;
  dest_ext_short: string;
  dest_cloud_short: string;
  storage_title: string;
  storage_subtitle: string;
  dest_pc_title: string;
  dest_pc_desc: string;
  dest_nas_title: string;
  dest_nas_desc: string;
  dest_ext_title: string;
  dest_ext_desc: string;
  dest_cloud_title: string;
  dest_cloud_desc: string;
  diagram_source_title: string;
  diagram_source_sub: string;
  exp_title: string;
  exp_subtitle: string;
  exp1_tag: string;
  exp1_title: string;
  exp1_body: string;
  exp1_b1: string;
  exp1_b2: string;
  mock_sources_title: string;
  mock_auto_on: string;
  mock_auto_paused: string;
  mock_src_camera: string;
  mock_src_docs: string;
  mock_schedule_rule: string;
  mock_edit: string;
  mock_save: string;
  mock_qr_caption: string;
  mock_lan_devices: string;
  mock_paired_badge: string;
  mock_ready_badge: string;
  exp2_tag: string;
  exp2_title: string;
  exp2_body: string;
  exp3_tag: string;
  exp3_title: string;
  exp3_body: string;
  mock_activity_title: string;
  how_title: string;
  how_subtitle: string;
  step1_title: string;
  step1_desc: string;
  step1_visual: string;
  step2_title: string;
  step2_desc: string;
  step2_visual: string;
  step3_title: string;
  step3_desc: string;
  step3_visual: string;
  privacy_title: string;
  privacy_body1: string;
  privacy_body2: string;
  arch_devices: string;
  arch_devices_sub: string;
  arch_direct: string;
  arch_storage: string;
  arch_storage_sub: string;
  arch_no_server: string;
  arch_local_first: string;
  oss_tag: string;
  oss_title: string;
  oss_body: string;
  oss_cta: string;
  dl_title: string;
  dl_subtitle: string;
  dl_available: string;
  dl_desktop_title: string;
  dl_desktop_desc: string;
  dl_mobile_status: string;
  dl_mobile_title: string;
  dl_mobile_desc: string;
  dl_ios_soon: string;
  dl_google_play: string;
  dl_app_store: string;
  footer_docs: string;
  footer_downloads: string;
  footer_privacy: string;
  footer_terms: string;
  footer_support: string;
  footer_copy: string;
  footer_lang_label: string;
  // Interactive view labels
  desktop_pair_sub: string;
  desktop_pair_code_label: string;
  desktop_pair_refresh: string;
  desktop_incoming_sub: string;
  desktop_backups_sub: string;
  dl_modal_version: string;
  dl_modal_checksum: string;
  dl_modal_copied: string;
  dl_modal_copy: string;
  dl_modal_verify_toggle: string;
  dl_modal_verify_hint: string;
  dl_modal_sums_link: string;
  dl_modal_start: string;
  dl_modal_started: string;
  dl_modal_close: string;
  dl_modal_ios_note: string;
  schedule_wifi_only: string;
  schedule_charging_only: string;
  schedule_time_label: string;
  legal_back_home: string;
  legal_toc: string;
  legal_last_updated: string;
}

export const i18n: Record<Lang, TranslationDict> = {
  tr: {
    nav_features: 'Özellikler',
    nav_how: 'Nasıl çalışır?',
    nav_privacy: 'Gizlilik',
    nav_cta: "Kloda'yı indir",
    hero_eyebrow: 'Açık kaynaklı, yerel öncelikli yedekleme',
    hero_title: 'Anıların ve dosyaların güvende, kontrol sende.',
    hero_subtitle:
      'Fotoğraflarını ve dosyalarını kendi bilgisayarına, NAS cihazına veya seçtiğin buluta yedekle. Verilerin doğrudan seçtiğin depolama alanına aktarılır.',
    hero_cta_primary: "Kloda'yı indir",
    hero_cta_secondary: "GitHub'da incele",
    mock_mobile_album: 'Kamera Rulosu',
    mock_mobile_count: '1.428 öğe · Güncel',
    mock_local_wifi: 'Yerel ağ · Doğrudan',
    status_synced: 'Eşitlendi',
    status_syncing: 'Aktarılıyor',
    status_pending: 'Sırada',
    mock_desktop_title: 'Kloda Masaüstü — Alıcı',
    mock_nav_receiver: 'Alıcı',
    mock_nav_home: 'Ana sayfa',
    mock_nav_pair: 'Telefon eşleştir',
    mock_nav_incoming: 'Gelen aktarımlar',
    mock_nav_backups: 'Yedekler',
    mock_receiver_ready: 'Alıcı hazır',
    mock_desktop_heading: 'Ana sayfa',
    mock_desktop_sub: 'Telefonlarından gelen yedekler burada, seçtiğin klasörde saklanır.',
    mock_folder_label: 'Yedek klasörü',
    mock_paired_device: 'Eşleşen telefon',
    mock_paired_status: "Deniz'in Telefonu · Bağlı",
    mock_recent_count: '+14 yeni fotoğraf',
    mock_recent_time: 'Az önce yerel ağdan',
    hero_direct_note: 'Doğrudan aktarım hedefleri:',
    dest_pc_short: 'Bilgisayar',
    dest_ext_short: 'Harici Disk',
    dest_cloud_short: 'Kendi Bulutun',
    storage_title: 'Depolama alanını sen seç.',
    storage_subtitle:
      'Kloda seni tek bir bulut aboneliğine kilitlemez. İster evdeki bilgisayarına, ister NAS cihazına, ister kendi sunucuna veya mevcut bulut hesabına yedekle.',
    dest_pc_title: 'Kişisel bilgisayar',
    dest_pc_desc: 'macOS veya Windows klasörüne',
    dest_nas_title: 'NAS cihazı',
    dest_nas_desc: 'SMB, WebDAV, SFTP ve FTP ile ev ağı',
    dest_ext_title: 'Harici depolama',
    dest_ext_desc: 'USB disk ve SSD arşivlerine doğrudan',
    dest_cloud_title: 'Kendi sunucun ve bulut',
    dest_cloud_desc: 'Nextcloud, S3 uyumlu, Drive, Dropbox ve daha fazlası',
    diagram_source_title: 'Cihazın',
    diagram_source_sub: 'Fotoğraflar ve dosyalar',
    exp_title: 'Yedekleme, olması gerektiği kadar kolay.',
    exp_subtitle:
      'Karmaşık ayarlarla uğraşmadan neyin, nereye ve ne zaman yedekleneceğini belirle. Süreci sade bir arayüzden takip et.',
    exp1_tag: 'Kaynak seçimi ve programlama',
    exp1_title: 'Hangi klasörlerin yedekleneceğine sen karar ver.',
    exp1_body:
      'Kamera rulosunu, belirli albümleri veya önemli belge klasörlerini seç. Yalnızca Wi-Fi bağlantısında ve şarjdayken otomatik yedekleme kuralları tanımla.',
    exp1_b1: 'Fotoğraf, video ve belge klasörleri',
    exp1_b2: 'Wi-Fi ve pil durumuna göre esnek programlama',
    mock_sources_title: 'Kaynaklar ve program',
    mock_auto_on: 'Otomatik açık',
    mock_auto_paused: 'Kaynak seçilmedi',
    mock_src_camera: 'Kamera Rulosu',
    mock_src_docs: 'Belgelerim',
    mock_schedule_rule: 'Yalnızca Wi-Fi bağlıyken · Her gün 23:00',
    mock_edit: 'Düzenle',
    mock_save: 'Kaydet',
    mock_qr_caption: 'QR kod ile eşleştir',
    mock_lan_devices: 'Aynı ağdaki cihazlar',
    mock_paired_badge: 'Eşleşti',
    mock_ready_badge: 'Hazır',
    exp2_tag: 'Cihaz eşleştirme ve yerel aktarım',
    exp2_title: 'Telefonun ve bilgisayarın doğrudan konuşsun.',
    exp2_body:
      'Masaüstü uygulamasındaki QR kodu telefonunla okut. Verilerin internet kotanı tüketmeden veya harici sunuculara uğramadan yerel Wi-Fi ağın üzerinden aktarılsın.',
    exp3_tag: 'Çoklu hedef ve canlı aktivite',
    exp3_title: 'Her dosya için net durum ve tam şeffaflık.',
    exp3_body:
      'Aynı anda hem bilgisayarına hem de NAS cihazına veya bulutuna yedekleme hedefleri ekle. Hangi dosyanın aktarıldığını, hangisinin beklediğini anlık olarak gör.',
    mock_activity_title: 'Aktarım aktivitesi',
    how_title: 'Üç adımda kontrol sende.',
    how_subtitle: 'Teknik bilgi gerektirmeyen kurulum ile birkaç dakika içinde ilk yedeğini almaya başla.',
    step1_title: 'Dosyalarını seç.',
    step1_desc:
      'Telefonundan veya bilgisayarından yedeklemek istediğin fotoğraf albümlerini ve dosya klasörlerini işaretle.',
    step1_visual: 'Fotoğraflar + Belgeler',
    step2_title: 'Depolama alanını bağla.',
    step2_desc:
      'Bilgisayarını QR kodla eşleştir ya da NAS cihazını, harici diskini veya kendi bulut hesabını ekle.',
    step2_visual: 'Bilgisayar · NAS · Bulut',
    step3_title: 'Yedeklemeye başla.',
    step3_desc:
      'Verilerin doğrudan seçtiğin hedefe akar. Arka planda sessizce güncellenir ve her zaman erişilebilir kalır.',
    step3_visual: 'Doğrudan aktarım aktif',
    privacy_title: 'Verilerin sana ait.',
    privacy_body1:
      'Kloda, kişisel dosyalarını kendi merkezi sunucularına yüklemez ve kullanmak için zorunlu bir merkezi hesap açmanı istemez.',
    privacy_body2:
      'Uygulama yalnızca senin cihazların ile senin seçtiğin depolama hedefleri arasında doğrudan bir köprü kurar. Verinin sahibi de yöneticisi de her zaman sensin.',
    arch_devices: 'Senin Cihazların',
    arch_devices_sub: 'Telefon ve bilgisayar',
    arch_direct: 'Doğrudan aktarım',
    arch_storage: 'Senin Depolaman',
    arch_storage_sub: 'PC, NAS veya seçtiğin bulut',
    arch_no_server: 'Kloda merkezi dosya depolaması yok · Zorunlu hesap yok',
    arch_local_first: 'Yerel öncelikli mimari',
    oss_tag: 'Şeffaflık ve topluluk',
    oss_title: 'Açık kaynak. Açık güven.',
    oss_body:
      "Verilerini emanet ettiğin yazılımın nasıl çalıştığını görebilmelisin. Kloda'nın kaynak kodu herkese açıktır; inceleyebilir, derleyebilir ve gelişimine katkıda bulunabilirsin.",
    oss_cta: "GitHub'da incele",
    dl_title: 'Anıların için yer aç. Kontrolü elinde tut.',
    dl_subtitle: 'Cihazına uygun Kloda sürümünü indir ve kendi depolama alanına yedeklemeye başla.',
    dl_available: 'Kullanıma hazır',
    dl_desktop_title: 'Kloda Masaüstü',
    dl_desktop_desc: 'Telefonundan gelen yedekleri al veya bilgisayarındaki klasörleri seçtiğin hedefe gönder.',
    dl_mobile_status: 'Kullanıma hazır',
    dl_mobile_title: 'Kloda Mobil',
    dl_mobile_desc: "Fotoğraflarını ve videolarını arka planda kendi bilgisayarına, NAS'ına veya bulutuna aktar.",
    dl_ios_soon: 'iOS · Yakında',
    dl_google_play: 'Google Play',
    dl_app_store: 'App Store',
    footer_docs: 'Dokümantasyon',
    footer_downloads: 'İndirmeler',
    footer_privacy: 'Gizlilik politikası',
    footer_terms: 'Kullanım koşulları',
    footer_support: 'Destek ve Yardım',
    footer_copy: '© 2026 Kloda. Açık kaynaklı, yerel öncelikli yedekleme.',
    footer_lang_label: 'Dil:',
    desktop_pair_sub: 'Mobil uygulamanla bu kodu tarayarak yerel ağda güvenli köprü kur.',
    desktop_pair_code_label: 'Yerel eşleştirme anahtarı',
    desktop_pair_refresh: 'Kodu yenile',
    desktop_incoming_sub: 'Aynı Wi-Fi ağındaki cihazlardan gelen dosya aktarımları.',
    desktop_backups_sub: 'Yerel klasöründe düzenlenen albüm ve belge arşivleri.',
    dl_modal_version: 'Sürüm',
    dl_modal_checksum: 'SHA-256 Doğrulama',
    dl_modal_copied: 'Kopyalandı',
    dl_modal_copy: 'Kopyala',
    dl_modal_verify_toggle: 'Nasıl doğrulanır?',
    dl_modal_verify_hint: 'İndirme tamamlandıktan sonra aşağıdaki komutu çalıştırın; çıktı yukarıdaki SHA-256 özetiyle eşleşmelidir.',
    dl_modal_sums_link: 'Tüm özetler: SHA256SUMS.txt',
    dl_modal_start: 'Kurulum paketini indir',
    dl_modal_started: 'GitHub Release üzerinden indirme başlatıldı',
    dl_modal_close: 'Kapat',
    dl_modal_ios_note: 'iOS TestFlight önizlemesi yakında GitHub duyuruları üzerinden açılacak.',
    schedule_wifi_only: 'Yalnızca Wi-Fi bağlıyken',
    schedule_charging_only: 'Yalnızca şarjdayken',
    schedule_time_label: 'Günlük saat',
    legal_back_home: 'Ana sayfaya dön',
    legal_toc: 'İçindekiler',
    legal_last_updated: 'Son güncelleme',
  },
  en: {
    nav_features: 'Features',
    nav_how: 'How it works',
    nav_privacy: 'Privacy',
    nav_cta: 'Download Kloda',
    hero_eyebrow: 'Open-source, local-first backup',
    hero_title: 'Your memories and files, safe and in your control.',
    hero_subtitle:
      'Back up your photos and files to your own computer, NAS device, or chosen cloud. Your data transfers directly to the storage destination you pick.',
    hero_cta_primary: 'Download Kloda',
    hero_cta_secondary: 'View on GitHub',
    mock_mobile_album: 'Camera Roll',
    mock_mobile_count: '1,428 items · Up to date',
    mock_local_wifi: 'Local network · Direct',
    status_synced: 'Synced',
    status_syncing: 'Syncing',
    status_pending: 'Queued',
    mock_desktop_title: 'Kloda Desktop — Receiver',
    mock_nav_receiver: 'Receiver',
    mock_nav_home: 'Home',
    mock_nav_pair: 'Pair phone',
    mock_nav_incoming: 'Incoming',
    mock_nav_backups: 'Backups',
    mock_receiver_ready: 'Receiver ready',
    mock_desktop_heading: 'Home',
    mock_desktop_sub: 'Backups from your phones are stored here in the folder you choose.',
    mock_folder_label: 'Backup folder',
    mock_paired_device: 'Paired phone',
    mock_paired_status: "Deniz's Phone · Connected",
    mock_recent_count: '+14 new photos',
    mock_recent_time: 'Just now via local Wi-Fi',
    hero_direct_note: 'Direct transfer destinations:',
    dest_pc_short: 'Computer',
    dest_ext_short: 'External Drive',
    dest_cloud_short: 'Your Cloud',
    storage_title: 'You choose your storage.',
    storage_subtitle:
      'Kloda never locks you into a single cloud subscription. Back up to your home computer, NAS device, self-hosted server, or existing cloud account.',
    dest_pc_title: 'Personal computer',
    dest_pc_desc: 'To a macOS or Windows folder',
    dest_nas_title: 'NAS device',
    dest_nas_desc: 'Home network via SMB, WebDAV, SFTP, or FTP',
    dest_ext_title: 'External storage',
    dest_ext_desc: 'Directly to USB drives and SSD archives',
    dest_cloud_title: 'Self-hosted & cloud',
    dest_cloud_desc: 'Nextcloud, S3-compatible, Drive, Dropbox & more',
    diagram_source_title: 'Your device',
    diagram_source_sub: 'Photos and files',
    exp_title: 'Backup, as effortless as it should be.',
    exp_subtitle:
      'Decide what gets backed up, where it goes, and when it runs without complex setup. Track every transfer clearly.',
    exp1_tag: 'Source selection & scheduling',
    exp1_title: 'Decide exactly which folders to back up.',
    exp1_body:
      'Pick your camera roll, specific albums, or important document folders. Set automatic rules to run only on Wi-Fi and while charging.',
    exp1_b1: 'Photo, video, and document folders',
    exp1_b2: 'Flexible Wi-Fi and power scheduling',
    mock_sources_title: 'Sources & schedule',
    mock_auto_on: 'Auto on',
    mock_auto_paused: 'No sources selected',
    mock_src_camera: 'Camera Roll',
    mock_src_docs: 'Documents',
    mock_schedule_rule: 'Wi-Fi only · Daily at 23:00',
    mock_edit: 'Edit',
    mock_save: 'Done',
    mock_qr_caption: 'Pair via QR code',
    mock_lan_devices: 'Devices on local network',
    mock_paired_badge: 'Paired',
    mock_ready_badge: 'Ready',
    exp2_tag: 'Device pairing & local transfer',
    exp2_title: 'Let your phone and computer talk directly.',
    exp2_body:
      'Scan the QR code in the desktop app with your phone. Your files transfer over your local Wi-Fi network without touching external servers.',
    exp3_tag: 'Multiple destinations & live activity',
    exp3_title: 'Clear status and full transparency for every file.',
    exp3_body:
      'Add multiple backup destinations at once—your computer, your NAS, or your cloud. See what is synced and what is queued in real time.',
    mock_activity_title: 'Transfer activity',
    how_title: 'In control in three steps.',
    how_subtitle: 'Start your first backup in minutes with a setup built for everyone.',
    step1_title: 'Select your files.',
    step1_desc: 'Choose the photo albums and document folders you want to keep safe from your phone or computer.',
    step1_visual: 'Photos + Documents',
    step2_title: 'Connect your storage.',
    step2_desc: 'Pair your computer with a QR code, or add your NAS, external drive, or preferred cloud account.',
    step2_visual: 'Computer · NAS · Cloud',
    step3_title: 'Start backing up.',
    step3_desc: 'Your data flows directly to your chosen destination, staying quietly up to date and always accessible.',
    step3_visual: 'Direct transfer active',
    privacy_title: 'Your data belongs to you.',
    privacy_body1:
      'Kloda never uploads your personal files to its own centralized servers and does not require a mandatory central account.',
    privacy_body2:
      'The app simply builds a direct bridge between your devices and the storage destinations you control.',
    arch_devices: 'Your Devices',
    arch_devices_sub: 'Phone and computer',
    arch_direct: 'Direct transfer',
    arch_storage: 'Your Storage',
    arch_storage_sub: 'PC, NAS, or chosen cloud',
    arch_no_server: 'No Kloda central file storage · No mandatory account',
    arch_local_first: 'Local-first architecture',
    oss_tag: 'Transparency & community',
    oss_title: 'Open source. Open trust.',
    oss_body:
      'You should be able to see how the software holding your memories works. Kloda is open source—inspect the code, build it yourself, or contribute.',
    oss_cta: 'View on GitHub',
    dl_title: 'Make room for your memories. Keep control.',
    dl_subtitle: 'Download Kloda for your device and start backing up to your own storage.',
    dl_available: 'Available now',
    dl_desktop_title: 'Kloda Desktop',
    dl_desktop_desc: 'Receive backups from your phone or send computer folders to your chosen destination.',
    dl_mobile_status: 'Available now',
    dl_mobile_title: 'Kloda Mobile',
    dl_mobile_desc: 'Back up photos and videos in the background to your computer, NAS, or cloud.',
    dl_ios_soon: 'iOS · Coming soon',
    dl_google_play: 'Google Play',
    dl_app_store: 'App Store',
    footer_docs: 'Documentation',
    footer_downloads: 'Downloads',
    footer_privacy: 'Privacy policy',
    footer_terms: 'Terms of use',
    footer_support: 'Support & Help',
    footer_copy: '© 2026 Kloda. Open-source, local-first backup.',
    footer_lang_label: 'Language:',
    desktop_pair_sub: 'Scan this code with Kloda Mobile to establish a direct local bridge.',
    desktop_pair_code_label: 'Local pairing key',
    desktop_pair_refresh: 'Refresh key',
    desktop_incoming_sub: 'Live file transfers arriving from devices on your Wi-Fi network.',
    desktop_backups_sub: 'Organized photo albums and document archives in your local folder.',
    dl_modal_version: 'Version',
    dl_modal_checksum: 'SHA-256 Verification',
    dl_modal_copied: 'Copied',
    dl_modal_copy: 'Copy',
    dl_modal_verify_toggle: 'How to verify?',
    dl_modal_verify_hint: 'After downloading, run the command below and confirm the output matches the SHA-256 checksum above.',
    dl_modal_sums_link: 'All checksums: SHA256SUMS.txt',
    dl_modal_start: 'Download installer',
    dl_modal_started: 'Download started from GitHub Releases',
    dl_modal_close: 'Close',
    dl_modal_ios_note: 'iOS TestFlight preview will open soon via GitHub releases.',
    schedule_wifi_only: 'Wi-Fi only',
    schedule_charging_only: 'While charging only',
    schedule_time_label: 'Daily schedule',
    legal_back_home: 'Back to home',
    legal_toc: 'Contents',
    legal_last_updated: 'Last updated',
  },
};
