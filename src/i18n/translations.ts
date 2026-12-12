import { DE, ES, FR, IT, PT, RU } from './locales/european';
import { HI, JA, KO, ZH } from './locales/asian';
import { resolveAutoLocalized } from './translationStore';

export type UIKey =
  | 'nav.home'
  | 'nav.organisms'
  | 'nav.viruses'
  | 'nav.humanBiology'
  | 'nav.cellMolecular'
  | 'nav.genetics'
  | 'nav.ecology'
  | 'nav.biochemistry'
  | 'nav.grade9'
  | 'nav.discover'
  | 'nav.search'
  | 'nav.tools'
  | 'nav.settings'
  | 'nav.language'
  | 'nav.labs'
  | 'hero.title'
  | 'hero.subtitle'
  | 'hero.searchPlaceholder'
  | 'hero.searchButton'
  | 'hero.exploreCta'
  | 'hero.grade9Cta'
  | 'home.factOfDay'
  | 'home.discoverToday'
  | 'home.popularResearch'
  | 'home.interactiveLab'
  | 'home.categoriesTitle'
  | 'home.openEntry'
  | 'home.newRandom'
  | 'common.play'
  | 'common.pause'
  | 'common.restart'
  | 'common.speed'
  | 'common.annotations'
  | 'common.stepByStep'
  | 'common.nextStep'
  | 'common.prevStep'
  | 'common.sources'
  | 'common.lastUpdated'
  | 'common.reliability'
  | 'common.addFavorite'
  | 'common.favorited'
  | 'common.addNote'
  | 'common.share'
  | 'common.copied'
  | 'common.back'
  | 'common.all'
  | 'common.filter'
  | 'common.noResults'
  | 'common.loading'
  | 'common.compare'
  | 'common.close'
  | 'common.previous'
  | 'common.next'
  | 'common.darkTheme'
  | 'common.lightTheme'
  | 'organisms.title'
  | 'organisms.subtitle'
  | 'organisms.taxonomyTree'
  | 'organisms.visualExplorer'
  | 'organisms.treeView'
  | 'organisms.searchCategory'
  | 'organisms.speciesCount'
  | 'organisms.subgroupsCount'
  | 'organisms.browseAll'
  | 'organisms.habitat'
  | 'organisms.nutrition'
  | 'organisms.evolution'
  | 'organisms.origin'
  | 'organisms.anatomy'
  | 'organisms.physiology'
  | 'organisms.cellStructure'
  | 'organisms.genetics'
  | 'organisms.reproduction'
  | 'organisms.metabolism'
  | 'organisms.lifeCycle'
  | 'organisms.ecology'
  | 'organisms.behavior'
  | 'organisms.simulation'
  | 'viruses.title'
  | 'viruses.subtitle'
  | 'viruses.livingDebate'
  | 'viruses.structure'
  | 'viruses.transmission'
  | 'viruses.entry'
  | 'viruses.replication'
  | 'viruses.hosts'
  | 'viruses.researchHistory'
  | 'human.title'
  | 'human.subtitle'
  | 'human.selectOrgan'
  | 'human.organDetails'
  | 'human.systemsCount'
  | 'human.anatomyLab'
  | 'human.circAll'
  | 'human.circPulmonary'
  | 'human.circSystemic'
  | 'human.organLocation'
  | 'human.organRole'
  | 'human.organStructure'
  | 'human.organRelation'
  | 'human.organScience'
  | 'molecules.title'
  | 'molecules.subtitle'
  | 'molecules.inorganic'
  | 'molecules.organic'
  | 'molecules.formula'
  | 'molecules.molarMass'
  | 'molecules.atoms'
  | 'molecules.functions'
  | 'molecules.occurrence'
  | 'molecules.importance'
  | 'molecules.clickAtom'
  | 'molecules.rotateHint'
  | 'test.selectSize'
  | 'test.selectDifficulty'
  | 'test.easy'
  | 'test.medium'
  | 'test.hard'
  | 'grade9.history'
  | 'search.title'
  | 'search.placeholder'
  | 'search.history'
  | 'search.popular'
  | 'search.resultsCount'
  | 'tools.favorites'
  | 'tools.compare'
  | 'tools.glossary'
  | 'tools.learningPaths'
  | 'tools.flashcards'
  | 'tools.notes'
  | 'tools.dailyMission'
  | 'tools.feature'
  | 'tools.domainKingdom'
  | 'tools.genome'
  | 'tools.clickReveal'
  | 'tools.noteTitlePlaceholder'
  | 'tools.markDone'
  | 'settings.title'
  | 'settings.subtitle'
  | 'settings.appearance'
  | 'settings.themeLight'
  | 'settings.themeDark'
  | 'settings.themeSystem'
  | 'settings.density'
  | 'settings.densityComfortable'
  | 'settings.densityCompact'
  | 'settings.autoPlay'
  | 'settings.language'
  | 'settings.currentLanguage'
  | 'settings.accessibility'
  | 'settings.fontSize'
  | 'settings.fontNormal'
  | 'settings.fontLarge'
  | 'settings.fontXLarge'
  | 'settings.reduceMotion'
  | 'settings.highContrast'
  | 'settings.enhancedFocus'
  | 'settings.personalization'
  | 'settings.clearSearchHistory'
  | 'settings.clearGrade9Progress'
  | 'settings.clearFavorites'
  | 'settings.learningDefaults'
  | 'lang.title'
  | 'lang.searchPlaceholder'
  | 'lang.coverageFull'
  | 'lang.coveragePartial'
  | 'lang.aiTranslateBtn'
  | 'lang.aiTranslating';

export type Dict = Record<UIKey, string>;

