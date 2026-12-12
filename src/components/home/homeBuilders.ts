import { HUMAN_BODY_SYSTEMS } from '../../data/humanSystems';
import { MOLECULES } from '../../data/molecules';
import { ORGANISMS } from '../../data/organisms';
import { VIRUSES } from '../../data/viruses';
import type { UIKey } from '../../i18n/translations';
import type { AnimationType, BiologySectionId, LocalizedString } from '../../types/bioverse';
import { stripParentheticalLatin } from '../../utils/taxonomyHelper';

export interface DiscoverCandidate {
  id: string;
  section: BiologySectionId;
  categoryLabel: string;
  title: string;
  subtitle: string;
  scientificName: string;
  image?: string;
}

export interface CategoryCardConfig {
  id: BiologySectionId;
  title: string;
  metric: string;
  desc: string;
  image?: string;
  accent: string;
}

export interface PopularTopicConfig {
  title: string;
  subtitle: string;
  section: BiologySectionId;
  id: string;
  tag: string;
}

export interface FlagshipLabConfig {
  tabId: string;
  badge: string;
  title: string;
  desc: string;
  border: string;
}

type LocFn = (text: LocalizedString | Record<string, string> | undefined, cacheKey?: string) => string;
type TranslateFn = (key: UIKey) => string;

export function buildDiscoverCandidates(loc: LocFn, t: TranslateFn): DiscoverCandidate[] {
  return [
    ...ORGANISMS.map((o) => ({
      id: o.id,
      section: 'organisms' as BiologySectionId,
      categoryLabel: `${o.taxonomy.domain} · ${o.taxonomy.kingdom}`,
      title: stripParentheticalLatin(loc(o.commonName), o.scientificName),
      subtitle: loc(o.summary),
      scientificName: o.scientificName,
      image: o.image,
    })),
    ...VIRUSES.map((v) => ({
      id: v.id,
      section: 'viruses' as BiologySectionId,
      categoryLabel: `ICTV · ${v.genomeType}`,
      title: loc(v.commonName),
      subtitle: loc(v.summary),
      scientificName: v.scientificName,
      image: v.image,
    })),
    ...HUMAN_BODY_SYSTEMS.map((s) => ({
      id: s.id,
      section: 'human-biology' as BiologySectionId,
      categoryLabel: s.latinName,
      title: loc(s.name),
      subtitle: loc(s.shortDesc),
      scientificName: s.latinName,
      image: s.image,
    })),
    ...MOLECULES.map((m) => ({
      id: m.id,
      section: 'biochemistry' as BiologySectionId,
      categoryLabel: `${m.group === 'inorganic' ? t('molecules.inorganic') : t('molecules.organic')} · ${m.formula}`,
      title: loc(m.name),
      subtitle: loc(m.summary),
      scientificName: m.formula,
      image: m.image,
    })),
  ];
}

