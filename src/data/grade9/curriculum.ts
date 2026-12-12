import type { CurriculumOutcome, Grade9ExamSlotId, Grade9OutcomeId, Grade9SubSectionId } from '../../types/grade9';

export const GRADE9_SUBSECTIONS: Array<{
  id: Grade9SubSectionId;
  label: string;
  description: string;
}> = [
  { id: 'lessons', label: 'Konu Anlatımları', description: 'TYMM 9. sınıf ünite ve kazanım bazlı etkileşimli konu anlatımları.' },
  { id: 'exam-1-1', label: '1. Dönem 1. Yazılı', description: 'Yaşam teması ilk kazanımlarını kapsayan açık uçlu yazılı provası.' },
  { id: 'exam-1-2', label: '1. Dönem 2. Yazılı', description: 'Organik moleküller ve enzim kinetiği odaklı açık uçlu yazılı provası.' },
  { id: 'exam-2-1', label: '2. Dönem 1. Yazılı', description: 'Hücre organizasyonu ve zar taşınımı odaklı açık uçlu yazılı provası.' },
  { id: 'exam-2-2', label: '2. Dönem 2. Yazılı', description: 'Sınıflandırma, üç üst âlem ve biyoçeşitlilik odaklı yazılı provası.' },
  { id: 'test', label: 'Test Merkezi', description: 'Kazanım ve zorluk filtresiyle özelleştirilebilir çoktan seçmeli test motoru.' },
  { id: 'activities-3d', label: '3D & Lab Etkinlikleri', description: '9 adet etkileşimli deney, 3D hücre/zar simülasyonu ve Türkiye endemik haritası.' },
  { id: 'fun-learning', label: 'Eğlenceli Öğrenme', description: 'Görevler, rozetler ve hızlı kavram pekiştirme oyunları.' },
  { id: 'study', label: 'Yazılıya Çalış', description: 'Tüm yazılı sorularını cevap aç-kapa ve kendini değerlendirme modunda çalışın.' },
  { id: 'review', label: 'Hata Tekrarı & Özet', description: 'Karıştırılan kavramlar, karşılaştırma tabloları ve hızlı tekrar kartları.' },
  { id: 'progress', label: 'İlerleme & Başarı', description: 'XP, seviye, kazanım hakimiyeti ve sınav performans analizi.' },
];