const TR: Dict = {
  'nav.home': 'Ana Sayfa',
  'nav.organisms': 'Canlılar',
  'nav.viruses': 'Virüsler',
  'nav.humanBiology': 'İnsan Biyolojisi',
  'nav.cellMolecular': 'Hücre & Moleküler',
  'nav.genetics': 'Genetik',
  'nav.ecology': 'Ekoloji',
  'nav.biochemistry': 'Biyokimya',
  'nav.grade9': '9. Sınıf Biyoloji',
  'nav.discover': 'Keşfet',
  'nav.search': 'Arama',
  'nav.tools': 'Araçlar',
  'nav.settings': 'Ayarlar',
  'nav.language': 'Language',
  'nav.labs': '3D Lablar',
  'hero.title': 'BİYOSFERİN TÜM SIRLARINI KEŞFET.',
  'hero.subtitle': 'En küçük molekülden en karmaşık canlıya kadar biyolojinin her alanını keşfet.',
  'hero.searchPlaceholder': 'Canlı, virüs, organ veya molekül ara (ör. Halobacterium, ATP, Kalp)...',
  'hero.searchButton': 'Ara',
  'hero.exploreCta': 'Ansiklopediyi Keşfet',
  'hero.grade9Cta': '9. Sınıf Biyoloji (Maarif Modeli)',
  'home.factOfDay': 'Günün Biyoloji Bilgisi',
  'home.discoverToday': 'Bugün Keşfet',
  'home.popularResearch': 'Popüler Araştırmalar',
  'home.interactiveLab': 'İnteraktif Biyoloji Laboratuvarı',
  'home.categoriesTitle': 'Biyoloji Evreni Kategorileri',
  'home.openEntry': 'İncele',
  'home.newRandom': 'Yeni Rastgele Öneri',
  'common.play': 'Başlat',
  'common.pause': 'Durdur',
  'common.restart': 'Yeniden Başlat',
  'common.speed': 'Hız',
  'common.annotations': 'Açıklama Modu',
  'common.stepByStep': 'Adım Adım İncele',
  'common.nextStep': 'Sonraki Adım',
  'common.prevStep': 'Önceki Adım',
  'common.sources': 'Bilimsel Kaynaklar ve Doğrulama',
  'common.lastUpdated': 'Son güncelleme',
  'common.reliability': 'Güvenilirlik',
  'common.addFavorite': 'Favorilere Ekle',
  'common.favorited': 'Favorilerde',
  'common.addNote': 'Not Ekle',
  'common.share': 'Paylaş',
  'common.copied': 'Bağlantı Kopyalandı',
  'common.back': 'Geri Dön',
  'common.all': 'Tümü',
  'common.filter': 'Filtrele',
  'common.noResults': 'Aradığınız kriterlere uygun bilimsel kayıt bulunamadı.',
  'common.loading': 'Yükleniyor...',
  'common.compare': 'Karşılaştır',
  'common.close': 'Kapat',
  'common.previous': 'Önceki',
  'common.next': 'Sonraki',
  'common.darkTheme': 'Koyu Tema',
  'common.lightTheme': 'Açık Tema',
  'organisms.title': 'Canlılar Ansiklopedisi',
  'organisms.subtitle': 'Üç üst âlemden (Bacteria, Archaea, Eukarya) tür basamağına kadar bilimsel taksonomi ağacı.',
  'organisms.taxonomyTree': 'Taksonomik Sınıflandırma Ağacı',
  'organisms.habitat': 'Habitat',
  'organisms.nutrition': 'Beslenme',
  'organisms.evolution': 'Evrimsel Geçmiş',
  'organisms.origin': 'Köken',
  'organisms.anatomy': 'Anatomi ve Morfoloji',
  'organisms.physiology': 'Fizyoloji',
  'organisms.cellStructure': 'Hücre Yapısı',
  'organisms.genetics': 'Genetik ve Kromozom Yapısı',
  'organisms.reproduction': 'Üreme Şekli',
  'organisms.metabolism': 'Metabolizma',
  'organisms.lifeCycle': 'Yaşam Döngüsü',
  'organisms.ecology': 'Ekolojik Rol',
  'organisms.behavior': 'Davranış ve Adaptasyonlar',
  'organisms.simulation': 'Biyolojik Süreç Simülasyonu',
  'viruses.title': 'Virüsler Ansiklopedisi',
  'viruses.subtitle': 'ICTV sınıflandırmasına göre DNA, RNA, zarflı, zarfsız ve bakteriyofaj virüsleri.',
  'viruses.livingDebate': 'Canlılık Sınıflandırması Tartışması',
  'viruses.structure': 'Yapı ve Kapsid Mimarisi',
  'viruses.transmission': 'Bulaşma Yolları',
  'viruses.entry': 'Hücreye Giriş Mekanizması',
  'viruses.replication': 'Çoğalma Döngüsü',
  'viruses.hosts': 'Bilinen Konaklar',
  'viruses.researchHistory': 'Bilimsel Araştırma Geçmişi',
  'human.title': 'İnsan Biyolojisi ve Vücut Sistemleri',
  'human.subtitle': '12 insan vücut sistemini gerçek zamanlı animasyonlar ve tıklanabilir organ haritalarıyla incele.',
  'human.selectOrgan': 'İncelemek için simülasyon veya listeden bir organ seçin',
  'human.organDetails': 'Seçili Organ Ayrıntısı',
  'human.systemsCount': '12 Vücut Sistemi',
  'molecules.title': 'Moleküller ve Biyokimya',
  'molecules.subtitle': 'İnorganik bileşiklerden nükleik asitlere kadar etkileşimli 3D atom modelleri ve kimyasal yapılar.',
  'molecules.inorganic': 'İnorganik Moleküller',
  'molecules.organic': 'Organik Moleküller',
  'molecules.formula': 'Molekül Formülü',
  'molecules.molarMass': 'Mol Kütlesi',
  'molecules.atoms': 'Atom Bileşimi',
  'molecules.functions': 'Biyolojik Görevleri',
  'molecules.occurrence': 'Bulunduğu Hücre ve Canlılar',
  'molecules.importance': 'Biyolojik Önemi',
  'molecules.clickAtom': 'Detayları görmek için 3D modeldeki bir atoma tıklayın.',
  'molecules.rotateHint': 'Sürükleyerek döndürün · Tekerlekle yakınlaştırın · Atomlara tıklayın',
  'test.selectSize': 'Test Soru Sayısı',
  'test.selectDifficulty': 'Test Zorluk Seviyesi',
  'test.easy': 'Kolay',
  'test.medium': 'Orta',
  'test.hard': 'Zor',
  'grade9.history': '9. Sınıf Kayıtlı İlerleme',
  'search.title': 'Akıllı Biyoloji Arama Motoru',
  'search.placeholder': 'Bilimsel isim, yaygın ad, eş anlamlı veya biyolojik kavram yazın...',
  'search.history': 'Arama Geçmişi',
  'search.popular': 'Popüler Aramalar',
  'search.resultsCount': 'sonuç bulundu',
  'tools.favorites': 'Favorilerim',
  'tools.compare': 'Karşılaştırma',
  'tools.glossary': 'Biyoloji Sözlüğü',
  'tools.learningPaths': 'Öğrenme Yolları',
  'tools.flashcards': 'Bilgi Kartları',
  'tools.notes': 'Notlarım',
  'tools.dailyMission': 'Günlük Görev',
  'organisms.visualExplorer': 'Görsel Keşif',
  'organisms.treeView': 'Ağaç Görünümü',
  'organisms.searchCategory': 'Kategori veya tür ara (Türkçe ya da Latince)...',
  'organisms.speciesCount': 'tür',
  'organisms.subgroupsCount': 'alt grup',
  'organisms.browseAll': 'Tüm Türleri Listele',
  'human.anatomyLab': 'İnteraktif İnsan Anatomisi Laboratuvarı',
  'human.circAll': 'Çift Dolaşım (Tümü)',
  'human.circPulmonary': 'Küçük Kan Dolaşımı',
  'human.circSystemic': 'Büyük Kan Dolaşımı',
  'human.organLocation': 'Anatomik Konum',
  'human.organRole': 'Fizyolojik Görev',
  'human.organStructure': 'Yapı ve Doku',
  'human.organRelation': 'Sistem İlişkisi',
  'human.organScience': 'Bilimsel Açıklama',
  'tools.feature': 'Özellik',
  'tools.domainKingdom': 'Üst Âlem / Âlem',
  'tools.genome': 'Genom ve Kromozom',
  'tools.clickReveal': 'Cevabı görmek için karta tıklayın',
  'tools.noteTitlePlaceholder': 'Not başlığı...',
  'tools.markDone': 'Tamamla',
  'settings.title': 'Platform Ayarları ve Erişilebilirlik',
  'settings.subtitle': 'Görünüm temasını, dil tercihini, erişilebilirlik seçeneklerini ve kişisel öğrenme verilerinizi yönetin.',
  'settings.appearance': 'Görünüm ve Tema',
  'settings.themeLight': 'Açık Tema',
  'settings.themeDark': 'Koyu Tema',
  'settings.themeSystem': 'Sistem Temasını Takip Et',
  'settings.density': 'Arayüz Yoğunluğu',
  'settings.densityComfortable': 'Rahat (Geniş)',
  'settings.densityCompact': 'Yoğun (Akademik)',
  'settings.autoPlay': 'Laboratuvar animasyonlarını otomatik başlat',
  'settings.language': 'Dil Yönetimi',
  'settings.currentLanguage': 'Aktif Arayüz Dili',
  'settings.accessibility': 'Erişilebilirlik',
  'settings.fontSize': 'Yazı Boyutu',
  'settings.fontNormal': 'Standart',
  'settings.fontLarge': 'Büyük',
  'settings.fontXLarge': 'Çok Büyük',
  'settings.reduceMotion': 'Hareketli animasyonları azalt',
  'settings.highContrast': 'Yüksek kontrast modu',
  'settings.enhancedFocus': 'Klavye gezinme odak çerçevesini güçlendir',
  'settings.personalization': 'Kişiselleştirme ve Kayıtlı Veriler',
  'settings.clearSearchHistory': 'Arama Geçmişini Temizle',
  'settings.clearGrade9Progress': '9. Sınıf İlerlemesini Sıfırla',
  'settings.clearFavorites': 'Favorileri Temizle',
  'settings.learningDefaults': 'Varsayılan Test Çöz Tercihleri',
  'lang.title': 'Dil Seçimi',
  'lang.searchPlaceholder': 'Dünya dilleri arasında ara (ör. Farsça, English, Deutsch, 日本語)...',
  'lang.coverageFull': 'Tam yerel bilimsel çeviri destekli',
  'lang.coveragePartial': 'Arayüz ve temel içerik yerel çevrili; gelişmiş detaylar için yapay zekâ çevirisi kullanılabilir.',
  'lang.aiTranslateBtn': 'Sayfayı Yapay Zekâ ile Çevir',
  'lang.aiTranslating': 'Bilimsel terminoloji korunarak çevriliyor...',
};

