import type { GeneralReviewPackage } from '../../types/grade9';

export const GENERAL_REVIEW_PACKAGES: GeneralReviewPackage[] = [
  {
    examSlotId: 'exam-1-1',
    title: '1. Dönem 1. Yazılı Genel Tekrar Paketi',
    subtitle: 'Bilimsel yöntem, etik ilkeler, canlıların ortak özellikleri ve virüsler',
    outcomes: ['BIY.9.1.1', 'BIY.9.1.2', 'BIY.9.1.3', 'BIY.9.1.4'],
    summaryHighlights: [
      {
        topic: 'Bilimsel Süreç Basamakları',
        outcomeId: 'BIY.9.1.2',
        points: [
          'Bağımsız değişken araştırmacının bilerek değiştirdiği faktördür.',
          'Bağımlı değişken, bağımsız değişkene göre ölçülen sonuçtur.',
        ],
      },
      {
        topic: 'Canlılık Ölçütleri & Virüsler',
        outcomeId: 'BIY.9.1.4',
        points: [
          'Virüsler ribozom, sitoplazma ve kendi metabolizmasına sahip değildir.',
          'Antibiyotikler yalnızca bakterilere etki eder, virüslere etki etmez.',
        ],
      },
    ],
    comparisonTables: [
      {
        title: 'Bakteri ve Virüs Karşılaştırması',
        headers: ['Özellik', 'Bakteri', 'Virüs'],
        rows: [
          ['Hücresel Yapı', 'Var (Prokaryot)', 'Yok'],
          ['Ribozom', 'Var (70S)', 'Yok'],
          ['Genetik Materyal', 'DNA + RNA birlikte', 'Yalnız DNA veya yalnız RNA'],
          ['Antibiyotik Etkisi', 'Etkilenir', 'Etkilenmez'],
        ],
      },
    ],
    confusedPairs: [
      {
        pairTitle: 'Bağımlı vs Bağımsız Değişken',
        leftLabel: 'Bağımsız Değişken',
        leftFact: 'Deneyde araştırmacının değiştirdiği neden (ör. ışık rengi).',
        rightLabel: 'Bağımlı Değişken',
        rightFact: 'Nedenin oluşturduğu ölçülen etki (ör. bitki boyu).',
      },
    ],
    examWarnings: [
      'Sorularda “virüsler kendi ATP’sini üretir” ifadesi kesinlikle yanlıştır.',
      'Hipotez cümlesi test edilebilir ve sınanabilir olmalıdır.',
    ],
    solvedExamples: [
      {
        title: 'Değişken Belirleme Örneği',
        question: 'Aynı tür iki bitkinin birine kırmızı, diğerine mavi ışık verilip boy uzaması ölçülüyor. Değişkenleri yazınız.',
        solutionSteps: [
          'Değiştirilen koşul: Işık rengi (Bağımsız değişken).',
          'Ölçülen sonuç: Boy uzaması (Bağımlı değişken).',
          'Sabit tutulanlar: Bitki türü, su, toprak (Kontrol değişkeni).',
        ],
        finalTakeaway: 'Neden = Bağımsız, Sonuç = Bağımlı değişken.',
      },
    ],
    quickRecallCards: [
      { id: 'qr-1', front: 'Virüslerde neden antibiyotik işe yaramaz?', back: 'Hücre duvarı, ribozom ve kendi metabolik enzimleri yoktur.' },
    ],
  },
  {
    examSlotId: 'exam-1-2',
    title: '1. Dönem 2. Yazılı Genel Tekrar Paketi',
    subtitle: 'İnorganik ve organik bileşikler, ATP ve enzim kinetiği',
    outcomes: ['BIY.9.1.5', 'BIY.9.1.6', 'BIY.9.1.7', 'BIY.9.1.8'],
    summaryHighlights: [
      {
        topic: 'Dehidrasyon ve Hidroliz',
        outcomeId: 'BIY.9.1.6',
        points: [
          'Dehidrasyon sentezinde su açığa çıkar ve ATP harcanır.',
          'Hidroliz tepkimelerinde su harcanır, ATP harcanmaz.',
        ],
      },
    ],
    comparisonTables: [
      {
        title: 'Makromolekül Yapı Taşları ve Bağları',
        headers: ['Polimer', 'Monomer', 'Bağ Türü'],
        rows: [
          ['Nişasta / Selüloz', 'Glikoz', 'Glikozit bağı'],
          ['Protein', 'Amino asit', 'Peptit bağı'],
          ['Trigliserit', 'Gliserol + 3 Yağ Asidi', 'Ester bağı'],
        ],
      },
    ],
    confusedPairs: [
      {
        pairTitle: 'Yüksek Sıcaklık vs Düşük Sıcaklık (Enzimler)',
        leftLabel: 'Yüksek Sıcaklık (>55 °C)',
        leftFact: 'Enzimin üç boyutlu yapısı bozulur (denatürasyon, geri dönüşsüz).',
        rightLabel: 'Düşük Sıcaklık (0 °C)',
        rightFact: 'Enzim yapısı bozulmaz, sadece çalışma hızı durur; ısıtılınca tekrar çalışır.',
      },
    ],
    examWarnings: ['Vitaminler enerji verici değildir; düzenleyici olarak koenzim yapısına katılır.'],
    solvedExamples: [
      {
        title: 'Enzim Denatürasyonu',
        question: 'Kaynatılmış tükürük amilazı nişastayı neden sindiremez?',
        solutionSteps: ['Yüksek sıcaklık aktif bölgenin 3B yapısını geri dönüşsüz bozar (denatürasyon).'],
        finalTakeaway: 'Denatüre olmuş enzim soğutulsa bile tekrar çalışamaz.',
      },
    ],
    quickRecallCards: [
      { id: 'qr-2', front: 'Hücre zarının temel yapısını oluşturan lipit hangisidir?', back: 'Fosfolipit (amfipatik çift tabaka).' },
    ],
  },
  {
    examSlotId: 'exam-2-1',
    title: '2. Dönem 1. Yazılı Genel Tekrar Paketi',
    subtitle: 'Prokaryot/ökaryot hücreler ve hücre zarından madde geçişi',
    outcomes: ['BIY.9.2.1', 'BIY.9.2.2', 'BIY.9.2.3'],
    summaryHighlights: [
      {
        topic: 'Zar Taşınımı',
        outcomeId: 'BIY.9.2.2',
        points: [
          'Pasif taşımada ATP harcanmaz; madde çok yoğundan az yoğuna geçer.',
          'Aktif taşıma, endositoz ve ekzositozda ATP harcanır.',
        ],
      },
    ],
    comparisonTables: [
      {
        title: 'Prokaryot vs Ökaryot',
        headers: ['Özellik', 'Prokaryot', 'Ökaryot'],
        rows: [
          ['Çekirdek Zarı', 'Yok', 'Var'],
          ['Zarlı Organel', 'Yok', 'Var'],
          ['Ribozom', 'Var (70S)', 'Var (80S sitoplazma)'],
        ],
      },
    ],
    confusedPairs: [
      {
        pairTitle: 'Plazmoliz vs Turgor',
        leftLabel: 'Hipertonik Ortam',
        leftFact: 'Hücre su kaybeder ve büzülür (Plazmoliz).',
        rightLabel: 'Hipotonik Ortam',
        rightFact: 'Hücre su alır ve şişer (Turgor / Hemoliz).',
      },
    ],
    examWarnings: ['Hücre çeperi olan bitki ve mantar hücreleri endositoz yapamaz.'],
    solvedExamples: [
      {
        title: 'Ozmoz Yorumu',
        question: '%10 şeker içeren bitki hücresi %25 şeker çözeltisine konursa ne olur?',
        solutionSteps: ['Dış ortam hipertoniktir; hücre su kaybeder ve plazmolize uğrar.'],
        finalTakeaway: 'Su daima çözünen derişiminin yüksek olduğu tarafa doğru net hareket eder.',
      },
    ],
    quickRecallCards: [
      { id: 'qr-3', front: 'Bitki hücresinde bulunan ama hayvan hücresinde bulunmayan plastit?', back: 'Kloroplast (fotosentez).' },
    ],
  },
  {
    examSlotId: 'exam-2-2',
    title: '2. Dönem 2. Yazılı Genel Tekrar Paketi',
    subtitle: 'Taksonomi basamakları, üç üst âlem ve Türkiye biyoçeşitliliği',
    outcomes: ['BIY.9.2.4', 'BIY.9.2.5', 'BIY.9.2.6'],
    summaryHighlights: [
      {
        topic: 'İkili Adlandırma (Binomial)',
        outcomeId: 'BIY.9.2.4',
        points: [
          'İlk kelime cins adıdır (büyük harf), ikinci kelime tanımlayıcı sıfattır.',
          'Yakın akrabalık için ilk kelimenin (cins adının) aynı olması gerekir.',
        ],
      },
    ],
    comparisonTables: [
      {
        title: 'Üç Üst Âlem Karşılaştırması',
        headers: ['Özellik', 'Bacteria', 'Archaea', 'Eukarya'],
        rows: [
          ['Çekirdek Zarı', 'Yok', 'Yok', 'Var'],
          ['Peptidoglikan', 'Var', 'Yok', 'Yok'],
          ['Ekstrem Yaşam', 'Kısmen', 'Çok Yaygın', 'Sınırlı'],
        ],
      },
    ],
    confusedPairs: [
      {
        pairTitle: 'In-situ vs Ex-situ Koruma',
        leftLabel: 'In-situ (Yerinde)',
        leftFact: 'Milli parklar ve özel çevre koruma alanları gibi doğal yaşam alanında koruma.',
        rightLabel: 'Ex-situ (Yer Dışında)',
        rightFact: 'Tohum gen bankaları, botanik bahçeleri ve üretme istasyonlarında koruma.',
      },
    ],
    examWarnings: ['Türden üst âleme gidildikçe ortak özellikler azalır, birey sayısı artar.'],
    solvedExamples: [
      {
        title: 'Akrabalık Analizi',
        question: 'Pinus nigra, Pinus sylvestris ve Abies nordmanniana türlerinden hangileri daha yakın akrabadır?',
        solutionSteps: ['Pinus nigra ve Pinus sylvestris aynı cins (Pinus) içindedir.'],
        finalTakeaway: 'Akrabalık cins adı (ilk isim) üzerinden belirlenir.',
      },
    ],
    quickRecallCards: [
      { id: 'qr-4', front: 'Taksonomi basamaklarını küçükten büyüğe sırala.', back: 'Tür → Cins → Familya → Takım → Sınıf → Şube → Âlem → Üst Âlem' },
    ],
  },
];