export const TYMM_CURRICULUM_OUTCOMES: CurriculumOutcome[] = [
  {
    id: 'BIY.9.1.1',
    codeLabel: 'BİY.9.1.1',
    themeId: 'yasam',
    examSlotId: 'exam-1-1',
    title: 'Biyoloji Biliminin Dönüm Noktaları',
    officialOutcome: 'Biyoloji biliminin tarihsel gelişimindeki dönüm noktalarını ve bilim insanlarının katkılarını değerlendirir.',
    scopeBullets: ['Akşemseddin, Robert Hooke, Pasteur, Mendel, Rosalind Franklin, CRISPR'],
    prerequisites: [],
    relatedLessonIds: ['lesson-milestones'],
    relatedActivityIds: ['act-milestones'],
  },
  {
    id: 'BIY.9.1.2',
    codeLabel: 'BİY.9.1.2',
    themeId: 'yasam',
    examSlotId: 'exam-1-1',
    title: 'Bilimsel Araştırma Süreci',
    officialOutcome: 'Bilimsel araştırma basamaklarını ve kontrollü deney tasarımını uygular.',
    scopeBullets: ['Gözlem, problem, hipotez, tahmin, kontrollü deney, bağımlı/bağımsız değişken'],
    prerequisites: ['BIY.9.1.1'],
    relatedLessonIds: ['lesson-scientific-method'],
    relatedActivityIds: ['act-scientific-method'],
  },
  {
    id: 'BIY.9.1.3',
    codeLabel: 'BİY.9.1.3',
    themeId: 'yasam',
    examSlotId: 'exam-1-1',
    title: 'Bilimsel Etik ve Güvenilirlik',
    officialOutcome: 'Bilimsel çalışmalarda etik ilkeleri ve veri bütünlüğünü sorgular.',
    scopeBullets: ['İntihal, veri manipülasyonu, biyoetik'],
    prerequisites: ['BIY.9.1.2'],
    relatedLessonIds: ['lesson-scientific-method'],
    relatedActivityIds: ['act-scientific-method'],
  },
  {
    id: 'BIY.9.1.4',
    codeLabel: 'BİY.9.1.4',
    themeId: 'yasam',
    examSlotId: 'exam-1-1',
    title: 'Canlıların Ortak Özellikleri ve Virüsler',
    officialOutcome: 'Canlılık ölçütlerini analiz eder ve virüslerin canlılık sınırındaki konumunu açıklar.',
    scopeBullets: ['Hücresel yapı, metabolizma, homeostazi, virüslerin zorunlu parazitliği'],
    prerequisites: [],
    relatedLessonIds: ['lesson-living-traits'],
    relatedActivityIds: ['act-living-virus'],
  },
  {
    id: 'BIY.9.1.5',
    codeLabel: 'BİY.9.1.5',
    themeId: 'yasam',
    examSlotId: 'exam-1-2',
    title: 'İnorganik Bileşikler (Su, Mineraller, Asit-Baz-Tuz)',
    officialOutcome: 'Su, mineraller ve asit-baz dengesinin canlılıktaki yaşamsal rollerini açıklar.',
    scopeBullets: ['Suyun kohezyon/adezyon ve öz ısısı, Fe/Mg/Ca/I mineralleri, pH'],
    prerequisites: ['BIY.9.1.4'],
    relatedLessonIds: ['lesson-inorganic'],
    relatedActivityIds: ['act-molecules-foodtest'],
  },
  {
    id: 'BIY.9.1.6',
    codeLabel: 'BİY.9.1.6',
    themeId: 'yasam',
    examSlotId: 'exam-1-2',
    title: 'Karbonhidratlar ve Lipitler',
    officialOutcome: 'Karbonhidrat ve lipitlerin yapı taşlarını, bağlarını ve hücresel görevlerini karşılaştırır.',
    scopeBullets: ['Monosakkarit-disakkarit-polisakkarit, trigliserit ve fosfolipit'],
    prerequisites: ['BIY.9.1.5'],
    relatedLessonIds: ['lesson-carbs-lipids'],
    relatedActivityIds: ['act-molecules-foodtest'],
  },
  {
    id: 'BIY.9.1.7',
    codeLabel: 'BİY.9.1.7',
    themeId: 'yasam',
    examSlotId: 'exam-1-2',
    title: 'Proteinler, Nükleik Asitler, Vitaminler ve ATP',
    officialOutcome: 'Proteinler, nükleik asitler, ATP ve vitaminlerin yapı ve işlevlerini açıklar.',
    scopeBullets: ['Amino asit ve peptit bağı, DNA/RNA, ATP, yağda/suda çözünen vitaminler'],
    prerequisites: ['BIY.9.1.6'],
    relatedLessonIds: ['lesson-proteins-nucleic'],
    relatedActivityIds: ['act-molecules-foodtest'],
  },
  {
    id: 'BIY.9.1.8',
    codeLabel: 'BİY.9.1.8',
    themeId: 'yasam',
    examSlotId: 'exam-1-2',
    title: 'Enzimlerin Yapısı ve Kinetiği',
    officialOutcome: 'Enzimlerin etki mekanizmasını ve çalışma hızını etkileyen faktörleri deneysel verilerle yorumlar.',
    scopeBullets: ['Aktivasyon enerjisi, indüklenmiş uyum, sıcaklık, pH, substrat yüzeyi'],
    prerequisites: ['BIY.9.1.7'],
    relatedLessonIds: ['lesson-enzymes'],
    relatedActivityIds: ['act-enzyme-lab'],
  },
  {
    id: 'BIY.9.2.1',
    codeLabel: 'BİY.9.2.1',
    themeId: 'organizasyon',
    examSlotId: 'exam-2-1',
    title: 'Prokaryot ve Ökaryot Hücre Organizasyonu',
    officialOutcome: 'Prokaryot ve ökaryot hücrelerin yapısal organizasyonunu ve organel iş birliklerini karşılaştırır.',
    scopeBullets: ['Ribozom, çekirdek, mitokondri, kloroplast, ER, Golgi, lizozom'],
    prerequisites: ['BIY.9.1.4'],
    relatedLessonIds: ['lesson-cells'],
    relatedActivityIds: ['act-cells-3d'],
  },
  {
    id: 'BIY.9.2.2',
    codeLabel: 'BİY.9.2.2',
    themeId: 'organizasyon',
    examSlotId: 'exam-2-1',
    title: 'Hücre Zarı Modeli ve Pasif Taşıma',
    officialOutcome: 'Akıcı mozaik zar modelini ve difüzyon-ozmoz ilkelerini açıklar.',
    scopeBullets: ['Fosfolipit çift tabaka, basit/kolaylaştırılmış difüzyon, hipotonik/hipertonik/izotonik'],
    prerequisites: ['BIY.9.2.1'],
    relatedLessonIds: ['lesson-membrane'],
    relatedActivityIds: ['act-membrane-3d'],
  },
  {
    id: 'BIY.9.2.3',
    codeLabel: 'BİY.9.2.3',
    themeId: 'organizasyon',
    examSlotId: 'exam-2-1',
    title: 'Aktif Taşıma, Endositoz ve Ekzositoz',
    officialOutcome: 'ATP harcanan zar taşıma mekanizmalarını ayırt eder.',
    scopeBullets: ['Aktif taşıma, fagositoz, pinositoz, ekzositoz'],
    prerequisites: ['BIY.9.2.2'],
    relatedLessonIds: ['lesson-membrane'],
    relatedActivityIds: ['act-membrane-3d'],
  },
  {
    id: 'BIY.9.2.4',
    codeLabel: 'BİY.9.2.4',
    themeId: 'organizasyon',
    examSlotId: 'exam-2-2',
    title: 'Sınıflandırma Basamakları ve İkili Adlandırma',
    officialOutcome: 'Doğal sınıflandırma hiyerarşisini ve Linnaeus ikili adlandırma kurallarını uygular.',
    scopeBullets: ['Tür-Cins-Familya-Takım-Sınıf-Şube-Âlem-Üst Âlem'],
    prerequisites: [],
    relatedLessonIds: ['lesson-taxonomy'],
    relatedActivityIds: ['act-taxonomy-domains'],
  },
  {
    id: 'BIY.9.2.5',
    codeLabel: 'BİY.9.2.5',
    themeId: 'organizasyon',
    examSlotId: 'exam-2-2',
    title: 'Üç Üst Âlem: Bacteria, Archaea, Eukarya',
    officialOutcome: 'Üç üst âlemin ayırt edici hücresel ve moleküler özelliklerini karşılaştırır.',
    scopeBullets: ['Peptidoglikan, eter bağlı zar lipitleri, ökaryotik zarlı organeller'],
    prerequisites: ['BIY.9.2.4'],
    relatedLessonIds: ['lesson-taxonomy'],
    relatedActivityIds: ['act-taxonomy-domains'],
  },
  {
    id: 'BIY.9.2.6',
    codeLabel: 'BİY.9.2.6',
    themeId: 'organizasyon',
    examSlotId: 'exam-2-2',
    title: 'Biyoçeşitlilik ve Endemik Türlerin Korunması',
    officialOutcome: 'Türkiye biyoçeşitliliğini, endemik türleri ve koruma stratejilerini değerlendirir.',
    scopeBullets: ['In-situ ve Ex-situ koruma, habitat kaybı, biyoçeşitlilik önemi'],
    prerequisites: ['BIY.9.2.5'],
    relatedLessonIds: ['lesson-biodiversity'],
    relatedActivityIds: ['act-turkey-biodiversity'],
  },
];