const EN: Dict = {
  'nav.home': 'Home',
  'nav.organisms': 'Organisms',
  'nav.viruses': 'Viruses',
  'nav.humanBiology': 'Human Biology',
  'nav.cellMolecular': 'Cell & Molecular',
  'nav.genetics': 'Genetics',
  'nav.ecology': 'Ecology',
  'nav.biochemistry': 'Biochemistry',
  'nav.grade9': '9th Grade Biology',
  'nav.discover': 'Discover',
  'nav.search': 'Search',
  'nav.tools': 'Study Tools',
  'nav.settings': 'Settings',
  'nav.language': 'Language',
  'nav.labs': '3D Labs',
  'hero.title': 'DISCOVER ALL SECRETS OF THE BIOSPHERE.',
  'hero.subtitle': 'Explore every domain of biology, from the smallest molecule to the most complex organism.',
  'hero.searchPlaceholder': 'Search organism, virus, organ, or molecule (e.g., Halobacterium, ATP, Heart)...',
  'hero.searchButton': 'Search',
  'hero.exploreCta': 'Explore Encyclopedia',
  'hero.grade9Cta': '9th Grade Biology Hub',
  'home.factOfDay': 'Biology Fact of the Day',
  'home.discoverToday': 'Discover Today',
  'home.popularResearch': 'Popular Research',
  'home.interactiveLab': 'Interactive Biology Lab',
  'home.categoriesTitle': 'Domains of the Living World',
  'home.openEntry': 'Inspect',
  'home.newRandom': 'Suggest Another',
  'common.play': 'Play',
  'common.pause': 'Pause',
  'common.restart': 'Restart',
  'common.speed': 'Speed',
  'common.annotations': 'Annotations',
  'common.stepByStep': 'Step-by-Step',
  'common.nextStep': 'Next Step',
  'common.prevStep': 'Previous Step',
  'common.sources': 'Scientific Sources & Verification',
  'common.lastUpdated': 'Last updated',
  'common.reliability': 'Reliability',
  'common.addFavorite': 'Add to Favorites',
  'common.favorited': 'Favorited',
  'common.addNote': 'Add Note',
  'common.share': 'Share',
  'common.copied': 'Link Copied',
  'common.back': 'Back',
  'common.all': 'All',
  'common.filter': 'Filter',
  'common.noResults': 'No verified biological records matched your criteria.',
  'common.loading': 'Loading...',
  'common.compare': 'Compare',
  'common.close': 'Close',
  'common.previous': 'Previous',
  'common.next': 'Next',
  'common.darkTheme': 'Dark Theme',
  'common.lightTheme': 'Light Theme',
  'organisms.title': 'Encyclopedia of Living Organisms',
  'organisms.subtitle': 'Interactive taxonomic classification tree from the three domains (Bacteria, Archaea, Eukarya) to species.',
  'organisms.taxonomyTree': 'Taxonomic Classification Tree',
  'organisms.habitat': 'Habitat',
  'organisms.nutrition': 'Nutrition',
  'organisms.evolution': 'Evolutionary History',
  'organisms.origin': 'Origin',
  'organisms.anatomy': 'Anatomy & Morphology',
  'organisms.physiology': 'Physiology',
  'organisms.cellStructure': 'Cellular Structure',
  'organisms.genetics': 'Genetics & Chromosomes',
  'organisms.reproduction': 'Reproduction',
  'organisms.metabolism': 'Metabolism',
  'organisms.lifeCycle': 'Life Cycle',
  'organisms.ecology': 'Ecological Role',
  'organisms.behavior': 'Behavior & Adaptations',
  'organisms.simulation': 'Biological Process Simulation',
  'viruses.title': 'Encyclopedia of Viruses',
  'viruses.subtitle': 'DNA, RNA, enveloped, non-enveloped viruses and bacteriophages organized by ICTV taxonomy.',
  'viruses.livingDebate': 'Living Status Scientific Debate',
  'viruses.structure': 'Structure & Capsid Architecture',
  'viruses.transmission': 'Transmission Routes',
  'viruses.entry': 'Host Cell Entry Mechanism',
  'viruses.replication': 'Replication Cycle',
  'viruses.hosts': 'Known Hosts',
  'viruses.researchHistory': 'Scientific Research History',
  'human.title': 'Human Biology & Body Systems',
  'human.subtitle': 'Explore all 12 human organ systems with continuous scientific animations and interactive anatomy.',
  'human.selectOrgan': 'Click an organ in the simulation or list to inspect its structure',
  'human.organDetails': 'Selected Organ Details',
  'human.systemsCount': '12 Body Systems',
  'molecules.title': 'Molecules & Biochemistry',
  'molecules.subtitle': 'From inorganic compounds to nucleic acids with interactive 3D molecular models.',
  'molecules.inorganic': 'Inorganic Molecules',
  'molecules.organic': 'Organic Molecules',
  'molecules.formula': 'Molecular Formula',
  'molecules.molarMass': 'Molar Mass',
  'molecules.atoms': 'Atomic Composition',
  'molecules.functions': 'Biological Functions',
  'molecules.occurrence': 'Cells & Organisms Found In',
  'molecules.importance': 'Biological Significance',
  'molecules.clickAtom': 'Click any atom in the 3D model to inspect its properties.',
  'molecules.rotateHint': 'Drag to rotate · Scroll to zoom · Click atoms',
  'test.selectSize': 'Test Length',
  'test.selectDifficulty': 'Difficulty Level',
  'test.easy': 'Easy',
  'test.medium': 'Medium',
  'test.hard': 'Hard',
  'grade9.history': 'Grade 9 Saved Progress',
  'search.title': 'Smart Biology Search Engine',
  'search.placeholder': 'Type a scientific name, common name, synonym, or concept...',
  'search.history': 'Search History',
  'search.popular': 'Popular Searches',
  'search.resultsCount': 'results found',
  'tools.favorites': 'Favorites',
  'tools.compare': 'Compare',
  'tools.glossary': 'Biology Glossary',
  'tools.learningPaths': 'Learning Paths',
  'tools.flashcards': 'Flashcards',
  'tools.notes': 'My Notes',
  'tools.dailyMission': 'Daily Mission',
  'organisms.visualExplorer': 'Visual Explorer',
  'organisms.treeView': 'Tree View',
  'organisms.searchCategory': 'Search category or species (common or Latin name)...',
  'organisms.speciesCount': 'species',
  'organisms.subgroupsCount': 'subgroups',
  'organisms.browseAll': 'Browse All Species',
  'human.anatomyLab': 'Interactive Human Anatomy Laboratory',
  'human.circAll': 'Double Circulation (All)',
  'human.circPulmonary': 'Pulmonary Circulation',
  'human.circSystemic': 'Systemic Circulation',
  'human.organLocation': 'Anatomical Location',
  'human.organRole': 'Physiological Role',
  'human.organStructure': 'Structure & Tissue',
  'human.organRelation': 'System Relationship',
  'human.organScience': 'Scientific Explanation',
  'tools.feature': 'Attribute',
  'tools.domainKingdom': 'Domain / Kingdom',
  'tools.genome': 'Genome & Chromosomes',
  'tools.clickReveal': 'Click card to reveal answer',
  'tools.noteTitlePlaceholder': 'Note title...',
  'tools.markDone': 'Mark Done',
  'settings.title': 'Platform Settings & Accessibility',
  'settings.subtitle': 'Manage theme preferences, language localization, accessibility controls, and personal study data.',
  'settings.appearance': 'Appearance & Theme',
  'settings.themeLight': 'Light Theme',
  'settings.themeDark': 'Dark Theme',
  'settings.themeSystem': 'Follow System Theme',
  'settings.density': 'Interface Density',
  'settings.densityComfortable': 'Comfortable',
  'settings.densityCompact': 'Compact (Academic)',
  'settings.autoPlay': 'Auto-play anatomical simulations',
  'settings.language': 'Language Management',
  'settings.currentLanguage': 'Active Interface Language',
  'settings.accessibility': 'Accessibility',
  'settings.fontSize': 'Font Size',
  'settings.fontNormal': 'Standard',
  'settings.fontLarge': 'Large',
  'settings.fontXLarge': 'Extra Large',
  'settings.reduceMotion': 'Reduce motion & transitions',
  'settings.highContrast': 'High contrast mode',
  'settings.enhancedFocus': 'Enhanced keyboard focus indicators',
  'settings.personalization': 'Personalization & Saved Data',
  'settings.clearSearchHistory': 'Clear Search History',
  'settings.clearGrade9Progress': 'Reset Grade 9 Progress',
  'settings.clearFavorites': 'Clear Favorites',
  'settings.learningDefaults': 'Default Topic Test Preferences',
  'lang.title': 'Language Selection',
  'lang.searchPlaceholder': 'Search world languages (e.g., Türkçe, فارسی, Deutsch, 日本語)...',
  'lang.coverageFull': 'Full native scientific localization supported',
  'lang.coveragePartial': 'UI and core content localized; AI-assisted scientific translation is available for remaining entries.',
  'lang.aiTranslateBtn': 'Translate View with AI',
  'lang.aiTranslating': 'Translating while preserving scientific notation...',
};

