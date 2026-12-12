export type Grade9ActivityId =
  | 'act-milestones'
  | 'act-scientific-method'
  | 'act-living-virus'
  | 'act-molecules-foodtest'
  | 'act-enzyme-lab'
  | 'act-cells-3d'
  | 'act-membrane-3d'
  | 'act-taxonomy-domains'
  | 'act-turkey-biodiversity';

export interface ActivityMeta {
  id: Grade9ActivityId;
  title: string;
  outcomeCode: string;
  badgeText: string;
  summary: string;
}

export const ACTIVITIES: ActivityMeta[] = [
  {
    id: 'act-milestones',
    title: '1. Dönüm Noktaları & Bilim İnsanları',
    outcomeCode: 'BİY.9.1.1',
    badgeText: 'Zaman Çizelgesi + Eşleştirme',
    summary: 'Akşemseddin’den CRISPR’a biyoloji tarihindeki kritik sıçramaları kronolojik diz ve bilim insanlarını eşleştir.',
  },
  {
    id: 'act-scientific-method',
    title: '2. Bilimsel Süreç & Değişken Dedektifi',
    outcomeCode: 'BİY.9.1.2–9.1.3',
    badgeText: 'Sıralama + Hipotez Labı',
    summary: 'Araştırma basamaklarını sırala; bağımlı, bağımsız ve kontrol değişkenlerini deney senaryolarında tespit et.',
  },
  {
    id: 'act-living-virus',
    title: '3. Canlılık Ölçütleri & Virüs Laboratuvarı',
    outcomeCode: 'BİY.9.1.4',
    badgeText: 'Karşılaştırmalı İnceleme',
    summary: 'Bakteri, bitki, virüs ve tuz kristalini hücresel yapı, ribozom, ATP ve konak bağımlılığı açısından test et.',
  },
  {
    id: 'act-molecules-foodtest',
    title: '4. 3D Moleküller & Besin Ayıraç Deneyi',
    outcomeCode: 'BİY.9.1.5–9.1.7',
    badgeText: '3D WebGL + Reaktif Tüpleri',
    summary: 'Su, glikoz, lipit, protein ve ATP’yi 3D incele; Lugol, Benedict, Biüret ve Sudan III testlerini canlı uygula.',
  },
  {
    id: 'act-enzyme-lab',
    title: '5. Enzim Kinetiği & İndüklenmiş Uyum Labı',
    outcomeCode: 'BİY.9.1.8',
    badgeText: 'Canlı Sıcaklık/pH Simülatörü',
    summary: 'Sıcaklık ve pH değişimlerinin aktivasyon enerjisi, indüklenmiş uyum ve denatürasyon üzerindeki etkisini gözlemle.',
  },
  {
    id: 'act-cells-3d',
    title: '6. 3D Hayvan, Bitki & Prokaryot Hücreleri',
    outcomeCode: 'BİY.9.2.1',
    badgeText: 'İnteraktif WebGL 3D',
    summary: 'Hayvan, bitki ve bakteri hücrelerini kesit alarak 3 boyutlu döndür; organel iş birliklerini incele.',
  },
  {
    id: 'act-membrane-3d',
    title: '7. 3D Hücre Zarı & Ozmoz/Difüzyon Labı',
    outcomeCode: 'BİY.9.2.2–9.2.3',
    badgeText: '3D Fosfolipit Çift Tabaka',
    summary: 'Basit difüzyon, kolaylaştırılmış difüzyon, ozmoz, aktif taşıma ve endositoz/ekzositozu 3D zar üzerinde çalıştır.',
  },
  {
    id: 'act-taxonomy-domains',
    title: '8. Sınıflandırma Basamakları & 3 Üst Âlem',
    outcomeCode: 'BİY.9.2.4–9.2.5',
    badgeText: 'Taksonomi + İkili Adlandırma',
    summary: '8’li taksonomi merdivenini kur, Linnaeus ikili adlandırma akrabalığını çöz, Bacteria–Archaea–Eukarya’yı kıyasla.',
  },
  {
    id: 'act-turkey-biodiversity',
    title: '9. Türkiye Biyoçeşitlilik & Endemik Haritası',
    outcomeCode: 'BİY.9.2.6',
    badgeText: 'Etkileşimli Türkiye Haritası',
    summary: 'Türkiye’nin 7 bölgesindeki endemik türleri, tehdit faktörlerini ve yerinde/yer dışında koruma stratejilerini keşfet.',
  },
];