export const OUTCOME_MAP: Record<Grade9OutcomeId, CurriculumOutcome> = TYMM_CURRICULUM_OUTCOMES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<Grade9OutcomeId, CurriculumOutcome>,
);

export interface ExamSlotGuide {
  termLabel: string;
  title: string;
  themeSummary: string;
  coveredOutcomes: Grade9OutcomeId[];
  focusTips: string[];
  practiceDisclaimer: string;
}

export const EXAM_SLOT_GUIDES: Record<Grade9ExamSlotId, ExamSlotGuide> = {
  'exam-1-1': {
    termLabel: '1. Dönem · 1. Yazılı',
    title: 'Yaşam Teması: Bilimsel Süreç, Canlılık ve Virüsler',
    themeSummary: 'Biyoloji tarihindeki dönüm noktaları, kontrollü deney tasarımı, bilimsel etik ve canlıların ortak özellikleri ile virüslerin yapısı.',
    coveredOutcomes: ['BIY.9.1.1', 'BIY.9.1.2', 'BIY.9.1.3', 'BIY.9.1.4'],
    focusTips: [
      'Bağımsız, bağımlı ve kontrol değişkenlerini deney senaryosu üzerinden ayırt edin.',
      'Virüslerin neden antibiyotiklerden etkilenmediğini ribozom ve hücre duvarı yokluğuyla açıklayın.',
    ],
    practiceDisclaimer: 'Bu sınav provası TYMM 9. sınıf kazanımlarına uygun açık uçlu alıştırma niteliğindedir.',
  },
  'exam-1-2': {
    termLabel: '1. Dönem · 2. Yazılı',
    title: 'Yaşam Teması: İnorganik/Organik Moleküller ve Enzimler',
    themeSummary: 'Su ve minerallerin görevleri, karbonhidrat-lipit-protein-nükleik asit yapıları, ATP ve enzim kinetiği.',
    coveredOutcomes: ['BIY.9.1.5', 'BIY.9.1.6', 'BIY.9.1.7', 'BIY.9.1.8'],
    focusTips: [
      'Dehidrasyon ve hidroliz tepkimelerindeki su ve ATP kullanım farklarını vurgulayın.',
      'Sıcaklık/pH değişimlerinin enzim denatürasyonuna etkisini grafik üzerinden yorumlayın.',
    ],
    practiceDisclaimer: 'Bu sınav provası TYMM 9. sınıf kazanımlarına uygun açık uçlu alıştırma niteliğindedir.',
  },
  'exam-2-1': {
    termLabel: '2. Dönem · 1. Yazılı',
    title: 'Organizasyon Teması: Hücre Yapısı ve Zar Taşınımı',
    themeSummary: 'Prokaryot ve ökaryot hücre farkları, organel iş birlikleri, akıcı mozaik zar modeli, pasif ve aktif taşıma mekanizmaları.',
    coveredOutcomes: ['BIY.9.2.1', 'BIY.9.2.2', 'BIY.9.2.3'],
    focusTips: [
      'Hipertonik, hipotonik ve izotonik ortamlarda hücredeki su hareketini açıklayın.',
      'Endositoz ve ekzositozda ATP harcanımını ve zar yüzeyi değişimini belirtin.',
    ],
    practiceDisclaimer: 'Bu sınav provası TYMM 9. sınıf kazanımlarına uygun açık uçlu alıştırma niteliğindedir.',
  },
  'exam-2-2': {
    termLabel: '2. Dönem · 2. Yazılı',
    title: 'Organizasyon Teması: Sınıflandırma, Üç Üst Âlem ve Biyoçeşitlilik',
    themeSummary: 'Taksonomi basamakları, ikili adlandırma kuralları, Bacteria–Archaea–Eukarya karşılaştırması ve Türkiye endemik türlerinin korunması.',
    coveredOutcomes: ['BIY.9.2.4', 'BIY.9.2.5', 'BIY.9.2.6'],
    focusTips: [
      'İkili adlandırmada akrabalığın ilk kelime (cins adı) ile belirlendiğini unutmayın.',
      'In-situ ve Ex-situ koruma stratejilerine Türkiye’den somut örnekler verin.',
    ],
    practiceDisclaimer: 'Bu sınav provası TYMM 9. sınıf kazanımlarına uygun açık uçlu alıştırma niteliğindedir.',
  },
};

