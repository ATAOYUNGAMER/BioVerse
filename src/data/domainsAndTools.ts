import type {
  DailyMission,
  DomainTopicEntry,
  FlashcardItem,
  GlossaryTerm,
  LearningPath,
  LocalizedString,
} from '../types/bioverse';

const CELL_SOURCE = {
  name: 'Molecular Biology of the Cell (Alberts et al., 7th ed.)',
  url: 'https://www.ncbi.nlm.nih.gov/books/NBK21054/',
  lastUpdated: '2026-01-10',
  reliability: 'peer-reviewed' as const,
};

const ECOLOGY_SOURCE = {
  name: 'Campbell Biology (Urry et al., 12th ed.) & CBD Global Outlook',
  url: 'https://www.cbd.int',
  lastUpdated: '2026-01-30',
  reliability: 'peer-reviewed' as const,
};

export const DOMAIN_TOPICS: DomainTopicEntry[] = [
  // CELL & MOLECULAR BIOLOGY
  {
    id: 'eukaryotic-cell-3d',
    domain: 'cell-molecular',
    subbranch: 'Hücre Yapısı & Organeller',
    title: { tr: 'Ökaryotik ve Prokaryotik Hücre Mimarisi', en: 'Eukaryotic & Prokaryotic Cell Architecture', fa: 'معماری سلول یوکاریوتی و پروکاریوتی', ar: 'بنية الخلية حقيقية وبدائية النواة' },
    summary: {
      tr: 'Zarlı çekirdek, mitokondri, endoplazmik retikulum, Golgi aygıtı ve lizozomlardan oluşan ökaryotik kompartmanlaşma ile çekirdeksiz prokaryot (bakteri ve arke) hücre organizasyonunun karşılaştırması.',
      en: 'Compartmentalized eukaryotic organelle network (nucleus, mitochondria, ER, Golgi, lysosomes) contrasted with nucleus-free prokaryotic (Bacteria & Archaea) cells.',
      fa: 'مقایسه اندامک‌های غشادار سلول یوکاریوتی با سازمان‌یافتگی فشرده سلول پروکاریوتی.',
      ar: 'مقارنة بين العضيات الغشائية في حقيقيات النوى والتنظيم الخلوي لبدائيات النوى.',
    },
    keyPrinciples: [
      { tr: 'Prokaryotlar (Bacteria & Archaea) gerçek zarlı çekirdek içermez; DNA nükleoid bölgesinde halkasal olarak yoğunlaşmıştır.', en: 'Prokaryotes lack a membrane-bound nucleus; circular DNA compacts inside the cytoplasmic nucleoid.' },
      { tr: 'Endosimbiyoz Teorisi: Mitokondri ve kloroplastlar antik aerobik bakteri ve siyanobakterilerden köken almıştır (kendi 70S ribozomları ve halkasal DNA’ları vardır).', en: 'Endosymbiotic origin of mitochondria and chloroplasts (retaining circular DNA and 70S ribosomes).' },
      { tr: 'Seçici geçirgen akışkan mozaik hücre zarı fosfolipit çift katmanı ve transmembran taşıyıcı proteinlerden oluşur.', en: 'Fluid-mosaic plasma membrane of amphipathic phospholipids and embedded transport proteins.' },
      { tr: 'Protein trafiği: Ribozom → Granüllü ER → Golgi Aygıtı → Salgı vezikülü veya lizozom.', en: 'Secretory pathway: Rough ER → COPII vesicles → Golgi cis-to-trans cisternae → destination.' },
    ],
    keyMetrics: [
      { label: { tr: 'Ökaryot Çapı', en: 'Eukaryote Diameter' }, value: '10–100 µm' },
      { label: { tr: 'Prokaryot Çapı', en: 'Prokaryote Diameter' }, value: '0.5–5 µm' },
      { label: { tr: 'Zar Kalınlığı', en: 'Membrane Thickness' }, value: '~7.5 nm' },
    ],
    has3DCell: true,
    sources: [CELL_SOURCE],
  },
  {
    id: 'mitosis-cell-division',
    domain: 'cell-molecular',
    subbranch: 'Hücre Bölünmesi (Mitoz & Mayoz)',
    title: { tr: 'Mitoz ve Hücre Döngüsü Kontrolü', en: 'Mitosis & Cell Cycle Checkpoints', fa: 'میتوز و نقاط وارسی چرخه سلولی', ar: 'الانقسام المتساوي ودورة الخلية' },
    summary: {
      tr: 'İnterfaz (G1, S, G2) sırasında DNA’nın eşlenmesinin ardından Profaz, Prometafaz, Metafaz, Anafaz ve Telofaz/Sitokinez evreleriyle iki genetik olarak özdeş yavru hücre oluşumu.',
      en: 'Equational nuclear division (Prophase, Prometaphase, Metaphase, Anaphase, Telophase) preceded by S-phase DNA replication to yield two diploid daughter cells.',
    },
    keyPrinciples: [
      { tr: 'S fazında DNA replikasyonu ile kardeş kromatitler sentromer bölgesinden kohezin halkalarıyla bir arada tutulur.', en: 'S-phase replication yields sister chromatids linked by cohesin rings.' },
      { tr: 'Metafazda tüm kromozomlar ekvatoral düzleme dizilir; iğ iplikleri kinetokorlara bağlanmadan anafaza geçilmez (M kontrol noktası).', en: 'Spindle assembly checkpoint arrests at metaphase until every kinetochore achieves bipolar attachment.' },
      { tr: 'Anafazda separaz kohezini keser ve kardeş kromatitler zıt kutuplara çekilir.', en: 'Separase cleaves cohesin in anaphase, pulling sister chromatids poleward.' },
    ],
    keyMetrics: [
      { label: { tr: 'İnsan Hücre Döngüsü', en: 'Cycle Duration' }, value: '~24 hours' },
      { label: { tr: 'Ploidi Değişimi', en: 'Ploidy' }, value: '2n → 2n + 2n' },
    ],
    animationType: 'mitosis',
    sources: [CELL_SOURCE],
  },
  {
    id: 'photosynthesis-respiration',
    domain: 'cell-molecular',
    subbranch: 'Hücresel Enerji (Fotosentez & Solunum)',
    title: { tr: 'Fotosentez ve Hücresel Solunum Enerjetikleri', en: 'Photosynthesis & Cellular Respiration', fa: 'فتوسنتز و تنفس سلولی', ar: 'البناء الضوئي والتنفس الخلوي' },
    summary: {
      tr: 'Kloroplastlarda ışık enerjisiyle suyun parçalanıp glikoz sentezlenmesi (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂) ile mitokondride glikozdan ~30–32 ATP üretimi.',
      en: 'Coupled global bioenergetics: chloroplast light reactions/Calvin cycle storing solar energy in glucose, and mitochondrial respiration harvesting ATP.',
    },
    keyPrinciples: [
      { tr: 'Işığa bağımlı tepkimeler tilakoid zarında gerçekleşir; suyun fotoliziyle O₂ açığa çıkar, ATP ve NADPH üretilir.', en: 'Light reactions on thylakoid membranes split H₂O, releasing O₂ and generating ATP + NADPH.' },
      { tr: 'Calvin döngüsü stromada RuBisCO enzimiyle CO₂ sabitler.', en: 'Calvin cycle in the stroma fixes CO₂ via RuBisCO.' },
      { tr: 'Mitokondride kemiosmoz (ATP sentaz rotoru) proton gradyanıyla ~30–32 ATP üretir.', en: 'Mitochondrial chemiosmosis across the inner cristae membrane drives ATP synthase.' },
    ],
    keyMetrics: [
      { label: { tr: 'Glikoz Başına ATP', en: 'Net ATP / Glucose' }, value: '~30–32 ATP' },
      { label: { tr: 'Calvin Enzimi', en: 'Carbon Fixation' }, value: 'RuBisCO' },
    ],
    animationType: 'cellular-respiration',
    sources: [CELL_SOURCE],
  },
  {
    id: 'membrane-transport-dynamics',
    domain: 'cell-molecular',
    subbranch: 'Zar Taşınımı & Homeostazi',
    title: { tr: 'Hücre Zarı Taşınım Mekanizmaları ve Na⁺/K⁺ Pompası', en: 'Membrane Transport & Na⁺/K⁺-ATPase Dynamics' },
    summary: {
      tr: 'Pasif difüzyon, osmoz, kolaylaştırılmış taşıma kanalları ile ATP harcayan aktif iyon pompalarının hücre içi osmotik ve elektriksel potansiyeli koruma mekanizmaları.',
      en: 'Simple diffusion, aquaporin osmosis, gated ion channels, and primary active Na⁺/K⁺-ATPase pumping maintaining cellular electrochemical gradients.',
    },
    keyPrinciples: [
      { tr: 'Na⁺/K⁺-ATPaz her ATP hidroliziyle 3 Na⁺ iyonunu dışarı, 2 K⁺ iyonunu içeri pompalayarak dinlenim zar potansiyelini kurar.', en: 'Na⁺/K⁺-ATPase exports 3 Na⁺ and imports 2 K⁺ per ATP hydrolyzed, maintaining resting membrane potential.' },
      { tr: 'Akuaporin su kanalları osmotik dengeyi milisaniyeler içinde sağlar.', en: 'Aquaporin channels enable rapid osmotic equilibration across phospholipid bilayers.' },
    ],
    keyMetrics: [
      { label: { tr: 'Pompa Stoikiometrisi', en: 'Pump Ratio' }, value: '3 Na⁺ out : 2 K⁺ in' },
      { label: { tr: 'Zar Potansiyeli', en: 'Resting Potential' }, value: '-70 mV' },
    ],
    animationType: 'membrane-transport',
    sources: [CELL_SOURCE],
  },
  {
    id: 'apoptosis-signaling',
    domain: 'cell-molecular',
    subbranch: 'Hücre Sinyalleşmesi & Apoptoz',
    title: { tr: 'Programlı Hücre Ölümü (Apoptoz) ve Kaspaz Şelalesi', en: 'Programmed Cell Death (Apoptosis) & Caspase Cascade' },
    summary: {
      tr: 'Embriyonik doku şekillenmesi ve hasarlı/enfekte hücrelerin iltihap oluşturmadan düzenli biçimde temizlenmesini sağlayan mitokondriyal ve ölüm reseptörü yolakları.',
      en: 'Regulated cell elimination via cytochrome c release, apoptosome assembly, and executioner caspase activation preventing necrotic tissue inflammation.',
    },
    keyPrinciples: [
      { tr: 'İçsel yolakta BAX/BAK porları mitokondri dış zarından sitokrom c salarak Kaspaz-9 ve Kaspaz-3’ü etkinleştirir.', en: 'Intrinsic pathway releases mitochondrial cytochrome c to trigger Apaf-1, Caspase-9, and Caspase-3.' },
      { tr: 'Hücre zarından tomurcuklanan apoptotik cisimcikler fosfatidilserin sinyaliyle makrofajlar tarafından yutulur.', en: 'Externalized phosphatidylserine flags apoptotic blebs for silent macrophage engulfment.' },
    ],
    keyMetrics: [
      { label: { tr: 'Günlük İnsan Apoptozu', en: 'Daily Adult Apoptosis' }, value: '~50–70 Billion Cells' },
      { label: { tr: 'Efektör Enzim', en: 'Executioner' }, value: 'Caspase-3 / 7' },
    ],
    animationType: 'apoptosis',
    sources: [CELL_SOURCE],
  },

  // GENETICS
  {
    id: 'genetics-central-dogma',
    domain: 'genetics',
    subbranch: 'DNA, Gen İfadesi ve Epigenetik',
    title: { tr: 'Santral Dogma, Transkripsiyon ve Translasyon', en: 'Central Dogma, Transcription & Translation', fa: 'دگم مرکزی، وراثت و اپی‌ژنتیک', ar: 'العقيدة المركزية والوراثة وعلم التخلق' },
    summary: {
      tr: 'Genetik bilginin DNA → RNA → Protein akışı, intron kırpılması (splicing), 64 kodonlu ribozomal çeviri ve DNA dizisini değiştirmeden gen ifadesini yöneten epigenetik işaretler.',
      en: 'Information flow from nuclear RNA Polymerase II transcription and spliceosomal maturation to ribosomal polypeptide synthesis and heritable chromatin epigenetics.',
    },
    keyPrinciples: [
      { tr: 'Transkripsiyon: RNA Polimeraz II, DNA kalıbından öncül mRNA sentezler; intronlar kırpılır (splicing), ekzonlar birleşir.', en: 'RNA Polymerase II transcribes pre-mRNA; spliceosomes remove introns and join exons.' },
      { tr: 'Translasyon: 64 kodonlu genetik kod (AUG başlangıç, UAA/UAG/UGA durdurma) ribozomlarda polipeptide çevrilir.', en: '64-codon genetic code translated on 70S/80S ribosomes via tRNA anticodon pairing.' },
      { tr: 'Epigenetik: DNA metilasyonu ve histon asetilasyonu kromatin açıklığını (ökromatin/heterokromatin) değiştirmeden gen aktivitesini düzenler.', en: 'Epigenetics modulates gene expression via cytosine methylation and histone acetylation without altering DNA sequence.' },
    ],
    keyMetrics: [
      { label: { tr: 'Kodon Sayısı', en: 'Genetic Codons' }, value: '64 (61 aa + 3 Stop)' },
      { label: { tr: 'İnsan Kodlayan Gen', en: 'Protein-Coding Genes' }, value: '~20,000' },
    ],
    animationType: 'transcription-translation',
    sources: [CELL_SOURCE],
  },
  {
    id: 'dna-replication-machinery',
    domain: 'genetics',
    subbranch: 'DNA Replikasyonu & Onarım',
    title: { tr: 'Yarı Korunumlu DNA Replikasyonu ve Okazaki Parçaları', en: 'Semiconservative DNA Replication & Proofreading' },
    summary: {
      tr: 'Helikazın hidrojen bağlarını açması, kesintisiz öncü zincir (leading) ile kesintili geciken zincirde (Okazaki parçaları) DNA Polimeraz δ/ε sentezi ve hata okuma mekanizması.',
      en: 'Helicase unwinding at the replication fork, continuous 5′→3′ leading strand synthesis vs discontinuous Okazaki fragment lagging synthesis sealed by DNA Ligase.',
    },
    keyPrinciples: [
      { tr: 'DNA Polimeraz yalnızca 5′→3′ yönünde nükleotit ekler; bu nedenle antiparalel ipliklerden biri kesintili (Okazaki) sentezlenir.', en: 'DNA Polymerases extend exclusively 5′→3′, necessitating discontinuous Okazaki fragments on the lagging template.' },
      { tr: '3′→5′ ekzonükleaz düzeltme (proofreading) aktivitesi kopyalama hata oranını ~10⁻⁹–10⁻¹⁰ düzeyine indirir.', en: 'Intrinsic 3′→5′ exonuclease proofreading lowers replication errors to ~10⁻⁹ per base pair.' },
    ],
    keyMetrics: [
      { label: { tr: 'İnsan Çatal Hızı', en: 'Eukaryotic Fork Rate' }, value: '~50 nt/s' },
      { label: { tr: 'Kopyalama Doğruluğu', en: 'Fidelity' }, value: '~1 error / 10¹⁰ bp' },
    ],
    animationType: 'dna-replication',
    sources: [CELL_SOURCE],
  },

  // ECOLOGY & EVOLUTION
  {
    id: 'evolution-phylogenetics',
    domain: 'ecology',
    subbranch: 'Evrimsel Biyoloji & Filogenetik',
    title: { tr: 'Doğal Seçilim, Türleşme ve Filogenetik Ağaçlar', en: 'Natural Selection, Speciation & Phylogeny', fa: 'انتخاب طبیعی، سازگاری و نیای مشترک', ar: 'الانتخاب الطبيعي والتكيف والأصل المشترك' },
    summary: {
      tr: 'Varyasyon, kalıtım ve seçilim baskısı altında popülasyonların zamanla değişimi; allopatrik/simpatrik türleşme, fosil kayıtları ve moleküler saat filogenetiği.',
      en: 'Descent with modification driven by natural selection, genetic drift, gene flow, and reproductive isolation traced through fossils and molecular phylogenetics.',
    },
    keyPrinciples: [
      { tr: 'Evrim bireylerde değil, popülasyonların alel frekanslarında gerçekleşir (Hardy–Weinberg dengesinden sapmalar).', en: 'Evolution operates on population allele frequencies (deviations from Hardy–Weinberg equilibrium).' },
      { tr: 'Homolog yapılar (ör. insan eli, yarasa kanadı, balina yüzgeci) ortak atadan miras kalan temel kemik planını kanıtlar.', en: 'Homologous tetrapod forelimbs reflect shared ancestry despite divergent functions.' },
      { tr: 'Filogenetik ağaçlar rRNA ve korunmuş protein dizilerindeki moleküler saat mutasyon oranlarıyla inşa edilir.', en: 'Molecular phylogenies calibrate divergence times using conserved rRNA and protein clocks.' },
    ],
    keyMetrics: [
      { label: { tr: 'Yaşamın Yaşı', en: 'Origin of Life' }, value: '~3.8–4.0 Ga' },
      { label: { tr: 'Son Evrensel Ata', en: 'LUCA' }, value: '~4.2 Ga (est.)' },
    ],
    sources: [ECOLOGY_SOURCE],
  },
  {
    id: 'ecology-biomes-cycles',
    domain: 'ecology',
    subbranch: 'Ekosistemler, Biyomlar & Madde Döngüleri',
    title: { tr: 'Ekosistem Dinamikleri, Besin Ağları ve Madde Döngüleri', en: 'Ecosystems, Food Webs & Biogeochemical Cycles', fa: 'بوم‌سازگان‌ها، شبکه غذایی و چرخه‌های ماده', ar: 'النظم البيئية والشبكات الغذائية ودورات المادة' },
    summary: {
      tr: 'Üreticilerden tüketicilere ve ayrıştırıcılara %10 enerji aktarımı kuralı, karasal/sucul biyomlar ile karbon, azot ve su döngüleri.',
      en: 'Trophic energy pyramids (~10% ecological transfer efficiency), terrestrial/aquatic biomes, and global carbon, nitrogen, and water cycles.',
    },
    keyPrinciples: [
      { tr: 'Enerji ekosistemde tek yönlü akar ve her trofik basamakta ~%90’ı ısı olarak kaybedilir; madde ise döngüsel olarak geri dönüştürülür.', en: 'Energy flows unidirectionally (~10% trophic transfer) whereas matter cycles continuously.' },
      { tr: 'Azot döngüsünde Rhizobium ve Azotobacter gibi azot bağlayıcı bakteriler N₂’yi bitkilerin alabileceği NH₃/NO₃⁻ formuna dönüştürür.', en: 'Nitrogen-fixing bacteria convert inert atmospheric N₂ into biologically usable ammonia and nitrates.' },
      { tr: 'Biyoçeşitlilik; genetik, tür ve ekosistem çeşitliliği olmak üzere üç düzeyde ekosistem direncini belirler.', en: 'Biodiversity spans genetic, species, and ecosystem levels, stabilizing ecological resilience.' },
    ],
    keyMetrics: [
      { label: { tr: 'Trofik Aktarım', en: 'Trophic Efficiency' }, value: '~10%' },
      { label: { tr: 'Tanımlı Tür', en: 'Described Species' }, value: '~2.1 Million' },
    ],
    sources: [ECOLOGY_SOURCE],
  },

  // DISCOVER / SUB-DISCIPLINES (COMPREHENSIVE COVERAGE)
  {
    id: 'other-biology-branches',
    domain: 'other-disciplines',
    subbranch: 'Biyoloji Disiplinleri Genel Bakış',
    title: { tr: 'İmmünoloji, Parazitoloji, Paleontoloji, Davranış ve Sistem Biyolojisi', en: 'Immunology, Parasitology, Paleontology, Ethology & Systems Biology' },
    summary: {
      tr: 'Biyoloji biliminin moleküler düzeyden küresel okyanuslara uzanan uzmanlık alanlarını birleştiren disiplinlerarası başvuru merkezi.',
      en: 'Interdisciplinary reference hub connecting Immunology, Parasitology, Paleontology, Behavioral Ecology, Developmental Biology, and Multi-Omics Systems Biology.',
    },
    keyPrinciples: [
      { tr: 'İmmünoloji: Doğal bağışıklık (TLR, makrofaj) ile V(D)J rekombinasyonuna dayalı B/T lenfosit adaptif bellek tepkisini inceler.', en: 'Immunology integrates innate pattern recognition with somatic V(D)J recombination for B/T-cell adaptive memory.' },
      { tr: 'Sistem Biyolojisi & Biyoinformatik: Genomik, transkriptomik ve proteomik verilerini hesaplamalı ağ modelleriyle birleştirir.', en: 'Systems Biology & Bioinformatics integrate multi-omics datasets into predictive cellular network models.' },
    ],
    keyMetrics: [
      { label: { tr: 'Kapsanan Alt Dal', en: 'Sub-disciplines' }, value: '18+ Active Fields' },
      { label: { tr: 'Antikor Çeşitliliği', en: 'Human Antibody Repertoire' }, value: '~10¹¹ Variants' },
    ],
    sources: [CELL_SOURCE],
  },
  {
    id: 'botany-vascular-transport',
    domain: 'other-disciplines',
    subbranch: 'Botanik & Bitki Fizyolojisi',
    title: { tr: 'Botanik: Ksilem Kohezyon-Gerilim ve Floem Basınç Akışı', en: 'Botany: Xylem Cohesion-Tension & Phloem Pressure-Flow' },
    summary: {
      tr: 'Damarlı bitkilerde köklerden yapraklara su ve mineral çıkışını sağlayan ksilem ile fotosentez şekerlerini kaynak organlardan depo organlara taşıyan floem mekaniği.',
      en: 'Vascular plant physiology pairing negative-pressure xylem transpiration streams with osmotically pressurized Münch phloem sucrose translocation.',
    },
    keyPrinciples: [
      { tr: 'Ksilem (ödünç/trakeit): Yaprak terlemesiyle oluşan negatif su potansiyeli hidrojen bağlı su sütununu 100 metrenin üzerine çeker.', en: 'Transpiration pull plus water cohesion lifts xylem sap over 100 m up Sequoia sempervirens trunks without metabolic ATP.' },
      { tr: 'Floem (kalburlu borular): Sakkaroz yüklenmesi suyu ozmozla içeri çeker ve yüksek turgorla köklere/meyvelere akışı sağlar.', en: 'Companion-cell sucrose loading creates osmotic turgor driving mass flow to metabolic sinks.' },
    ],
    keyMetrics: [
      { label: { tr: 'Ksilem Akış Hızı', en: 'Xylem Velocity' }, value: '1–45 m/h' },
      { label: { tr: 'Bilinen Bitki Türü', en: 'Land Plant Species' }, value: '~390,000' },
    ],
    animationType: 'plant-xylem-phloem',
    sources: [ECOLOGY_SOURCE],
  },
  {
    id: 'botany-stomata-guard',
    domain: 'other-disciplines',
    subbranch: 'Botanik & Gaz Değişimi',
    title: { tr: 'Stoma Bekçi Hücreleri, K⁺ Pompası ve Transpirasyon Kontrolü', en: 'Stomatal Guard Cells, K⁺ Flux & Transpiration Control' },
    summary: {
      tr: 'Bitkilerin kuraklıkta su kaybını önlerken fotosentez için CO₂ alımını dengeleyen bekçi hücresi turgor mekanizması ve ABA stres hormonu sinyalleşmesi.',
      en: 'Blue-light H⁺-ATPase activation driving K⁺/Cl⁻/malate influx to open stomatal pores vs abscisic acid (ABA) drought-triggered closure.',
    },
    keyPrinciples: [
      { tr: 'K⁺ ve su girişiyle bekçi hücreleri şişer, radyal selüloz mikrofibrilleri sayesinde gözenek açılır.', en: 'Inward K⁺ uptake lowers osmotic potential; radial cellulose microfibrils bow guard cells outward.' },
      { tr: 'Kuraklıkta absisik asit (ABA) iyon çıkışını tetikleyerek stomaları dakikalar içinde kapatır.', en: 'During drought, ABA opens outward anion/K⁺ channels, deflating guard cells to conserve water.' },
    ],
    keyMetrics: [
      { label: { tr: 'Yaprak Terleme Kaybı', en: 'Stomatal Water Loss' }, value: '~95% of Plant H₂O' },
      { label: { tr: 'Stres Hormonu', en: 'Closure Signal' }, value: 'Abscisic Acid (ABA)' },
    ],
    animationType: 'stomata-transpiration',
    sources: [ECOLOGY_SOURCE],
  },
  {
    id: 'microbiology-biofilms',
    domain: 'other-disciplines',
    subbranch: 'Mikrobiyoloji & Biyofilmler',
    title: { tr: 'Mikrobiyoloji: Quorum Sensing, Biyofilmler ve Antibiyotik Direnci', en: 'Microbiology: Quorum Sensing, Biofilms & Resistance' },
    summary: {
      tr: 'Bakterilerin tek hücreli planktonik yaşamdan EPS polisakkarit matrisli çok hücreli biyofilm topluluklarına geçişi ve yatay gen aktarımı mekanizmaları.',
      en: 'Microbial transition from motile planktonic cells to extracellular polymeric matrix (EPS) biofilms coordinated by acyl-homoserine lactone quorum sensing.',
    },
    keyPrinciples: [
      { tr: 'Quorum Sensing: Hücre yoğunluğu eşiği aşıldığında otoindükleyici sinyaller biyofilm ve virülans genlerini eşzamanlı açar.', en: 'Quorum-sensing autoinducers synchronize multicellular biofilm matrix secretion above density thresholds.' },
      { tr: 'EPS matriksi ve yavaş metabolizmalı persister hücreler antibiyotiklere karşı 100–1000× tolerans oluşturur.', en: 'EPS diffusion barriers and dormant persister subpopulations raise antibiotic MIC by 100–1000×.' },
    ],
    keyMetrics: [
      { label: { tr: 'Biyofilm Toleransı', en: 'Biofilm Resistance' }, value: '100–1,000× MIC' },
      { label: { tr: 'Yatay Aktarım', en: 'Gene Transfer' }, value: 'Conjugation / Transduction' },
    ],
    animationType: 'biofilm-antibiotic',
    sources: [CELL_SOURCE],
  },
  {
    id: 'zoology-comparative-physiology',
    domain: 'other-disciplines',
    subbranch: 'Zooloji & Karşılaştırmalı Fizyoloji',
    title: { tr: 'Zooloji: Balık Solungacı, Kuş Akciğeri ve Böcek Trake Adaptasyonları', en: 'Zoology: Counter-Current Gills, Avian Airflow & Insect Tracheae' },
    summary: {
      tr: 'Omurgalı ve omurgasız hayvan gruplarının su, kara ve yüksek irtifa uçuşu için evrimleştirdiği özelleşmiş solunum, dolaşım ve ozmoregülasyon stratejileri.',
      en: 'Comparative animal adaptations from >80%-efficient counter-current fish gills and continuous avian parabronchial airflow to chitinous insect tracheae.',
    },
    keyPrinciples: [
      { tr: 'Balık lamellerinde su ve kan zıt yönde akar; bu ters akım mekanizması çözünmüş O₂’nin %80’inden fazlasını yakalar.', en: 'Counter-current gill perfusion maintains continuous partial-pressure gradients along the entire lamella.' },
      { tr: 'Kuşlarda 9 hava kesesi parabronşlar boyunca tek yönlü taze hava akışı sağlar.', en: 'Nine avian air sacs drive strictly unidirectional O₂-rich airflow across gas-exchanging parabronchi.' },
    ],
    keyMetrics: [
      { label: { tr: 'Solungaç O₂ Verimi', en: 'Counter-Current Yield' }, value: '~80–85% O₂' },
      { label: { tr: 'Hayvan Şubeleri', en: 'Animal Phyla' }, value: '~34 Described Phyla' },
    ],
    animationType: 'fish-gills',
    sources: [ECOLOGY_SOURCE],
  },
  {
    id: 'biotechnology-crispr-synbio',
    domain: 'other-disciplines',
    subbranch: 'Biyoteknoloji & Sentetik Biyoloji',
    title: { tr: 'Biyoteknoloji: CRISPR-Cas9 Genom Düzenleme, PCR ve Rekombinant DNA', en: 'Biotechnology: CRISPR-Cas9, Prime Editing & Synthetic Biology' },
    summary: {
      tr: 'Prokaryotik adaptif bağışıklıktan doğan programlanabilir CRISPR-Cas9 makasları, baz/prime düzenleme ve terapötik mRNA/monoklonal antikor mühendisliği.',
      en: 'Programmable RNA-guided genome engineering (CRISPR-Cas9, base/prime editors), recombinant biopharmaceuticals, and synthetic metabolic circuits.',
    },
    keyPrinciples: [
      { tr: 'Cas9 endonükleazı, 20 nükleotitlik rehber RNA (sgRNA) ve hedef DNA yanındaki 5′-NGG-3′ PAM dizisini tanıyarak çift iplik kesiği yapar.', en: 'SpCas9 recognizes target DNA matching the 20-nt sgRNA adjacent to a canonical 5′-NGG-3′ PAM motif.' },
      { tr: 'NHEJ (homolog olmayan uç birleştirme) gen sustururken, HDR ve Prime Editing tek bazlık hassas onarımlar gerçekleştirir.', en: 'NHEJ yields targeted knockouts while HDR and prime editing install precise sequence edits.' },
    ],
    keyMetrics: [
      { label: { tr: 'SpCas9 PAM Motifi', en: 'PAM Sequence' }, value: '5′-NGG-3′' },
      { label: { tr: 'İlk Onaylı Terapi', en: 'First CRISPR Therapy' }, value: 'Casgevy (2023)' },
    ],
    sources: [CELL_SOURCE],
  },
  {
    id: 'marine-paleo-astrobiology',
    domain: 'other-disciplines',
    subbranch: 'Deniz Biyolojisi, Paleontoloji & Astrobiyoloji',
    title: { tr: 'Deniz Biyolojisi, Paleontoloji, Gelişim (Evo-Devo) ve Astrobiyoloji', en: 'Marine Biology, Paleontology, Evo-Devo & Astrobiology' },
    summary: {
      tr: 'Derin deniz hidrotermal baca kemosentezinden Kambriyen patlaması fosillerine, Hox genlerinin vücut planı evrimine ve ekstremofil yaşam sınırlarına uzanan sentez.',
      en: 'Deep-sea chemosynthetic vent ecosystems, Cambrian fossil transitions, Evo-Devo Hox body-plan patterning, and extremophile astrobiology.',
    },
    keyPrinciples: [
      { tr: 'Hidrotermal bacalarda Riftia pachyptila gibi tüp solucanları güneş ışığı olmadan H₂S oksitleyen kemosentetik bakterilerle simbiyoz kurar.', en: 'Hydrothermal vent communities thrive in total darkness powered by bacterial H₂S chemosynthesis.' },
      { tr: 'Hox genleri tüm bilateral hayvanlarda baştan kuyruğa anatomik segment kimliğini belirleyen korunmuş homeobox faktörleridir.', en: 'Collinear Hox gene clusters specify anterior-to-posterior body axis identity across all bilaterian animals.' },
    ],
    keyMetrics: [
      { label: { tr: 'Kambriyen Patlaması', en: 'Cambrian Radiation' }, value: '~538.8 Ma' },
      { label: { tr: 'Biyosfer Derinliği', en: 'Deep Biosphere' }, value: '>10,900 m (Challenger Deep)' },
    ],
    sources: [ECOLOGY_SOURCE],
  },
];