const FA: Dict = {
  'nav.home': 'خانه',
  'nav.organisms': 'جانداران',
  'nav.viruses': 'ویروس‌ها',
  'nav.humanBiology': 'زیست‌شناسی انسان',
  'nav.cellMolecular': 'سلولی و مولکولی',
  'nav.genetics': 'ژنتیک',
  'nav.ecology': 'بوم‌شناسی',
  'nav.biochemistry': 'بیوشیمی',
  'nav.grade9': 'زیست‌شناسی پایه نهم',
  'nav.discover': 'کشف کن',
  'nav.search': 'جستجو',
  'nav.tools': 'ابزارهای مطالعه',
  'nav.settings': 'تنظیمات',
  'nav.language': 'Language',
  'nav.labs': 'آزمایشگاه سه‌بعدی',
  'hero.title': 'تمام اسرار زیست‌کره را کشف کنید.',
  'hero.subtitle': 'همه شاخه‌های زیست‌شناسی را از کوچک‌ترین مولکول تا پیچیده‌ترین جاندار کاوش کنید.',
  'hero.searchPlaceholder': 'جستجوی جاندار، ویروس، اندام یا مولکول (مثلاً Halobacterium، ATP، قلب)...',
  'hero.searchButton': 'جستجو',
  'hero.exploreCta': 'کاوش دانشنامه',
  'hero.grade9Cta': 'مرکز زیست‌شناسی پایه نهم',
  'home.factOfDay': 'دانستنی زیست‌شناسی روز',
  'home.discoverToday': 'کشف امروز',
  'home.popularResearch': 'پژوهش‌های پرطرفدار',
  'home.interactiveLab': 'آزمایشگاه تعاملی زیست‌شناسی',
  'home.categoriesTitle': 'دسته‌بندی‌های دنیای زیست‌شناسی',
  'home.openEntry': 'مشاهده',
  'home.newRandom': 'پیشنهاد تصادفی جدید',
  'common.play': 'پخش',
  'common.pause': 'توقف',
  'common.restart': 'شروع مجدد',
  'common.speed': 'سرعت',
  'common.annotations': 'حالت توضیحات',
  'common.stepByStep': 'بررسی گام‌به‌گام',
  'common.nextStep': 'گام بعدی',
  'common.prevStep': 'گام قبلی',
  'common.sources': 'منابع علمی و راستی‌آزمایی',
  'common.lastUpdated': 'آخرین به‌روزرسانی',
  'common.reliability': 'اعتبار علمی',
  'common.addFavorite': 'افزودن به علاقه‌مندی‌ها',
  'common.favorited': 'در علاقه‌مندی‌ها',
  'common.addNote': 'افزودن یادداشت',
  'common.share': 'اشتراک‌گذاری',
  'common.copied': 'پیوند کپی شد',
  'common.back': 'بازگشت',
  'common.all': 'همه',
  'common.filter': 'فیلتر',
  'common.noResults': 'هیچ رکورد علمی منطبق با معیار شما یافت نشد.',
  'common.loading': 'در حال بارگذاری...',
  'common.compare': 'مقایسه',
  'common.close': 'بستن',
  'common.previous': 'قبلی',
  'common.next': 'بعدی',
  'common.darkTheme': 'تم تیره',
  'common.lightTheme': 'تم روشن',
  'organisms.title': 'دانشنامه جانداران زنده',
  'organisms.subtitle': 'درخت رده‌بندی علمی از سه حوزه اصلی (Bacteria، Archaea، Eukarya) تا گونه.',
  'organisms.taxonomyTree': 'درخت رده‌بندی تاکسونومیک',
  'organisms.habitat': 'زیستگاه',
  'organisms.nutrition': 'تغذیه',
  'organisms.evolution': 'تاریخچه تکاملی',
  'organisms.origin': 'خاستگاه',
  'organisms.anatomy': 'کالبدشناسی و ریخت‌شناسی',
  'organisms.physiology': 'فیزیولوژی',
  'organisms.cellStructure': 'ساختار سلولی',
  'organisms.genetics': 'ژنتیک و کروموزوم‌ها',
  'organisms.reproduction': 'تولیدمثل',
  'organisms.metabolism': 'متابولیسم',
  'organisms.lifeCycle': 'چرخه زندگی',
  'organisms.ecology': 'نقش بوم‌شناختی',
  'organisms.behavior': 'رفتار و سازگاری‌ها',
  'organisms.simulation': 'شبیه‌سازی فرایند زیستی',
  'viruses.title': 'دانشنامه ویروس‌ها',
  'viruses.subtitle': 'ویروس‌های DNA، RNA، پوشش‌دار، بدون پوشش و باکتریوفاژها بر پایه ICTV.',
  'viruses.livingDebate': 'بحث علمی درباره زنده بودن ویروس‌ها',
  'viruses.structure': 'ساختار و معماری کپسید',
  'viruses.transmission': 'راه‌های انتقال',
  'viruses.entry': 'سازوکار ورود به سلول میزبان',
  'viruses.replication': 'چرخه همانندسازی',
  'viruses.hosts': 'میزبان‌های شناخته‌شده',
  'viruses.researchHistory': 'تاریخچه پژوهش علمی',
  'human.title': 'زیست‌شناسی انسان و دستگاه‌های بدن',
  'human.subtitle': 'بررسی ۱۲ دستگاه بدن انسان با پویانمایی‌های پیوسته و نقشه تعاملی اندام‌ها.',
  'human.selectOrgan': 'برای بررسی ساختار، یک اندام را از شبیه‌سازی یا فهرست انتخاب کنید',
  'human.organDetails': 'جزئیات اندام انتخاب‌شده',
  'human.systemsCount': '۱۲ دستگاه بدن',
  'molecules.title': 'مولکول‌ها و بیوشیمی',
  'molecules.subtitle': 'از ترکیبات معدنی تا اسیدهای نوکلئیک همراه با مدل‌های سه‌بعدی تعاملی.',
  'molecules.inorganic': 'مولکول‌های معدنی',
  'molecules.organic': 'مولکول‌های آلی',
  'molecules.formula': 'فرمول مولکولی',
  'molecules.molarMass': 'جرم مولی',
  'molecules.atoms': 'ترکیب اتمی',
  'molecules.functions': 'وظایف زیستی',
  'molecules.occurrence': 'یافت‌شده در سلول‌ها و جانداران',
  'molecules.importance': 'اهمیت زیستی',
  'molecules.clickAtom': 'برای مشاهده ویژگی‌ها روی هر اتم در مدل سه‌بعدی کلیک کنید.',
  'molecules.rotateHint': 'برای چرخش بکشید · برای بزرگ‌نمایی اسکرول کنید · روی اتم‌ها کلیک کنید',
  'test.selectSize': 'تعداد پرسش‌های آزمون',
  'test.selectDifficulty': 'سطح دشواری',
  'test.easy': 'آسان',
  'test.medium': 'متوسط',
  'test.hard': 'سخت',
  'grade9.history': 'پیشرفت ثبت‌شده پایه نهم',
  'search.title': 'موتور جستجوی هوشمند زیست‌شناسی',
  'search.placeholder': 'نام علمی، نام رایج، مترادف یا مفهوم زیستی را وارد کنید...',
  'search.history': 'تاریخچه جستجو',
  'search.popular': 'جستجوهای پرکاربرد',
  'search.resultsCount': 'نتیجه یافت شد',
  'tools.favorites': 'علاقه‌مندی‌ها',
  'tools.compare': 'مقایسه',
  'tools.glossary': 'واژه‌نامه زیست‌شناسی',
  'tools.learningPaths': 'مسیرهای یادگیری',
  'tools.flashcards': 'فلش‌کارت‌ها',
  'tools.notes': 'یادداشت‌های من',
  'tools.dailyMission': 'مأموریت روزانه',
  'organisms.visualExplorer': 'کاوش بصری',
  'organisms.treeView': 'نمای درختی',
  'organisms.searchCategory': 'جستجوی دسته یا گونه (نام رایج یا علمی)...',
  'organisms.speciesCount': 'گونه',
  'organisms.subgroupsCount': 'زیرگروه',
  'organisms.browseAll': 'نمایش همه گونه‌ها',
  'human.anatomyLab': 'آزمایشگاه تعاملی کالبدشناسی انسان',
  'human.circAll': 'گردش خون دوگانه (همه)',
  'human.circPulmonary': 'گردش خون کوچک (ششی)',
  'human.circSystemic': 'گردش خون بزرگ (عمومی)',
  'human.organLocation': 'موقعیت کالبدشناختی',
  'human.organRole': 'وظیفه فیزیولوژیک',
  'human.organStructure': 'ساختار و بافت',
  'human.organRelation': 'ارتباط با دستگاه',
  'human.organScience': 'توضیح علمی',
  'tools.feature': 'ویژگی',
  'tools.domainKingdom': 'حوزه / فرمانرو',
  'tools.genome': 'ژنوم و کروموزوم‌ها',
  'tools.clickReveal': 'برای مشاهده پاسخ روی کارت کلیک کنید',
  'tools.noteTitlePlaceholder': 'عنوان یادداشت...',
  'tools.markDone': 'انجام شد',
  'settings.title': 'تنظیمات و دسترس‌پذیری',
  'settings.subtitle': 'تنظیم تم ظاهری، زبان، گزینه‌های دسترس‌پذیری و مدیریت داده‌های یادگیری.',
  'settings.appearance': 'ظاهر و تم',
  'settings.themeLight': 'تم روشن',
  'settings.themeDark': 'تم تیره',
  'settings.themeSystem': 'هماهنگ با سیستم',
  'settings.density': 'تراکم رابط کاربری',
  'settings.densityComfortable': 'راحت',
  'settings.densityCompact': 'فشرده (پژوهشی)',
  'settings.autoPlay': 'پخش خودکار شبیه‌سازی‌های کالبدشناسی',
  'settings.language': 'مدیریت زبان',
  'settings.currentLanguage': 'زبان فعال رابط',
  'settings.accessibility': 'دسترس‌پذیری',
  'settings.fontSize': 'اندازه قلم',
  'settings.fontNormal': 'استاندارد',
  'settings.fontLarge': 'بزرگ',
  'settings.fontXLarge': 'بسیار بزرگ',
  'settings.reduceMotion': 'کاهش حرکت و انیمیشن‌ها',
  'settings.highContrast': 'حالت کنتراست بالا',
  'settings.enhancedFocus': 'تقویت نشانگر فوکوس صفحه‌کلید',
  'settings.personalization': 'شخصی‌سازی و داده‌های ذخیره‌شده',
  'settings.clearSearchHistory': 'پاک‌سازی تاریخچه جستجو',
  'settings.clearGrade9Progress': 'بازنشانی پیشرفت پایه نهم',
  'settings.clearFavorites': 'پاک‌سازی علاقه‌مندی‌ها',
  'settings.learningDefaults': 'ترجیحات پیش‌فرض آزمون موضوعی',
  'lang.title': 'انتخاب زبان',
  'lang.searchPlaceholder': 'جستجو در میان زبان‌های جهان (مثلاً فارسی، Türkçe، English)...',
  'lang.coverageFull': 'پشتیبانی کامل بومی‌سازی علمی به فارسی',
  'lang.coveragePartial': 'رابط کاربری و محتوای اصلی ترجمه شده است؛ برای جزئیات بیشتر از ترجمه هوشمند استفاده کنید.',
  'lang.aiTranslateBtn': 'ترجمه هوشمند صفحه',
  'lang.aiTranslating': 'در حال ترجمه با حفظ اصطلاحات علمی...',
};

