import { Lang } from './i18n';
import { SubPageRoute } from './legalContent';

export type InstallPlatformKey = 'macos' | 'windows' | 'mobile';
export type DestinationCategoryKey = 'all' | 'desktop_lan' | 'protocols' | 'cloud';

export interface DocsMetaItem {
  label: string;
  value: string;
  href?: string;
}

export interface DocsKeyCustodyItem {
  platform: string;
  vault: string;
  detail: string;
}

export interface DocsInstallPlatform {
  key: InstallPlatformKey;
  label: string;
  artifact: string;
  subtitle: string;
  steps: { title: string; detail: string }[];
  callout: string;
}

export interface DocsQuickStartStep {
  number: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface DocsDestinationItem {
  name: string;
  category: Exclude<DestinationCategoryKey, 'all'>;
  categoryLabel: string;
  transport: string;
  notes: string;
}

export interface DocsTroubleshootingItem {
  id: string;
  category: string;
  symptom: string;
  cause: string;
  steps: string[];
}

export interface DocsResourceLink {
  label: string;
  description: string;
  href: string;
  internalRoute?: SubPageRoute;
}

export interface DocsContent {
  title: string;
  subtitle: string;
  updatedDate: string;
  meta: DocsMetaItem[];
  tocTitle: string;
  sections: {
    id: string;
    number: string;
    heading: string;
    shortTitle: string;
  }[];
  architecture: {
    lead: string;
    zeroCentralTitle: string;
    zeroCentralBody: string;
    transportTitle: string;
    transportLead: string;
    lanTabLabel: string;
    remoteTabLabel: string;
    lanCaption: string;
    lanProtocolNote: string;
    lanDetails: string[];
    remoteCaption: string;
    remoteProtocolNote: string;
    remoteDetails: string[];
    mobileNode: string;
    routerNode: string;
    cloudflareNode: string;
    desktopNode: string;
    lanPathLabel: string;
    remotePathLabel: string;
    e2eeNote: string;
    folderTitle: string;
    folderLead: string;
    folderStages: {
      path: string;
      role: string;
      description: string;
    }[];
    conflictNote: string;
    custodyTitle: string;
    custodyLead: string;
    custodyItems: DocsKeyCustodyItem[];
    heroImageAlt: string;
    heroImageCaption: string;
  };
  installation: {
    lead: string;
    platforms: DocsInstallPlatform[];
    trayNoteTitle: string;
    trayNoteBody: string;
    installerNoteTitle: string;
    installerNoteBody: string;
    storeNoteTitle: string;
    storeNoteBody: string;
  };
  quickStart: {
    lead: string;
    steps: DocsQuickStartStep[];
    pairingImageAlt: string;
    pairingImageCaption: string;
    scheduleVisualTitle: string;
    liveModeTitle: string;
    liveModeBody: string;
    scheduledModeTitle: string;
    scheduledModeBody: string;
    recoveryVisualTitle: string;
    recoveryVisualBody: string;
    recoveryCodeSampleLabel: string;
  };
  destinations: {
    lead: string;
    filters: { key: DestinationCategoryKey; label: string }[];
    columns: {
      destination: string;
      protocol: string;
      notes: string;
    };
    items: DocsDestinationItem[];
    vaultImageAlt: string;
    vaultImageCaption: string;
  };
  behavior: {
    lead: string;
    cellularTitle: string;
    cellularLead: string;
    cellularDefaultLabel: string;
    cellularDefaultDesc: string;
    cellularOptInLabel: string;
    cellularOptInDesc: string;
    cellularSettingPath: string;
    screenLockTitle: string;
    screenLockLead: string;
    screenLockStages: {
      step: string;
      title: string;
      detail: string;
    }[];
    errorReportTitle: string;
    errorReportLead: string;
    beforeLabel: string;
    afterLabel: string;
    redactionRows: {
      field: string;
      raw: string;
      sanitized: string;
    }[];
    manualSendNote: string;
  };
  troubleshooting: {
    lead: string;
    causeLabel: string;
    resolutionLabel: string;
    items: DocsTroubleshootingItem[];
  };
  licenseSupport: {
    lead: string;
    resources: DocsResourceLink[];
  };
}

export const DOCS_CONTENT: Record<Lang, DocsContent> = {
  tr: {
    title: 'Kloda Dokümantasyonu',
    subtitle:
      'Kloda; Android, iOS, macOS ve Windows 11 için geliştirilmiş yerel öncelikli ve uçtan uca şifreli fotoğraf ve dosya yedekleme platformudur. Medyalarınız ve belgeleriniz, dosyalarınızı veya anahtarlarınızı saklayan merkezi bir sunucu olmaksızın cihazlarınız ile kendi depolama hedefleriniz arasında doğrudan aktarılır.',
    updatedDate: 'Aralık 2026',
    meta: [
      { label: 'Sürüm', value: 'V1 (1.0.x)' },
      { label: 'Platformlar', value: 'Android · iOS · macOS · Windows 11' },
      { label: 'Kaynak Belge', value: 'docs/DOCUMENTATION.md', href: 'https://github.com/ayhanblt/kloda/blob/main/docs/DOCUMENTATION.md' },
    ],
    tocTitle: 'İçindekiler',
    sections: [
      { id: 'mimari-ve-guvenlik', number: '01', heading: '1. Mimari ve Güvenlik Modeli', shortTitle: '1. Mimari ve Güvenlik' },
      { id: 'kurulum', number: '02', heading: '2. Kurulum', shortTitle: '2. Kurulum' },
      { id: 'hizli-baslangic', number: '03', heading: '3. Hızlı Başlangıç', shortTitle: '3. Hızlı Başlangıç' },
      { id: 'v1-hedefleri', number: '04', heading: '4. Desteklenen V1 Hedefleri', shortTitle: '4. Desteklenen Hedefler' },
      { id: 'gizlilik-ve-ag', number: '05', heading: '5. Gizlilik, Ağ ve Arka Plan Davranışı', shortTitle: '5. Gizlilik ve Arka Plan' },
      { id: 'sorun-giderme', number: '06', heading: '6. Sorun Giderme ve SSS', shortTitle: '6. Sorun Giderme' },
      { id: 'lisans-ve-destek', number: '07', heading: '7. Lisans ve Destek', shortTitle: '7. Lisans ve Destek' },
    ],
    architecture: {
      lead: 'Kloda, merkezi dosya sunucusu, kullanıcı veritabanı veya OAuth belirteç aracısı barındırmayan sıfır-merkezi-sunucu mimarisi üzerine kuruludur.',
      zeroCentralTitle: 'Sıfır Merkezi Depolama',
      zeroCentralBody:
        'Kişisel fotoğraflarınız, videolarınız, hedef parolalarınız ve eşleştirme anahtarlarınız geliştirici sunucularına hiçbir zaman gönderilmez veya burada tutulmaz. Aktarım doğrudan telefonunuz ile seçtiğiniz hedef arasında gerçekleşir.',
      transportTitle: 'Doğrudan PC Eşleştirme: Yerel Ağ Öncelikli ve İsteğe Bağlı Uzaktan Erişim',
      transportLead:
        'Mobil ve Masaüstü uygulamaları güven ilişkisini QR kod eşleştirmesi ve SPKI sabitlenmiş (SPKI-pinned) TLS 1.3 mTLS (packages/pairing-native) üzerinden kurar. Aşağıdaki görünümden iki bağlantı modunu karşılaştırabilirsiniz:',
      lanTabLabel: 'Yerel Ağ (LAN Öncelikli)',
      remoteTabLabel: 'Uzaktan PC Erişimi (İsteğe Bağlı)',
      lanCaption: 'Aynı Wi-Fi veya yerel ağdayken aktarım doğrudan cihazdan bilgisayara gider; internet veya dış sunucu kullanılmaz.',
      lanProtocolNote: 'SPKI-pinned TLS 1.3 mTLS · Yerel Wi-Fi / LAN',
      lanDetails: [
        'Telefon ve bilgisayar aynı Wi-Fi/yerel ağdaysa tüm medya ve dosyalar doğrudan LAN üzerinden aktarılır.',
        'QR kod ile kurulan karşılıklı sertifika doğrulaması (mTLS) sayesinde ağdaki üçüncü taraflar trafiği okuyamaz.',
        'Ayarlar → Uzaktan PC Erişimi kapatıldığında Kloda yalnızca yerel ağda çalışır ve Cloudflare’e hiçbir istek göndermez.',
      ],
      remoteCaption: 'Ev veya ofis dışındayken Kloda, Cloudflare sinyalleşme/TURN üzerinden uçtan uca şifreli WebRTC DataChannel bağlantısına geçebilir.',
      remoteProtocolNote: 'WebRTC DataChannel + rustls TLS 1.3 mTLS · Cloudflare TURN',
      remoteDetails: [
        'Eşleşmiş cihaz anahtarınızla şifrelenen geçici oturum verisi Cloudflare sinyalleşme üzerinden değiş tokuş edilir.',
        'Doğrudan P2P geçişi kurulamazsa aktarım Cloudflare TURN üzerinden yine uçtan uca şifreli (TLS 1.3 mTLS) olarak iletilir.',
        'İstediğiniz zaman Ayarlar → Uzaktan PC Erişimi bölümünden kapatarak katı LAN-Only moduna dönebilirsiniz.',
      ],
      mobileNode: 'Kloda Mobil',
      routerNode: 'Yerel Wi-Fi / Router',
      cloudflareNode: 'Cloudflare Sinyalleşme / TURN',
      desktopNode: 'Kloda Masaüstü',
      lanPathLabel: 'Doğrudan Yerel Akış (TLS 1.3 mTLS)',
      remotePathLabel: 'Şifreli WebRTC DataChannel (Uçtan Uca mTLS)',
      e2eeNote: 'Aracı düğümler dosya içeriğini göremez',
      folderTitle: 'İnsan Tarafından Okunabilir Masaüstü Yedek Yapısı',
      folderLead:
        'Kloda, dosyalarınızı özel ve kapalı bir arşiv formatına hapsetmez. Gelen aktarımlar önce atomik olarak hazırlanır, ardından bilgisayarda doğrudan açıp kullanabileceğiniz düzenli klasörlere yayınlanır.',
      folderStages: [
        {
          path: '<YedekKökü>/<Cihaz>/.kloda/staging/',
          role: 'Atomik Hazırlama',
          description: 'Gelen aktarımlar yarıda kesilmelere karşı önce bu geçici alanda atomik olarak tamamlanır.',
        },
        {
          path: '<YedekKökü>/<Cihaz>/.kloda/objects/',
          role: 'Tekilleştirme ve Koruma',
          description: 'Kalıcı nesneler sabit bağlantılar (hardlink) aracılığıyla tekilleştirilir ve veri bütünlüğü korunur.',
        },
        {
          path: '<YedekKökü>/<Cihaz>/Photos/ ve Files/',
          role: 'Temiz Yayın Klasörü',
          description: 'Dosyalar doğrudan gezgin/Finder ile açılabilecek biçimde Photos ve Files klasörlerine yayınlanır.',
        },
      ],
      conflictNote:
        'Üzerine yazma koruması: Aynı isimde mevcut bir dosya varsa Kloda eski dosyanın üzerine asla yazmaz; yeni dosyayı otomatik olarak "ad (2).uzantı" biçiminde numaralandırır.',
      custodyTitle: 'İşletim Sistemi Destekli Anahtar Saklama',
      custodyLead:
        'Kimlik bilgileri, OAuth belirteçleri ve eşleştirme anahtarları düz metin olarak tutulmaz; her platformun donanım/işletim sistemi destekli güvenli deposunda korunur:',
      custodyItems: [
        { platform: 'Android', vault: 'Android Keystore', detail: 'noBackupFilesDir ile bulut yedeği dışında güvenli saklama' },
        { platform: 'iOS', vault: 'Apple Keychain', detail: 'Secure Enclave destekli cihaz içi anahtar koruması' },
        { platform: 'macOS', vault: 'macOS Keychain', detail: 'Sistem anahtar zincirinde yerel eşleştirme ve kimlik kasası' },
        { platform: 'Windows 11', vault: 'Windows TPM / CNG', detail: 'Donanım destekli kriptografik anahtar depolama' },
      ],
      heroImageAlt: 'Yerel öncelikli şifreli yedekleme için yan yana duran akıllı telefon ve dizüstü bilgisayar',
      heroImageCaption: 'Cihazlarınız arasında doğrudan, merkezi sunucusuz yerel öncelikli aktarım mimarisi.',
    },
    installation: {
      lead: 'Kloda’yı hedef cihazlarınıza kurmak için platformunuzu seçin. Masaüstü alıcı uygulaması macOS (Mac App Store veya doğrudan .dmg) ve Windows 11 (Microsoft Store veya doğrudan .exe) üzerinden kurulabilir.',
      platforms: [
        {
          key: 'macos',
          label: 'macOS',
          artifact: 'Mac App Store · Kloda-1.0.0-macos-arm64.dmg',
          subtitle: 'Mac App Store veya Apple Silicon / Universal doğrudan DMG kurulumu',
          steps: [
            {
              title: 'Mac App Store veya DMG ile kurun',
              detail:
                'Kloda’yı Mac App Store üzerinden tek tıkla yükleyin ya da indirdiğiniz Kloda-1.0.0-macos-arm64.dmg dosyasına çift tıklayıp Kloda.app simgesini Applications kısayolunun üzerine sürükleyin.',
            },
            { title: 'Kloda’yı başlatın', detail: 'Uygulamalar (Applications) klasöründen veya Launchpad üzerinden Kloda’yı çalıştırın.' },
            {
              title: 'Oturum açılışında başlatma (İsteğe bağlı)',
              detail: 'Mac’inizin arka planda yedek almaya her zaman hazır kalması için Ayarlar altından "Oturum açılışında Kloda’yı başlat" seçeneğini açın.',
            },
          ],
          callout:
            'Resmi Mac App Store ve doğrudan DMG kurucuları ücretsizdir ve reklam içermez. Pencereyi kapattığınızda alıcı servisi menü çubuğu (menu bar tray) üzerinde sessizce çalışmaya devam eder.',
        },
        {
          key: 'windows',
          label: 'Windows 11',
          artifact: 'Microsoft Store · Kloda-1.0.0-windows-x64-setup.exe',
          subtitle: 'Microsoft Store veya Windows 11 64-bit doğrudan kurulum sihirbazı',
          steps: [
            {
              title: 'Microsoft Store veya kurulum sihirbazı ile yükleyin',
              detail:
                'Kloda’yı doğrudan Microsoft Store üzerinden tek tıkla kurun ya da Kloda-1.0.0-windows-x64-setup.exe dosyasını başlatıp Kullanım Koşulları ile Lisans metnini onaylayın.',
            },
            {
              title: 'Kurulumu tamamlayın',
              detail: 'Doğrudan kurucu kullanıyorsanız masaüstü kısayolu oluşturulup oluşturulmayacağını seçin ve kurulumu bitirin.',
            },
            { title: 'Kloda’yı başlatın', detail: 'Başlat Menüsü veya masaüstü kısayolu üzerinden Kloda Masaüstü’nü açın.' },
          ],
          callout:
            'Resmi Microsoft Store ve doğrudan EXE kurucuları ücretsizdir ve reklam içermez. Kurulum sonrasında Kloda sistem tepsisinde (system tray) çalışarak eşleşmiş mobil cihazlarınızdan gelen yedekleri kabul eder.',
        },
        {
          key: 'mobile',
          label: 'Android & iOS',
          artifact: 'com.kloda.app',
          subtitle: 'Google Play ve Apple App Store resmî sürümleri',
          steps: [
            { title: 'Mağazadan indirin', detail: 'Kloda uygulamasını Google Play (Android) veya Apple App Store (iOS) üzerinden kurun.' },
            { title: 'İzinleri verin', detail: 'Yedeklemek istediğiniz fotoğraf arşivi veya klasörler için yalnızca gerekli okuma izinlerini onaylayın.' },
            { title: 'Hedefinizi bağlayın', detail: 'İlk kurulum ekranından bilgisayarınızı QR kodla eşleştirin veya NAS/bulut hedefi ekleyin.' },
          ],
          callout:
            'Resmî ücretsiz mağaza sürümleri, yalnızca tamamlanan işlemler sonrasında ve katı sıklık/günlük sınırlar içinde gösterilen banner’sız Google AdMob geçiş reklamları içerir.',
        },
      ],
      trayNoteTitle: 'Menü Çubuğunda Kesintisiz Alıcı',
      trayNoteBody: 'Kloda penceresini kapatsanız bile macOS menü çubuğunda aktif kalır ve telefonunuz ağa bağlandığında yedekleri karşılar.',
      installerNoteTitle: 'İmzalı Kurulum ve Sistem Tepsisi',
      installerNoteBody: 'Windows 11 üzerinde tek adımlı kurulumun ardından yerel alıcı servisi sistem tepsisinden tek tıkla yönetilir.',
      storeNoteTitle: 'Banner’sız Ücretsiz Mağaza Politikası',
      storeNoteBody: 'Mağaza sürümlerinde arayüzü bölen banner reklam bulunmaz; geçiş reklamları yalnızca tamamlanan kullanıcı işlemleri sonrası gösterilir.',
    },
    quickStart: {
      lead: 'İlk yedeğinizi birkaç dakika içinde güvenli biçimde başlatmak için aşağıdaki dört adımı izleyin.',
      steps: [
        {
          number: '01',
          title: 'Kaynakları Seçin (Mobil)',
          summary: 'Mobil uygulamada Kaynaklar (Sources) sekmesini açarak yedeklenecek içerikleri belirleyin.',
          highlights: ['Fotoğraf Arşivi (Photo Library)', 'Belirli Fotoğraf Albümleri', 'Cihaz üzerindeki seçili dosya klasörleri'],
        },
        {
          number: '02',
          title: 'Zamanlamayı Belirleyin',
          summary: 'Yedekleme sıklığını kullanım alışkanlığınıza göre Canlı veya Zamanlanmış olarak seçin.',
          highlights: ['Canlı (Live): Uygun ağ ve güç koşullarında otomatik arka plan eşitlemesi', 'Zamanlanmış (Scheduled): Seçtiğiniz yerel başlangıç saatinde her 12 veya 24 saatte bir'],
        },
        {
          number: '03',
          title: 'Bir Depolama Hedefi Ekleyin',
          summary: 'Kendi bilgisayarınızla QR kod üzerinden eşleşin veya bir NAS, router ya da bulut hedefi tanımlayın.',
          highlights: [
            'PC Masaüstü: Mac/Windows üzerinde Kloda → Eşleştirme (Pairing) ekranını açın, telefondan QR kodu okutun ve masaüstünde yedek klasörünü onaylayın.',
            'NAS / Router / Bulut: Bağlantılar → Ekle (Connections → Add) menüsünden herhangi bir V1 hedefini yapılandırın.',
          ],
        },
        {
          number: '04',
          title: 'Kurtarma Kodunuzu Saklayın',
          summary: 'Ayarlar → Kurtarma Kodu (Recovery Code) ekranını biyometrik doğrulama veya parola ile açın ve kodunuzu çevrimdışı güvenli bir yerde saklayın.',
          highlights: ['Merkezi sunucu olmadığı için kayıp anahtarlar yalnızca sizin Kurtarma Kodunuzla geri kazanılabilir.'],
        },
      ],
      pairingImageAlt: 'Dizüstü bilgisayar ekranındaki eşleştirme QR kodunu okutan akıllı telefon',
      pairingImageCaption: 'QR kod ile tek seferde SPKI-pinned TLS 1.3 mTLS güven ilişkisi kurulumu ve klasör onayı.',
      scheduleVisualTitle: 'İki Esnek Yedekleme Zamanlaması',
      liveModeTitle: 'Canlı (Live)',
      liveModeBody: 'Yeni fotoğraf veya dosya eklendiğinde uygun Wi-Fi ve sistem koşullarında arka planda otomatik aktarır.',
      scheduledModeTitle: 'Zamanlanmış (12 sa / 24 sa)',
      scheduledModeBody: 'Seçtiğiniz yerel saatte düzenli aralıklarla çalışır; örneğin her gece 02:00’de sessizce yedekler.',
      recoveryVisualTitle: 'Kurtarma Kodu Koruması',
      recoveryVisualBody: 'Görüntüleme işlemi her zaman biyometrik kimlik (Face ID / parmak izi) veya cihaz parolası ile korunur.',
      recoveryCodeSampleLabel: 'Ayarlar → Kurtarma Kodu · Çevrimdışı Saklayın',
    },
    destinations: {
      lead: 'Kloda V1 sürümü; doğrudan bilgisayar aktarımından yerel ağ protokollerine ve OAuth 2.0 PKCE bulut hedeflerine kadar dokuz farklı depolama hedefini yerleşik olarak destekler.',
      filters: [
        { key: 'all', label: 'Tümü (9)' },
        { key: 'desktop_lan', label: 'Masaüstü & Yerel Ağ' },
        { key: 'protocols', label: 'Sunucu Protokolleri' },
        { key: 'cloud', label: 'Bulut (OAuth 2.0 PKCE)' },
      ],
      columns: {
        destination: 'Hedef',
        protocol: 'Bağlantı / Yetkilendirme',
        notes: 'Teknik Notlar',
      },
      items: [
        {
          name: 'PC Masaüstü (LAN / Uzaktan)',
          category: 'desktop_lan',
          categoryLabel: 'Masaüstü & LAN',
          transport: 'TLS 1.3 mTLS / WebRTC',
          notes: 'Doğrudan TLS 1.3 mTLS bağlantısı; ev dışındayken isteğe bağlı uçtan uca şifreli WebRTC uzaktan erişim geçişi.',
        },
        {
          name: 'SMB (SMB3)',
          category: 'desktop_lan',
          categoryLabel: 'Masaüstü & LAN',
          transport: 'Şifreli SMB3',
          notes: 'Yerel ağ paylaşımlarına (NAS, ev sunucusu, paylaşılan klasör) şifreli yedekleme ve geri yükleme.',
        },
        {
          name: 'WebDAV',
          category: 'protocols',
          categoryLabel: 'Sunucu Protokolü',
          transport: 'HTTP(S) WebDAV',
          notes: 'Kök paylaşım (boş hedef yolu) ve otomatik MKCOL klasör oluşturma desteği (router ve NAS uyumlu).',
        },
        {
          name: 'SFTP',
          category: 'protocols',
          categoryLabel: 'Sunucu Protokolü',
          transport: 'SSH Anahtarı / Parola',
          notes: 'SSH anahtarı veya parola ile kimlik doğrulama ve sunucu host-key parmak izi doğrulaması.',
        },
        {
          name: 'FTPS',
          category: 'protocols',
          categoryLabel: 'Sunucu Protokolü',
          transport: 'Explicit / Implicit TLS',
          notes: 'Explicit ve Implicit TLS desteğiyle sunucu sertifika sabitleme ve doğrulama.',
        },
        {
          name: 'Nextcloud',
          category: 'protocols',
          categoryLabel: 'Sunucu Protokolü',
          transport: 'Yerleşik WebDAV',
          notes: 'Kendi barındırdığınız veya kullandığınız Nextcloud sunucularıyla doğrudan yerel WebDAV entegrasyonu.',
        },
        {
          name: 'Dropbox',
          category: 'cloud',
          categoryLabel: 'Bulut (PKCE)',
          transport: 'OAuth 2.0 PKCE',
          notes: 'Açık istemci (public client) OAuth 2.0 PKCE akışıyla uygulama klasörü veya kullanıcı alanı yedekleme ve geri yükleme.',
        },
        {
          name: 'Microsoft OneDrive',
          category: 'cloud',
          categoryLabel: 'Bulut (PKCE)',
          transport: 'OAuth 2.0 PKCE',
          notes: 'Parçalı (chunked) yükleme oturumları ve yükleme sonrası SHA-256 bütünlük doğrulaması.',
        },
        {
          name: 'Yandex Disk',
          category: 'cloud',
          categoryLabel: 'Bulut (PKCE)',
          transport: 'OAuth 2.0 PKCE',
          notes: 'Mevcut dosyaların üzerine yazmayan güvenli yüklemeler ve asenkron durum sorgulama (async polling).',
        },
      ],
      vaultImageAlt: 'Koyu taş yüzey üzerinde ev tipi NAS depolama ünitesi ve harici SSD disk',
      vaultImageCaption: 'Kendi NAS cihazınız, USB destekli router’ınız, SFTP/WebDAV sunucunuz veya mevcut bulut alanınız — tek standart arayüzde.',
    },
    behavior: {
      lead: 'Kloda, mobil veri kotanızı, pil ömrünüzü ve kişisel gizliliğinizi koruyacak varsayılan kurallarla çalışır.',
      cellularTitle: 'Hücresel Veri Politikası (Varsayılan: Yalnızca Wi-Fi)',
      cellularLead:
        'Mobil veri üzerinden yedekleme varsayılan olarak kapalıdır. İhtiyaç duyarsanız Ayarlar altından manuel olarak etkinleştirebilirsiniz.',
      cellularDefaultLabel: 'Varsayılan: Yalnızca Wi-Fi',
      cellularDefaultDesc: 'Mobil internet paketiniz harcanmaz; yedeklemeler Wi-Fi bağlantısı sağlandığında başlar.',
      cellularOptInLabel: 'İsteğe Bağlı: Hücresel Yedekleme Açık',
      cellularOptInDesc: 'Seyahatte veya Wi-Fi dışındayken yedekleme yapmak için kendi onayınızla açabilirsiniz.',
      cellularSettingPath: 'Ayarlar → Hücresel yedekleme (Settings → Cellular backup)',
      screenLockTitle: 'Ekran Kilitliyken Yedekleme (AfterFirstUnlock)',
      screenLockLead:
        'Cihaz yeniden başlatıldıktan sonra en az bir kez kilidi açıldığında, ekran kilitliyken bile 12/24 saatlik ve Canlı yedeklemeler arka planda güvenle çalışabilir.',
      screenLockStages: [
        {
          step: '01',
          title: 'Cihaz Yeniden Başlar',
          detail: 'İlk kilit açılana kadar şifreli anahtarlara erişim kapalıdır; hiçbir arka plan aktarımı başlamaz.',
        },
        {
          step: '02',
          title: 'İlk Kilit Açılışı (AfterFirstUnlock)',
          detail: 'Cihaz kilidini bir kez açtığınızda işletim sistemi arka plan yedekleme anahtarlarını yetkilendirir.',
        },
        {
          step: '03',
          title: 'Ekran Kilitliyken Otomatik Yedek',
          detail: 'Canlı ve 12/24 saatlik zamanlanmış yedekler telefonunuz kilitliyken kesintisiz devam eder.',
        },
        {
          step: '04',
          title: 'Kurtarma Kodu Her Zaman Kilitli',
          detail: 'Kurtarma Kodunu görüntülemek, ekran açık olsa bile her seferinde biyometrik/parola doğrulaması ister.',
        },
      ],
      errorReportTitle: 'Kişisel Veri İçermeyen (PII-Free) Hata Bildirimi',
      errorReportLead:
        'Kloda arka planda hiçbir zaman sessizce telemetri veya hata günlüğü göndermez. Bir hata oluştuğunda, kişisel verileri otomatik olarak maskelenmiş tanılama raporunu önce önizlersiniz.',
      beforeLabel: 'Ham Cihaz Verisi',
      afterLabel: 'Maskelenmiş Rapor Önizlemesi',
      redactionRows: [
        { field: 'Kullanıcı Dizini', raw: '/Users/ayhan/Pictures/2026', sanitized: '<HOME>/Pictures/2026' },
        { field: 'Yerel IP Adresi', raw: '192.168.1.42:8443', sanitized: '[REDACTED_IP]:8443' },
        { field: 'E-posta Adresi', raw: 'kullanici@ornek.com', sanitized: '[REDACTED_EMAIL]' },
        { field: 'Yetki Belirteci / Sorgu', raw: 'Authorization: Bearer eyJ... ?code=91a4', sanitized: 'Authorization: [REDACTED] ?[REDACTED]' },
      ],
      manualSendNote: 'Önizlemeyi inceledikten sonra raporu e-posta ile göndermek veya GitHub Issue açmak tamamen sizin manuel kararınıza bağlıdır.',
    },
    troubleshooting: {
      lead: 'Sık karşılaşılan bağlantı, WebDAV ve yeniden kurulum senaryoları için doğrulama adımları:',
      causeLabel: 'Olası Neden',
      resolutionLabel: 'Çözüm Adımları',
      items: [
        {
          id: 'remote-offline',
          category: 'Uzak Bağlantı',
          symptom: 'Ev dışındayken eşleşmiş bilgisayar çevrimdışı (offline) görünüyor',
          cause: 'Uzaktan PC Erişimi (Cloudflare / TURN) iki cihazdan birinde kapalı olabilir veya masaüstü uygulaması sistem tepsisinde çalışmıyor olabilir.',
          steps: [
            'Hem Kloda Mobil hem de Kloda Masaüstü uygulamasında Ayarlar → Uzaktan PC Erişimi (Cloudflare / TURN) seçeneğinin açık olduğunu doğrulayın.',
            'Kloda Masaüstü uygulamasının bilgisayarınızda açık olduğundan ve macOS menü çubuğunda ya da Windows sistem tepsisinde çalıştığından emin olun.',
            'Bilgisayarın uyku moduna geçmediğini ve internet bağlantısının aktif olduğunu kontrol edin.',
          ],
        },
        {
          id: 'webdav-404-412',
          category: 'WebDAV / Router',
          symptom: 'Router WebDAV hedefi 404 veya 412 hatası döndürüyor',
          cause: 'Router WebDAV sunucusu belirtilen alt klasörü kök dışında bulamıyor veya kullanıcının klasör oluşturma (MKCOL) yetkisi eksik olabilir.',
          steps: [
            'Paylaşım köküne doğrudan yedekleme yapmak için hedef yol (target path) alanını tamamen boş bırakın.',
            'Özel bir alt klasör kullanacaksanız, router yönetim panelinden WebDAV kullanıcısının MKCOL yazma/klasör oluşturma iznine sahip olduğunu doğrulayın.',
            'Bağlantı testi yaparak yazma iznini yeniden doğrulayın.',
          ],
        },
        {
          id: 'ios-fresh-install',
          category: 'iOS / Yeniden Kurulum',
          symptom: 'iOS cihazında temiz kurulumla yeniden eşleştirme yapmak istiyorum',
          cause: 'iOS Keychain kayıtları uygulama kaldırıldığında bazı durumlarda sistemde kalabilir; Kloda bu durumu otomatik yönetir.',
          steps: [
            'Kloda’yı iOS cihazınızdan kaldırıp App Store’dan yeniden kurun.',
            'İlk açılışta Kloda eski Keychain kayıtlarını otomatik olarak temizleyerek temiz bir eşleştirme durumu oluşturur.',
            'Ardından Masaüstü uygulamasından yeni bir QR kod okutarak eşleştirmeyi yeniden tamamlayın.',
          ],
        },
      ],
    },
    licenseSupport: {
      lead: 'Kloda açık kaynaklı özgür bir yazılımdır. Lisans, gizlilik, güvenlik ve sorun bildirimi belgelerine aşağıdan doğrudan ulaşabilirsiniz.',
      resources: [
        {
          label: 'LICENSE (GNU AGPLv3 + Bölüm 7)',
          description: 'Bölüm 7 Atıf Koşulları dâhil tam açık kaynak lisans metni.',
          href: 'https://github.com/ayhanblt/kloda/blob/main/LICENSE',
        },
        {
          label: 'Bildirimler ve Ticari Marka (TRADEMARK.md)',
          description: 'Üçüncü taraf bildirimleri (NOTICE) ve Kloda ticari marka kullanım ilkeleri.',
          href: 'https://github.com/ayhanblt/kloda/blob/main/TRADEMARK.md',
        },
        {
          label: 'Gizlilik Politikası',
          description: 'Veri işleme, Cloudflare TURN, AdMob onayı ve GDPR/KVKK hakları.',
          href: '/privacy/',
          internalRoute: 'privacy',
        },
        {
          label: 'Kullanım Koşulları',
          description: 'Kullanıcı sorumlulukları, Kurtarma Kodu ve garanti reddi.',
          href: '/terms/',
          internalRoute: 'terms',
        },
        {
          label: 'SECURITY.md',
          description: 'Güvenlik açıklarının sorumlu ve gizli bildirimi için yönergeler.',
          href: 'https://github.com/ayhanblt/kloda/blob/main/SECURITY.md',
        },
        {
          label: 'Destek ve GitHub Issues',
          description: 'Desteklenen V1 platformları, hata kaydı ve ayhanbulut91@gmail.com iletişimi.',
          href: '/support/',
          internalRoute: 'support',
        },
      ],
    },
  },
  en: {
    title: 'Kloda Documentation',
    subtitle:
      'Kloda is a local-first, end-to-end encrypted photo and file backup platform for Android, iOS, macOS, and Windows 11. Your media and documents transfer directly between your devices and your own storage destinations — with zero central servers storing your files, credentials, or keys.',
    updatedDate: 'December 2026',
    meta: [
      { label: 'Version', value: 'V1 (1.0.x)' },
      { label: 'Platforms', value: 'Android · iOS · macOS · Windows 11' },
      { label: 'Source Doc', value: 'docs/DOCUMENTATION.md', href: 'https://github.com/ayhanblt/kloda/blob/main/docs/DOCUMENTATION.md' },
    ],
    tocTitle: 'Contents',
    sections: [
      { id: 'architecture-security', number: '01', heading: '1. Architecture & Security Model', shortTitle: '1. Architecture & Security' },
      { id: 'installation', number: '02', heading: '2. Installation', shortTitle: '2. Installation' },
      { id: 'quick-start', number: '03', heading: '3. Quick Start', shortTitle: '3. Quick Start' },
      { id: 'v1-destinations', number: '04', heading: '4. Supported V1 Destinations', shortTitle: '4. V1 Destinations' },
      { id: 'privacy-network-background', number: '05', heading: '5. Privacy, Network & Background Behavior', shortTitle: '5. Privacy & Background' },
      { id: 'troubleshooting-faq', number: '06', heading: '6. Troubleshooting & FAQ', shortTitle: '6. Troubleshooting' },
      { id: 'license-support', number: '07', heading: '7. License & Support', shortTitle: '7. License & Support' },
    ],
    architecture: {
      lead: 'Kloda operates on a zero-central-server model with no central file server, user database, or OAuth token broker.',
      zeroCentralTitle: 'Zero Central Storage',
      zeroCentralBody:
        'Your photos, videos, destination credentials, and pairing keys are never sent to or stored on developer servers. Transfers move directly between your mobile device and the destination you control.',
      transportTitle: 'Direct PC Pairing: LAN-First & Optional Remote PC Access',
      transportLead:
        'Mobile and Desktop establish mutual trust via QR code pairing and SPKI-pinned TLS 1.3 mTLS (packages/pairing-native). Toggle below to inspect how LAN and Remote modes route traffic:',
      lanTabLabel: 'Local Network (LAN-First)',
      remoteTabLabel: 'Remote PC Access (Optional)',
      lanCaption: 'When on the same Wi-Fi/local network, transfers run directly between phone and PC with zero internet hops.',
      lanProtocolNote: 'SPKI-pinned TLS 1.3 mTLS · Local Wi-Fi / LAN',
      lanDetails: [
        'On the same Wi-Fi/LAN, media transfers directly at local network speed.',
        'QR pairing pins peer certificates (SPKI-pinned TLS 1.3 mTLS) so observers on the network cannot inspect traffic.',
        'Disable Settings → Remote PC Access at any time for strict LAN-only operation with zero Cloudflare requests.',
      ],
      remoteCaption: 'When away from home, Kloda can fall back to an end-to-end encrypted WebRTC DataChannel via Cloudflare signaling/TURN.',
      remoteProtocolNote: 'WebRTC DataChannel + rustls TLS 1.3 mTLS · Cloudflare TURN',
      remoteDetails: [
        'Ephemeral session descriptors encrypted with your paired peer key are exchanged via Cloudflare signaling.',
        'If direct P2P traversal fails, Cloudflare TURN relays traffic that remains end-to-end encrypted via TLS 1.3 mTLS.',
        'You can disable Remote PC Access anytime in Settings on Mobile and Desktop for strict LAN-only operation.',
      ],
      mobileNode: 'Kloda Mobile',
      routerNode: 'Local Wi-Fi / Router',
      cloudflareNode: 'Cloudflare Signaling / TURN',
      desktopNode: 'Kloda Desktop',
      lanPathLabel: 'Direct Local Stream (TLS 1.3 mTLS)',
      remotePathLabel: 'Encrypted WebRTC DataChannel (E2E mTLS)',
      e2eeNote: 'Relay nodes cannot inspect file contents',
      folderTitle: 'Human-Readable Desktop Backups',
      folderLead:
        'Kloda never traps your library inside an opaque proprietary container. Transfers stage atomically first, deduplicate cleanly, and publish as standard files you can browse in Finder or Explorer.',
      folderStages: [
        {
          path: '<BackupRoot>/<Device>/.kloda/staging/',
          role: 'Atomic Staging',
          description: 'Incoming transfers write atomically here first so interrupted uploads never corrupt published folders.',
        },
        {
          path: '<BackupRoot>/<Device>/.kloda/objects/',
          role: 'Hardlink Deduplication',
          description: 'Durable objects are deduplicated and protected via filesystem hardlinks.',
        },
        {
          path: '<BackupRoot>/<Device>/Photos/ & Files/',
          role: 'Clean Published Tree',
          description: 'Files publish into clean, human-readable Photos and Files folders ready for immediate use.',
        },
      ],
      conflictNote:
        'Non-overwriting protection: Existing files are never overwritten; name collisions automatically publish with numbered suffixes such as "name (2).ext".',
      custodyTitle: 'OS-Backed Key Custody',
      custodyLead:
        'Credentials, OAuth tokens, and pairing keys stay strictly on your device inside hardware/OS-backed secure vaults:',
      custodyItems: [
        { platform: 'Android', vault: 'Android Keystore', detail: 'Isolated in noBackupFilesDir outside cloud backups' },
        { platform: 'iOS', vault: 'Apple Keychain', detail: 'Protected by Apple Keychain and Secure Enclave' },
        { platform: 'macOS', vault: 'macOS Keychain', detail: 'Native Keychain storage for pairing keys and credentials' },
        { platform: 'Windows 11', vault: 'Windows TPM / CNG', detail: 'Hardware-backed TPM / Cryptography Next Generation vault' },
      ],
      heroImageAlt: 'Matte dark smartphone and aluminum laptop side by side on a dark slate desk for local-first backup',
      heroImageCaption: 'Local-first, zero-central-server architecture moving files directly between your own devices.',
    },
    installation: {
      lead: 'Select your platform to install Kloda Mobile or Kloda Desktop via the Mac App Store, Microsoft Store, or signed direct installers.',
      platforms: [
        {
          key: 'macos',
          label: 'macOS',
          artifact: 'Mac App Store · Kloda-1.0.0-macos-arm64.dmg',
          subtitle: 'Mac App Store or Apple Silicon / Universal direct DMG installer',
          steps: [
            {
              title: 'Install from the Mac App Store or DMG',
              detail:
                'Install Kloda with one click from the Mac App Store, or open Kloda-1.0.0-macos-arm64.dmg and drag Kloda.app onto the Applications shortcut inside the DMG window.',
            },
            { title: 'Launch Kloda', detail: 'Open Kloda from your Applications folder or Launchpad.' },
            {
              title: 'Start at login (Optional)',
              detail: 'Enable "Start Kloda at login" in Settings so your Mac stays ready to receive backups in the background.',
            },
          ],
          callout:
            'Official Mac App Store and direct DMG installers are free and contain no advertising. Closing the window keeps the receiver active quietly in the macOS menu bar tray.',
        },
        {
          key: 'windows',
          label: 'Windows 11',
          artifact: 'Microsoft Store · Kloda-1.0.0-windows-x64-setup.exe',
          subtitle: 'Microsoft Store or Windows 11 64-bit direct setup installer',
          steps: [
            {
              title: 'Install from the Microsoft Store or Setup EXE',
              detail:
                'Install Kloda directly from the Microsoft Store, or run Kloda-1.0.0-windows-x64-setup.exe and accept the Terms of Use & License.',
            },
            {
              title: 'Complete installation',
              detail: 'If using the direct installer, choose whether to create a Desktop shortcut and complete installation.',
            },
            { title: 'Launch Kloda', detail: 'Start Kloda from the Start Menu or your Desktop shortcut.' },
          ],
          callout:
            'Official Microsoft Store and direct EXE installers are free and contain no advertising. Kloda runs in the Windows system tray to stay reachable whenever paired devices connect.',
        },
        {
          key: 'mobile',
          label: 'Android & iOS',
          artifact: 'com.kloda.app',
          subtitle: 'Official Google Play & Apple App Store releases',
          steps: [
            { title: 'Install from your app store', detail: 'Download Kloda from Google Play (Android) or the Apple App Store (iOS).' },
            { title: 'Grant selected permissions', detail: 'Approve only the photo library or folder permissions needed for your chosen backup sources.' },
            { title: 'Connect a destination', detail: 'Pair with your computer via QR code or add any NAS, router, or cloud destination.' },
          ],
          callout:
            'Official free store releases include non-intrusive Google AdMob interstitial ads (no banner ads, strict cooldown and daily caps) shown only after completed actions.',
        },
      ],
      trayNoteTitle: 'Always-Ready Menu Bar Receiver',
      trayNoteBody: 'Even after you close the desktop window, Kloda stays active in the macOS menu bar tray ready for incoming backups.',
      installerNoteTitle: 'Signed Windows Setup & Tray Control',
      installerNoteBody: 'Standard Windows 11 installation with optional Desktop shortcut and lightweight system tray background receiver.',
      storeNoteTitle: 'No Banner Ads in Store Releases',
      storeNoteBody: 'Official mobile store builds keep screens clutter-free and show interstitials only after completed user actions under strict caps.',
    },
    quickStart: {
      lead: 'Follow these four steps to configure your sources, schedule, destination, and Recovery Code.',
      steps: [
        {
          number: '01',
          title: 'Select Sources (Mobile)',
          summary: 'Open Sources in Kloda Mobile and pick exactly what you want backed up.',
          highlights: ['Full Photo Library', 'Specific Photo Albums', 'Selected device folders and documents'],
        },
        {
          number: '02',
          title: 'Choose Schedule',
          summary: 'Choose between Live automatic syncing or predictable Scheduled intervals.',
          highlights: ['Live: Automatic background sync when eligible', 'Scheduled: Every 12h or 24h at your chosen local start time'],
        },
        {
          number: '03',
          title: 'Add a Destination',
          summary: 'Pair with Kloda Desktop over QR code or configure a NAS, router, or cloud storage target.',
          highlights: [
            'PC Desktop: Open Kloda on Mac/Windows, go to Pairing, scan the QR code from Mobile, and approve the backup folder on Desktop.',
            'NAS / Router / Cloud: Go to Connections → Add and configure any supported V1 destination.',
          ],
        },
        {
          number: '04',
          title: 'Save Your Recovery Code',
          summary: 'Open Settings → Recovery Code (protected by biometrics/passcode) and store it safely offline.',
          highlights: ['Because Kloda has no central server, your offline Recovery Code is the only way to recover local credentials.'],
        },
      ],
      pairingImageAlt: 'Smartphone angled toward a laptop display for secure QR code device pairing',
      pairingImageCaption: 'Scan once to establish SPKI-pinned TLS 1.3 mTLS trust and approve your Desktop backup folder.',
      scheduleVisualTitle: 'Flexible Backup Cadence',
      liveModeTitle: 'Live Sync',
      liveModeBody: 'Automatically backs up new media in the background whenever Wi-Fi and device conditions are eligible.',
      scheduledModeTitle: 'Scheduled (12h / 24h)',
      scheduledModeBody: 'Runs reliably every 12 or 24 hours starting at your chosen local time of day.',
      recoveryVisualTitle: 'Biometric-Protected Recovery Code',
      recoveryVisualBody: 'Viewing your Recovery Code always requires biometric authentication or your device passcode.',
      recoveryCodeSampleLabel: 'Settings → Recovery Code · Store Offline',
    },
    destinations: {
      lead: 'Kloda V1 supports nine storage destinations natively — spanning direct PC transfers, local network shares, self-hosted servers, and OAuth 2.0 PKCE clouds.',
      filters: [
        { key: 'all', label: 'All (9)' },
        { key: 'desktop_lan', label: 'Desktop & LAN' },
        { key: 'protocols', label: 'Server Protocols' },
        { key: 'cloud', label: 'Cloud (OAuth 2.0 PKCE)' },
      ],
      columns: {
        destination: 'Destination',
        protocol: 'Transport / Auth',
        notes: 'Technical Notes',
      },
      items: [
        {
          name: 'PC Desktop (LAN / Remote)',
          category: 'desktop_lan',
          categoryLabel: 'Desktop & LAN',
          transport: 'TLS 1.3 mTLS / WebRTC',
          notes: 'Direct TLS 1.3 mTLS on local network; optional end-to-end encrypted WebRTC remote fallback.',
        },
        {
          name: 'SMB (SMB3)',
          category: 'desktop_lan',
          categoryLabel: 'Desktop & LAN',
          transport: 'Encrypted SMB3',
          notes: 'Encrypted local network share backup and restore for NAS units and home file servers.',
        },
        {
          name: 'WebDAV',
          category: 'protocols',
          categoryLabel: 'Server Protocol',
          transport: 'HTTP(S) WebDAV',
          notes: 'Supports root shares (empty path) and automatic MKCOL folder creation (router/NAS friendly).',
        },
        {
          name: 'SFTP',
          category: 'protocols',
          categoryLabel: 'Server Protocol',
          transport: 'SSH Key / Password',
          notes: 'SSH key or password authentication with server host-key fingerprint probing.',
        },
        {
          name: 'FTPS',
          category: 'protocols',
          categoryLabel: 'Server Protocol',
          transport: 'Explicit / Implicit TLS',
          notes: 'Explicit and Implicit TLS with certificate pinning and verification.',
        },
        {
          name: 'Nextcloud',
          category: 'protocols',
          categoryLabel: 'Server Protocol',
          transport: 'Native WebDAV',
          notes: 'Native Nextcloud WebDAV integration for self-hosted or managed instances.',
        },
        {
          name: 'Dropbox',
          category: 'cloud',
          categoryLabel: 'Cloud (PKCE)',
          transport: 'OAuth 2.0 PKCE',
          notes: 'OAuth 2.0 PKCE public client supporting app-folder and user backup & restore.',
        },
        {
          name: 'Microsoft OneDrive',
          category: 'cloud',
          categoryLabel: 'Cloud (PKCE)',
          transport: 'OAuth 2.0 PKCE',
          notes: 'OAuth 2.0 PKCE with chunked upload sessions and SHA-256 integrity verification.',
        },
        {
          name: 'Yandex Disk',
          category: 'cloud',
          categoryLabel: 'Cloud (PKCE)',
          transport: 'OAuth 2.0 PKCE',
          notes: 'OAuth 2.0 PKCE with non-overwriting uploads and async polling.',
        },
      ],
      vaultImageAlt: 'Matte black home NAS enclosure alongside a brushed aluminum external SSD on dark stone',
      vaultImageCaption: 'Your home NAS, USB router share, SFTP/WebDAV server, or cloud storage — managed from one unified app.',
    },
    behavior: {
      lead: 'Kloda ships with privacy-preserving and bandwidth-safe defaults for cellular networks, locked screens, and diagnostic reports.',
      cellularTitle: 'Cellular Data Policy (Wi-Fi Only by Default)',
      cellularLead:
        'Mobile data backups are disabled by default to protect your data plan. Opt in manually whenever needed.',
      cellularDefaultLabel: 'Default: Wi-Fi Only',
      cellularDefaultDesc: 'Cellular traffic stays at zero; scheduled and Live transfers wait for Wi-Fi.',
      cellularOptInLabel: 'Opt-In: Cellular Backup Enabled',
      cellularOptInDesc: 'Explicitly allow backups over mobile data when traveling away from Wi-Fi.',
      cellularSettingPath: 'Settings → Cellular backup',
      screenLockTitle: 'Screen-Locked Backups (AfterFirstUnlock)',
      screenLockLead:
        'Once your phone has been unlocked once after rebooting, automatic 12h/24h and Live backups can run reliably while the screen is locked.',
      screenLockStages: [
        {
          step: '01',
          title: 'Device Reboots',
          detail: 'Keychain/Keystore entries stay locked before first unlock; background jobs wait.',
        },
        {
          step: '02',
          title: 'First Unlock (AfterFirstUnlock)',
          detail: 'Unlocking the device once grants OS permission for background backup operations.',
        },
        {
          step: '03',
          title: 'Screen-Locked Automatic Sync',
          detail: '12h/24h scheduled and Live backups run cleanly even while the screen is locked.',
        },
        {
          step: '04',
          title: 'Recovery Code Stays Gated',
          detail: 'Viewing your Recovery Code always requires fresh biometric or passcode verification.',
        },
      ],
      errorReportTitle: 'PII-Free Error Reporting',
      errorReportLead:
        'Kloda never uploads telemetry silently. If an error occurs, you can preview a sanitized diagnostic summary before deciding whether to share it.',
      beforeLabel: 'Raw Local Context',
      afterLabel: 'Sanitized Diagnostic Preview',
      redactionRows: [
        { field: 'Home Path', raw: '/Users/alex/Photos/2026', sanitized: '<HOME>/Photos/2026' },
        { field: 'Local IP', raw: '192.168.1.42:8443', sanitized: '[REDACTED_IP]:8443' },
        { field: 'Email Address', raw: 'user@example.com', sanitized: '[REDACTED_EMAIL]' },
        { field: 'Tokens & Queries', raw: 'Authorization: Bearer eyJ... ?code=91a4', sanitized: 'Authorization: [REDACTED] ?[REDACTED]' },
      ],
      manualSendNote: 'Sending the sanitized summary via email or opening a GitHub issue is always manual and requires your explicit action.',
    },
    troubleshooting: {
      lead: 'Actionable steps for the most common remote connectivity, router WebDAV, and iOS reinstall scenarios:',
      causeLabel: 'Likely Cause',
      resolutionLabel: 'Resolution Steps',
      items: [
        {
          id: 'remote-offline',
          category: 'Remote Connectivity',
          symptom: 'PC shows offline when away from home',
          cause: 'Remote PC Access (Cloudflare / TURN) may be disabled on Mobile or Desktop, or Kloda Desktop is not running in the tray/menu bar.',
          steps: [
            'Verify that Settings → Remote PC Access (Cloudflare / TURN) is enabled on both Kloda Mobile and Kloda Desktop.',
            'Ensure Kloda Desktop is running in the macOS menu bar tray or Windows system tray.',
            'Confirm the host computer is awake and connected to the internet.',
          ],
        },
        {
          id: 'webdav-404-412',
          category: 'WebDAV / Router',
          symptom: 'Router WebDAV returns 404 or 412',
          cause: 'The router WebDAV daemon may expect the share root or lack MKCOL directory creation permissions for the configured user.',
          steps: [
            'Leave the target path field empty to back up directly to the WebDAV share root.',
            'If using a custom subdirectory, verify in your router admin UI that the WebDAV user has MKCOL write permissions.',
            'Re-run the connection test to confirm directory access.',
          ],
        },
        {
          id: 'ios-fresh-install',
          category: 'iOS / Reinstall',
          symptom: 'Need to move to a fresh install on iOS',
          cause: 'Stale iOS Keychain items can persist across reinstalls on iOS; Kloda handles cleanup automatically.',
          steps: [
            'Uninstall Kloda from your iOS device and reinstall it from the Apple App Store.',
            'On first launch, Kloda automatically clears stale Keychain entries to establish a clean pairing state.',
            'Pair your desktop again by scanning a fresh QR code from Kloda Desktop.',
          ],
        },
      ],
    },
    licenseSupport: {
      lead: 'Kloda is free and open-source software. Access licensing, privacy, security disclosure, and issue tracking resources below.',
      resources: [
        {
          label: 'LICENSE (GNU AGPLv3 + Section 7)',
          description: 'Full AGPL-3.0 license text including Section 7 Attribution Terms.',
          href: 'https://github.com/ayhanblt/kloda/blob/main/LICENSE',
        },
        {
          label: 'NOTICE & TRADEMARK.md',
          description: 'Third-party notices and Kloda trademark usage guidelines.',
          href: 'https://github.com/ayhanblt/kloda/blob/main/TRADEMARK.md',
        },
        {
          label: 'Privacy Policy',
          description: 'Local transfers, Cloudflare TURN disclosures, AdMob consent, and GDPR/KVKK rights.',
          href: '/privacy/',
          internalRoute: 'privacy',
        },
        {
          label: 'Terms of Use',
          description: 'User responsibilities, Recovery Code custody, and warranty disclaimer.',
          href: '/terms/',
          internalRoute: 'terms',
        },
        {
          label: 'SECURITY.md',
          description: 'Guidelines for privately reporting security vulnerabilities.',
          href: 'https://github.com/ayhanblt/kloda/blob/main/SECURITY.md',
        },
        {
          label: 'Support & GitHub Issues',
          description: 'Supported V1 platforms, issue reporting, and ayhanbulut91@gmail.com.',
          href: '/support/',
          internalRoute: 'support',
        },
      ],
    },
  },
};