export function buildCategoryCards(loc: LocFn, t: TranslateFn): CategoryCardConfig[] {
  return [
    {
      id: 'organisms',
      title: t('nav.organisms'),
      metric: loc({
        tr: `${ORGANISMS.length} Tür · 3 Üst Âlem`,
        en: `${ORGANISMS.length} Species · 3 Domains`,
        fa: `${ORGANISMS.length} گونه · ۳ حوزه`,
        ar: `${ORGANISMS.length} نوعاً · ٣ نطاقات`,
      }),
      desc: loc({
        tr: 'Üç üst âlem ve görsel taksonomi keşfi',
        en: 'Three domains and visual taxonomy explorer',
        fa: 'سه حوزه زیستی و کاوش رده‌بندی تصویری',
        ar: 'النطاقات الثلاثة ومستكشف التصنيف المرئي',
      }),
      image: ORGANISMS.find((o) => o.id === 'pan-troglodytes')?.image ?? ORGANISMS[0]?.image,
      accent: 'from-emerald-600/90 to-teal-700/90',
    },
    {
      id: 'human-biology',
      title: t('nav.humanBiology'),
      metric: t('human.systemsCount'),
      desc: loc({
        tr: 'Anatomi laboratuvarı, dolaşım yolları ve organ inceleme',
        en: 'Interactive human anatomy lab and organ physiology',
        fa: 'آزمایشگاه آناتومی انسان و فیزیولوژی اندام‌ها',
        ar: 'مختبر تشريح الإنسان وفسيولوجيا الأعضاء',
      }),
      image: HUMAN_BODY_SYSTEMS[0]?.image,
      accent: 'from-rose-600/90 to-red-700/90',
    },
    {
      id: 'viruses',
      title: t('nav.viruses'),
      metric: `${VIRUSES.length} ICTV · RNA/DNA`,
      desc: loc({
        tr: 'Bakteriyofaj enjeksiyonu ve zarflı viral döngüler',
        en: 'Bacteriophage injection and enveloped replication cycles',
        fa: 'تزریق باکتریوفاژ و چرخه ویروس‌های پوشش‌دار',
        ar: 'حقن العاثيات ودورات تضاعف الفيروسات المغلفة',
      }),
      image: VIRUSES[0]?.image,
      accent: 'from-purple-600/90 to-indigo-700/90',
    },
    {
      id: 'biochemistry',
      title: t('nav.biochemistry'),
      metric: loc({
        tr: `${MOLECULES.length} Molekül · 3D`,
        en: `${MOLECULES.length} Molecules · 3D`,
        fa: `${MOLECULES.length} مولکول · سه‌بعدی`,
        ar: `${MOLECULES.length} جزيئاً · ثلاثي الأبعاد`,
      }),
      desc: loc({
        tr: 'İnteraktif WebGL atom ve DNA çift sarmal modelleri',
        en: 'Interactive WebGL atomic and DNA double-helix models',
        fa: 'مدل‌های سه‌بعدی تعاملی اتمی و مارپیچ دوگانه DNA',
        ar: 'نماذج ثلاثية الأبعاد تفاعلية للذرات واللولب المزدوج لـ DNA',
      }),
      image: MOLECULES.find((m) => m.id === 'dna')?.image ?? MOLECULES[0]?.image,
      accent: 'from-sky-600/90 to-blue-700/90',
    },
    {
      id: 'cell-molecular',
      title: t('nav.cellMolecular'),
      metric: loc({
        tr: '3D Ökaryot Hücre',
        en: '3D Eukaryotic Cell',
        fa: 'سلول یوکاریوتی سه‌بعدی',
        ar: 'خلية حقيقية النوى ثلاثية الأبعاد',
      }),
      desc: loc({
        tr: 'Organeller, mitoz, mayoz ve hücresel solunum',
        en: 'Organelles, mitosis, meiosis, and cellular respiration',
        fa: 'اندامک‌ها، میتوز، میوز و تنفس سلولی',
        ar: 'العضيات والانقسام المتساوي والمنصف والتنفس الخلوي',
      }),
      accent: 'from-teal-600 to-emerald-700',
    },
    {
      id: 'genetics',
      title: t('nav.genetics'),
      metric: 'DNA · CRISPR · Mendel',
      desc: loc({
        tr: 'Replikasyon, transkripsiyon ve evrimsel genetik',
        en: 'Replication, transcription, and evolutionary genetics',
        fa: 'همانندسازی، رونویسی و ژنتیک تکاملی',
        ar: 'التضاعف والنسخ والوراثة التطورية',
      }),
      accent: 'from-indigo-600 to-violet-700',
    },
    {
      id: 'ecology',
      title: t('nav.ecology'),
      metric: loc({
        tr: 'Biyomlar & Döngüler',
        en: 'Biomes & Cycles',
        fa: 'زیست‌بوم‌ها و چرخه‌ها',
        ar: 'المناطق الحيوية والدورات',
      }),
      desc: loc({
        tr: 'Karbon/azot döngüleri, besin ağları ve ekoloji',
        en: 'Carbon/nitrogen cycles, food webs, and ecosystems',
        fa: 'چرخه‌های کربن و نیتروژن، شبکه‌های غذایی و بوم‌شناسی',
        ar: 'دورات الكربون والنيتروجين والشبكات الغذائية والبيئة',
      }),
      accent: 'from-green-600 to-emerald-700',
    },
    {
      id: 'grade9',
      title: t('nav.grade9'),
      metric: loc({
        tr: '14 Kazanım · 4 Yazılı · 3D Lab',
        en: '14 Outcomes · 4 Exams · 3D Lab',
        fa: '۱۴ سرفصل · ۴ آزمون · آزمایشگاه سه‌بعدی',
        ar: '١٤ هدفاً · ٤ اختبارات · مختبر ثلاثي الأبعاد',
      }),
      desc: loc({
        tr: 'Türkiye Yüzyılı Maarif Modeli ders anlatımları, 12 açık uçlu yazılı, test ve 3D deneyler',
        en: 'TYMM 9th-grade interactive lessons, written exams, topic tests & 3D labs',
        fa: 'درس‌های تعاملی، آزمون‌های تشریحی، تست‌های موضوعی و آزمایشگاه‌های سه‌بعدی پایه نهم',
        ar: 'دروس تفاعلية، اختبارات مقالية، اختبارات موضوعية ومختبرات ثلاثية الأبعاد للصف التاسع',
      }),
      accent: 'from-amber-600 to-orange-700',
    },
  ];
}