const AR: Dict = {
  'nav.home': 'الرئيسية',
  'nav.organisms': 'الكائنات الحية',
  'nav.viruses': 'الفيروسات',
  'nav.humanBiology': 'بيولوجيا الإنسان',
  'nav.cellMolecular': 'الخلية والجزيئات',
  'nav.genetics': 'علم الوراثة',
  'nav.ecology': 'علم البيئة',
  'nav.biochemistry': 'الكيمياء الحيوية',
  'nav.grade9': 'أحياء الصف التاسع',
  'nav.discover': 'اكتشف',
  'nav.search': 'بحث',
  'nav.tools': 'أدوات الدراسة',
  'nav.settings': 'الإعدادات',
  'nav.language': 'Language',
  'nav.labs': 'مختبرات ثلاثية الأبعاد',
  'hero.title': 'اكتشف جميع أسرار المحيط الحيوي.',
  'hero.subtitle': 'استكشف كل مجالات علم الأحياء، من أصغر جزيء إلى أكثر الكائنات تعقيداً.',
  'hero.searchPlaceholder': 'ابحث عن كائن، فيروس، عضو أو جزيء (مثل Halobacterium، ATP، القلب)...',
  'hero.searchButton': 'بحث',
  'hero.exploreCta': 'استكشف الموسوعة',
  'hero.grade9Cta': 'مركز أحياء الصف التاسع',
  'home.factOfDay': 'معلومة بيولوجية لليوم',
  'home.discoverToday': 'اكتشف اليوم',
  'home.popularResearch': 'أبحاث شائعة',
  'home.interactiveLab': 'المختبر البيولوجي التفاعلي',
  'home.categoriesTitle': 'تصنيفات عالم الأحياء',
  'home.openEntry': 'استعراض',
  'home.newRandom': 'اقتراح عشوائي جديد',
  'common.play': 'تشغيل',
  'common.pause': 'إيقاف مؤقت',
  'common.restart': 'إعادة تشغيل',
  'common.speed': 'السرعة',
  'common.annotations': 'وضع الشرح',
  'common.stepByStep': 'خطوة بخطوة',
  'common.nextStep': 'الخطوة التالية',
  'common.prevStep': 'الخطوة السابقة',
  'common.sources': 'المصادر العلمية والتحقق',
  'common.lastUpdated': 'آخر تحديث',
  'common.reliability': 'الموثوقية',
  'common.addFavorite': 'أضف للمفضلة',
  'common.favorited': 'في المفضلة',
  'common.addNote': 'إضافة ملاحظة',
  'common.share': 'مشاركة',
  'common.copied': 'تم نسخ الرابط',
  'common.back': 'رجوع',
  'common.all': 'الكل',
  'common.filter': 'تصفية',
  'common.noResults': 'لم يتم العثور على سجلات علمية مطابقة.',
  'common.loading': 'جارٍ التحميل...',
  'common.compare': 'مقارنة',
  'common.close': 'إغلاق',
  'common.previous': 'السابق',
  'common.next': 'التالي',
  'common.darkTheme': 'الوضع الداكن',
  'common.lightTheme': 'الوضع الفاتح',
  'organisms.title': 'موسوعة الكائنات الحية',
  'organisms.subtitle': 'شجرة التصنيف العلمي من النطاقات الثلاثة إلى مستوى النوع.',
  'organisms.taxonomyTree': 'شجرة التصنيف العلمي',
  'organisms.habitat': 'الموطن',
  'organisms.nutrition': 'التغذية',
  'organisms.evolution': 'التاريخ التطوري',
  'organisms.origin': 'الأصل',
  'organisms.anatomy': 'التشريح والشكل',
  'organisms.physiology': 'علم وظائف الأعضاء',
  'organisms.cellStructure': 'بنية الخلية',
  'organisms.genetics': 'الوراثة والكروموسومات',
  'organisms.reproduction': 'التكاثر',
  'organisms.metabolism': 'الأيض',
  'organisms.lifeCycle': 'دورة الحياة',
  'organisms.ecology': 'الدور البيئي',
  'organisms.behavior': 'السلوك والتكيفات',
  'organisms.simulation': 'محاكاة العملية الحيوية',
  'viruses.title': 'موسوعة الفيروسات',
  'viruses.subtitle': 'فيروسات DNA وRNA والعاثيات حسب تصنيف ICTV.',
  'viruses.livingDebate': 'الجدل العلمي حول تصنيف الحياة',
  'viruses.structure': 'البنية والغلاف البروتيني',
  'viruses.transmission': 'طرق الانتقال',
  'viruses.entry': 'آلية دخول الخلية المضيفة',
  'viruses.replication': 'دورة التضاعف',
  'viruses.hosts': 'العوائل المعروفة',
  'viruses.researchHistory': 'تاريخ البحث العلمي',
  'human.title': 'بيولوجيا الإنسان وأجهزة الجسم',
  'human.subtitle': 'استكشف 12 جهازاً حيوياً برسوم متحركة مستمرة وخرائط أعضاء تفاعلية.',
  'human.selectOrgan': 'انقر على عضو في المحاكاة أو القائمة لعرض تفاصيله',
  'human.organDetails': 'تفاصيل العضو المحدد',
  'human.systemsCount': '12 جهازاً حيوياً',
  'molecules.title': 'الجزيئات والكيمياء الحيوية',
  'molecules.subtitle': 'من المركبات غير العضوية إلى الأحماض النووية بنماذج ثلاثية الأبعاد.',
  'molecules.inorganic': 'الجزيئات غير العضوية',
  'molecules.organic': 'الجزيئات العضوية',
  'molecules.formula': 'الصيغة الجزيئية',
  'molecules.molarMass': 'الكتلة المولية',
  'molecules.atoms': 'التركيب الذري',
  'molecules.functions': 'الوظائف الحيوية',
  'molecules.occurrence': 'أماكن الوجود',
  'molecules.importance': 'الأهمية البيولوجية',
  'molecules.clickAtom': 'انقر على أي ذرة في النموذج ثلاثي الأبعاد.',
  'molecules.rotateHint': 'اسحب للتدوير · مرر للتكبير · انقر على الذرات',
  'test.selectSize': 'عدد الأسئلة',
  'test.selectDifficulty': 'مستوى الصعوبة',
  'test.easy': 'سهل',
  'test.medium': 'متوسط',
  'test.hard': 'صعب',
  'grade9.history': 'تقدم الصف التاسع المحفوظ',
  'search.title': 'محرك البحث البيولوجي الذكي',
  'search.placeholder': 'أدخل الاسم العلمي أو الشائع أو المرادف...',
  'search.history': 'سجل البحث',
  'search.popular': 'عمليات البحث الشائعة',
  'search.resultsCount': 'نتائج',
  'tools.favorites': 'المفضلة',
  'tools.compare': 'مقارنة',
  'tools.glossary': 'قاموس المصطلحات',
  'tools.learningPaths': 'مسارات التعلم',
  'tools.flashcards': 'بطاقات المراجعة',
  'tools.notes': 'ملاحظاتي',
  'tools.dailyMission': 'المهمة اليومية',
  'organisms.visualExplorer': 'الاستكشاف البصري',
  'organisms.treeView': 'عرض الشجرة',
  'organisms.searchCategory': 'ابحث عن فئة أو نوع (بالاسم الشائع أو العلمي)...',
  'organisms.speciesCount': 'نوع',
  'organisms.subgroupsCount': 'فئة فرعية',
  'organisms.browseAll': 'عرض جميع الأنواع',
  'human.anatomyLab': 'مختبر التشريح البشري التفاعلي',
  'human.circAll': 'الدوران المزدوج (الكل)',
  'human.circPulmonary': 'الدورة الدموية الصغرى',
  'human.circSystemic': 'الدورة الدموية الكبرى',
  'human.organLocation': 'الموقع التشريحي',
  'human.organRole': 'الوظيفة الفسيولوجية',
  'human.organStructure': 'البنية والنسيج',
  'human.organRelation': 'العلاقة بالجهاز',
  'human.organScience': 'الشرح العلمي',
  'tools.feature': 'الخاصية',
  'tools.domainKingdom': 'النطاق / المملكة',
  'tools.genome': 'الجينوم والكروموسومات',
  'tools.clickReveal': 'انقر على البطاقة لكشف الإجابة',
  'tools.noteTitlePlaceholder': 'عنوان الملاحظة...',
  'tools.markDone': 'تم',
  'settings.title': 'إعدادات المنصة وإمكانية الوصول',
  'settings.subtitle': 'إدارة المظهر واللغة وخيارات الوصول وبيانات التعلم المحفوظة.',
  'settings.appearance': 'المظهر والسمة',
  'settings.themeLight': 'الوضع الفاتح',
  'settings.themeDark': 'الوضع الداكن',
  'settings.themeSystem': 'اتباع سمة النظام',
  'settings.density': 'كثافة الواجهة',
  'settings.densityComfortable': 'مريح',
  'settings.densityCompact': 'مكثف (أكاديمي)',
  'settings.autoPlay': 'تشغيل المحاكاة التشريحية تلقائياً',
  'settings.language': 'إدارة اللغة',
  'settings.currentLanguage': 'اللغة النشطة',
  'settings.accessibility': 'إمكانية الوصول',
  'settings.fontSize': 'حجم الخط',
  'settings.fontNormal': 'قياسي',
  'settings.fontLarge': 'كبير',
  'settings.fontXLarge': 'كبير جداً',
  'settings.reduceMotion': 'تقليل الحركة والانتقالات',
  'settings.highContrast': 'وضع التباين العالي',
  'settings.enhancedFocus': 'تعزيز مؤشر التركيز بلوحة المفاتيح',
  'settings.personalization': 'التخصيص والبيانات المحفوظة',
  'settings.clearSearchHistory': 'مسح سجل البحث',
  'settings.clearGrade9Progress': 'إعادة تعيين تقدم الصف التاسع',
  'settings.clearFavorites': 'مسح المفضلة',
  'settings.learningDefaults': 'تفضيلات الاختبار الافتراضية',
  'lang.title': 'اختيار اللغة',
  'lang.searchPlaceholder': 'ابحث في لغات العالم...',
  'lang.coverageFull': 'دعم كامل للترجمة العلمية المحلية',
  'lang.coveragePartial': 'الواجهة والمحتوى الأساسي مترجمان؛ تتوفر ترجمة ذكية لبقية النصوص.',
  'lang.aiTranslateBtn': 'ترجمة الصفحة بالذكاء الاصطناعي',
  'lang.aiTranslating': 'جارٍ الترجمة مع الحفاظ على الرموز العلمية...',
};

export const UI_TRANSLATIONS: Record<string, Partial<Dict>> = {
  tr: TR,
  en: EN,
  fa: FA,
  ar: AR,
  de: DE,
  fr: FR,
  es: ES,
  it: IT,
  pt: PT,
  ru: RU,
  zh: ZH,
  ja: JA,
  ko: KO,
  hi: HI,
};

export const ALL_UI_KEYS = Object.keys(EN) as UIKey[];

export function translateUI(lang: string, key: UIKey, dynamicMap?: Record<string, string>): string {
  if (dynamicMap && dynamicMap[`ui.${key}`]) {
    return dynamicMap[`ui.${key}`];
  }
  const dict = UI_TRANSLATIONS[lang];
  if (dict && dict[key]) return dict[key]!;
  if (EN[key]) return EN[key];
  return TR[key];
}

export function pickLocalized(
  text: Record<string, string> | undefined,
  lang: string,
  aiCache?: Record<string, string>,
  cacheKey?: string,
  autoQueue = true
): string {
  return resolveAutoLocalized(text, lang, aiCache, cacheKey, autoQueue);
}