export const SCIENTIST_CARDS = [
  { id: 'aks', year: '1450', name: 'Akşemseddin', contribution: 'Hastalıkların gözle görülmeyen canlı tohumlarla (mikroplarla) bulaştığını öngördü.' },
  { id: 'hooke', year: '1665', name: 'Robert Hooke', contribution: 'Şişe mantarı kesitinde gördüğü küçük odacıklara ilk kez “hücre” (cellula) adını verdi.' },
  { id: 'pasteur', year: '1861', name: 'Louis Pasteur', contribution: 'Kuğu boyunlu balon deneyiyle kendiliğinden türeme görüşünü çürüttü ve pastörizasyonu geliştirdi.' },
  { id: 'mendel', year: '1865', name: 'Gregor Mendel', contribution: 'Bezelye melezlemeleriyle kalıtımın temel bağımsız dağılım ve ayrılma ilkelerini kurdu.' },
  { id: 'franklin', year: '1952', name: 'Rosalind Franklin', contribution: 'X-ışını kırınımı (Fotoğraf 51) ile DNA’nın sarmal yapısını kanıtlayan kritik veriyi elde etti.' },
  { id: 'crispr', year: '2012', name: 'Doudna & Charpentier', contribution: 'CRISPR-Cas9 sistemiyle hedefli genom düzenleme çağını başlattı.' },
];

export const METHOD_STEPS_TARGET = [
  'Nitel ve nicel gözlem yapma',
  'Araştırma problemini netleştirme',
  'Test edilebilir hipotez kurma',
  'Hipoteze dayalı tahmin yürütme',
  'Kontrollü deney ve veri toplama',
  'Sonuç çıkarma ve raporlama',
];

export const METHOD_SCENARIOS = [
  {
    id: 'sc-light',
    title: 'Saksı Bitkilerinde Işık Rengi Deneyi',
    description:
      'Eşit boydaki iki özdeş fasulye fidesine aynı toprak, günlük 50 mL su ve 24 °C sıcaklık sağlanır. A grubuna kırmızı ışık, B grubuna yeşil ışık verilir; 14 gün sonunda yaprak sayısı ve boy uzaması ölçülür.',
    independent: 'Işık rengi (kırmızı / yeşil)',
    dependent: 'Bitkinin boy uzaması ve yaprak sayısı',
    controlled: 'Toprak türü, sulama miktarı (50 mL), sıcaklık (24 °C), bitki türü',
  },
  {
    id: 'sc-salt',
    title: 'Patates Dilimlerinde Çözelti Derişimi Deneyi',
    description:
      'Eşit kütleli (10 g) dört patates silindiri sırasıyla %0, %2, %5 ve %10’luk tuz çözeltilerine 25 °C’de 30 dakika bırakılır ve son kütleleri tartılır.',
    independent: 'Tuz çözeltisi derişimi (%0 – %10)',
    dependent: 'Patates silindirinin kütle değişimi',
    controlled: 'Başlangıç kütlesi (10 g), sıcaklık (25 °C), bekleme süresi (30 dk)',
  },
];