export const BIOLOGY_FACTS_OF_DAY: LocalizedString[] = [
  {
    tr: 'Bir insan hücresindeki yaklaşık 2 metre uzunluğundaki DNA sarmalı, yalnızca 6 mikrometre çapındaki hücre çekirdeğine histon proteinleri sayesinde sığdırılır.',
    en: 'Roughly 2 meters of DNA fits inside a 6-micrometer human cell nucleus by wrapping tightly around histone octamers into chromatin.',
    fa: 'حدود ۲ متر DNA در هر سلول انسان به‌کمک پروتئین‌های هیستون درون هسته‌ای به قطر تنها ۶ میکرومتر فشرده می‌شود.',
    ar: 'يتسع نحو مترين من الحمض النووي DNA داخل نواة خلوية قطرها 6 ميكرومترات فقط بفضل التفافه حول بروتينات الهستون.',
  },
  {
    tr: 'Mavi balinanın kalbi dakikada yalnızca 4–8 kez atarken, bir sinekkuşunun kalbi uçuş sırasında dakikada 1.200 atıma ulaşabilir.',
    en: 'A blue whale’s heart beats as slowly as 4–8 times per minute during deep dives, whereas a hummingbird’s can exceed 1,200 bpm in flight.',
    fa: 'قلب نهنگ آبی در غواصی ۴ تا ۸ بار در دقیقه می‌تپد، در حالی که قلب مرغ مگس‌خوار در پرواز به بیش از ۱۲۰۰ ضربه می‌رسد.',
    ar: 'ينبض قلب الحوت الأزرق 4–8 مرات في الدقيقة أثناء الغوص، بينما يتجاوز نبض الطنان 1200 نبضة في الدقيقة.',
  },
  {
    tr: 'Halobacterium salinarum gibi aşırı tuzcul arkeler, klorofil yerine mor renkli bakteriorodopsin proteiniyle güneş ışığından doğrudan ATP üretir.',
    en: 'Extreme halophilic archaea such as Halobacterium salinarum harvest sunlight using purple bacteriorhodopsin proton pumps rather than chlorophyll.',
    fa: 'آرکئاهای نمک‌دوست مانند Halobacterium salinarum به جای کلروفیل، با پروتئین بنفش باکتریورودوپسین از نور خورشید ATP می‌سازند.',
    ar: 'تستخدم العتائق المحبة للملوحة مثل Halobacterium salinarum بروتين البكتيريورودوبسين الأرجواني بدلاً من الكلوروفيل لإنتاج ATP.',
  },
  {
    tr: 'Okyanuslardaki bakteriyofaj virüslerinin sayısı Dünya’daki tüm kum tanelerinden fazladır (~10³¹ parçacık) ve her gün denizel bakterilerin %20–40’ını dönüştürürler.',
    en: 'Oceanic bacteriophages (~10³¹ particles) outnumber every grain of sand on Earth and recycle 20–40% of marine bacterial biomass daily.',
    fa: 'تعداد باکتریوفاژهای اقیانوس‌ها (~۱۰³¹) از تمام دانه‌های شن زمین بیشتر است و روزانه ۲۰ تا ۴۰٪ باکتری‌های دریایی را بازیافت می‌کنند.',
    ar: 'يفوق عدد العاثيات في المحيطات (~10³¹) عدد حبات الرمل على الأرض، وتعيد تدوير 20–40% من البكتيريا البحرية يومياً.',
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'homeostasis',
    term: { tr: 'Homeostazi', en: 'Homeostasis', fa: 'هم‌ایستایی (هموستاز)', ar: 'الاستتباب' },
    scientificRoot: 'Gr. homoios + stasis',
    category: 'Fizyoloji',
    definition: {
      tr: 'Canlıların dış çevre değişimlerine rağmen iç ortam koşullarını (sıcaklık, pH, kan şekeri, iyon dengesi) dar fizyolojik sınırlar içinde kararlı tutma yeteneği.',
      en: 'Self-regulating physiological process by which biological systems maintain internal stability (pH, temperature, osmolarity) despite external fluctuations.',
    },
  },
  {
    id: 'chemiosmosis',
    term: { tr: 'Kemiosmoz', en: 'Chemiosmosis', fa: 'شیمی‌اسمز', ar: 'الأسموزية الكيميائية' },
    scientificRoot: 'Peter Mitchell (1961)',
    category: 'Biyokimya',
    definition: {
      tr: 'Mitokondri, kloroplast veya bakteri zarları boyunca oluşturulan proton (H⁺) elektrokimyasal gradyanının ATP sentaz aracılığıyla ATP üretimine dönüştürülmesi.',
      en: 'Diffusion of protons (H⁺) across a biological membrane down their electrochemical gradient through ATP synthase to phosphorylate ADP into ATP.',
    },
  },
  {
    id: 'neoteny',
    term: { tr: 'Neoteni (Pedomorfoz)', en: 'Neoteny', fa: 'نئوتنی', ar: 'استبقاء الصفات اليرقية' },
    scientificRoot: 'Gr. neos + teinein',
    category: 'Evrim & Gelişim',
    definition: {
      tr: 'Bir organizmada somatik (bedensel) gelişimin yavaşlayarak larva veya gençlik özelliklerinin cinsel olgunluk döneminde de korunması (ör. Aksolotl).',
      en: 'Retention of juvenile or larval anatomical traits into reproductive adulthood (e.g., external gills in Ambystoma mexicanum).',
    },
  },
  {
    id: 'bacteriorhodopsin',
    term: { tr: 'Bakteriorodopsin', en: 'Bacteriorhodopsin', fa: 'باکتریورودوپسین', ar: 'بكتيريورودوبسين' },
    scientificRoot: 'Halobacterium membrane protein',
    category: 'Mikrobiyoloji',
    definition: {
      tr: 'Halofil arkelerin hücre zarında bulunan, retinal kofaktörü aracılığıyla yeşil ışığı soğurup hücre dışına H⁺ pompalayan mor renkli transmembran protein.',
      en: 'Light-driven transmembrane proton pump containing retinal found in haloarchaea such as Halobacterium salinarum.',
    },
  },
  {
    id: 'apoptosis',
    term: { tr: 'Apoptoz (Programlı Hücre Ölümü)', en: 'Apoptosis', fa: 'آپوپتوز (مرگ برنامه‌ریزی‌شده سلول)', ar: 'الموت الخلوي المبرمج' },
    scientificRoot: 'Gr. apo + ptosis',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'Hasarlı veya gereksiz hücrelerin kaspaz enzim şelalesiyle çevre dokuya iltihap vermeden düzenli biçimde kendini imha etmesi.',
      en: 'Controlled caspase-mediated programmed cell death eliminating damaged or developmental cells without triggering inflammation.',
    },
  },
  {
    id: 'epigenetics',
    term: { tr: 'Epigenetik', en: 'Epigenetics', fa: 'اپی‌ژنتیک', ar: 'علم التخلق' },
    scientificRoot: 'C. H. Waddington (1942)',
    category: 'Genetik',
    definition: {
      tr: 'DNA baz dizisinde değişiklik olmaksızın DNA metilasyonu ve histon modifikasyonlarıyla gen ifadesinde oluşan kalıtsal değişiklikler.',
      en: 'Heritable changes in gene expression mediated by DNA methylation and histone modifications without altering the underlying nucleotide sequence.',
    },
  },
  {
    id: 'saltatory-conduction',
    term: { tr: 'Sıçramalı İletim', en: 'Saltatory Conduction', fa: 'هدایت جهشی', ar: 'التوصيل القفزي' },
    scientificRoot: 'Lat. saltare (to jump)',
    category: 'Nörobiyoloji',
    definition: {
      tr: 'Miyelinli aksonlarda aksiyon potansiyelinin yalnızca yalıtımsız Ranvier boğumlarından atlayarak ilerlemesi; iletim hızını ve enerji tasarrufunu artırır.',
      en: 'Rapid propagation of action potentials jumping from one node of Ranvier to the next along myelinated axons.',
    },
  },
  {
    id: 'allopatric-speciation',
    term: { tr: 'Allopatrik Türleşme', en: 'Allopatric Speciation', fa: 'گونه‌زایی آلوپاتریک', ar: 'الانتواع متباين الموطن' },
    scientificRoot: 'Gr. allos + patris',
    category: 'Evrim',
    definition: {
      tr: 'Coğrafi bir bariyerin (dağ, nehir, deniz) bir popülasyonu izole etmesi sonucu zamanla üreme izolasyonu ve yeni türlerin oluşması.',
      en: 'Speciation occurring when biological populations become geographically isolated, preventing gene flow until reproductive isolation evolves.',
    },
  },
  {
    id: 'endosymbiosis',
    term: { tr: 'Endosimbiyoz Teorisi', en: 'Endosymbiotic Theory' },
    scientificRoot: 'Lynn Margulis (1967)',
    category: 'Evrim & Hücre',
    definition: {
      tr: 'Ökaryotik mitokondri ve kloroplastların, antik konak hücreler tarafından yutulmuş özgür yaşayan aerobik bakteriler ve siyanobakterilerden köken aldığını açıklayan teori.',
      en: 'Theory explaining that eukaryotic mitochondria and chloroplasts evolved from engulfed aerobic alphaproteobacteria and cyanobacteria.',
    },
  },
  {
    id: 'synapsis-chiasma',
    term: { tr: 'Sinapsis ve Kiazma', en: 'Synapsis & Chiasma' },
    scientificRoot: 'Gr. synapsis + chiasma',
    category: 'Genetik',
    definition: {
      tr: 'Mayoz I Profaz I evresinde homolog kromozomların eşleşmesi (sinapsis) ve krossing-over parça değişiminin fiziksel çapraz bağlantı noktası (kiazma).',
      en: 'Pairing of homologous chromosomes during Meiosis I Prophase I and the X-shaped chiasma contact sites of meiotic crossing-over.',
    },
  },
  {
    id: 'rubisco',
    term: { tr: 'RuBisCO Enzimi', en: 'RuBisCO (Ribulose-1,5-bisphosphate carboxylase/oxygenase)' },
    scientificRoot: 'EC 4.1.1.39',
    category: 'Biyokimya & Botanik',
    definition: {
      tr: 'Calvin döngüsünün ilk basamağında atmosferik CO₂’yi RuBP molekülüne bağlayarak organik karbona dönüştüren, Dünya’daki en bol protein.',
      en: 'Carbon-fixing enzyme catalyzing CO₂ attachment to RuBP in the Calvin-Benson stroma cycle; Earth’s most abundant protein.',
    },
  },
  {
    id: 'photolysis',
    term: { tr: 'Suyun Fotolizi (OEC)', en: 'Photolysis of Water' },
    scientificRoot: 'Gr. phos + lysis',
    category: 'Fotosentez',
    definition: {
      tr: 'Kloroplast tilakoid lümeninde Fotosistem II’nin Mn₄CaO₅ kompleksiyle 2 H₂O molekülünü parçalayarak O₂, 4 H⁺ ve 4 elektron açığa çıkarması.',
      en: 'Light-driven splitting of water by the Mn₄CaO₅ oxygen-evolving complex of Photosystem II inside the thylakoid lumen.',
    },
  },
  {
    id: 'nucleoid',
    term: { tr: 'Nükleoid', en: 'Nucleoid' },
    scientificRoot: 'Lat. nucleus + -oid',
    category: 'Mikrobiyoloji',
    definition: {
      tr: 'Bakteri ve arkeler gibi prokaryotlarda zarla çevrili çekirdek olmaksızın halkasal kromozomal DNA’nın toplandığı düzensiz sitoplazma bölgesi.',
      en: 'Non-membrane-bound cytoplasmic region in Bacteria and Archaea where the circular genomic DNA is compacted.',
    },
  },
  {
    id: 'crispr-cas9',
    term: { tr: 'CRISPR-Cas9', en: 'CRISPR-Cas9 Genome Editor' },
    scientificRoot: 'Clustered Regularly Interspaced Short Palindromic Repeats',
    category: 'Biyoteknoloji',
    definition: {
      tr: 'Bakterilerin fajlara karşı kazandığı bağışıklık sisteminden uyarlanan, rehber RNA aracılığıyla hedefli DNA kesimi yapan moleküler genom düzenleme aracı.',
      en: 'RNA-guided DNA endonuclease immune system adapted from prokaryotes for programmable double-strand genome editing.',
    },
  },
  {
    id: 'quorum-sensing',
    term: { tr: 'Quorum Sensing (Çoğunluk Algılama)', en: 'Quorum Sensing' },
    scientificRoot: 'Lat. quorum',
    category: 'Mikrobiyoloji',
    definition: {
      tr: 'Bakterilerin salgıladıkları kimyasal sinyal molekülleri (otoindükleyiciler) sayesinde popülasyon yoğunluğunu algılayıp biyofilm veya biyolüminesansı koordine etmesi.',
      en: 'Cell-density-dependent bacterial signaling using autoinducer molecules to synchronize group behaviors like biofilms and luminescence.',
    },
  },
  {
    id: 'bohr-effect',
    term: { tr: 'Bohr Etkisi', en: 'Bohr Effect' },
    scientificRoot: 'Christian Bohr (1904)',
    category: 'Fizyoloji',
    definition: {
      tr: 'Dokularda artan CO₂ ve düşen kan pH’ının hemoglobinin oksijene ilgisini azaltarak aktif çalışan dokulara daha fazla O₂ bırakmasını sağlayan allosterik düzenleme.',
      en: 'Allosteric shift in which elevated CO₂ and lower pH reduce hemoglobin’s O₂ affinity, enhancing oxygen unloading in active tissues.',
    },
  },
  {
    id: 'aquaporin',
    term: { tr: 'Akuaporin', en: 'Aquaporin' },
    scientificRoot: 'Peter Agre (1992 Nobel)',
    category: 'Hücre & Nefroloji',
    definition: {
      tr: 'Hücre zarlarında tek yönlü iyon sızdırmadan saniyede milyarlarca su molekülünün osmotik geçişine izin veren seçici kanal proteini.',
      en: 'Transmembrane water-channel proteins permitting rapid osmotic water flux without proton leakage across renal and plant membranes.',
    },
  },
  {
    id: 'hox-genes',
    term: { tr: 'Hox Genleri (Homeotik Genler)', en: 'Hox Genes' },
    scientificRoot: 'Homeobox transcription factors',
    category: 'Gelişim Biyolojisi',
    definition: {
      tr: 'Embriyonik gelişim sırasında vücudun ön-arka eksenindeki anatomik bölümlerin (baş, göğüs, uzuvlar) kimliğini belirleyen yüksek oranda korunmuş düzenleyici gen ailesi.',
      en: 'Conserved homeodomain transcription factor clusters governing anterior-posterior body-segment identity across metazoans.',
    },
  },
  {
    id: 'counter-current',
    term: { tr: 'Ters Akımlı Değişim', en: 'Counter-Current Exchange' },
    scientificRoot: 'Physiological gradient principle',
    category: 'Zooloji',
    definition: {
      tr: 'Balık solungaçlarında su ve kanın, veya böbrek Henle kulpunda sıvıların zıt yönlerde akarak difüzyon/ozmoz gradyanını tüm uzunluk boyunca koruması.',
      en: 'Opposite flow of two fluids across a membrane (e.g., water and blood in fish gills) sustaining continuous diffusion gradients.',
    },
  },
  {
    id: 'mycorrhiza',
    term: { tr: 'Mikoriza', en: 'Mycorrhiza' },
    scientificRoot: 'Gr. mykes + rhiza',
    category: 'Mikoloji & Ekoloji',
    definition: {
      tr: 'Mantar hifleri ile karasal bitkilerin %90’ından fazlasının kökleri arasında kurulan; bitkiye fosfor/su, mantara ise şeker sağlayan mutualistik ortak yaşam.',
      en: 'Mutualistic symbiosis between soil fungi and plant roots trading fungal phosphorus/water uptake for plant photosynthate sugars.',
    },
  },
  {
    id: 'baltimore-system',
    term: { tr: 'Baltimore Virüs Sınıflandırması', en: 'Baltimore Classification' },
    scientificRoot: 'David Baltimore (1971)',
    category: 'Viroloji',
    definition: {
      tr: 'Virüsleri genomlarının nükleik asit tipine (dsDNA, ssDNA, dsRNA, +ssRNA, -ssRNA, ssRNA-RT, dsDNA-RT) ve mRNA sentez yoluna göre 7 gruba ayıran sistem.',
      en: 'Seven-group virology framework classifying viruses by nucleic-acid genome architecture and mRNA transcription strategy.',
    },
  },
  {
    id: 'okazaki-fragment',
    term: { tr: 'Okazaki Parçaları', en: 'Okazaki Fragments' },
    scientificRoot: 'Reiji & Tsuneko Okazaki (1968)',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'DNA replikasyonu sırasında 5′→3′ sentez zorunluluğu nedeniyle kesintili (lagging) iplikte RNA primerleriyle parça parça üretilen kısa DNA segmentleri.',
      en: 'Short discontinuous DNA segments synthesized on the lagging template strand and later joined by DNA ligase.',
    },
  },
  {
    id: 'carrying-capacity',
    term: { tr: 'Taşıma Kapasitesi (K)', en: 'Carrying Capacity (K)' },
    scientificRoot: 'Verhulst Logistic Model (1838)',
    category: 'Ekoloji',
    definition: {
      tr: 'Bir ekosistemin mevcut besin, alan ve su kaynaklarıyla sürdürülebilir biçimde destekleyebileceği azami popülasyon büyüklüğü.',
      en: 'Maximum equilibrium population size sustainable indefinitely given an ecosystem’s limiting nutrients, water, and habitat.',
    },
  },
  {
    id: 'chemosynthesis',
    term: { tr: 'Kemosentez', en: 'Chemosynthesis' },
    scientificRoot: 'Sergei Winogradsky (1887)',
    category: 'Mikrobiyoloji & Deniz',
    definition: {
      tr: 'Güneş ışığı yerine H₂S, NH₃ veya Fe²⁺ gibi inorganik maddelerin oksidasyonundan elde edilen kimyasal enerjiyle CO₂’den organik besin üretimi.',
      en: 'Autotrophic carbon fixation powered by oxidizing inorganic electron donors (H₂S, NH₃, H₂, Fe²⁺) rather than sunlight.',
    },
  },
  {
    id: 'v-d-j-recombination',
    term: { tr: 'V(D)J Rekombinasyonu', en: 'V(D)J Recombination' },
    scientificRoot: 'RAG1/RAG2 Recombinase',
    category: 'İmmünoloji',
    definition: {
      tr: 'B ve T lenfositlerinin gelişimi sırasında gen parçalarının rastgele birleştirilmesiyle milyarlarca farklı antijeni tanıyabilecek reseptör ve antikor çeşitliliği üretilmesi.',
      en: 'Somatic DNA rearrangement in developing B and T lymphocytes generating vast antigen-receptor and antibody diversity.',
    },
  },
  {
    id: 'autophagy',
    term: { tr: 'Otofaji', en: 'Autophagy' },
    scientificRoot: 'Yoshinori Ohsumi (2016 Nobel)',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'Hücrenin yaşlanmış organellerini ve yanlış katlanmış proteinlerini çift zarlı otofagozom içine alıp lizozomda geri dönüştürme mekanizması.',
      en: 'Lysosome-mediated cellular recycling pathway engulfing damaged organelles inside double-membrane autophagosomes.',
    },
  },
];

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    category: { tr: 'Mikrobiyoloji', en: 'Microbiology', fa: 'میکروبیولوژی', ar: 'الأحياء الدقيقة' },
    front: {
      tr: 'Halobacterium salinarum hangi üst âleme aittir ve ışığı nasıl kullanır?',
      en: 'Which domain does Halobacterium salinarum belong to, and how does it harvest light?',
    },
    back: {
      tr: 'Archaea (Arkeler) üst âlemine aittir. Klorofil yerine bakteriorodopsin proteinini kullanarak proton pompalar ve ATP üretir.',
      en: 'Domain Archaea. It uses purple bacteriorhodopsin (not chlorophyll) to pump protons and drive ATP synthesis.',
    },
    hint: 'Archaea · Bacteriorhodopsin',
  },
  {
    id: 'fc-2',
    category: { tr: 'İnsan Biyolojisi', en: 'Human Biology', fa: 'زیست‌شناسی انسان', ar: 'بيولوجيا الإنسان' },
    front: {
      tr: 'Sağ kalpten çıkan kan hangi damarla nereye gider?',
      en: 'Where does blood ejected from the human right ventricle travel?',
    },
    back: {
      tr: 'Pulmoner atardamar (akciğer atardamarı) ile oksijenlenmek üzere akciğer alveol kılcallarına gider.',
      en: 'Through the pulmonary artery to pulmonary alveolar capillaries for oxygenation.',
    },
    hint: 'Pulmonary Circulation',
  },
  {
    id: 'fc-3',
    category: { tr: 'Viroloji', en: 'Virology', fa: 'ویروس‌شناسی', ar: 'علم الفيروسات' },
    front: {
      tr: 'Bakteriyofaj T4 enfeksiyonu sırasında bakterinin içine ne girer, dışarıda ne kalır?',
      en: 'During Bacteriophage T4 infection, what enters the bacterium and what remains outside?',
    },
    back: {
      tr: 'Yalnızca lineer dsDNA genomu sitoplazmaya enjekte edilir; protein kapsid ve kuyruk dışarıda kalır.',
      en: 'Only the linear dsDNA genome is injected; the protein capsid and tail remain outside (Hershey–Chase experiment).',
    },
    hint: 'Hershey–Chase (1952)',
  },
  {
    id: 'fc-4',
    category: { tr: 'Biyokimya', en: 'Biochemistry', fa: 'بیوشیمی', ar: 'الكيمياء الحيوية' },
    front: {
      tr: 'Kan pH’ını 7.35–7.45 aralığında tutan başlıca tampon çifti nedir?',
      en: 'What is the main physiological buffer pair clamping blood pH at 7.35–7.45?',
    },
    back: {
      tr: 'Karbonik asit / Bikarbonat tampon sistemi (H₂CO₃ / HCO₃⁻).',
      en: 'The carbonic acid / bicarbonate buffer system (H₂CO₃ / HCO₃⁻).',
    },
    hint: 'H₂CO₃ ⇌ H⁺ + HCO₃⁻',
  },
  {
    id: 'fc-5',
    category: { tr: 'Karşılaştırmalı Fizyoloji', en: 'Comparative Physiology' },
    front: {
      tr: 'Balık solungaçlarında oksijen alım verimini %80’in üzerine çıkaran fiziksel ilke nedir?',
      en: 'What physical mechanism enables fish gills to extract >80% of dissolved O₂?',
    },
    back: {
      tr: 'Ters akımlı değişim (counter-current exchange): Su ve kan zıt yönlerde akarak sürekli kısmi basınç gradyanı korur.',
      en: 'Counter-current exchange: water and blood flow in opposite directions, maintaining a continuous O₂ diffusion gradient.',
    },
    hint: 'Counter-Current Exchange',
  },
  {
    id: 'fc-6',
    category: { tr: 'Genetik', en: 'Genetics' },
    front: {
      tr: 'İnsan (2n=46) ile şempanze (2n=48) arasındaki kromozom sayısı farkının evrimsel nedeni nedir?',
      en: 'What evolutionary event explains the chromosome count difference between humans (2n=46) and chimpanzees (2n=48)?',
    },
    back: {
      tr: 'Atasal iki büyük maymun kromozomunun (2A ve 2B) uç uca birleşmesiyle İnsan 2. Kromozomu oluşmuştur.',
      en: 'End-to-end telomeric fusion of two ancestral ape chromosomes (2A and 2B) formed human Chromosome 2.',
    },
    hint: 'Chromosome 2 Fusion',
  },
  {
    id: 'fc-7',
    category: { tr: 'Hücre Biyolojisi', en: 'Cell Biology' },
    front: {
      tr: 'Bakteri ve arke hücrelerinde neden çekirdek zarı ve mitokondri bulunmaz?',
      en: 'Why do bacterial and archaeal cells lack a membrane-bound nucleus and mitochondria?',
    },
    back: {
      tr: 'Prokaryotlar kompartmanlı zar organeller yerine halkasal DNA’yı nükleoidde taşır ve ATP’yi doğrudan plazma zarındaki elektron taşıma zinciriyle üretir.',
      en: 'Prokaryotes house circular DNA in a cytoplasmic nucleoid and generate ATP directly across their plasma membrane.',
    },
    hint: 'Prokaryotic Architecture',
  },
  {
    id: 'fc-8',
    category: { tr: 'Fotosentez', en: 'Photosynthesis' },
    front: {
      tr: 'Fotosentezde açığa çıkan O₂ gazı CO₂’den mi yoksa H₂O’dan mı gelir? Kloroplastın neresinde oluşur?',
      en: 'Does photosynthetic O₂ originate from CO₂ or H₂O, and where inside the chloroplast is it released?',
    },
    back: {
      tr: 'H₂O molekülünün tilakoid lümenindeki Fotosistem II (Mn₄CaO₅) tarafından fotolizinden açığa çıkar.',
      en: 'From H₂O splitting at Photosystem II’s Mn₄CaO₅ cluster facing the thylakoid lumen.',
    },
    hint: 'Photosystem II · Thylakoid',
  },
  {
    id: 'fc-9',
    category: { tr: 'Hücre Bölünmesi', en: 'Cell Division' },
    front: {
      tr: 'Mayoz I Profaz I evresindeki krossing-over olayı genetik çeşitliliği nasıl sağlar?',
      en: 'How does crossing-over in Meiosis I Prophase I generate genetic diversity?',
    },
    back: {
      tr: 'Homolog kromozomların kardeş olmayan kromatitleri kiazma noktalarında karşılıklı gen segmenti değiştirerek yeni rekombinant allel kombinasyonları oluşturur.',
      en: 'Non-sister chromatids of synapsed homologs exchange reciprocal DNA segments at chiasmata, producing recombinant alleles.',
    },
    hint: 'Synapsis · Chiasma',
  },
  {
    id: 'fc-10',
    category: { tr: 'Botanik', en: 'Botany' },
    front: {
      tr: 'Kuraklık stresinde bitkilerde stomaların kapanmasını tetikleyen temel hormon hangisidir?',
      en: 'Which hormone triggers stomatal guard-cell closure under drought stress?',
    },
    back: {
      tr: 'Absisik asit (ABA); bekçi hücrelerinden K⁺ ve anyon çıkışını uyararak turgoru düşürür ve gözenekleri kapatır.',
      en: 'Abscisic acid (ABA), which triggers outward K⁺/anion efflux to deflate guard cells.',
    },
    hint: 'ABA Signaling',
  },
];

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'path-beginner',
    level: 'beginner',
    title: {
      tr: '1. Başlangıç: Hücreden Canlılar Âlemine',
      en: '1. Beginner: From Cell to Tree of Life',
      fa: 'مسیر مقدماتی: از سلول تا درخت حیات',
      ar: 'المسار المبتدئ: من الخلية إلى شجرة الحياة',
    },
    description: {
      tr: 'Temel hücre yapısı (3D), suyun ve ATP’nin rolü, insan dolaşım sistemi ve üç temel canlı üst âlemini keşfedin.',
      en: 'Master 3D cellular organization, water & ATP fundamentals, human circulation, and the 3 domains of life.',
    },
    modules: [
      { id: 'm1', title: { tr: '3D Hücre Modelleri Laboratuvarı', en: '3D Cell Models Lab' }, targetSection: 'labs', targetItemId: 'cell-3d' },
      { id: 'm2', title: { tr: 'Su (H₂O) & ATP Enerji Molekülü', en: 'Water & ATP Molecules' }, targetSection: 'biochemistry', targetItemId: 'atp' },
      { id: 'm3', title: { tr: 'İnsan Dolaşım Sistemi Simülasyonu', en: 'Human Circulatory Simulation' }, targetSection: 'human-biology', targetItemId: 'circulatory' },
      { id: 'm4', title: { tr: 'Başlangıç Seviyesi Quiz', en: 'Beginner Quiz' }, targetSection: 'grade9' },
    ],
  },
  {
    id: 'path-intermediate',
    level: 'intermediate',
    title: {
      tr: '2. Orta Düzey: Fotosentez, Genetik ve Viroloji',
      en: '2. Intermediate: Photosynthesis, Genetics & Virology',
      fa: 'مسیر متوسط: فتوسنتز، ژنتیک و ویروس‌شناسی',
      ar: 'المسار المتوسط: البناء الضوئي والوراثة والفيروسات',
    },
    description: {
      tr: '3D kloroplast & ışık/Calvin tepkimeleri, DNA çift sarmalı, bakteriyofaj T4 döngüsü ve hayvan solunumunu inceleyin.',
      en: 'Dive into 3D chloroplast photosynthesis, DNA double-helix genetics, Bacteriophage T4, and comparative respiration.',
    },
    modules: [
      { id: 'm5', title: { tr: '3D Kloroplast & Fotosentez Lab', en: '3D Chloroplast & Photosynthesis' }, targetSection: 'labs', targetItemId: 'chloroplast' },
      { id: 'm6', title: { tr: 'Bakteriyofaj T4 Çoğalma Döngüsü', en: 'Bacteriophage T4 Cycle' }, targetSection: 'viruses', targetItemId: 'bacteriophage-t4' },
      { id: 'm7', title: { tr: 'Sinir Sistemi & Aksiyon Potansiyeli', en: 'Neural Action Potential' }, targetSection: 'human-biology', targetItemId: 'nervous' },
      { id: 'm8', title: { tr: 'Halobacterium salinarum (Arkeler)', en: 'Halobacterium (Archaea)' }, targetSection: 'organisms', targetItemId: 'halobacterium-salinarum' },
    ],
  },
  {
    id: 'path-advanced',
    level: 'advanced',
    title: {
      tr: '3. İleri Düzey: Mitoz, Mayoz ve Epigenetik',
      en: '3. Advanced: Mitosis, Meiosis & Epigenetics',
    },
    description: {
      tr: 'Krossing-over rekombinasyonunu, santral dogma transkripsiyonunu ve kantitatif enzim kinetiğini analiz edin.',
      en: 'Analyze meiotic crossing-over mechanics, transcription-translation regulation, and quantitative enzyme kinetics.',
    },
    modules: [
      { id: 'm9', title: { tr: 'Mitoz & Mayoz Bölünme Lab', en: 'Mitosis & Meiosis Division Lab' }, targetSection: 'labs', targetItemId: 'division' },
      { id: 'm10', title: { tr: 'Santral Dogma & Epigenetik', en: 'Central Dogma & Epigenetics' }, targetSection: 'genetics', targetItemId: 'genetics-central-dogma' },
      { id: 'm11', title: { tr: 'İnfluenza A Çekirdek Replikasyonu', en: 'Influenza A Nuclear Cycle' }, targetSection: 'viruses', targetItemId: 'influenza-a' },
      { id: 'm12', title: { tr: 'İleri Düzey Quiz', en: 'Advanced Quiz' }, targetSection: 'grade9' },
    ],
  },
  {
    id: 'path-university',
    level: 'university',
    title: {
      tr: '4. Üniversite: Fizyoloji, Biyokimya ve Kantitatif Modeller',
      en: '4. University: Systems Physiology & Quantitative Models',
    },
    description: {
      tr: 'Enzim sıcaklık/pH eğrilerini, lojistik popülasyon dinamiğini, 9 katmanlı insan anatomisini ve nefron filtrasyonunu çalışın.',
      en: 'Explore enzyme temperature/pH curves, logistic carrying-capacity dynamics, 9-layer anatomy, and nephron filtration.',
    },
    modules: [
      { id: 'm13', title: { tr: 'Kantitatif Süreç Simülatörü', en: 'Process Simulator (7 Curves)' }, targetSection: 'labs', targetItemId: 'simulator' },
      { id: 'm14', title: { tr: '9 Katmanlı İnsan Anatomisi', en: '9-Layer Human Anatomy' }, targetSection: 'human-biology', targetItemId: 'excretory' },
      { id: 'm15', title: { tr: 'Hemoglobin Kuaterner Yapısı', en: 'Hemoglobin Quaternary Structure' }, targetSection: 'biochemistry', targetItemId: 'hemoglobin-protein' },
      { id: 'm16', title: { tr: 'Mikrobiyal Biyofilm & Direnç', en: 'Biofilm & Quorum Sensing' }, targetSection: 'discover', targetItemId: 'microbiology-biofilms' },
    ],
  },
  {
    id: 'path-academic',
    level: 'academic',
    title: {
      tr: '5. Akademik Araştırma: Filogeni, CRISPR ve Çoklu Ölçek',
      en: '5. Academic Research: Phylogeny, CRISPR & Multi-Scale',
    },
    description: {
      tr: '4.2 milyar yıllık filogenetik ayrışma, nanometreden metreye biyolojik ölçekler, CRISPR-Cas9 ve GBIF/NCBI tür doğrulama.',
      en: 'Investigate 4.2 Ga evolutionary divergence, nanometer-to-meter biological scaling, CRISPR-Cas9, and live GBIF/NCBI lookup.',
    },
    modules: [
      { id: 'm17', title: { tr: 'Filogeni, Jeolojik Zaman & Harita', en: 'Phylogeny, Timeline & Map Lab' }, targetSection: 'labs', targetItemId: 'phylogeny' },
      { id: 'm18', title: { tr: 'Mikroskop Ölçek Lab (0.1 nm – 30 m)', en: 'Microscope Scale Lab' }, targetSection: 'labs', targetItemId: 'microscope' },
      { id: 'm19', title: { tr: 'CRISPR-Cas9 & Sentetik Biyoloji', en: 'CRISPR-Cas9 & Synthetic Biology' }, targetSection: 'discover', targetItemId: 'biotechnology-crispr-synbio' },
      { id: 'm20', title: { tr: '1.125+ Tür Veritabanı & GBIF API', en: '1,125+ Species & GBIF Lookup' }, targetSection: 'organisms' },
    ],
  },
];

