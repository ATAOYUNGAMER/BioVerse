import type { LocalizedString } from '../types/bioverse';

export interface EverydayTopic {
  id: string;
  emoji: string;
  question: LocalizedString;
  shortAnswer: LocalizedString;
  explanation: LocalizedString;
  keywords: string[];
}

/** Everyday biology explainers: educational only, never medical advice. */
export const EVERYDAY_TOPICS: EverydayTopic[] = [
  {
    id: 'sleep',
    emoji: '🌙',
    question: { tr: 'Uyurken vücutta neler olur?', en: 'What happens in the body during sleep?' },
    shortAnswer: {
      tr: 'Beyin uyku evreleri arasında geçiş yaparken hormonlar, bağışıklık ve hafıza süreçleri yeniden düzenlenir.',
      en: 'The brain cycles through sleep stages while hormones, immunity, and memory consolidation are recalibrated.',
    },
    explanation: {
      tr: 'Derin uyku (yavaş dalga) büyüme hormonu salgısını artırır ve doku onarımını destekler. REM evresinde beyin aktif şekilde rüya görür ve günün bilgilerini pekiştirir. Melatonin ışığa duyarlı bir şekilde salgılanır.',
      en: 'Slow-wave sleep boosts growth-hormone release and tissue repair, while REM sleep consolidates memories. Melatonin secretion follows the light-dark cycle.',
    },
    keywords: ['melatonin', 'REM', 'uyku'],
  },
  {
    id: 'yawning',
    emoji: '🥱',
    question: { tr: 'Neden esneriz?', en: 'Why do we yawn?' },
    shortAnswer: {
      tr: 'Kesin neden hâlâ tartışmalı; en güçlü açıklama beynin ısı düzenlemesiyle ilişkili olabileceğidir.',
      en: 'The exact cause is still debated; the strongest hypothesis links yawning to brain thermoregulation.',
    },
    explanation: {
      tr: 'Esneme, çene ve göğüs kaslarını gererek kan akışını değiştirir. “Oksijen eksikliği” açıklaması deneylerle zayıf desteklenmiştir; bugün daha çok uyku-uyanıklık geçişi ve sosyal bulaşıcılık inceleniyor.',
      en: 'Yawn stretching alters blood flow through jaw and chest muscles. The old “low oxygen” explanation is weakly supported; research now focuses on wake-sleep transitions and social contagion.',
    },
    keywords: ['termoregülasyon', 'esneme'],
  },
  {
    id: 'muscle-growth',
    emoji: '💪',
    question: { tr: 'Kaslar nasıl gelişir?', en: 'How do muscles grow?' },
    shortAnswer: {
      tr: 'Direnç antrenmanı kas liflerinde mikro hasar ve mekanik yük oluşturur; onarım süreci lifleri kalınlaştırır.',
      en: 'Resistance training creates micro-damage and mechanical load; repair thickens the fibers.',
    },
    explanation: {
      tr: 'Uygun dinlenme ve yeterli protein alımıyla uydu hücreleri aktive olur ve miyofibriller artar (hipertrofi). Kas büyümesi hormon sihirbazlığı değil, yük-adaptasyon-onarım döngüsüdür.',
      en: 'With recovery and adequate protein, satellite cells activate and myofibrils increase (hypertrophy). Growth is a load-adaptation-repair cycle, not hormonal magic.',
    },
    keywords: ['hipertrofi', 'miyofibril'],
  },
  {
    id: 'sweating',
    emoji: '💧',
    question: { tr: 'Neden terleriz?', en: 'Why do we sweat?' },
    shortAnswer: {
      tr: 'Terleme, suyun buharlaşma ısısıyla vücuttan ısı uzaklaştırarak sıcaklığı düşürür.',
      en: 'Sweating removes heat as water evaporates, cooling the body.',
    },
    explanation: {
      tr: 'Egzersiz veya sıcak ortamda hipotalamus ekrin ter bezlerini uyarır. Terin içinde su, tuz ve üre bulunur; buharlaşma olmazsa (yüksek nem) serinleme azalır.',
      en: 'Exercise or heat triggers hypothalamic control of eccrine sweat glands. Sweat contains water, salts, and urea; without evaporation (high humidity) cooling is reduced.',
    },
    keywords: ['homeostazi', 'buharlaşma'],
  },
  {
    id: 'food-to-energy',
    emoji: '🍎',
    question: { tr: 'Yediklerimiz nasıl enerjiye dönüşür?', en: 'How does food become energy?' },
    shortAnswer: {
      tr: 'Sindirim monomerleri ayırır; hücre solunumu bunları ATP’ye çevirir.',
      en: 'Digestion releases monomers, and cellular respiration converts them into ATP.',
    },
    explanation: {
      tr: 'Glikoz glikoliz, Krebs döngüsü ve elektron taşıma zincirinde oksiklenir; yağ asitleri beta-oksidasyonla aynı yola girer. Sonuç ATP ve CO₂ ile H₂O’dur.',
      en: 'Glucose is oxidized through glycolysis, the Krebs cycle, and the electron transport chain; fatty acids enter via beta-oxidation. The products are ATP, CO₂, and H₂O.',
    },
    keywords: ['ATP', 'solunum', 'glikoliz'],
  },
  {
    id: 'immune-fight',
    emoji: '🛡️',
    question: { tr: 'Bağışıklık sistemi mikroplarla nasıl savaşır?', en: 'How does the immune system fight microbes?' },
    shortAnswer: {
      tr: 'Doğal bağışıklık hızlı yanıt verir; kazanılmış bağışıklık hedefe özel antikor ve bellek hücreleri üretir.',
      en: 'Innate immunity responds quickly; adaptive immunity produces targeted antibodies and memory cells.',
    },
    explanation: {
      tr: 'Makrofaj ve nötrofiller mikropları fagosite eder, antijen sunar. T ve B lenfositleri aktive olur; B hücreleri antikor salar, bazıları bellek hücresi olarak kalır. Aşı bu belleği güvenli uyarır.',
      en: 'Macrophages and neutrophils phagocytose microbes and present antigens. T and B lymphocytes activate; B cells release antibodies and some persist as memory cells. Vaccines safely train this memory.',
    },
    keywords: ['fagositoz', 'antikor', 'aşı'],
  },
  {
    id: 'wound-healing',
    emoji: '🩹',
    question: { tr: 'Yara iyileşmesi nasıl gerçekleşir?', en: 'How does a wound heal?' },
    shortAnswer: {
      tr: 'İltihap, hücre çoğalması ve doku yeniden şekillenmesi olmak üzere üç iç içe evreyle ilerler.',
      en: 'It proceeds through overlapping inflammation, proliferation, and remodeling phases.',
    },
    explanation: {
      tr: 'Kan damarları daralır ve trombositler pıhtı oluşturur. Makrofajlar temizler, fibroblastlar kolajen salar, yeni damarlar oluşur. Son evrede doku yeniden düzenlenir ve iz (skar) kalabilir.',
      en: 'Vessels constrict and platelets form a clot. Macrophages clean up, fibroblasts deposit collagen, and new vessels form. Remodeling follows, often leaving a scar.',
    },
    keywords: ['kolajen', 'trombosit', 'iltihap'],
  },
  {
    id: 'heart-rate',
    emoji: '❤️',
    question: { tr: 'Kalp neden hızlanır?', en: 'Why does the heart speed up?' },
    shortAnswer: {
      tr: 'Adrenalin ve sempatik sinir sistemi kalbi daha hızlı ve güçlü atmaya uyarır.',
      en: 'Adrenaline and the sympathetic nervous system make the heart beat faster and stronger.',
    },
    explanation: {
      tr: 'Egzersiz, stres veya heyecanda sinir sisteminden noradrenalin salınır; kalbin sinoatriyal düğümü daha sık ateşlenir. Dinlenmede parasempatik asetilkolin etkisiyle hız düşer.',
      en: 'Exercise, stress, or excitement releases noradrenaline, raising the firing rate of the sinoatrial node. At rest, parasympathetic acetylcholine slows it.',
    },
    keywords: ['adrenalin', 'SA düğümü'],
  },
  {
    id: 'temperature',
    emoji: '🌡️',
    question: { tr: 'Vücudumuz sıcaklığı nasıl dengeler?', en: 'How does the body regulate temperature?' },
    shortAnswer: {
      tr: 'Hipotalamus bir termostat gibi çalışır; terleme, damar genişlemesi ve üşüme tepkilerini yönetir.',
      en: 'The hypothalamus acts as a thermostat, controlling sweating, vasodilation, and shivering.',
    },
    explanation: {
      tr: 'Sıcakta deri damarları genişler ve terleme artar (ısı kaybı); soğukta damarlar daralır, kaslar titreyerek ısı üretir. Ateş, bağışıklık yanıtının ayar noktasını geçici olarak yükseltmesidir - hastalık belirtisi olabilir.',
      en: 'Heat triggers vasodilation and sweating (heat loss); cold triggers vasoconstriction and shivering heat production. Fever reflects an immune-driven shift in the set point and can signal illness.',
    },
    keywords: ['hipotalamus', 'homeostazi'],
  },
  {
    id: 'brain',
    emoji: '🧠',
    question: { tr: 'Beyin nasıl çalışır?', en: 'How does the brain work?' },
    shortAnswer: {
      tr: 'Milyarlarca nöron, sinapslarla elektrik ve kimyasal sinyaller üzerinden ağlar oluşturur.',
      en: 'Billions of neurons form networks exchanging electrical and chemical signals at synapses.',
    },
    explanation: {
      tr: 'Nöronlar aksiyon potansiyeli üretir; sinapslarda nörotransmitterler bir sonraki hücreyi uyarır veya bastırır. Öğrenme, sinaptik bağlantıların kullanıma bağlı olarak güçlenmesidir (nöroplastisite).',
      en: 'Neurons fire action potentials; neurotransmitters excite or inhibit the next cell. Learning reflects use-dependent strengthening of synapses (neuroplasticity).',
    },
    keywords: ['nöron', 'sinaps', 'nöroplastisite'],
  },
];