export const LIVING_SPECIMENS = [
  {
    id: 'bacterium',
    label: 'Escherichia coli (Bakteri)',
    type: 'Canlı — Prokaryot Hücre',
    cellular: true,
    ribosome: true,
    ownAtp: true,
    genetic: 'Halkasal DNA + RNA',
    antibiotic: 'Duyarlı (peptidoglikan duvar ve 70S ribozom hedeflenebilir)',
    verdict: 'Hücresel yapı, kendi başına metabolizma, ATP sentezi ve bölünme gösterdiği için tam anlamıyla canlıdır.',
  },
  {
    id: 'plant',
    label: 'Elodea (Su Bitkisi)',
    type: 'Canlı — Ökaryot Hücre',
    cellular: true,
    ribosome: true,
    ownAtp: true,
    genetic: 'Doğrusal DNA (Çekirdek) + RNA',
    antibiotic: 'Etkilenmez (ökaryot yapı ve selüloz çeper)',
    verdict: 'Zarlı organelleri, kloroplastları, homeostazisi ve metabolizmasıyla ökaryot bir canlıdır.',
  },
  {
    id: 'virus',
    label: 'Bakteriyofaj / Grip Virüsü',
    type: 'Zorunlu Hücre İçi Parazit (Sınırda)',
    cellular: false,
    ribosome: false,
    ownAtp: false,
    genetic: 'Yalnız DNA veya yalnız RNA',
    antibiotic: 'ETKİLENMEZ (antibiyotikler virüslere etki etmez)',
    verdict: 'Hücresel yapısı, ribozomu ve metabolizması yoktur; konak dışında kristalize olur. Yalnızca konak hücre enzimlerini kullanarak çoğalır.',
  },
  {
    id: 'crystal',
    label: 'Sodyum Klorür (NaCl) Kristali',
    type: 'Cansız İnorganik Madde',
    cellular: false,
    ribosome: false,
    ownAtp: false,
    genetic: 'Genetik materyal yok',
    antibiotic: 'İlgisiz',
    verdict: 'Doygun çözeltide dıştan madde birikimiyle hacmi artabilir; ancak bu biyolojik büyüme değil fiziksel kristalleşmedir.',
  },
];

export const FOOD_SAMPLES = [
  { id: 'potato', label: 'Haşlanmış Patates Özütü', nutrients: { starch: true, glucose: false, protein: false, lipid: false } },
  { id: 'grape', label: 'Taze Üzüm Suyu', nutrients: { starch: false, glucose: true, protein: false, lipid: false } },
  { id: 'eggwhite', label: 'Yumurta Akı Çözeltisi', nutrients: { starch: false, glucose: false, protein: true, lipid: false } },
  { id: 'oliveoil', label: 'Zeytinyağı Emülsiyonu', nutrients: { starch: false, glucose: false, protein: false, lipid: true } },
];

export const FOOD_REAGENTS = [
  { id: 'lugol', label: 'Lugol (İyot) Çözeltisi', target: 'starch' as const, positiveColor: '#312e81', positiveLabel: 'Mavi-Mor Renk (Nişasta Pozitif!)', needsHeat: false },
  { id: 'benedict', label: 'Benedict Çözeltisi', target: 'glucose' as const, positiveColor: '#c2410c', positiveLabel: 'Tuğla Kırmızısı Çökelek (Glikoz Pozitif!)', needsHeat: true },
  { id: 'biuret', label: 'Biüret Ayıracı', target: 'protein' as const, positiveColor: '#7e22ce', positiveLabel: 'Mor Renk Halkası (Protein Pozitif!)', needsHeat: false },
  { id: 'sudan3', label: 'Sudan III Boyası', target: 'lipid' as const, positiveColor: '#dc2626', positiveLabel: 'Parlak Kırmızı Damlacıklar (Lipit Pozitif!)', needsHeat: false },
];

export const GRADE9_MOLECULE_IDS = ['water-h2o', 'glucose', 'phosphatidylcholine', 'hemoglobin-protein', 'atp'];

export const MONOMER_PAIRS = [
  { polymer: 'Nişasta / Glikojen / Selüloz', monomer: 'Glikoz', bond: 'Glikozit bağı' },
  { polymer: 'Trigliserit (Nötr Yağ)', monomer: '1 Gliserol + 3 Yağ Asidi', bond: 'Ester bağı' },
  { polymer: 'Polipeptit / Enzim', monomer: 'Amino asit', bond: 'Peptit bağı' },
  { polymer: 'DNA / RNA', monomer: 'Nükleotit', bond: 'Fosfodiester bağı' },
];

export const TAXONOMY_RANKS_TARGET = [
  'Tür',
  'Cins',
  'Familya (Aile)',
  'Takım',
  'Sınıf',
  'Şube',
  'Âlem',
  'Üst Âlem (Domain)',
];