export const DAILY_MISSIONS: DailyMission[] = [
  {
    id: 'mission-circulation',
    title: {
      tr: 'Kalp Odacıklarını ve Akciğer Gaz Değişimini İncele',
      en: 'Inspect Cardiac Chambers & Pulmonary Exchange',
    },
    description: {
      tr: 'İnsan Biyolojisi bölümünde Dolaşım Sistemi animasyonunu adım adım modda tamamla.',
      en: 'Complete the Circulatory System simulation in step-by-step mode.',
    },
    targetSection: 'human-biology',
  },
  {
    id: 'mission-archaea',
    title: {
      tr: '3D Hücre Modellerinde Bakteri ve Arke Farkını İncele',
      en: 'Compare Bacteria vs Archaea in 3D Cell Lab',
    },
    description: {
      tr: '3D Hücre Laboratuvarında bakteri ve arke mimarilerinin çekirdeksiz yapısını incele.',
      en: 'Inspect the nucleus-free prokaryotic architecture of Bacteria and Archaea in the 3D Cell Lab.',
    },
    targetSection: 'labs',
  },
  {
    id: 'mission-quiz',
    title: {
      tr: 'Tekrarlanmayan 5 veya 10 Soruluk Bir Quiz Tamamla',
      en: 'Complete a Non-Repeating Biology Quiz',
    },
    description: {
      tr: 'İstediğin bir kategoride quiz oluştur ve tüm bilimsel açıklamaları incele.',
      en: 'Generate a quiz in any category and review every scientific explanation.',
    },
    targetSection: 'grade9',
  },
];
