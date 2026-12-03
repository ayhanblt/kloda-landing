import { Lang } from './i18n';

export type SubPageRoute = 'docs' | 'support' | 'privacy' | 'terms';

export interface PageSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SubPageDocument {
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  updatedDate: string;
  sections: PageSection[];
}

export const SUBPAGE_DOCUMENTS: Record<SubPageRoute, Record<Lang, SubPageDocument>> = {
  docs: {
    tr: {
      title: 'Dokümantasyon',
      subtitle:
        'Kloda kurulum rehberi, cihaz eşleştirme adımları, depolama protokolleri ve sorun giderme belgeleri bu sayfada yer alacaktır.',
      seoTitle: 'Dokümantasyon — Kloda',
      seoDescription:
        'Kloda açık kaynaklı yerel öncelikli yedekleme uygulaması için kurulum, cihaz eşleştirme, depolama hedefleri ve kullanım dokümantasyonu.',
      updatedDate: '3 Aralık 2026',
      sections: [
        {
          id: 'baslangic',
          heading: '1. Başlangıç ve Kurulum',
          paragraphs: [
            'Bu bölüm yakında macOS, Windows, Android ve iOS için adım adım kurulum yönergeleriyle doldurulacaktır.',
          ],
        },
        {
          id: 'cihaz-eslestirme',
          heading: '2. Telefon ve Bilgisayar Eşleştirme',
          paragraphs: [
            'Yerel Wi-Fi ağı üzerinden QR kod ile güvenli eşleştirme ve yedek klasörü yetkilendirme adımları burada yer alacaktır.',
          ],
        },
        {
          id: 'depolama-hedefleri',
          heading: '3. Depolama Hedefleri ve Protokoller',
          paragraphs: [
            'SMB, WebDAV, SFTP, FTPS, harici disk ve kendi bulut hedeflerinin yapılandırma ayrıntıları bu bölümde paylaşılacaktır.',
          ],
        },
        {
          id: 'sorun-giderme',
          heading: '4. Hata Çözümleri ve Sık Sorulanlar',
          paragraphs: [
            'Eşleştirme, ağ erişimi, dosya doğrulama ve geri yükleme sırasında karşılaşılabilecek durumlar için çözüm rehberleri yakında eklenecektir.',
          ],
        },
      ],
    },
    en: {
      title: 'Documentation',
      subtitle:
        'Installation guides, device pairing walkthroughs, storage protocol references, and troubleshooting documentation for Kloda will live here.',
      seoTitle: 'Documentation — Kloda',
      seoDescription:
        'Official documentation for Kloda open-source, local-first backup including setup, device pairing, storage targets, and troubleshooting.',
      updatedDate: 'December 3, 2026',
      sections: [
        {
          id: 'getting-started',
          heading: '1. Getting Started & Installation',
          paragraphs: [
            'Step-by-step installation instructions for macOS, Windows, Android, and iOS will be published in this section soon.',
          ],
        },
        {
          id: 'device-pairing',
          heading: '2. Phone & Computer Pairing',
          paragraphs: [
            'Details on secure local Wi-Fi QR pairing and backup folder approval on Kloda Desktop will be documented here.',
          ],
        },
        {
          id: 'storage-targets',
          heading: '3. Storage Destinations & Protocols',
          paragraphs: [
            'Configuration guides for SMB, WebDAV, SFTP, FTPS, external drives, and self-hosted cloud targets will appear in this section.',
          ],
        },
        {
          id: 'troubleshooting',
          heading: '4. Troubleshooting & FAQ',
          paragraphs: [
            'Grouped guidance for pairing, local network discovery, verification, and restore issues will be added here.',
          ],
        },
      ],
    },
  },
  support: {
    tr: {
      title: 'Destek ve Yardım',
      subtitle:
        'Kloda kurulumu, yedekleme hedefleri veya karşılaştığınız teknik sorunlar için yardım kanalları ve temel kontrol adımları aşağıda yer almaktadır.',
      seoTitle: 'Destek ve Yardım — Kloda',
      seoDescription:
        'Kloda yedekleme uygulaması için destek kanalları, hata bildirimi, topluluk yardımı ve sık karşılaşılan sorular.',
      updatedDate: '3 Aralık 2026',
      sections: [
        {
          id: 'yardim-kanallari',
          heading: '1. Yardım ve Topluluk Kanalları',
          paragraphs: [
            'Kloda açık kaynaklı bir projedir. Hata bildirimleri, özellik önerileri ve kurulum soruları için GitHub deposu üzerindeki Issues ve Discussions bölümlerini kullanabilirsiniz.',
          ],
          bullets: [
            'GitHub Deposu: github.com/ayhanblt/kloda',
            'Hata Bildirimi: İşletim sistemi sürümü ve hata mesajıyla birlikte yeni bir Issue açabilirsiniz.',
            'Dokümantasyon: Kurulum ve protokol rehberleri için Dokümantasyon (/docs) sayfasını inceleyebilirsiniz.',
          ],
        },
        {
          id: 'hizli-kontroller',
          heading: '2. Destek Talebi Öncesi Hızlı Kontroller',
          paragraphs: [
            'Bir sorunla karşılaştığınızda aşağıdaki temel kontroller çoğu bağlantı ve aktarım problemini hızla çözmenize yardımcı olur:',
          ],
          bullets: [
            'Telefonunuz ve bilgisayarınızın aynı yerel Wi-Fi ağında olduğundan ve Kloda Masaüstü uygulamasının açık olduğundan emin olun.',
            'Bilgisayarınızda ilgili eşleşmiş cihaz için yedek klasörü izninin onaylandığını kontrol edin.',
            'QR kod süresi dolduysa masaüstü uygulamasından yeni bir eşleştirme kodu oluşturun.',
            'NAS veya uzak sunucu bağlantılarında yerel IP, port, klasör yolu ve kullanıcı bilgilerini doğrulayın.',
          ],
        },
        {
          id: 'guvenlik-bildirimi',
          heading: '3. Güvenlik Bildirimleri',
          paragraphs: [
            'Uygulamada bir güvenlik açığı tespit ederseniz, kullanıcıları korumak adına ayrıntıları herkese açık paylaşmadan önce GitHub deposundaki güvenlik bildirimi kanalı üzerinden iletmeniz önerilir.',
          ],
        },
      ],
    },
    en: {
      title: 'Support & Help',
      subtitle:
        'Find help channels, quick troubleshooting checks, and guidance for reporting issues with Kloda Desktop and Kloda Mobile.',
      seoTitle: 'Support & Help — Kloda',
      seoDescription:
        'Support resources, troubleshooting steps, and GitHub issue reporting for the open-source Kloda backup app.',
      updatedDate: 'December 3, 2026',
      sections: [
        {
          id: 'support-channels',
          heading: '1. Help & Community Channels',
          paragraphs: [
            'Kloda is developed in the open. For bug reports, feature suggestions, and setup questions, please use GitHub Issues and Discussions on our repository.',
          ],
          bullets: [
            'GitHub Repository: github.com/ayhanblt/kloda',
            'Bug Reports: Include your OS version, app version, and exact error details when opening an Issue.',
            'Documentation: Visit the Documentation (/docs) page for setup and destination guides.',
          ],
        },
        {
          id: 'quick-checks',
          heading: '2. Quick Checks Before Reporting',
          paragraphs: [
            'Running through these quick checks resolves most local network pairing and backup transfer interruptions:',
          ],
          bullets: [
            'Confirm your phone and computer are on the same local Wi-Fi network and Kloda Desktop is running.',
            'Verify that the backup destination folder has been explicitly approved for the paired device on Desktop.',
            'Generate a fresh QR code on Desktop if the previous pairing code expired.',
            'For NAS or remote targets, double-check the local IP, port, target path, and account credentials.',
          ],
        },
        {
          id: 'security-reports',
          heading: '3. Security Reports',
          paragraphs: [
            'If you discover a security vulnerability, please report it responsibly via our GitHub repository security advisory channel before public disclosure.',
          ],
        },
      ],
    },
  },
  privacy: {
    tr: {
      title: 'Gizlilik Politikası',
      subtitle:
        'Kloda yerel öncelikli bir yedekleme yazılımıdır. Bu sayfa, uygulamayı ve web sitemizi kullanırken verilerinizin nasıl korunduğuna ilişkin çerçeve metni içerir.',
      seoTitle: 'Gizlilik Politikası — Kloda',
      seoDescription:
        'Kloda açık kaynaklı, yerel öncelikli yedekleme uygulamasının gizlilik ilkeleri, veri işleme yaklaşımı ve kullanıcı hakları.',
      updatedDate: '3 Aralık 2026',
      sections: [
        {
          id: 'genel-bakis',
          heading: '1. Genel Bakış ve Yerel Öncelikli Yaklaşım',
          paragraphs: [
            'Kloda, kullanıcıların kişisel fotoğraflarını, videolarını ve belgelerini üçüncü taraf merkezi sunuculara bağımlı kalmadan kendi kontrol ettikleri cihazlara ve depolama alanlarına yedekleyebilmesi amacıyla tasarlanmıştır.',
            'Kloda geliştiricileri olarak dosya içeriklerinize, klasör yapılarınıza, cihaz içi fotoğraf arşivinize veya yedeklediğiniz belgelere erişimimiz bulunmamaktadır. Yazılım yalnızca sizin cihazlarınız ile sizin yapılandırdığınız depolama hedefleri arasında doğrudan aktarım gerçekleştirir.',
          ],
        },
        {
          id: 'toplanmayan-veriler',
          heading: '2. Toplamadığımız Veriler',
          paragraphs: [
            'Gizlilik tasarımın temel bir parçasıdır. Kloda uygulamasını kullanmak için merkezi bir kullanıcı hesabı oluşturmanız gerekmez ve aşağıdaki veriler hiçbir koşulda Kloda sunucularına aktarılmaz:',
          ],
          bullets: [
            'Yedeklediğiniz fotoğraf, video, ses ve belge dosyalarının içerikleri veya üst verileri (EXIF, konum, tarih).',
            'Yerel ağınızdaki bilgisayar, NAS veya harici disklerin kimlik bilgileri ve parola özetleri.',
            'Bağladığınız Nextcloud, WebDAV, S3 veya diğer üçüncü taraf bulut hizmetlerinin erişim anahtarları.',
            'Reklam kimlikleri, davranışsal takip çerezleri veya üçüncü taraf analitik profilleri.',
          ],
        },
        {
          id: 'cihaz-ici-saklama',
          heading: '3. Cihaz İçi Yapılandırma ve Güvenlik',
          paragraphs: [
            'Eşleştirme anahtarları, seçtiğiniz klasör yolları, zamanlama kuralları ve uzak depolama bağlantı bilgileri yalnızca kendi cihazınızın güvenli yerel depolama alanında (işletim sistemi anahtar zinciri / keystore) saklanır.',
            'Yerel Wi-Fi ağı üzerinden telefonunuz ve masaüstü alıcınız arasında kurulan bağlantılar, QR kod eşleştirmesi sırasında oluşturulan benzersiz oturum anahtarlarıyla korunur. Uygulamayı cihazınızdan kaldırdığınızda yerel yapılandırma verileri de cihazınızdan silinir.',
          ],
        },
        {
          id: 'ucuncu-taraf-hedefler',
          heading: '4. Seçtiğiniz Üçüncü Taraf Depolama Sağlayıcıları',
          paragraphs: [
            'Kloda üzerinden isteğe bağlı olarak kendi sunucunuz (Nextcloud, S3 uyumlu depolama, SFTP/WebDAV) veya mevcut bulut hesaplarınız (Google Drive, Dropbox, OneDrive vb.) ile bağlantı kurabilirsiniz.',
            'Bu tür bir hedef seçtiğinizde verileriniz cihazınızdan doğrudan ilgili sağlayıcıya aktarılır. Bu aktarımlar ve depolama koşulları, doğrudan söz konusu sağlayıcının kendi gizlilik politikasına ve hizmet şartlarına tabidir.',
          ],
        },
        {
          id: 'acik-kaynak-seffaflik',
          heading: '5. Açık Kaynak Şeffaflığı ve Denetlenebilirlik',
          paragraphs: [
            'Kloda açık kaynaklı bir projedir. Uygulamanın ağ trafiğini, depolama adaptörlerini ve cihaz içi izin kullanımını doğrudan GitHub deposu (github.com/ayhanblt/kloda) üzerinden inceleyebilir, kendi ortamınızda derleyebilir veya güvenlik bildiriminde bulunabilirsiniz.',
          ],
        },
        {
          id: 'degisiklikler-iletisim',
          heading: '6. Politika Güncellemeleri ve İletişim',
          paragraphs: [
            'Bu gizlilik politikası, yazılımın yeni özelliklerine veya yasal gereksinimlere bağlı olarak güncellenebilir. Önemli değişiklikler bu sayfada yeni güncelleme tarihiyle birlikte yayımlanır.',
            'Gizlilik uygulamalarımız hakkında sorularınız veya geri bildirimleriniz için GitHub depomuz üzerinden bizimle iletişime geçebilirsiniz.',
          ],
        },
      ],
    },
    en: {
      title: 'Privacy Policy',
      subtitle:
        'Kloda is local-first backup software. This page outlines how your privacy and personal files are protected when using the Kloda apps and website.',
      seoTitle: 'Privacy Policy — Kloda',
      seoDescription:
        'Privacy principles, local-first data handling, and transparency practices for the open-source Kloda backup application.',
      updatedDate: 'December 3, 2026',
      sections: [
        {
          id: 'overview',
          heading: '1. Overview and Local-First Architecture',
          paragraphs: [
            'Kloda is built so you can back up your personal photos, videos, and documents to devices and storage destinations under your direct control without relying on centralized intermediary servers.',
            'As the developers of Kloda, we do not have access to your file contents, folder structures, photo libraries, or archived documents. The software acts purely as a direct bridge between your devices and the destinations you configure.',
          ],
        },
        {
          id: 'data-not-collected',
          heading: '2. Data We Do Not Collect',
          paragraphs: [
            'Privacy is foundational to Kloda. You do not need to create a mandatory central account to use Kloda, and we never collect or transmit the following data to Kloda-operated servers:',
          ],
          bullets: [
            'Contents or metadata (EXIF, location, timestamps) of your backed-up photos, videos, or documents.',
            'Credentials or access tokens for your computer, NAS device, or external storage.',
            'Authentication keys for self-hosted Nextcloud, WebDAV, S3, or third-party cloud providers.',
            'Advertising identifiers, behavioral tracking cookies, or third-party analytics profiles.',
          ],
        },
        {
          id: 'local-storage',
          heading: '3. On-Device Configuration and Security',
          paragraphs: [
            'Pairing keys, selected folder paths, backup schedules, and destination configurations are stored strictly inside your device’s secure local storage (OS keychain / keystore).',
            'Direct local Wi-Fi connections between Kloda Mobile and Kloda Desktop are protected with unique pairing keys established when scanning the QR code. Uninstalling the app removes local configuration data from your device.',
          ],
        },
        {
          id: 'third-party-destinations',
          heading: '4. Third-Party Storage Providers You Choose',
          paragraphs: [
            'You may optionally connect Kloda to your own server (Nextcloud, S3-compatible storage, SMB, WebDAV, SFTP) or existing third-party cloud accounts.',
            'When you configure an external provider, files transfer directly from your device to that provider. Storage and handling on those platforms are governed by the respective provider’s privacy policy and terms.',
          ],
        },
        {
          id: 'open-source',
          heading: '5. Open-Source Transparency',
          paragraphs: [
            'Kloda is open source. You can inspect network behavior, storage adapters, and device permissions directly in our public GitHub repository (github.com/ayhanblt/kloda), build the app from source, or report security findings.',
          ],
        },
        {
          id: 'updates-contact',
          heading: '6. Policy Updates and Contact',
          paragraphs: [
            'We may revise this privacy policy as the application evolves or as legal requirements change. Updates will always be published on this page with a revised effective date.',
            'If you have questions regarding privacy or security, please reach out through our GitHub repository.',
          ],
        },
      ],
    },
  },
  terms: {
    tr: {
      title: 'Kullanım Koşulları',
      subtitle:
        'Kloda masaüstü, mobil uygulamaları ve web sitesinin kullanımına ilişkin temel şartlar ve sorumluluk çerçevesi aşağıda özetlenmiştir.',
      seoTitle: 'Kullanım Koşulları — Kloda',
      seoDescription:
        'Kloda açık kaynaklı yerel yedekleme yazılımının lisans, kullanım şartları ve sorumluluk esasları.',
      updatedDate: '3 Aralık 2026',
      sections: [
        {
          id: 'kapsam-kabul',
          heading: '1. Kapsam ve Koşulların Kabulü',
          paragraphs: [
            'Kloda uygulamasını indirerek, kurarak veya web sitemizi ziyaret ederek işbu Kullanım Koşulları’nı kabul etmiş sayılırsınız. Bu metin taslak niteliğindedir ve nihai hukuki metinle güncellenebilir.',
            'Kloda, kişisel ve ticari olmayan ya da açık kaynak lisansı kapsamında izin verilen her türlü yerel ve bulut yedekleme senaryosu için sunulan bir yazılımdır.',
          ],
        },
        {
          id: 'acik-kaynak-lisans',
          heading: '2. Açık Kaynak Lisansı ve Fikri Mülkiyet',
          paragraphs: [
            'Kloda’nın kaynak kodu GitHub (github.com/ayhanblt/kloda) üzerinde açık kaynak lisansı altında paylaşılmaktadır. Yazılımı kopyalama, değiştirme ve dağıtma haklarınız ilgili depoda belirtilen lisans hükümlerine tabidir.',
            'Kloda markası, logosu ve görsel kimlik unsurları proje sahiplerine aittir; açık kaynak lisansı marka adının izinsiz ticari kullanımı hakkını doğurmaz.',
          ],
        },
        {
          id: 'kullanici-sorumluluklari',
          heading: '3. Kullanıcının Veri ve Yedekleme Sorumluluğu',
          paragraphs: [
            'Kloda yerel öncelikli bir araç olduğu için dosyalarınızın depolanması, yedekleme hedeflerinin erişilebilirliği ve ağ güvenliği doğrudan kullanıcının kontrolündedir:',
          ],
          bullets: [
            'Hedef bilgisayar, NAS cihazı, harici disk veya bulut hesabınızda yeterli depolama alanı ve erişim izni bulundurmak.',
            'Kritik ve telafisi zor veriler için yedeklerin düzenli olarak doğrulandığından emin olmak.',
            'Bağladığınız üçüncü taraf bulut hizmetlerinin kullanım sınırlarına ve kurallarına uymak.',
          ],
        },
        {
          id: 'garanti-reddi',
          heading: '4. "Olduğu Gibi" Sunum ve Sorumluluğun Sınırlandırılması',
          paragraphs: [
            'Kloda, yürürlükteki kanunların izin verdiği azami ölçüde "olduğu gibi" (as-is) ve açık ya da zımni herhangi bir garanti verilmeksizin sunulmaktadır.',
            'Donanım arızaları, ağ kesintileri, üçüncü taraf bulut hizmetlerinden kaynaklanan aksaklıklar veya yanlış klasör yapılandırmalarından doğabilecek veri kayıplarından Kloda geliştiricileri sorumlu tutulamaz.',
          ],
        },
        {
          id: 'guncellemeler',
          heading: '5. Yazılım ve Koşul Güncellemeleri',
          paragraphs: [
            'Kloda zaman içinde yeni özellikler, güvenlik iyileştirmeleri veya platform güncellemeleri alabilir. Bu koşullarda yapılan değişiklikler bu sayfada yayımlandığı tarihten itibaren geçerli olur.',
          ],
        },
      ],
    },
    en: {
      title: 'Terms of Use',
      subtitle:
        'Below is the framework of terms, licensing, and responsibilities governing the use of Kloda desktop apps, mobile apps, and website.',
      seoTitle: 'Terms of Use — Kloda',
      seoDescription:
        'Licensing, usage terms, and user responsibilities for the open-source Kloda local-first backup software.',
      updatedDate: 'December 3, 2026',
      sections: [
        {
          id: 'scope-acceptance',
          heading: '1. Scope and Acceptance of Terms',
          paragraphs: [
            'By downloading, installing, or using Kloda or visiting our website, you agree to these Terms of Use. This text serves as a structured placeholder draft until finalized.',
            'Kloda is distributed as local-first backup software for personal and permitted open-source use cases across your devices and storage destinations.',
          ],
        },
        {
          id: 'open-source-license',
          heading: '2. Open-Source License and Intellectual Property',
          paragraphs: [
            'Kloda’s source code is published publicly on GitHub (github.com/ayhanblt/kloda) under its open-source license. Your rights to copy, modify, and redistribute the software are governed by the license file in the repository.',
            'The Kloda name, logo, and visual brand marks remain the property of the project maintainers and may not be used to misrepresent unofficial builds.',
          ],
        },
        {
          id: 'user-responsibilities',
          heading: '3. User Data and Backup Responsibilities',
          paragraphs: [
            'Because Kloda operates directly on your devices and storage without centralized Kloda hosting, you remain responsible for:',
          ],
          bullets: [
            'Maintaining adequate storage space and permissions on your computer, NAS, external drive, or cloud account.',
            'Periodically verifying critical archives to ensure backups meet your personal retention needs.',
            'Complying with the terms and quotas of any third-party cloud providers you choose to connect.',
          ],
        },
        {
          id: 'disclaimer',
          heading: '4. "As-Is" Provision and Limitation of Liability',
          paragraphs: [
            'To the maximum extent permitted by applicable law, Kloda is provided "as is" without warranties of any kind, whether express or implied.',
            'The Kloda maintainers are not liable for data loss resulting from hardware failures, network interruptions, third-party cloud outages, or misconfigured local destinations.',
          ],
        },
        {
          id: 'changes',
          heading: '5. Software and Terms Updates',
          paragraphs: [
            'Kloda may release periodic software updates, bug fixes, and feature enhancements. Revisions to these terms take effect upon publication on this page.',
          ],
        },
      ],
    },
  },
};