export function buildPopularTopics(loc: LocFn): PopularTopicConfig[] {
  return [
    {
      title: 'Halobacterium salinarum',
      subtitle: loc(ORGANISMS.find((o) => o.id === 'halobacterium-salinarum')?.summary),
      section: 'organisms',
      id: 'halobacterium-salinarum',
      tag: loc({
        tr: 'Arke · Ekstremofil',
        en: 'Archaea · Extremophile',
        fa: 'آرکئا · افراطی‌دوست',
        ar: 'عتيقة · محبة للظروف القاسية',
      }),
    },
    {
      title: loc({
        tr: 'Bakteriyofaj T4',
        en: 'Bacteriophage T4',
        fa: 'باکتریوفاژ T4',
        ar: 'عاثية البكتيريا T4',
      }),
      subtitle: loc(VIRUSES.find((v) => v.id === 'bacteriophage-t4')?.summary),
      section: 'viruses',
      id: 'bacteriophage-t4',
      tag: 'ICTV · Straboviridae',
    },
    {
      title: loc(HUMAN_BODY_SYSTEMS[0]?.name),
      subtitle: loc(HUMAN_BODY_SYSTEMS[0]?.shortDesc),
      section: 'human-biology',
      id: 'circulatory',
      tag: loc({
        tr: '120/80 mmHg · 5 L/dk',
        en: '120/80 mmHg · 5 L/min',
        fa: '۱۲۰/۸۰ mmHg · ۵ لیتر/دقیقه',
        ar: '١٢٠/٨٠ mmHg · ٥ لتر/دقيقة',
      }),
    },
    {
      title: loc({
        tr: 'ATP ve DNA Çift Sarmalı',
        en: 'ATP & DNA Double Helix',
        fa: 'ATP و مارپیچ دوگانه DNA',
        ar: 'ATP واللولب المزدوج لـ DNA',
      }),
      subtitle: loc(MOLECULES.find((m) => m.id === 'atp')?.summary),
      section: 'biochemistry',
      id: 'atp',
      tag: 'C₁₀H₁₆N₅O₁₃P₃ · 3D',
    },
  ];
}

export function buildFlagshipLabs(loc: LocFn): FlagshipLabConfig[] {
  return [
    {
      tabId: 'cell-3d',
      badge: loc({ tr: 'Modül I · 13 Hücre Mimarisi', en: 'Module I · 13 Architectures' }),
      title: loc({ tr: '3D Hücre Modelleri Laboratuvarı', en: '3D Cell Models Laboratory' }),
      desc: loc({
        tr: 'Hayvan, Bitki, Mantar, Bakteri, Arke, Nöron, Makrofaj, Alyuvar, Stoma ve Kas lifini 3D döndürün, kesit alın, patlatın.',
        en: 'Inspect 13 cell architectures with 3D cutaway slider, explode view, organelle isolation, and prokaryote nucleoid accuracy.',
      }),
      border: 'hover:border-emerald-500/70',
    },
    {
      tabId: 'chloroplast',
      badge: loc({ tr: 'Modül II · İki Aşamalı Biyoenerjetik', en: 'Module II · Two-Stage Bioenergetics' }),
      title: loc({ tr: '3D Kloroplast & Fotosentez Lab', en: '3D Chloroplast & Photosynthesis' }),
      desc: loc({
        tr: 'Çift zarlı 3D kloroplast kesiti ile eşzamanlı Işığa Bağımlı Reaksiyonlar (PSII/PSI/ATP) ve Stroma Calvin Döngüsü simülasyonu.',
        en: 'Cross-section 3D chloroplast synchronized step-by-step with Light Reactions (PSII/OEC/ATP synthase) & Calvin Cycle.',
      }),
      border: 'hover:border-amber-500/70',
    },
    {
      tabId: 'division',
      badge: loc({ tr: 'Modül III · 7 Mitoz + 9 Mayoz', en: 'Module III · 7 Mitosis + 9 Meiosis' }),
      title: loc({ tr: 'Mitoz & Mayoz Bölünme Lab', en: 'Mitosis & Meiosis Division Lab' }),
      desc: loc({
        tr: 'Profaz I sinapsis, kiazma ve görünür krossing-over parça değişimi, ağır çekim kontrolleri ve karşılaştırma matrisi.',
        en: 'Animated Mitosis (2n→2n) and Meiosis I/II (2n→n) with Prophase I synapsis, chiasmata crossing-over & slow motion.',
      }),
      border: 'hover:border-indigo-500/70',
    },
  ];
}

export function buildLabAnimationOptions(loc: LocFn): Array<{ type: AnimationType; label: string }> {
  return [
    { type: 'circulation', label: loc({ tr: 'Dolaşım', en: 'Circulation', fa: 'گردش خون', ar: 'الدوران' }) },
    { type: 'bacteriophage-cycle', label: loc({ tr: 'Bakteriyofaj T4', en: 'Phage T4', fa: 'باکتریوفاژ T4', ar: 'العاثية T4' }) },
    { type: 'photosynthesis', label: loc({ tr: 'Fotosentez', en: 'Photosynthesis', fa: 'فتوسنتز', ar: 'البناء الضوئي' }) },
    { type: 'fish-gills', label: loc({ tr: 'Balık Solungacı', en: 'Fish Gills', fa: 'آبشش ماهی', ar: 'خياشيم السمك' }) },
  ];
}
