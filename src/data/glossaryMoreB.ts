import type { GlossaryTerm } from '../types/bioverse';

export const GLOSSARY_MORE_B: GlossaryTerm[] = [
  {
    id: 'enzyme',
    term: { tr: 'Enzim', en: 'Enzyme' },
    scientificRoot: 'Gr. en + zyme (in yeast)',
    category: 'Biyokimya',
    definition: {
      tr: 'Kimyasal tepkimelerin aktivasyon enerjisini düşürerek hızlandıran, tepkimede değişmeden çıkan biyolojik katalizör protein.',
      en: 'Biological protein catalyst that speeds reactions by lowering activation energy without being consumed.',
    },
  },
  {
    id: 'activation-energy',
    term: { tr: 'Aktivasyon Enerjisi', en: 'Activation Energy' },
    scientificRoot: 'Arrhenius',
    category: 'Biyokimya',
    definition: {
      tr: 'Bir tepkimenin başlaması için moleküllerin aşması gereken en düşük enerji eşiği; enzimler bu eşiği düşürür.',
      en: 'Minimum energy barrier reactants must overcome for a reaction to proceed; enzymes lower this barrier.',
    },
  },
  {
    id: 'denaturation',
    term: { tr: 'Denatürasyon', en: 'Denaturation' },
    scientificRoot: 'Protein yapısının bozulması',
    category: 'Biyokimya',
    definition: {
      tr: 'Isı, pH veya kimyasal etkiyle proteinin ikincil, üçüncül yapısının bozulup biyolojik işlevini yitirmesi.',
      en: 'Loss of a protein’s secondary and tertiary structure and function caused by heat, pH extremes, or chemicals.',
    },
  },
  {
    id: 'peptide-bond',
    term: { tr: 'Peptit Bağı', en: 'Peptide Bond' },
    scientificRoot: 'Amino asit kondensasyonu',
    category: 'Biyokimya',
    definition: {
      tr: 'İki amino asidin karboksil ve amino grubu arasında su çıkışıyla oluşan kovalent bağ.',
      en: 'Covalent amide bond formed between the carboxyl and amino groups of two amino acids with loss of water.',
    },
  },
  {
    id: 'protein-structure',
    term: { tr: 'Protein Yapı Düzeyleri', en: 'Protein Structure Levels' },
    scientificRoot: 'Primer–kuaterner',
    category: 'Biyokimya',
    definition: {
      tr: 'Amino asit dizisi (birincil), alfa sarmal/beta yaprak (ikincil), üç boyutlu katlanma (üçüncül) ve alt birim birleşimi (dördüncül) düzeyleri.',
      en: 'Hierarchy from amino-acid sequence (primary) through helices/sheets (secondary) and 3D folding (tertiary) to subunit assembly (quaternary).',
    },
  },
  {
    id: 'hydrophobic-hydrophilic',
    term: { tr: 'Hidrofobik ve Hidrofilik', en: 'Hydrophobic & Hydrophilic' },
    scientificRoot: 'Gr. hydor + phobos/philia',
    category: 'Biyokimya',
    definition: {
      tr: 'Suyla etkileşmeyen yağlı/apolar gruplar (hidrofobik) ve suya bağlanan yüklü/polar gruplar (hidrofilik).',
      en: 'Water-repelling nonpolar groups (hydrophobic) versus water-attracting polar or charged groups (hydrophilic).',
    },
  },
  {
    id: 'lipid-bilayer',
    term: { tr: 'Fosfolipit Çift Tabakası', en: 'Phospholipid Bilayer' },
    scientificRoot: 'Akışkan Mozaik Model',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'Hücre zarını oluşturan, hidrofilik başları dışa ve hidrofobik kuyrukları içe dönük iki sıralı amfipatik yağ tabakası.',
      en: 'Two-layered amphipathic membrane sheet with hydrophilic heads facing outward and hydrophobic tails facing inward.',
    },
  },
  {
    id: 'glycolysis',
    term: { tr: 'Glikoliz', en: 'Glycolysis' },
    scientificRoot: 'Gr. glykys + lysis',
    category: 'Biyokimya',
    definition: {
      tr: 'Sitoplazmada bir glikoz molekülünün enzim dizisiyle iki piruvata yıkılıp net 2 ATP ve 2 NADH üretildiği oksijensiz süreç.',
      en: 'Cytosolic ten-step pathway splitting one glucose into two pyruvates with net gain of 2 ATP and 2 NADH.',
    },
  },
  {
    id: 'krebs-cycle',
    term: { tr: 'Krebs Döngüsü (Sitrik Asit Döngüsü)', en: 'Krebs Cycle' },
    scientificRoot: 'Hans Krebs (1937)',
    category: 'Biyokimya',
    definition: {
      tr: 'Mitokondri matriksinde asetil-CoA’nın CO₂’ye tamamen yükseltgenerek NADH, FADH₂ ve GTP ürettiği döngüsel tepkimeler dizisi.',
      en: 'Mitochondrial cycle oxidizing acetyl-CoA to CO₂ while generating NADH, FADH₂, and GTP.',
    },
  },
  {
    id: 'fermentation',
    term: { tr: 'Fermantasyon', en: 'Fermentation' },
    scientificRoot: 'Lat. fermentare',
    category: 'Biyokimya',
    definition: {
      tr: 'Oksijen yokluğunda NADH’ın yeniden yükseltgenmesi için piruvatın laktik asit veya etanole dönüştürüldüğü anaerobik yol.',
      en: 'Anaerobic pathway regenerating NAD⁺ by reducing pyruvate to lactate or ethanol when oxygen is absent.',
    },
  },
  {
    id: 'electron-transport-chain',
    term: { tr: 'Elektron Taşıma Zinciri', en: 'Electron Transport Chain' },
    scientificRoot: 'İç mitokondri zarı',
    category: 'Biyokimya',
    definition: {
      tr: 'Mitokondri iç zarındaki protein komplekslerinin elektronları son alıcı O₂’ye aktarırken proton pompalayıp ATP sentezini sürdürdüğü zincir.',
      en: 'Series of inner-mitochondrial membrane complexes transferring electrons to O₂ while pumping protons to drive ATP synthase.',
    },
  },
  {
    id: 'redox-reaction',
    term: { tr: 'Yükseltgenme–İndirgenme Tepkimesi', en: 'Redox Reaction' },
    scientificRoot: 'OIL RIG',
    category: 'Biyokimya',
    definition: {
      tr: 'Bir molekülün elektron kaybettiği (yükseltgendiği) diğerinin elektron kazandığı (indirgendiği) eşleşmiş elektron aktarımı.',
      en: 'Coupled electron transfer in which one molecule is oxidized (loses electrons) and another is reduced (gains electrons).',
    },
  },
  {
    id: 'ph-scale',
    term: { tr: 'pH ve Tamponlar', en: 'pH & Buffers' },
    scientificRoot: 'Sørensen (1909)',
    category: 'Biyokimya',
    definition: {
      tr: 'Çözeltinin hidrojen iyonu derişiminin eksi logaritması; tamponlar eklenen asit/baza karşı pH değişimini sınırlar.',
      en: 'Negative logarithm of hydrogen-ion concentration; buffers resist pH shifts when acid or base is added.',
    },
  },
  {
    id: 'nucleotide',
    term: { tr: 'Nükleotid', en: 'Nucleotide' },
    scientificRoot: 'Nükleik asit monomeri',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'Beş karbonlu şeker, fosfat grubu ve azotlu bazdan (A, T, U, G, C) oluşan DNA ve RNA’nın yapı taşı.',
      en: 'Building block of DNA and RNA composed of a pentose sugar, phosphate group, and nitrogenous base.',
    },
  },
  {
    id: 'purine-pyrimidine',
    term: { tr: 'Pürin ve Pirimidin', en: 'Purines & Pyrimidines' },
    scientificRoot: 'Chargaff eşleşme kuralı',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'Çift halkalı adenin ve guanin (pürin) ile tek halkalı timin, sitozin ve urasil (pirimidin) bazları; DNA’da A–T ve G–C eşleşir.',
      en: 'Double-ring adenine and guanine pair with single-ring thymine, cytosine, or uracil via complementary hydrogen bonds.',
    },
  },
  {
    id: 'mitosis',
    term: { tr: 'Mitoz Bölünme', en: 'Mitosis' },
    scientificRoot: 'Gr. mitos (thread)',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'Bir hücrenin önce çekirdeğini (profaz, metafaz, anafaz, telofaz) sonra sitoplazmasını bölerek 2n kromozomlu iki özdeş hücre üretmesi.',
      en: 'Nuclear division (prophase, metaphase, anaphase, telophase) producing two genetically identical diploid cells.',
    },
  },
  {
    id: 'meiosis',
    term: { tr: 'Mayoz Bölünme', en: 'Meiosis' },
    scientificRoot: 'Gr. meiosis (lessening)',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'İki ardışık bölünmeyle kromozom sayısını yarıya indiren; krossing-over ve bağımsız dağılımla çeşitlilik sağlayan üreme bölünmesi.',
      en: 'Two successive divisions halving chromosome number and generating diversity through crossing-over and independent assortment.',
    },
  },
  {
    id: 'interphase',
    term: { tr: 'İnterfaz', en: 'Interphase' },
    scientificRoot: 'G1–S–G2',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'Mitoz öncesi büyüme (G1), DNA replikasyonu (S) ve bölünme hazırlığı (G2) evrelerinden oluşan dönem.',
      en: 'Cell-cycle period of growth (G1), DNA replication (S), and division preparation (G2) before mitosis.',
    },
  },
  {
    id: 'cell-cycle-checkpoint',
    term: { tr: 'Hücre Döngüsü Kontrol Noktaları', en: 'Cell Cycle Checkpoints' },
    scientificRoot: 'CDK–siklin denetimi',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'DNA hasarı veya eksik replikasyonu algılayıp bölünmeyi durduran G1/S, G2/M ve iğ ipliği denetim sistemleri.',
      en: 'Surveillance mechanisms (G1/S, G2/M, spindle checkpoint) that halt division upon DNA damage or misalignment.',
    },
  },
  {
    id: 'tumor-suppressor',
    term: { tr: 'Tümör Baskılayıcı Gen', en: 'Tumor Suppressor Gene' },
    scientificRoot: 'p53, RB1',
    category: 'Genetik',
    definition: {
      tr: 'Hücre bölünmesini frenleyen veya hasarlı hücreyi apoptoza yönlendiren; iki aleli de bozulduğunda kansere yol açabilen gen (ör. p53).',
      en: 'Gene that restrains cell division or triggers apoptosis; loss of both alleles can promote cancer (e.g., p53).',
    },
  },
  {
    id: 'oncogene',
    term: { tr: 'Onkogen', en: 'Oncogene' },
    scientificRoot: 'Gr. onkos (tumor)',
    category: 'Genetik',
    definition: {
      tr: 'Proto-onkogenin mutasyon veya aşırı ifadeyle bölünmeyi sürekli uyaran kanserleştirici biçimine dönüşmesi.',
      en: 'Mutated or overexpressed proto-oncogene that drives unrestrained cell proliferation.',
    },
  },
  {
    id: 'homeobox',
    term: { tr: 'Homeoboks', en: 'Homeobox' },
    scientificRoot: '180 bp korunmuş motif',
    category: 'Gelişim Biyolojisi',
    definition: {
      tr: 'Gelişimde dokuların ve organların konumunu belirleyen transkripsiyon faktörlerini kodlayan, 180 baz çiftlik korunmuş DNA dizisi.',
      en: 'Conserved 180-bp DNA motif encoding homeodomain transcription factors that specify body-part identity.',
    },
  },
  {
    id: 'blastula-gastrula',
    term: { tr: 'Blastula ve Gastrula', en: 'Blastula & Gastrula' },
    scientificRoot: 'Erken embriyo evreleri',
    category: 'Gelişim Biyolojisi',
    definition: {
      tr: 'Zigotun hızlı bölünmesiyle oluşan içi boş hücre topu (blastula) ve hücrelerin içe göçmesiyle üç germ tabakasının belirdiği evre (gastrula).',
      en: 'Hollow ball of cells formed after cleavage (blastula) and the rearrangement forming three germ layers (gastrula).',
    },
  },
  {
    id: 'germ-layers',
    term: { tr: 'Germ Tabakaları', en: 'Germ Layers' },
    scientificRoot: 'Ektoderm, mezoderm, endoderm',
    category: 'Gelişim Biyolojisi',
    definition: {
      tr: 'Gastrula evresinde oluşan ve sinir/deri (ektoderm), kas/kemik/dolaşım (mezoderm), sindirim/solunum (endoderm) dokularını veren üç temel katman.',
      en: 'Three embryonic layers forming nervous/skin (ectoderm), muscle/bone/circulation (mesoderm), and gut/respiratory (endoderm) tissues.',
    },
  },
  {
    id: 'stem-cell',
    term: { tr: 'Kök Hücre', en: 'Stem Cell' },
    scientificRoot: 'Farklılaşmamış hücre',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'Kendini yenileyebilen ve uygun sinyallerle birçok özelleşmiş hücre tipine farklılaşabilen farklılaşmamış hücre.',
      en: 'Undifferentiated cell capable of self-renewal and differentiation into multiple specialized cell types.',
    },
  },
  {
    id: 'induced-pluripotent-stem-cell',
    term: { tr: 'İndüklenmiş Pluripotent Kök Hücre (iPSC)', en: 'Induced Pluripotent Stem Cell (iPSC)' },
    scientificRoot: 'Yamanaka (2006)',
    category: 'Biyoteknoloji',
    definition: {
      tr: 'Dört transkripsiyon faktörü (Oct4, Sox2, Klf4, c-Myc) ile yetişkin somatik hücrenin yeniden programlanarak embriyonik kök hücre gibi davranmasının sağlanması.',
      en: 'Adult somatic cell reprogrammed with four transcription factors (Oct4, Sox2, Klf4, c-Myc) to an embryonic-like pluripotent state.',
    },
  },
  {
    id: 'cell-differentiation',
    term: { tr: 'Hücre Farklılaşması', en: 'Cell Differentiation' },
    scientificRoot: 'Gen ifadesi programı',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'Aynı genoma sahip hücrelerin belirli genleri açıp diğerlerini susturarak kas, sinir veya epitel gibi özelleşmiş biçimler kazanması.',
      en: 'Process by which genetically identical cells activate specific gene programs to become specialized cell types.',
    },
  },
  {
    id: 'morphogen-gradient',
    term: { tr: 'Morfogen Gradyanı', en: 'Morphogen Gradient' },
    scientificRoot: 'Lewis Wolpert (1969)',
    category: 'Gelişim Biyolojisi',
    definition: {
      tr: 'Embriyoda salgılanan sinyal molekülünün derişim gradyanının, hücrelere konum bilgisi verip farklı kaderler belirlemesi.',
      en: 'Concentration gradient of a secreted signaling molecule that provides positional information and specifies cell fates.',
    },
  },
  {
    id: 'ecosystem',
    term: { tr: 'Ekosistem', en: 'Ecosystem' },
    scientificRoot: 'Tansley (1935)',
    category: 'Ekoloji',
    definition: {
      tr: 'Bir bölgedeki canlı toplulukları ile hava, su, toprak gibi cansız çevrenin madde ve enerji akışıyla etkileşen bütünü.',
      en: 'Community of organisms interacting with abiotic factors (air, water, soil) through nutrient and energy flows.',
    },
  },
  {
    id: 'trophic-level',
    term: { tr: 'Besin Zinciri ve Trofik Düzey', en: 'Food Chain & Trophic Level' },
    scientificRoot: 'Gr. trophe (nourishment)',
    category: 'Ekoloji',
    definition: {
      tr: 'Üretici, tüketici ve ayrıştırıcıların oluşturduğu beslenme sırası; her basamakta enerjinin yaklaşık %90’ı kaybolur (10 kuralı).',
      en: 'Feeding sequence of producers, consumers, and decomposers where roughly 90% of energy is lost at each step (10% rule).',
    },
  },
  {
    id: 'carbon-cycle',
    term: { tr: 'Karbon Döngüsü', en: 'Carbon Cycle' },
    scientificRoot: 'Biyojeokimyasal döngü',
    category: 'Ekoloji',
    definition: {
      tr: 'Karbonun fotosentezle canlılara girmesi ve solunum, yanma, ayrışma ve çökelmeyle atmosfer, toprak ve okyanusa geri dönmesi.',
      en: 'Biogeochemical cycling of carbon between atmosphere, soil, and ocean via photosynthesis, respiration, combustion, and sedimentation.',
    },
  },
  {
    id: 'nitrogen-fixation',
    term: { tr: 'Azot Bağlanması', en: 'Nitrogen Fixation' },
    scientificRoot: 'Nitrojenaz enzimi',
    category: 'Mikrobiyoloji',
    definition: {
      tr: 'Atmosferik N₂’nin Rhizobium gibi bakteriler ve arkelerce nitrojenaz enzimiyle canlıların kullanabileceği NH₃’e dönüştürülmesi.',
      en: 'Conversion of atmospheric N₂ into bioavailable ammonia by bacteria such as Rhizobium using the nitrogenase enzyme.',
    },
  },
  {
    id: 'eutrophication',
    term: { tr: 'Ötrofikasyon', en: 'Eutrophication' },
    scientificRoot: 'Gr. eu + trophe',
    category: 'Ekoloji',
    definition: {
      tr: 'Suya aşırı azot ve fosfor girmesiyle alg patlaması, oksijen tükenmesi ve balık ölümlerine yol açan süreç.',
      en: 'Water enrichment with nitrogen and phosphorus causing algal blooms, oxygen depletion, and fish kills.',
    },
  },
  {
    id: 'invasive-species',
    term: { tr: 'İstilacı Tür', en: 'Invasive Species' },
    scientificRoot: 'Ekzotik tür',
    category: 'Ekoloji',
    definition: {
      tr: 'Yeni bir ortama taşınan ve doğal düşmanı olmadığı için hızla çoğalıp yerel türlere ve ekosisteme zarar veren yabancı tür.',
      en: 'Non-native species introduced outside its range that spreads rapidly and harms native species and ecosystems.',
    },
  },
  {
    id: 'symbiosis',
    term: { tr: 'Ortak Yaşam (Simbiyoz)', en: 'Symbiosis' },
    scientificRoot: 'Gr. sym + bios',
    category: 'Ekoloji',
    definition: {
      tr: 'İki farklı türün uzun süreli birlikte yaşaması; karşılıklı yarar (mutualizm), biri yararlanır diğeri etkilenmez (kommensalizm) veya parazitlik biçiminde olabilir.',
      en: 'Close long-term association between two species: mutualism, commensalism, or parasitism.',
    },
  },
  {
    id: 'parasitism',
    term: { tr: 'Parazitlik', en: 'Parasitism' },
    scientificRoot: 'Gr. para + sitos',
    category: 'Ekoloji',
    definition: {
      tr: 'Parazitin konak organizmadan beslenip ona zarar verdiği, konakta birlikte yaşayan simbiyotik ilişki.',
      en: 'Symbiotic interaction in which a parasite benefits by feeding on a host at the host’s expense.',
    },
  },
];