export const ENDEMIC_HOTSPOTS = [
  {
    id: 'kazdagi',
    region: 'Marmara — Kazdağları (Balıkesir / Çanakkale)',
    species: 'Kazdağı Göknarı (Abies nordmanniana subsp. equi-trojani)',
    category: 'Bitki (Endemik Alttür)',
    threat: 'Habitat Kaybı',
    x: 112,
    y: 92,
    conservation: 'In-situ: Kazdağı Milli Parkı sıkı koruma zonu + Ex-situ: Tohum gen bankası.',
    fact: 'Dünyada doğal olarak yalnızca Kazdağları’nın yüksek serin yamaçlarında yayılış gösterir.',
  },
  {
    id: 'sigla',
    region: 'Ege / Güneybatı Anadolu — Köyceğiz & Marmaris',
    species: 'Anadolu Sığla Ağacı (Liquidambar orientalis)',
    category: 'Bitki (Tersiyer Relikti Endemik)',
    threat: 'Habitat Kaybı',
    x: 124,
    y: 230,
    conservation: 'In-situ: Köyceğiz-Dalyan Özel Çevre Koruma Bölgesi taban suyu yönetimi.',
    fact: 'Buzul çağlarından günümüze kalmış, aromatik sığla yağı üreten nadir relikt ağaç türüdür.',
  },
  {
    id: 'ankara-cigd',
    region: 'İç Anadolu — Ankara Bozkırları',
    species: 'Ankara Çiğdemi (Crocus ancyrensis)',
    category: 'Bitki (Endemik Geofit)',
    threat: 'Biyokaçakçılık',
    x: 266,
    y: 122,
    conservation: 'In-situ: Bozkır koruma alanları + Ex-situ: Botanik bahçesi soğan çoğaltımı.',
    fact: 'Kış sonu ve erken ilkbaharda kar erirken açan altın sarısı çiçekleriyle step ekosisteminin simgesidir.',
  },
  {
    id: 'beysehir',
    region: 'Akdeniz / Göller Yöresi — Beyşehir',
    species: 'Beyşehir Kurbağası (Pelophylax caralitanus)',
    category: 'Hayvan (Endemik Amfibi)',
    threat: 'İstilacı Tür',
    x: 215,
    y: 218,
    conservation: 'In-situ: Göl su kalitesi iyileştirme ve istilacı balık kontrolü.',
    fact: 'Göller Yöresi’ndeki tatlı su sulak alanlarına özgüdür; kirlilik ve istilacı tür baskısına duyarlıdır.',
  },
  {
    id: 'kapadokya',
    region: 'İç Anadolu — Nevşehir / Kayseri',
    species: 'Kapadokya Soğanı (Allium cappadocicum)',
    category: 'Bitki (Endemik Geofit)',
    threat: 'İklim Krizi',
    x: 332,
    y: 158,
    conservation: 'Ex-situ: Türkiye Tohum Gen Bankası saklama + yerel habitat izleme.',
    fact: 'Volkanik tüflü bozkır topraklarına uyum sağlamış yerel endemik türdür.',
  },
  {
    id: 'kelaynak',
    region: 'Güneydoğu Anadolu — Birecik (Şanlıurfa)',
    species: 'Kelaynak (Geronticus eremita)',
    category: 'Hayvan (Kritik Tehlikede Kuş)',
    threat: 'İklim Krizi',
    x: 412,
    y: 234,
    conservation: 'In-situ + Yarı Ex-situ: Birecik Kelaynak Üretme İstasyonu mevsimsel göç koruması.',
    fact: 'Tarım ilaçları ve yaşam alanı daralması nedeniyle küresel ölçekte koruma altındadır.',
  },
  {
    id: 'vankedisi',
    region: 'Doğu Anadolu — Van Gölü Havzası',
    species: 'Van Kedisi (Felis catus — Van varyetesi)',
    category: 'Hayvan (Bölgesel Genetik Değer)',
    threat: 'Biyokaçakçılık',
    x: 528,
    y: 150,
    conservation: 'Ex-situ / Genetik Koruma: Van Kedisi Araştırma ve Uygulama Merkezi.',
    fact: 'Bir gözünün mavi, diğerinin kehribar olabilen heterokromi özelliğiyle genetik çeşitliliğin sembolüdür.',
  },
];
