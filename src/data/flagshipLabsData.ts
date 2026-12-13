import type { LocalizedString } from '../types/bioverse';

export type CellModelId =
  | 'animal'
  | 'plant'
  | 'bacteria'
  | 'archaea'
  | 'fungus'
  | 'neuron'
  | 'muscle'
  | 'erythrocyte'
  | 'leukocyte'
  | 'sperm'
  | 'ovum'
  | 'epithelial'
  | 'algae';

export type OrganelleLayerId =
  | 'all'
  | 'membrane-wall'
  | 'genetic'
  | 'bioenergetics'
  | 'endomembrane'
  | 'cytoskeleton';

export interface OrganelleDetailSpec {
  id: string;
  layer: Exclude<OrganelleLayerId, 'all'>;
  colorHex: string;
  colorInt: number;
  name: LocalizedString;
  latinName: string;
  structure: LocalizedString;
  function: LocalizedString;
  presentIn: LocalizedString;
  microscopy: LocalizedString;
  relationships: LocalizedString;
}

/** Backwards-compatible alias kept for components importing the catalog entry type. */
export type OrganelleSpec = OrganelleDetailSpec;

export interface CellArchitectureSpec {
  id: CellModelId;
  category: 'core' | 'specialized';
  domainLabel: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  sizeRange: string;
  isProkaryote: boolean;
  hasNucleus: boolean;
  organelleIds: string[];
  keyHighlights: LocalizedString[];
}

export const ORGANELLE_CATALOG: Record<string, OrganelleDetailSpec> = {
  'plasma-membrane': {
    id: 'plasma-membrane',
    layer: 'membrane-wall',
    colorHex: '#0d9488',
    colorInt: 0x0d9488,
    name: { tr: 'Hücre Zarı (Plazmalemma)', en: 'Plasma Membrane'},
    latinName: 'Membrana cellularis',
    structure: {
      tr: 'Amfipatik fosfolipit çift katmanı, kolesterol (hayvanlarda) ve içine gömülü integral/periferal proteinlerden oluşan akışkan mozaik zar.',
      en: 'Fluid-mosaic amphipathic phospholipid bilayer stabilized by sterols and embedded transmembrane channels, pumps, and glycoproteins.',
    },
    function: {
      tr: 'Seçici geçirgen madde alışverişi, sinyal iletimi, ozmotik denge ve hücreler arası tanıma sağlar.',
      en: 'Regulates selective ion/metabolite transport, signal transduction, and cell–cell recognition.',
    },
    presentIn: {
      tr: 'Tüm canlı hücrelerde evrensel olarak bulunur (Arkelerde ester yerine eter bağlı lipitler içerir).',
      en: 'Universal across all living cells (Archaea uniquely use ether-linked isoprenoid lipids).',
    },
    microscopy: {
      tr: '7.5–10 nm kalınlığında; TEM elektron mikroskobunda üç katmanlı (trilaminar) birim zar olarak görülür.',
      en: '7.5–10 nm thick; resolves as a trilaminar railroad-track boundary under Transmission Electron Microscopy (TEM).',
    },
    relationships: {
      tr: 'Ekzositoz kesecikleriyle Golgi aygıtına ve mekanik destek için hücre iskeletine doğrudan bağlıdır.',
      en: 'Fuses continuously with Golgi secretory vesicles and anchors to the cortical actin cytoskeleton.',
    },
  },
  'ether-membrane': {
    id: 'ether-membrane',
    layer: 'membrane-wall',
    colorHex: '#a855f7',
    colorInt: 0xa855f7,
    name: { tr: 'Arkeal Eter Lipit Zarı & S-Tabakası', en: 'Archaeal Ether-Lipid Membrane & S-Layer'},
    latinName: 'Stratum S & Lipida aetherea',
    structure: {
      tr: 'Gliserole eter bağlarıyla tutunan dallı izoprenoit (fitanil/bifitanil) zincirleri; termofillerde tek katmanlı tetraeter zar ve dışta kristal glikoprotein S-tabakası.',
      en: 'Branched isoprenoid chains bound to glycerol-1-phosphate via ether bonds (often forming thermally fused tetraether monolayers) coated by a crystalline S-layer.',
    },
    function: {
      tr: 'Kaynayan hidrotermal sularda, aşırı tuzlu göllerde ve pH 1 asitlerde zarın erimesini veya parçalanmasını önler.',
      en: 'Resists hydrolysis and thermal melting under boiling hydrothermal, hypersaline, or hyper-acidic extremes.',
    },
    presentIn: {
      tr: 'Yalnızca Arkeler (Archaea) üst âlemine özgüdür; bakteriyel peptidoglikan taşımaz.',
      en: 'Exclusive to Domain Archaea; lacks bacterial D-amino acid peptidoglycan.',
    },
    microscopy: {
      tr: '4–8 nm eter lipit zarı üzerinde altıgen/kare simetrili 10–25 nm kalınlıkta S-tabakası kafesi.',
      en: '4–8 nm ether lipid core beneath a 10–25 nm hexagonal/tetragonal paracrystalline S-layer lattice.',
    },
    relationships: {
      tr: 'Bakteriorodopsin gibi proton pompalarına ev sahipliği yaparak arkeal ATP sentazı besler.',
      en: 'Hosts membrane bioenergetic pumps such as bacteriorhodopsin that power archaeal ATP synthases.',
    },
  },
  'peptidoglycan-wall': {
    id: 'peptidoglycan-wall',
    layer: 'membrane-wall',
    colorHex: '#14b8a6',
    colorInt: 0x14b8a6,
    name: { tr: 'Peptidoglikan Hücre Duvarı', en: 'Peptidoglycan Cell Wall (Murein)'},
    latinName: 'Mureinum (Peptidoglycanum)',
    structure: {
      tr: 'N-asetilglukozamin (NAG) ve N-asetilmuramik asit (NAM) zincirlerinin kısa D-amino asit peptit köprüleriyle çapraz bağlandığı ağ yapı.',
      en: 'Cross-linked polysaccharide mesh of alternating NAG and NAM sugars bridged by short D-amino-acid tetrapeptides.',
    },
    function: {
      tr: 'Yüksek iç ozmotik turgor basıncına karşı bakterinin patlamasını (ozmotik lizis) önler ve hücre biçimini (kok/basil/spiril) korur.',
      en: 'Withstands high internal osmotic turgor pressure against lysis and maintains coccus/bacillus/spirillum morphology.',
    },
    presentIn: {
      tr: 'Bakteriler (Bacteria) üst âlemi; Gram-pozitiflerde kalın, Gram-negatiflerde ince + dış zarlıdır.',
      en: 'Domain Bacteria (thick multilayered in Gram-positive; thin periplasmic layer + outer LPS membrane in Gram-negative).',
    },
    microscopy: {
      tr: 'Gram-pozitiflerde 20–80 nm; Gram-negatiflerde 2–7 nm kalınlıktadır; penisilin çapraz bağlanmasını hedefler.',
      en: '20–80 nm thick in Gram-positive vs. 2–7 nm in Gram-negative; primary target of beta-lactam antibiotics.',
    },
    relationships: {
      tr: 'Dışta kapsül tabakasına, içte periplazmik aralık üzerinden plazma zarına tutunur.',
      en: 'Anchored internally to plasma-membrane lipoproteins and externally beneath an optional polysaccharide capsule.',
    },
  },
  'cellulose-wall': {
    id: 'cellulose-wall',
    layer: 'membrane-wall',
    colorHex: '#15803d',
    colorInt: 0x15803d,
    name: { tr: 'Selüloz Hücre Duvarı ve Plazmodesmalar', en: 'Cellulose Cell Wall & Plasmodesmata'},
    latinName: 'Paries cellularis (Cellulosum)',
    structure: {
      tr: 'Hemiselüloz ve pektin matriksine gömülü β-1,4-glukan selüloz mikrofibrilleri; komşu hücrelere uzanan plazmodesma sitoplazmik kanalları içerir.',
      en: 'Crystalline β-1,4-glucan cellulose microfibrils embedded in pectin and hemicellulose, perforated by plasmodesmata channels.',
    },
    function: {
      tr: 'Mekanik dayanıklılık ve dik büyüme sağlar; turgor basıncını dengeleyerek su girişinde patlamayı engeller.',
      en: 'Provides structural rigidity, balances central-vacuole turgor pressure, and connects tissues symplastically.',
    },
    presentIn: {
      tr: 'Bitkiler (Plantae) ve pek çok yeşil/esmer alg türü (Mantarlarda selüloz yerine kitin bulunur).',
      en: 'Plants and most photosynthetic algae (Fungi use chitin rather than cellulose).',
    },
    microscopy: {
      tr: '0.1–10 µm kalınlıkta; ışık mikroskobunda bile belirgin çokgen hücre sınırları oluşturur.',
      en: '0.1–10 µm thick; produces crisp polygonal cell boundaries visible even under bright-field light microscopy.',
    },
    relationships: {
      tr: 'Plazmodesmalar komşu hücrelerin endoplazmik retikulumlarını desmotübül köprüsüyle birleştirir.',
      en: 'Plasmodesmata house continuous ER desmotubules linking neighboring plant cells into a symplastic network.',
    },
  },
  'chitin-wall': {
    id: 'chitin-wall',
    layer: 'membrane-wall',
    colorHex: '#d97706',
    colorInt: 0xd97706,
    name: { tr: 'Kitin & β-Glukan Hücre Duvarı', en: 'Chitin & β-Glucan Cell Wall'},
    latinName: 'Paries chitinosus',
    structure: {
      tr: 'İçte N-asetilglukozamin polimeri kitin mikrofibrilleri, ortada β-1,3/1,6-glukan ağı ve dışta mannan/glikoprotein tabakasından oluşur.',
      en: 'Inner fibrillar chitin layer cross-linked to β-1,3/β-1,6-glucans and an outer mannoprotein coat.',
    },
    function: {
      tr: 'Hif uçlarının toprakta ilerlemesine mekanik güç verir ve ozmotik basınca dayanım sağlar.',
      en: 'Supports invasive hyphal turgor growth and protects fungal cells from osmotic and enzymatic stress.',
    },
    presentIn: {
      tr: 'Mantarlar (Fungi) âlemi (mayalar ve küf/şapkalı mantar hifleri).',
      en: 'Kingdom Fungi (yeasts, molds, and filamentous mushroom hyphae).',
    },
    microscopy: {
      tr: '100–300 nm kalınlığında çok katmanlı duvar; Kalkoflor beyazı (Calcofluor white) ile floresan verir.',
      en: '100–300 nm multilayered wall; stains brightly with Calcofluor white fluorescence.',
    },
    relationships: {
      tr: 'Golgi ve kitin sentaz kesecikleri (kitozomlar) tarafından hif ucuna taşınır.',
      en: 'Synthesized at plasma-membrane complexes fed by Golgi chitosome vesicles.',
    },
  },
  capsule: {
    id: 'capsule',
    layer: 'membrane-wall',
    colorHex: '#38bdf8',
    colorInt: 0x38bdf8,
    name: { tr: 'Polisakkarit Kapsül (Glikokaliks)', en: 'Polysaccharide Capsule'},
    latinName: 'Capsula bacterialis',
    structure: {
      tr: 'Hücre duvarının dışını saran sıkı örgülü hidrate polisakkarit veya polipeptit jel katmanı.',
      en: 'Tightly bound hydrated polysaccharide (or poly-D-glutamate) gel layer exterior to the cell wall.',
    },
    function: {
      tr: 'Fagositik bağışıklık hücrelerinden kaçışı sağlar, kurumaya karşı korur ve yüzeylere yapışmayı kolaylaştırır.',
      en: 'Evades host phagocytosis, prevents desiccation, and promotes surface attachment.',
    },
    presentIn: {
      tr: 'Kapsüllü patojen veya çevresel bakteriler (ör. Streptococcus pneumoniae, Klebsiella).',
      en: 'Encapsulated Gram-positive and Gram-negative bacteria.',
    },
    microscopy: {
      tr: 'Çini mürekkebi (India ink) negatif boyamada parlak hale olarak görünür.',
      en: 'Revealed as a bright unstained halo in India ink negative staining.',
    },
    relationships: {
      tr: 'Pili ile birlikte biyofilm matriksi oluşumunu başlatır.',
      en: 'Cooperates with fimbriae/pili to initiate protective microbial biofilms.',
    },
  },
  nucleus: {
    id: 'nucleus',
    layer: 'genetic',
    colorHex: '#6366f1',
    colorInt: 0x6366f1,
    name: { tr: 'Çekirdek (Nükleus), Porlar & Çekirdekçik', en: 'Nucleus, Nuclear Pores & Nucleolus'},
    latinName: 'Nucleus & Nucleolus',
    structure: {
      tr: 'Perinükleer boşluklu çift zar, sekizgen nükleer por kompleksleri, nükleer lamina, histonlara sarılı ökaryotik kromatin ve zar-dışı yoğun RNA sentez merkezi çekirdekçikten oluşur.',
      en: 'Double nuclear envelope perforated by octagonal Nuclear Pore Complexes, lamin scaffold, histone-packed chromatin fibers, and the membraneless rRNA-transcribing Nucleolus.',
    },
    function: {
      tr: 'Lineer kromozomları korur, DNA replikasyonunu, mRNA transkripsiyonunu ve çekirdekçikte ribozom alt birim montajını yönetir.',
      en: 'Safeguards linear chromosomes, orchestrates DNA replication, pre-mRNA transcription/splicing, and ribosomal subunit biogenesis.',
    },
    presentIn: {
      tr: 'Yalnızca Ökaryotlarda (Hayvan, Bitki, Mantar, Protist; olgun memeli alyuvarlarında sonradan atılır). Prokaryotlarda KESİNLİKLE bulunmaz.',
      en: 'All Eukaryotes (except mature mammalian erythrocytes which enucleate). STRICTLY absent in Bacteria and Archaea.',
    },
    microscopy: {
      tr: '5–10 µm çapında, ökaryotik hücrenin en büyük organelidir; DAPI ile parlak mavi floresan verir.',
      en: '5–10 µm diameter; largest membrane-bound compartment in eukaryotes, staining intensely with DAPI/Hoechst.',
    },
    relationships: {
      tr: 'Dış çekirdek zarı Granüllü Endoplazmik Retikulum (RER) lümeni ile kesintisiz devam eder.',
      en: 'Outer nuclear membrane is physically continuous with the Rough Endoplasmic Reticulum lumen.',
    },
  },
  nucleoid: {
    id: 'nucleoid',
    layer: 'genetic',
    colorHex: '#f59e0b',
    colorInt: 0xf59e0b,
    name: { tr: 'Nükleoit Bölgesi (Halkasal DNA)', en: 'Nucleoid Region (Circular DNA)'},
    latinName: 'Nucleoidum',
    structure: {
      tr: 'Çekirdek zarı OLMAKSIZIN sitoplazmada süper-sarmal halkalar halinde yoğunlaşmış çift iplikli halkasal kromozom (Bakterilerde HU proteinleri; Arkelerde histon homologları ile sarılır).',
      en: 'Unenclosed supercoiled circular chromosome compacted inside the cytosol without a nuclear envelope (histone-like HU proteins in Bacteria; true archaeal histones in many Archaea).',
    },
    function: {
      tr: 'Genetik bilgiyi depolar; zar bariyeri olmadığı için transkripsiyon ve translasyon eşzamanlı (coupled) yürür.',
      en: 'Encodes housekeeping genome and permits coupled transcription–translation directly on nascent mRNA.',
    },
    presentIn: {
      tr: 'Yalnızca Prokaryotlar: Bakteriler ve Arkeler.',
      en: 'Exclusively Prokaryotes (Bacteria and Archaea).',
    },
    microscopy: {
      tr: 'TEM kesitlerinde sitoplazma merkezinde daha açık elektron yoğunluklu fibriler alan olarak izlenir.',
      en: 'Electron-lucent fibrillar territory occupying 15–25% of prokaryotic cell volume.',
    },
    relationships: {
      tr: 'Sentezlenen mRNA doğrudan 70S ribozomlara bağlanır; ayrıca ek halkasal plazmitlerle gen paylaşır.',
      en: 'Nascent mRNA transcripts are immediately engaged by 70S ribosomes; supplemented by mobile plasmids.',
    },
  },
  plasmids: {
    id: 'plasmids',
    layer: 'genetic',
    colorHex: '#fbbf24',
    colorInt: 0xfbbf24,
    name: { tr: 'Plazmitler (Ekstrakromozomal DNA)', en: 'Plasmids'},
    latinName: 'Plasmida',
    structure: {
      tr: 'Ana kromozomdan bağımsız olarak eşlenebilen küçük, halkasal çift iplikli DNA moleküleri.',
      en: 'Small autonomous circular double-stranded DNA rings carrying specialized accessory genes.',
    },
    function: {
      tr: 'Antibiyotik direnci, toksin sentezi veya ekstrem ortama adaptasyon genleri taşır; konjugasyonla yatay gen aktarımı sağlar.',
      en: 'Confer antibiotic resistance, metabolic traits, or virulence factors via horizontal gene transfer.',
    },
    presentIn: {
      tr: 'Başlıca Bakteriler ve Arkeler (nadiren maya gibi bazı ökaryotlarda).',
      en: 'Common across Bacteria and Archaea (rarely in yeasts).',
    },
    microscopy: {
      tr: '2–200 kilobaz çifti boyutunda; jel elektroforezi ve atomik kuvvet mikroskobuyla görüntülenir.',
      en: '2–200 kbp circular rings visualized via gel electrophoresis and AFM.',
    },
    relationships: {
      tr: 'Seks pilusları aracılığıyla komşu bakterilere aktarılabilir.',
      en: 'Transferred horizontally across conjugative pili bridges.',
    },
  },
  mitochondria: {
    id: 'mitochondria',
    layer: 'bioenergetics',
    colorHex: '#ea580c',
    colorInt: 0xea580c,
    name: { tr: 'Mitokondri (Dış/İç Zar & Kristalar)', en: 'Mitochondrion (Cristae & Matrix)'},
    latinName: 'Mitochondrion',
    structure: {
      tr: 'Porin içeren pürüzsüz dış zar, yüzey alanını artıran kıvrımlı kristalara sahip iç zar, zarlar arası boşluk ve içinde halkasal mtDNA + 70S ribozomlar barındıran matriks.',
      en: 'Smooth porin-rich outer membrane, deeply folded cristae inner membrane housing ETC/ATP synthase, intermembrane H⁺ space, and mtDNA + 70S ribosomes in the matrix.',
    },
    function: {
      tr: 'Krebs döngüsü ve oksidatif fosforilasyon ile hücrenin başlıca ATP üretim merkezidir; ayrıca apoptoz ve Ca²⁺ tamponlamasında rol oynar.',
      en: 'Generates >90% of eukaryotic ATP via Krebs cycle and chemiosmosis; regulates intrinsic apoptosis via cytochrome c.',
    },
    presentIn: {
      tr: 'Neredeyse tüm Ökaryotlar (insan alyuvarı hariç); kas ve nöron hücrelerinde binlerce bulunur. Prokaryotlarda YOKTUR.',
      en: 'Nearly all Eukaryotes (up to thousands in cardiomyocytes and neurons). Absent in Prokaryotes and mature RBCs.',
    },
    microscopy: {
      tr: '0.5–1 µm eninde, 1–3 µm boyunda; endosimbiyotik α-proteobakteri kökenini yansıtır.',
      en: '0.5–1 × 1–3 µm dynamic organelle derived from ancestral α-proteobacterial endosymbiosis.',
    },
    relationships: {
      tr: 'ER ile MAM temas noktaları üzerinden Ca²⁺ ve lipit alışverişi yapar; bölünerek çoğalır.',
      en: 'Exchanges Ca²⁺ and phospholipids at ER–mitochondria contact sites (MAMs) and divides by fission.',
    },
  },
  chloroplast: {
    id: 'chloroplast',
    layer: 'bioenergetics',
    colorHex: '#16a34a',
    colorInt: 0x16a34a,
    name: { tr: 'Kloroplast (Tilakoit Grana & Stroma)', en: 'Chloroplast (Grana & Stroma)'},
    latinName: 'Chloroplastus',
    structure: {
      tr: 'Çift zarlı kılıf içinde jelimsi stroma, klorofil-a/b taşıyan disk biçimli tilakoitlerin üst üste dizildiği grana kümeleri, stroma lamelleri ve cpDNA.',
      en: 'Double-membrane envelope enclosing stroma rich in RuBisCO, stacked thylakoid grana discs embedded with photosystems I & II, stroma lamellae, and circular cpDNA.',
    },
    function: {
      tr: 'Güneş ışığını soğurarak suyun fotoliziyle O₂ üretir; Calvin döngüsünde CO₂’yi organik karbonhidratlara (G3P/glikoz/nişasta) dönüştürür.',
      en: 'Captures solar photons to split water (O₂ release), generate ATP/NADPH on thylakoids, and fix CO₂ into carbohydrates in the stroma.',
    },
    presentIn: {
      tr: 'Bitkiler ve fotosentetik algler (ör. Chlamydomonas). Hayvan, mantar ve prokaryotlarda bulunmaz.',
      en: 'Land plants and photosynthetic algae. Absent in animals, fungi, bacteria, and archaea.',
    },
    microscopy: {
      tr: '4–8 µm çapında mercek biçimli organel; kızılötesi altında yoğun klorofil otofloresansı gösterir.',
      en: '4–8 µm biconvex plastid exhibiting intense red chlorophyll autofluorescence.',
    },
    relationships: {
      tr: 'Fotosentezle ürettiği şekerleri mitokondri solunumuna ve merkezi koful/amiloplast depolamasına gönderir; peroksizomla fotorespirasyonu paylaşır.',
      en: 'Supplies triose phosphates to cytosol/mitochondria and collaborates with peroxisomes during photorespiration.',
    },
  },
  'rough-er': {
    id: 'rough-er',
    layer: 'endomembrane',
    colorHex: '#0ea5e9',
    colorInt: 0x0ea5e9,
    name: { tr: 'Granüllü Endoplazmik Retikulum (RER)', en: 'Rough Endoplasmic Reticulum (RER)'},
    latinName: 'Reticulum endoplasmaticum granulosum',
    structure: {
      tr: 'Çekirdek dış zarından uzanan, sitozolik yüzeyi 80S ribozomlarla kaplı yassılaşmış sisterna kesecikleri ağı.',
      en: 'Flattened membrane cisternae continuous with the outer nuclear envelope and studded externally with 80S translating ribosomes.',
    },
    function: {
      tr: 'Salgılanacak proteinler, zar reseptörleri ve lizozomal enzimler burada sentezlenir, disülfit bağlarıyla katlanır ve ilk N-glikozilasyonları yapılır.',
      en: 'Co-translational translocation, folding (via chaperones/BiP), disulfide bonding, and initial N-linked glycosylation of secretory & membrane proteins.',
    },
    presentIn: {
      tr: 'Tüm çekirdekli ökaryotik hücreler (özellikle pankreas asiner, plazma ve nöron Nissl cisimciklerinde yoğun).',
      en: 'Nucleated eukaryotic cells; highly expanded in secretory cells and neuronal Nissl bodies.',
    },
    microscopy: {
      tr: '20–50 nm lümen aralığına sahip paralel zarsal istifler; bazofilik boyanır.',
      en: 'Parallel stacked cisternae (20–50 nm lumen) densely lined by 25–30 nm electron-dense ribosomes.',
    },
    relationships: {
      tr: 'Doğru katlanan proteinleri COPII taşıma kesecikleriyle Golgi cis yüzüne gönderir.',
      en: 'Exports folded cargo in COPII transport vesicles directly to the cis-Golgi network.',
    },
  },
  'smooth-er': {
    id: 'smooth-er',
    layer: 'endomembrane',
    colorHex: '#38bdf8',
    colorInt: 0x38bdf8,
    name: { tr: 'Düz Endoplazmik Retikulum (SER)', en: 'Smooth Endoplasmic Reticulum (SER)'},
    latinName: 'Reticulum endoplasmaticum agranulosum',
    structure: {
      tr: 'Üzerinde ribozom taşımayan, kıvrımlı ve dallanmış zarsal tübül ağı (kas hücrelerinde Sarkoplazmik Retikulum adını alır).',
      en: 'Ribosome-free anastomosing tubular membrane network (specialized as Sarcoplasmic Reticulum in myocytes).',
    },
    function: {
      tr: 'Fosfolipit ve steroid hormon sentezi, sitokrom P450 ile ilaç/toksin detoksifikasyonu, glikojen yıkımı ve hızla salınabilen Ca²⁺ depolanması.',
      en: 'Synthesizes phospholipids & steroid hormones, detoxifies xenobiotics via CYP450, and sequesters Ca²⁺ ions.',
    },
    presentIn: {
      tr: 'Ökaryotik hücreler (karaciğer hepatositleri, steroid üreten bezler ve çizgili kaslarda çok gelişmiştir).',
      en: 'Eukaryotic cells; extraordinarily dense in hepatocytes, steroidogenic cells, and muscle fibers.',
    },
    microscopy: {
      tr: '30–60 nm çaplı kesintisiz tübüler kesitler.',
      en: '30–60 nm interconnected smooth membrane tubules without attached ribosomes.',
    },
    relationships: {
      tr: 'Yeni ürettiği fosfolipitleri mitokondri ve plazma zarına transfer proteinleriyle dağıtır.',
      en: 'Supplies newly synthesized lipids to plasma membrane, Golgi, and mitochondrial contact sites.',
    },
  },
  golgi: {
    id: 'golgi',
    layer: 'endomembrane',
    colorHex: '#eab308',
    colorInt: 0xeab308,
    name: { tr: 'Golgi Aygıtı (Diktiyozom) & Veziküller', en: 'Golgi Apparatus & Vesicles'},
    latinName: 'Complexus Golgianus',
    structure: {
      tr: 'ER’ye bakan alıcı cis yüzü, ara medial keseler ve hücre zarına bakan paketleyici trans yüzünden oluşan 4–8 kıvrımlı sisterna istifi + tomurcuklanan kesecikler.',
      en: 'Polarized stack of 4–8 curved cisternae (cis, medial, trans faces) surrounded by budding COP/clathrin transport vesicles.',
    },
    function: {
      tr: 'Protein ve lipitleri glikozile ve sülfatlayarak olgunlaştırır, mannoz-6-fosfat gibi etiketlerle lizozoma, salgıya veya hücre zarına adresler.',
      en: 'Modifies oligosaccharides, attaches sorting tags (e.g., M6P for lysosomes), synthesizes plant pectin, and dispatches secretory vesicles.',
    },
    presentIn: {
      tr: 'Ökaryotik hücreler (bitkilerde çoklu dağınık diktiyozomlar halinde bulunur).',
      en: 'Eukaryotic cells (dispersed as multiple dictyosomes in plants and fungi).',
    },
    microscopy: {
      tr: '1–3 µm genişliğinde hilal biçimli zarsal yığınlar.',
      en: '1–3 µm curved ribbon-like cisternae stacks flanked by 50–90 nm vesicles.',
    },
    relationships: {
      tr: 'ER ile plazma zarı, merkezi koful ve lizozom arasındaki merkezi lojistik dağıtım merkezidir.',
      en: 'Central sorting hub linking Endoplasmic Reticulum to lysosomes, vacuoles, and the plasma membrane.',
    },
  },
  ribosomes: {
    id: 'ribosomes',
    layer: 'genetic',
    colorHex: '#ec4899',
    colorInt: 0xec4899,
    name: { tr: 'Ribozomlar (80S / 70S)', en: 'Ribosomes (80S / 70S)'},
    latinName: 'Ribosoma',
    structure: {
      tr: 'Zarsız büyük ve küçük alt birimlerden oluşan rRNA + protein ribonükleoprotein makineleri (Ökaryot sitoplazmada 80S; Bakteri, Arke, Mitokondri ve Kloroplastta 70S).',
      en: 'Membraneless rRNA–protein ribozymes comprising small & large subunits (80S in eukaryotic cytosol; 70S in Bacteria, Archaea, mitochondria, and chloroplasts).',
    },
    function: {
      tr: 'mRNA kodonlarını tRNA antikodonlarıyla eşleştirerek amino asitleri peptit bağlarıyla birleştirir (translasyon).',
      en: 'Catalyzes peptidyl-transferase bond formation during mRNA translation into polypeptides.',
    },
    presentIn: {
      tr: 'TÜM hücresel canlılarda (Bakteri, Arke ve Ökaryotlar) evrenseldir; hücresiz virüslerde bulunmaz.',
      en: 'Universal in ALL living cells; absent in acellular viruses.',
    },
    microscopy: {
      tr: '20–30 nm çapında elektronca yoğun granüller (Cryo-EM ile atomik düzeyde çözümlenmiştir).',
      en: '20–30 nm electron-dense particles resolved at atomic resolution by Cryo-EM.',
    },
    relationships: {
      tr: 'Ökaryotlarda serbest polizomlar veya RER zarı üzerinde çalışır; prokaryotlarda doğrudan nükleoit mRNA’sını okur.',
      en: 'Operate free in cytosol (polysomes) or docked onto RER Sec61 translocons.',
    },
  },
  lysosome: {
    id: 'lysosome',
    layer: 'endomembrane',
    colorHex: '#f43f5e',
    colorInt: 0xf43f5e,
    name: { tr: 'Lizozom (Hücre İçi Sindirim)', en: 'Lysosome'},
    latinName: 'Lysosoma',
    structure: {
      tr: 'V-ATPaz proton pompasıyla içi pH ~4.5–5.0 asidik tutulan, 50’den fazla asit hidrolaz enzimi içeren tek zarlı küresel kesecik.',
      en: 'Single-membrane acidic organelle (pH ~4.5–5.0 via V-ATPase) packed with >50 hydrolytic enzymes.',
    },
    function: {
      tr: 'Fagositozla alınan bakterileri, yaşlanmış organelleri (otofaji) ve makromolekülleri parçalar.',
      en: 'Digests endocytosed macromolecules, phagocytosed pathogens, and damaged organelles (autophagy).',
    },
    presentIn: {
      tr: 'Hayvan hücreleri ve fagositik protistler (Bitki ve mantarlarda benzer görevi asidik merkezi koful üstlenir).',
      en: 'Animal cells and protozoa (leukocytes are particularly rich; vacuoles perform analogous hydrolysis in plants/fungi).',
    },
    microscopy: {
      tr: '0.2–0.8 µm çaplı koyu elektron yoğunluklu kesecikler.',
      en: '0.2–0.8 µm heterogeneous electron-dense vesicles.',
    },
    relationships: {
      tr: 'Golgi trans ağından mannoz-6-fosfat reseptörleriyle enzim alır ve fagozo/endosomlarla kaynaşır.',
      en: 'Receives hydrolases from the Golgi and fuses with phagosomes and autophagosomes.',
    },
  },
  peroxisome: {
    id: 'peroxisome',
    layer: 'bioenergetics',
    colorHex: '#10b981',
    colorInt: 0x10b981,
    name: { tr: 'Peroksizom (Katalaz & Oksidasyon)', en: 'Peroxisome'},
    latinName: 'Peroxisoma',
    structure: {
      tr: 'İçinde kristalize katalaz enzim çekirdeği ve oksidazlar barındıran tek zarlı metabolik kesecik.',
      en: 'Single-membrane oxidative vesicle often containing a crystalline urate oxidase / catalase core.',
    },
    function: {
      tr: 'Çok uzun zincirli yağ asitlerini β-oksidasyonla parçalar ve toksik H₂O₂ hidrojen peroksidini katalazla H₂O + O₂’ye dönüştürür.',
      en: 'Performs β-oxidation of very-long-chain fatty acids, plasmalogen synthesis, and catalase detoxification of H₂O₂.',
    },
    presentIn: {
      tr: 'Neredeyse tüm ökaryotlar (bitkilerde glioksizom ve fotorespirasyon peroksizomu özelleşmeleri bulunur).',
      en: 'Virtually all eukaryotes (specialized as glyoxysomes in germinating oilseeds).',
    },
    microscopy: {
      tr: '0.2–1.0 µm çapında yoğun kristal merkezli küresel organel.',
      en: '0.2–1.0 µm spherical microbody featuring a geometric crystalloid core in TEM.',
    },
    relationships: {
      tr: 'Kısalttığı yağ asitlerini asetil-CoA için mitokondriye gönderir; ER zarından tomurcuklanarak da oluşabilir.',
      en: 'Transfers shortened acyl chains to mitochondria and coordinates photorespiration with chloroplasts.',
    },
  },
  centrosome: {
    id: 'centrosome',
    layer: 'cytoskeleton',
    colorHex: '#f97316',
    colorInt: 0xf97316,
    name: { tr: 'Sentrozom & Sentriyoller + Mikrotübül Ağı', en: 'Centrosome, Centrioles & Cytoskeleton'},
    latinName: 'Centrosoma & Cytoskeletus',
    structure: {
      tr: 'Birbirine 90° dik duran, 9×3 mikrotübül üçlüsünden oluşmuş iki silindirik sentriyol ve çevreleyen perisentriyoler matriksten ışınlanan mikrotübül ağı.',
      en: 'Orthogonal pair of 9×3 microtubule-triplet centrioles embedded in pericentriolar material nucleating α/β-tubulin microtubules.',
    },
    function: {
      tr: 'Hücre iskeleti mikrotübüllerini organize eder; mitoz ve mayoz sırasında kromozomları ayıran iğ ipliklerini (mitotic spindle) oluşturur.',
      en: 'Main microtubule-organizing center (MTOC) organizing intracellular vesicle highways and assembling mitotic/meiotic spindles.',
    },
    presentIn: {
      tr: 'Hayvan hücreleri ve kamçılı alg/protistler (Yüksek bitkilerde ve mantarlarda sentriyolsüz MTOC bulunur).',
      en: 'Animal cells and flagellated algae/protists (higher land plants lack centrioles and nucleate spindles at acentriolar MTOCs).',
    },
    microscopy: {
      tr: 'Her sentriyol ~200 nm çapında ve ~400 nm uzunluğunda; mikrotübüller 25 nm çaplıdır.',
      en: 'Centriole ~200 × 400 nm; radiating microtubules are 25 nm hollow cylinders.',
    },
    relationships: {
      tr: 'Kinezin ve dinein motor proteinleri golgi keseciklerini ve mitokondrileri bu mikrotübül rayları boyunca taşır.',
      en: 'Kinesin and dynein motors transport Golgi vesicles and mitochondria along centrosomal microtubule tracks.',
    },
  },
  vacuole: {
    id: 'vacuole',
    layer: 'endomembrane',
    colorHex: '#06b6d4',
    colorInt: 0x06b6d4,
    name: { tr: 'Merkezi Koful (Tonoplast)', en: 'Central Vacuole (Tonoplast)'},
    latinName: 'Vacuola centralis',
    structure: {
      tr: 'Tonoplast adı verilen seçici zarla çevrili, olgun bitki hücresi hacminin %80’ine kadarını kaplayabilen dev sıvı kesesi.',
      en: 'Massive osmotically active compartment bounded by the selectively permeable tonoplast membrane.',
    },
    function: {
      tr: 'Su ve iyon depolayarak turgor basıncı oluşturur, antosiyanin pigmentleri ile atıkları depolar ve pH dengesini korur.',
      en: 'Generates cell-expanding turgor pressure, stores solutes/anthocyanins/toxins, and performs acidic macromolecule recycling.',
    },
    presentIn: {
      tr: 'Bitkiler, mantarlar ve bazı alg/protistler (Hayvanlarda küçük geçici kofullar vardır).',
      en: 'Prominent central vacuole in Plants and Fungi; contractile/food vacuoles in Protists.',
    },
    microscopy: {
      tr: 'Hücre merkezini kaplayarak çekirdeği ve kloroplastları hücre zarına doğru iter.',
      en: 'Expands to fill 50–85% of mature plant cell volume, pressing the nucleus and chloroplasts against the cortex.',
    },
    relationships: {
      tr: 'Hücre duvarına içeriden hidrostatik basınç uygulayarak otsu bitkilerin dik durmasını sağlar.',
      en: 'Presses outward against the cellulose cell wall to maintain mechanical plant stiffness.',
    },
  },
  flagellum: {
    id: 'flagellum',
    layer: 'cytoskeleton',
    colorHex: '#22d3ee',
    colorInt: 0x22d3ee,
    name: { tr: 'Kamçı / Arkeallum / Pili', en: 'Flagellum / Archaellum & Pili'},
    latinName: 'Flagellum & Pili',
    structure: {
      tr: 'Bakterilerde proton güdümlü bazal motorla dönen flagellin sarmalı; Arkelerde ATP güdümlü arkeallum; Ökaryotlarda (sperm, Chlamydomonas) zarla kaplı 9+2 mikrotübül aksonemi.',
      en: 'In Bacteria: H⁺-driven rotary flagellin propeller; in Archaea: ATP-driven archaellum; in Eukaryotes (sperm/algae): membrane-sheathed 9+2 microtubule axoneme.',
    },
    function: {
      tr: 'Kemotaksi ve fototaksi ile sıvı ortamda aktif yüzme; fimbria/pili ise yüzey tutunması ve konjugasyon sağlar.',
      en: 'Propels cells through fluids along chemical/light gradients (chemotaxis/phototaxis); pili mediate adhesion and conjugation.',
    },
    presentIn: {
      tr: 'Pek çok Bakteri ve Arke türü, insan spermi ve yeşil algler (Chlamydomonas).',
      en: 'Motile Bacteria, Archaea, mammalian spermatozoa, and flagellated algae.',
    },
    microscopy: {
      tr: 'Bakteriyel kamçı ~20 nm ince; ökaryotik 9+2 kamçı ~250 nm çaplıdır.',
      en: 'Prokaryotic flagellum ~20 nm diameter vs. eukaryotic 9+2 flagellum ~250 nm diameter.',
    },
    relationships: {
      tr: 'Ökaryotik kamçı tabanında sentriyolle homolog olan bazal cisimcikten doğar; mitokondri ATP’si dineini çalıştırır.',
      en: 'Eukaryotic axonemes extend from basal bodies and consume mitochondrial ATP via dynein arms.',
    },
  },
  'myelin-axon': {
    id: 'myelin-axon',
    layer: 'cytoskeleton',
    colorHex: '#facc15',
    colorInt: 0xfacc15,
    name: { tr: 'Miyelin Kılıf, Ranvier Boğumu & Akson', en: 'Myelin Sheath, Node of Ranvier & Axon'},
    latinName: 'Axon & Stratum myelini',
    structure: {
      tr: 'Nöron gövdesinden uzanan uzun iletim kablosu (akson), Schwann/Oligodendrosit hücrelerinin sardığı çok katmanlı lipit miyelin kılıf ve aralarındaki Ranvier boğumları.',
      en: 'Elongated conducting axon insulated by multilamellar lipid myelin segments separated by voltage-gated Na⁺-rich Nodes of Ranvier.',
    },
    function: {
      tr: 'Sıçramalı iletim (saltatory conduction) ile aksiyon potansiyelini 120 m/s hıza kadar iletir ve aksonal nörotransmitter keseciklerini sinapsa ulaştırır.',
      en: 'Enables rapid saltatory action potential propagation up to 120 m/s to presynaptic terminal boutons.',
    },
    presentIn: {
      tr: 'Omurgalı ve yüksek sinir sistemli hayvan nöronları.',
      en: 'Myelinated vertebrate motor and sensory neurons.',
    },
    microscopy: {
      tr: 'Klasik Golgi gümüş boyama veya floresan nörofilament belirteçleriyle dendrit-akson ağacı net görülür.',
      en: '100+ mm axon length with 1–20 µm diameter; myelin resolves as concentric lamellae in TEM.',
    },
    relationships: {
      tr: 'Soma içindeki Nissl cisimciklerinden (RER) gelen sinaptik veziküller mikrotübüllerle akson ucuna taşınır.',
      en: 'Fast axonal transport moves Golgi vesicles and mitochondria down microtubules from the soma.',
    },
  },
  myofibril: {
    id: 'myofibril',
    layer: 'cytoskeleton',
    colorHex: '#dc2626',
    colorInt: 0xdc2626,
    name: { tr: 'Miyofibril & Sarkomer Demetleri', en: 'Myofibrils & Sarcomeres'},
    latinName: 'Myofibrilla & Sarcomerum',
    structure: {
      tr: 'İnce aktin ve kalın miyozin filamentlerinin Z-diskleri arasında düzenli dizildiği, açık I ve koyu A bantlı silindirik kasılma demetleri.',
      en: 'Repeating contractile sarcomere arrays of interdigitating thin actin and thick myosin II filaments anchored at Z-discs.',
    },
    function: {
      tr: 'ATP hidrolizi ve sarkoplazmik retikulumdan salınan Ca²⁺ ile kayan filament mekanizmasıyla mekanik kasılma üretir.',
      en: 'Generates mechanical contractile force via Ca²⁺-triggered actin–myosin cross-bridge cycling.',
    },
    presentIn: {
      tr: 'Hayvan iskelet ve kalp kası hücreleri (çok çekirdekli sinsityum yapılı çizgili kas lifi).',
      en: 'Animal skeletal and cardiac myocytes.',
    },
    microscopy: {
      tr: 'Işık mikroskobunda karakteristik enine açık/koyu bantlaşma (çizgili görünüm) oluşturur.',
      en: '1–2 µm diameter cylindrical bundles producing visible A/I sarcomeric striations.',
    },
    relationships: {
      tr: 'Sarkoplazmik retikulum (SER) Ca²⁺ sağlar; aralarındaki yoğun mitokondriler sürekli ATP üretir.',
      en: 'Tightly wrapped by Sarcoplasmic Reticulum cisternae and packed alongside dense rows of mitochondria.',
    },
  },
  hemoglobin: {
    id: 'hemoglobin',
    layer: 'bioenergetics',
    colorHex: '#b91c1c',
    colorInt: 0xb91c1c,
    name: { tr: 'Hemoglobin Kuaterner Kompleksleri (Çekirdeksiz Sitoplazma)', en: 'Hemoglobin Complexes (Anucleate Cytosol)'},
    latinName: 'Haemoglobinum (α₂β₂)',
    structure: {
      tr: 'Olgun memeli alyuvarı (eritrosit), daha fazla O₂ taşımak amacıyla çekirdeğini ve mitokondrisini atmıştır; sitoplazma ~270 milyon α₂β₂ Fe²⁺-hem taşıyan hemoglobin tetrameriyle doludur.',
      en: 'Mature mammalian erythrocytes shed nucleus and mitochondria during erythropoiesis to pack ~270 million α₂β₂ Fe²⁺-heme tetramers inside a flexible biconcave spectrin shell.',
    },
    function: {
      tr: 'Akciğerlerden dokulara kooperatif O₂ taşınımını (4 O₂/molekül) sağlar ve yalnızca anaerobik glikolizle enerji üretir (kendi taşıdığı O₂’yi tüketmez).',
      en: 'Binds 4 O₂ cooperatively for systemic delivery and relies solely on glycolysis so it never consumes the O₂ it carries.',
    },
    presentIn: {
      tr: 'Memeli olgun eritrositleri (Balık, kurbağa, sürüngen ve kuş alyuvarlarında çekirdek korunur).',
      en: 'Mature mammalian erythrocytes (non-mammalian vertebrate RBCs retain condensed nuclei).',
    },
    microscopy: {
      tr: '7.5 µm çapında ortası basık bikonkav disk; ince kenarları dar kılcallardan bükülerek geçer.',
      en: '7.5 µm biconcave disc with high surface-area-to-volume ratio for rapid capillary gas diffusion.',
    },
    relationships: {
      tr: 'Spektrin hücre iskeleti esnekliği korurken karbonik anhidraz enzimi CO₂’yi HCO₃⁻ iyonuna çevirir.',
      en: 'Supported by submembranous spectrin meshwork and carbonic anhydrase CO₂ transport.',
    },
  },
  microvilli: {
    id: 'microvilli',
    layer: 'membrane-wall',
    colorHex: '#0284c7',
    colorInt: 0x0284c7,
    name: { tr: 'Mikrovillus Fırçamsı Kenar & Sıkı Bağlantılar', en: 'Apical Microvilli & Tight Junctions'},
    latinName: 'Microvilli & Zonula occludens',
    structure: {
      tr: 'Aktin filament demetleriyle desteklenen apikal zar parmaksı çıkıntıları ile hücreler arası sızdırmaz sıkı bağlantı (tight junction) kemerleri.',
      en: 'Actin-cored apical brush-border membrane projections paired with claudin/occludin intercellular tight junction seals.',
    },
    function: {
      tr: 'Bağırsak ve böbrek epitelinde emilim yüzey alanını ~20–30 kat artırır ve tek yönlü bariyer bütünlüğünü korur.',
      en: 'Multiplies absorptive surface area 20–30× in intestinal enterocytes while sealing paracellular leakage.',
    },
    presentIn: {
      tr: 'İnce bağırsak enterositleri ve böbrek proksimal tübül epitel hücreleri.',
      en: 'Polarized absorptive animal epithelial cells.',
    },
    microscopy: {
      tr: 'Her mikrovillus ~0.1 µm çapında ve ~1 µm yüksekliğindedir; bir hücrede binlercesi fırçamsı kenar oluşturur.',
      en: '0.1 × 1 µm cylindrical protrusions forming a dense apical brush border.',
    },
    relationships: {
      tr: 'Aktin çekirdekleri terminal ağa, apikal enzimler ve taşıyıcılar ise RER-Golgi yoluna bağlıdır.',
      en: 'F-actin cores anchor into the terminal web while Golgi delivers apical nutrient transporters.',
    },
  },
};

export const CELL_ARCHITECTURES: CellArchitectureSpec[] = [
  {
    id: 'animal',
    category: 'core',
    domainLabel: 'Eukarya · Animalia',
    title: { tr: 'Hayvan Hücresi', en: 'Animal Cell'},
    subtitle: {
      tr: 'Hücre duvarsız, zarlı çekirdekli, sentrozomlu, lizozomlu ve dinamik endomembran sistemli tipik ökaryotik hücre.',
      en: 'Wall-less eukaryotic cell featuring a double-membraned nucleus, centrosome/centrioles, lysosomes, and rich endomembrane trafficking.',
    },
    sizeRange: '10 – 30 µm',
    isProkaryote: false,
    hasNucleus: true,
    organelleIds: [
      'plasma-membrane',
      'nucleus',
      'rough-er',
      'smooth-er',
      'golgi',
      'mitochondria',
      'ribosomes',
      'lysosome',
      'peroxisome',
      'centrosome',
    ],
    keyHighlights: [
      { tr: 'Hücre duvarı ve kloroplast yoktur; kolesterol plazma zarını stabilize eder.', en: 'Lacks cell wall and plastids; cholesterol stabilizes membrane fluidity.' },
      { tr: 'Dik açılı sentriyol çifti (sentrozom) iğ ipliklerini organize eder.', en: 'Orthogonal centriole pair (centrosome) organizes mitotic spindles.' },
    ],
  },
  {
    id: 'plant',
    category: 'core',
    domainLabel: 'Eukarya · Plantae',
    title: { tr: 'Bitki Hücresi', en: 'Plant Cell'},
    subtitle: {
      tr: 'Sert selüloz hücre duvarı, plazmodesmalar, geniş merkezi koful ve fotosentetik kloroplastlar içeren ökaryotik hücre.',
      en: 'Eukaryotic plant cell enclosed by a rigid cellulose cell wall with plasmodesmata, large central tonoplast vacuole, and chloroplasts.',
    },
    sizeRange: '20 – 100 µm',
    isProkaryote: false,
    hasNucleus: true,
    organelleIds: [
      'cellulose-wall',
      'plasma-membrane',
      'nucleus',
      'chloroplast',
      'vacuole',
      'mitochondria',
      'rough-er',
      'smooth-er',
      'golgi',
      'ribosomes',
      'peroxisome',
    ],
    keyHighlights: [
      { tr: 'Selüloz duvar ve merkezi koful birlikte turgor basıncıyla diklik sağlar.', en: 'Cellulose wall and central vacuole coordinate turgor stiffness.' },
      { tr: 'Kloroplast ve mitokondri birlikte enerji metabolizmasını yürütür; sentriyol yoktur.', en: 'Coexists with both chloroplasts and mitochondria; lacks animal centrioles.' },
    ],
  },
  {
    id: 'bacteria',
    category: 'core',
    domainLabel: 'Bacteria (Prokaryote)',
    title: { tr: 'Prokaryotik Bakteri Hücresi', en: 'Prokaryotic Bacterial Cell'},
    subtitle: {
      tr: 'ZARLI ÇEKİRDEK YOKTUR. Peptidoglikan hücre duvarı, süper-sarmal nükleoit halkasal DNA, plazmitler, 70S ribozomlar, pili ve döner kamçı içerir.',
      en: 'NO NUCLEUS. Features a peptidoglycan cell wall, unenclosed circular nucleoid DNA, plasmids, 70S ribosomes, capsule, pili, and rotary flagellum.',
    },
    sizeRange: '0.5 – 5.0 µm',
    isProkaryote: true,
    hasNucleus: false,
    organelleIds: ['capsule', 'peptidoglycan-wall', 'plasma-membrane', 'nucleoid', 'plasmids', 'ribosomes', 'flagellum'],
    keyHighlights: [
      { tr: 'Zarlı çekirdek, mitokondri, ER ve Golgi KESİNLİKLE yoktur; ATP sentezi hücre zarında yürür.', en: 'Strictly lacks nucleus, mitochondria, ER, and Golgi; respiration occurs on the plasma membrane.' },
      { tr: 'Murein (peptidoglikan) hücre duvarı ve 70S ribozomları antibiyotik seçiciliğinin temelidir.', en: 'Peptidoglycan wall and 70S ribosomes distinguish bacteria from eukaryotes and archaea.' },
    ],
  },
  {
    id: 'archaea',
    category: 'core',
    domainLabel: 'Archaea (Prokaryote)',
    title: { tr: 'Prokaryotik Arke Hücresi', en: 'Prokaryotic Archaeal Cell'},
    subtitle: {
      tr: 'ZARLI ÇEKİRDEK YOKTUR. Peptidoglikansız; dallı eter-lipit zarı, kristal S-tabakası, histonlu nükleoit ve ökaryot benzeri RNA polimerazıyla ayrı bir üst âlem.',
      en: 'NO NUCLEUS. Lacks peptidoglycan; features ether-linked isoprenoid lipids, crystalline S-layer, circular nucleoid, plasmids, 70S ribosomes, and archaellum.',
    },
    sizeRange: '0.4 – 4.0 µm',
    isProkaryote: true,
    hasNucleus: false,
    organelleIds: ['ether-membrane', 'nucleoid', 'plasmids', 'ribosomes', 'flagellum'],
    keyHighlights: [
      { tr: 'Zar lipitleri ester değil ETER bağlıdır; aşırı ısı, tuz ve asitte bozulmaz.', en: 'Membranes contain ether-linked phytanyl lipids instead of bacterial/eukaryotic ester lipids.' },
      { tr: 'Peptidoglikan bulunmaz; translasyon ve transkripsiyon enzimleri ökaryotlara şaşırtıcı biçimde benzer.', en: 'Lacks peptidoglycan; transcription/translation machinery closely resembles Eukaryotes.' },
    ],
  },
  {
    id: 'fungus',
    category: 'specialized',
    domainLabel: 'Eukarya · Fungi',
    title: { tr: 'Mantar (Fungi) Hücresi', en: 'Fungal Cell'},
    subtitle: {
      tr: 'Kitin ve β-glukan hücre duvarı, ergosterollü zar, koful, çekirdek ve mitokondri taşıyan heterotrof ökaryotik hücre.',
      en: 'Heterotrophic eukaryotic cell wrapped in a chitin/β-glucan cell wall with ergosterol membrane, vacuoles, and secretory Golgi.',
    },
    sizeRange: '4 – 15 µm',
    isProkaryote: false,
    hasNucleus: true,
    organelleIds: ['chitin-wall', 'plasma-membrane', 'nucleus', 'vacuole', 'mitochondria', 'rough-er', 'golgi', 'ribosomes', 'peroxisome'],
    keyHighlights: [
      { tr: 'Selüloz yerine kitin duvar ve kolesterol yerine ergosterol taşır.', en: 'Contains chitin wall (not cellulose) and membrane ergosterol (not cholesterol).' },
    ],
  },
  {
    id: 'neuron',
    category: 'specialized',
    domainLabel: 'Eukarya · Animalia (Nervous)',
    title: { tr: 'Sinir Hücresi (Nöron)', en: 'Neuron (Nerve Cell)'},
    subtitle: {
      tr: 'Dendritler, Nissl cisimcikli soma, miyelin kılıflı uzun akson ve Ranvier boğumlarıyla elektrokimyasal sinyal ileten özelleşmiş hücre.',
      en: 'Electrically excitable cell with branched dendrites, Nissl-rich soma, long myelinated axon, and Nodes of Ranvier.',
    },
    sizeRange: 'Soma 20–100 µm · Axon up to 1 m',
    isProkaryote: false,
    hasNucleus: true,
    organelleIds: ['plasma-membrane', 'nucleus', 'myelin-axon', 'rough-er', 'golgi', 'mitochondria', 'ribosomes'],
    keyHighlights: [
      { tr: 'Na⁺/K⁺ ATPaz pompaları ve miyelin kılıf sayesinde 120 m/s sıçramalı iletim sağlar.', en: 'Saltatory conduction across Nodes of Ranvier accelerates signals up to 120 m/s.' },
    ],
  },
  {
    id: 'muscle',
    category: 'specialized',
    domainLabel: 'Eukarya · Animalia (Muscle)',
    title: { tr: 'Çizgili Kas Hücresi (Miyosit)', en: 'Skeletal Muscle Fiber'},
    subtitle: {
      tr: 'Çok çekirdekli, yoğun miyofibril/sarkomer demetleri, gelişmiş düz ER (sarkoplazmik retikulum) ve bol mitokondri içeren kasılma hücresi.',
      en: 'Multinucleated syncytium packed with striated actin-myosin myofibrils, Sarcoplasmic Reticulum, and dense mitochondria.',
    },
    sizeRange: '10 – 100 µm × cm',
    isProkaryote: false,
    hasNucleus: true,
    organelleIds: ['plasma-membrane', 'myofibril', 'nucleus', 'smooth-er', 'mitochondria', 'golgi', 'ribosomes'],
    keyHighlights: [
      { tr: 'Çekirdekler sarkolemma hemen altına itilmiş; merkez aktin-miyozin sarkomerleriyle doldurulmuştur.', en: 'Peripheral nuclei clear the core for packed contractile sarcomeres.' },
    ],
  },
  {
    id: 'erythrocyte',
    category: 'specialized',
    domainLabel: 'Eukarya · Animalia (Blood)',
    title: { tr: 'Kırmızı Kan Hücresi (Eritrosit)', en: 'Erythrocyte (Red Blood Cell)'},
    subtitle: {
      tr: 'Olgun memeli halinde ÇEKİRDEK VE MİTOKONDRİ ATILMIŞTIR; bikonkav disk geometrisiyle maksimum O₂ taşıma yüzeyi ve hemoglobin yükü sağlar.',
      en: 'Mature mammalian RBC sheds nucleus and mitochondria to maximize biconcave O₂ diffusion and ~270M hemoglobin packing.',
    },
    sizeRange: '7.5 × 2.0 µm',
    isProkaryote: false,
    hasNucleus: false,
    organelleIds: ['plasma-membrane', 'hemoglobin'],
    keyHighlights: [
      { tr: 'Ökaryotik kökenli olmasına karşın olgunlaşırken enükleasyonla çekirdeğini kaybeder.', en: 'Enucleates during reticulocyte maturation; relies purely on glycolysis.' },
    ],
  },
  {
    id: 'leukocyte',
    category: 'specialized',
    domainLabel: 'Eukarya · Animalia (Immune)',
    title: { tr: 'Akyuvar Hücresi (Lökosit)', en: 'Leukocyte (White Blood Cell)'},
    subtitle: {
      tr: 'Çok loblu çekirdek, yalancı ayak (psödopod) oluşturan dinamik aktin zarı ve patojen sindiren bol lizozom içeren savunma hücresi.',
      en: 'Motile immune cell featuring a multi-lobed nucleus, abundant degradative lysosomes, Golgi, and phagocytic pseudopods.',
    },
    sizeRange: '12 – 18 µm',
    isProkaryote: false,
    hasNucleus: true,
    organelleIds: ['plasma-membrane', 'nucleus', 'lysosome', 'golgi', 'rough-er', 'mitochondria', 'peroxisome', 'centrosome'],
    keyHighlights: [
      { tr: 'Lizozom ve peroksizom reaktif oksijen türleriyle fagozom içindeki bakterileri yok eder.', en: 'Fuses lysosomes with phagosomes and generates oxidative bursts to clear pathogens.' },
    ],
  },
  {
    id: 'sperm',
    category: 'specialized',
    domainLabel: 'Eukarya · Animalia (Gamete)',
    title: { tr: 'Sperm Hücresi (Spermatozoon)', en: 'Spermatozoon (Sperm Cell)'},
    subtitle: {
      tr: 'Akrozom enzim başlığı ve haploit (n) yoğun çekirdekli baş, sarmal mitokondrili orta parça ve 9+2 mikrotübül kamçılı kuyruk.',
      en: 'Streamlined haploid gamete: acrosomal enzyme cap + condensed nucleus, mitochondrial spiral midpiece, and 9+2 flagellum.',
    },
    sizeRange: '50 – 60 µm total',
    isProkaryote: false,
    hasNucleus: true,
    organelleIds: ['plasma-membrane', 'nucleus', 'lysosome', 'mitochondria', 'centrosome', 'flagellum'],
    keyHighlights: [
      { tr: 'Golgi kökenli akrozom başlığı yumurta zarını delmek için hidrolitik enzimler taşır.', en: 'Golgi-derived acrosome releases zona-digesting enzymes at fertilization.' },
    ],
  },
  {
    id: 'ovum',
    category: 'specialized',
    domainLabel: 'Eukarya · Animalia (Gamete)',
    title: { tr: 'Yumurta Hücresi (Oosit)', en: 'Ovum (Egg Cell)'},
    subtitle: {
      tr: 'Zona pellusida koruyucu glikoprotein kılıfı, besin ve maternal mRNA zengini hacimli sitoplazması ile en büyük insan hücresi.',
      en: 'Largest human cell wrapped in Zona Pellucida; stores nutrient yolk granules, cortical granules, maternal mRNA, and ~100k mitochondria.',
    },
    sizeRange: '110 – 130 µm',
    isProkaryote: false,
    hasNucleus: true,
    organelleIds: ['plasma-membrane', 'nucleus', 'mitochondria', 'rough-er', 'golgi', 'ribosomes'],
    keyHighlights: [
      { tr: 'Zigottaki tüm mitokondriler ve mtDNA yalnızca yumurta hücresinden (maternal) miras alınır.', en: 'Contributes almost 100% of embryonic organelles and maternal mitochondrial DNA.' },
    ],
  },
  {
    id: 'epithelial',
    category: 'specialized',
    domainLabel: 'Eukarya · Animalia (Tissue)',
    title: { tr: 'Epitel Hücresi (Emici Prizmatik)', en: 'Polarized Epithelial Cell'},
    subtitle: {
      tr: 'Üst yüzeyde emilim alanını katlayan mikrovillus fırçamsı kenar, sıkı bağlantı kemeri, kutuplaşmış Golgi-ER ve tabanda çekirdek.',
      en: 'Polarized absorptive cell with apical actin microvilli, tight junctions, supranuclear Golgi, and basal nucleus.',
    },
    sizeRange: '10 × 25 µm',
    isProkaryote: false,
    hasNucleus: true,
    organelleIds: ['microvilli', 'plasma-membrane', 'nucleus', 'rough-er', 'golgi', 'mitochondria', 'lysosome'],
    keyHighlights: [
      { tr: 'Apikal ve bazolateral zar alanları sıkı bağlantılarla birbirinden ayrılır.', en: 'Tight junctions separate apical nutrient uptake from basolateral capillary export.' },
    ],
  },
  {
    id: 'algae',
    category: 'specialized',
    domainLabel: 'Eukarya · Archaeplastida (Alga)',
    title: { tr: 'Fotosentetik Alg Hücresi (Chlamydomonas)', en: 'Photosynthetic Alga (Chlamydomonas)'},
    subtitle: {
      tr: 'Kadeh biçimli dev kloroplast ve pirenoid merkezi, fototaktik göz lekesi, çekirdek, kontraktil koful ve iki ön kamçıyla hareket eden tek hücreli alg.',
      en: 'Unicellular green alga combining a giant cup-shaped chloroplast + pyrenoid, photoreceptive eyespot, nucleus, and twin anterior flagella.',
    },
    sizeRange: '10 × 12 µm',
    isProkaryote: false,
    hasNucleus: true,
    organelleIds: ['cellulose-wall', 'plasma-membrane', 'chloroplast', 'nucleus', 'vacuole', 'mitochondria', 'golgi', 'flagellum'],
    keyHighlights: [
      { tr: 'Hem fotosentetik kloroplast hem de yüzücü 9+2 kamçılara sahip olmasıyla bitki-protist kesişimini gösterir.', en: 'Combines chloroplast autotrophy with motile eukaryotic 9+2 flagella.' },
    ],
  },
];

// ==========================================
// 2. CHLOROPLAST & PHOTOSYNTHESIS LAB DATA
// ==========================================

export interface ChloroplastPartSpec {
  id: string;
  colorHex: string;
  colorInt: number;
  name: LocalizedString;
  structure: LocalizedString;
  role: LocalizedString;
  stageLink: 'overview' | 'light' | 'calvin';
}

export const CHLOROPLAST_PARTS: ChloroplastPartSpec[] = [
  {
    id: 'outer-membrane',
    colorHex: '#15803d',
    colorInt: 0x15803d,
    name: { tr: 'Dış Zar (Outer Membrane)', en: 'Outer Chloroplast Membrane'},
    structure: {
      tr: 'Porin kanalları içeren, küçük iyon ve metabolitlere büyük ölçüde geçirgen düz fosfolipit çift katmanı.',
      en: 'Smooth lipid bilayer studded with wide β-barrel porin channels permeable to small solutes (<10 kDa).',
    },
    role: {
      tr: 'Kloroplastı sitozolden ayırır ve nükleer kodlanmış kloroplast proteinlerinin TOC kompleksiyle içeri alınmasını başlatır.',
      en: 'Separates the plastid from cytosol and initiates import of nucleus-encoded proteins via TOC translocons.',
    },
    stageLink: 'overview',
  },
  {
    id: 'inner-membrane',
    colorHex: '#22c55e',
    colorInt: 0x22c55e,
    name: { tr: 'İç Zar & Zarlar Arası Boşluk', en: 'Inner Membrane & Intermembrane Space'},
    structure: {
      tr: 'Dış zarın altında yer alan seçici geçirgen bariyer ve iki zar arasındaki ~10–20 nm boşluk.',
      en: 'Highly selective permeability barrier enclosing the stroma, separated from the outer membrane by a 10–20 nm intermembrane space.',
    },
    role: {
      tr: 'Trioz fosfat / ortofosfat taşıyıcılarıyla fotosentez ürünlerinin sitozole çıkışını sıkı biçimde düzenler.',
      en: 'Strictly regulates metabolite export (triose-phosphate/phosphate antiporter) and TIC protein import.',
    },
    stageLink: 'overview',
  },
  {
    id: 'stroma',
    colorHex: '#84cc16',
    colorInt: 0x84cc16,
    name: { tr: 'Stroma (Sıvı Matriks)', en: 'Stroma'},
    structure: {
      tr: 'İç zarın içini dolduran, pH ~8.0 alkali özellikte enzim, cpDNA halkaları ve 70S ribozom zengini sıvı ortam.',
      en: 'Alkaline (pH ~8.0 in light) enzyme-rich aqueous compartment surrounding thylakoids, housing RuBisCO, circular cpDNA, and 70S ribosomes.',
    },
    role: {
      tr: 'Işığa bağımlı tepkimelerde üretilen ATP ve NADPH’ı kullanarak Calvin-Benson döngüsüyle CO₂’yi G3P şekerine bağlar.',
      en: 'Site of the Calvin-Benson Cycle: RuBisCO fixes CO₂ into 3-PGA and reduces it to G3P using ATP & NADPH.',
    },
    stageLink: 'calvin',
  },
  {
    id: 'thylakoid-grana',
    colorHex: '#059669',
    colorInt: 0x059669,
    name: { tr: 'Tilakoit Zarları, Grana & Stroma Lamelleri', en: 'Thylakoid Membranes, Grana & Stroma Lamellae'},
    structure: {
      tr: 'Bozuk para yığını gibi dizilmiş yassı disk keseler (grana) ile bu yığınları birleştiren stroma lamelleri (ara köprüler); içinde asidik tilakoit lümeni bulunur.',
      en: 'Coin-like stacked thylakoid discs (grana) bridged by unstacked stroma lamellae, enclosing a continuous acidic thylakoid lumen.',
    },
    role: {
      tr: 'Işığa bağımlı reaksiyonların merkezi: PSII, Plastoquinon, Sitokrom b6f, Plastocyanin, PSI ve ATP sentaz komplekslerini taşır.',
      en: 'Hosts Photosystems II & I, electron transport chain, and ATP synthase rotor for light-driven photophosphorylation.',
    },
    stageLink: 'light',
  },
  {
    id: 'thylakoid-lumen',
    colorHex: '#38bdf8',
    colorInt: 0x38bdf8,
    name: { tr: 'Tilakoit Lümeni (H⁺ Proton Havuzu)', en: 'Thylakoid Lumen (H⁺ Reservoir)'},
    structure: {
      tr: 'Tüm grana ve stroma lamellerinin içinde yer alan kesintisiz tek iç boşluk (aydınlıkta pH ~5.5’e düşer).',
      en: 'Continuous internal aqueous cavity enclosed by the thylakoid membrane (acidifies to pH ~5.5 under illumination).',
    },
    role: {
      tr: 'Su fotolizinden ve Sitokrom b6f pompalarından gelen H⁺ iyonlarını biriktirerek ATP sentazı döndüren proton itici gücü (ΔpH) yaratır.',
      en: 'Accumulates H⁺ from H₂O photolysis and Cyt b6f pumping to power rotary photophosphorylation via ATP synthase.',
    },
    stageLink: 'light',
  },
  {
    id: 'chlorophyll-complex',
    colorHex: '#eab308',
    colorInt: 0xeab308,
    name: { tr: 'Klorofil & Karotenoid Anten Kompleksleri', en: 'Chlorophyll & Carotenoid Pigments'},
    structure: {
      tr: 'Merkezinde Mg²⁺ taşıyan porfirin halkalı klorofil-a/b molekülleri ve fotokoruyucu yardımcı karotenoidlerden oluşan LHC anten kümeleri.',
      en: 'Light-Harvesting Complexes packing Mg²⁺-centered chlorophyll a/b tetrapyrroles and photoprotective carotenoids.',
    },
    role: {
      tr: 'Mavi (~430–470 nm) ve kırmızı (~640–680 nm) fotonları soğurup reaksiyon merkezlerine (P680 ve P700) rezonans enerjisi aktarır.',
      en: 'Absorbs red and blue photons and funnels excitation energy to P680 (PSII) and P700 (PSI) reaction centers.',
    },
    stageLink: 'light',
  },
  {
    id: 'starch-cpdna',
    colorHex: '#f1f5f9',
    colorInt: 0xf1f5f9,
    name: { tr: 'Nişasta Granülleri, Plastoglobül & cpDNA', en: 'Starch Granules, Plastoglobules & cpDNA'},
    structure: {
      tr: 'Stroma içinde depolanan geçici asimilasyon nişastası tanecikleri, lipit damlacıkları (plastoglobüller) ve halkasal ~120–160 kb kloroplast DNA’sı.',
      en: 'Daytime transient starch grains, lipoprotein plastoglobules, and circular ~150 kbp cpDNA nucleoids.',
    },
    role: {
      tr: 'Fazla üretilen G3P’yi gündüz nişasta olarak depolar (gece solunuma verir); cpDNA endosimbiyotik kökeni kanıtlayarak kendi proteinlerinin bir kısmını kodlar.',
      en: 'Stores daytime excess photosynthate as starch and encodes core photosystem subunits on its prokaryotic-type genome.',
    },
    stageLink: 'calvin',
  },
];

export interface PhotosynthesisStepSpec {
  id: string;
  phaseGroup: 'light' | 'calvin';
  order: number;
  highlightPartId: string;
  title: LocalizedString;
  equation: string;
  description: LocalizedString;
}

export const PHOTOSYNTHESIS_STEPS: PhotosynthesisStepSpec[] = [
  {
    id: 'ps-light-1',
    phaseGroup: 'light',
    order: 1,
    highlightPartId: 'chlorophyll-complex',
    title: { tr: '1. Foton Soğurulması & PSII (P680) Uyarılması', en: '1. Photon Capture & PSII (P680) Excitation'},
    equation: 'hν (680 nm) + P680 → P680* → P680⁺ + e⁻',
    description: {
      tr: 'Tilakoit zarındaki anten klorofil kompleksi ışık fotonlarını yakalar; P680 merkezindeki bir elektron yüksek enerji seviyesine sıçrayarak birincil elektron alıcısı feofitine aktarılır.',
      en: 'Antenna chlorophylls absorb 680 nm photons, exciting P680* to donate a high-energy electron to pheophytin.',
    },
  },
  {
    id: 'ps-light-2',
    phaseGroup: 'light',
    order: 2,
    highlightPartId: 'thylakoid-lumen',
    title: { tr: '2. Suyun Fotolizi ve O₂ Açığa Çıkması', en: '2. Water Photolysis & O₂ Evolution'},
    equation: '2 H₂O → O₂↑ + 4 H⁺ (lumen) + 4 e⁻',
    description: {
      tr: 'PSII’nin lümen tarafındaki Mn₄CaO₅ su parçalama kompleksi elektron açığını kapatmak için suyu parçalar; lümene H⁺ salınır ve atmosfere O₂ verilir.',
      en: 'The oxygen-evolving Mn₄CaO₅ cluster on the lumenal side splits water to replenish P680⁺, releasing H⁺ into the lumen and O₂ gas.',
    },
  },
  {
    id: 'ps-light-3',
    phaseGroup: 'light',
    order: 3,
    highlightPartId: 'thylakoid-grana',
    title: { tr: '3. Elektron Taşıma Zinciri & H⁺ Pompalama', en: '3. Electron Transport Chain & Cyt b6f Proton Pumping'},
    equation: 'PQH₂ → Cytochrome b6f → Plastocyanin (PC) (+ H⁺ into lumen)',
    description: {
      tr: 'Plastokinon (PQ) ve Sitokrom b6f kompleksi üzerinden elektronlar taşınırken açığa çıkan enerjiyle stromadan tilakoit lümenine ek H⁺ protonları pompalanır.',
      en: 'Electrons flow through plastoquinone and Cytochrome b6f, driving active translocation of additional H⁺ protons from stroma to lumen.',
    },
  },
  {
    id: 'ps-light-4',
    phaseGroup: 'light',
    order: 4,
    highlightPartId: 'thylakoid-lumen',
    title: { tr: '4. Kemiosmoz & ATP Sentaz Fotofosforilasyonu', en: '4. Chemiosmosis & ATP Synthase Rotary Synthesis'},
    equation: 'H⁺ (lumen → stroma) + ADP + Pᵢ → ATP',
    description: {
      tr: 'Tilakoit lümeninde biriken H⁺ iyonları elektrokimyasal gradyan boyunca CF₀CF₁ ATP sentaz türbininden stromaya akarak ADP + Pᵢ’den ATP sentezler.',
      en: 'Accumulated lumenal H⁺ protons rush down the ΔpH gradient through the rotary CF₀CF₁ ATP synthase complex into the stroma, driving ATP synthesis.',
    },
  },
  {
    id: 'ps-light-5',
    phaseGroup: 'light',
    order: 5,
    highlightPartId: 'stroma',
    title: { tr: '5. PSI (P700), Ferredoksin ve NADPH Oluşumu', en: '5. PSI (P700), Ferredoxin & NADPH Reduction'},
    equation: 'NADP⁺ + 2 e⁻ + H⁺ (stroma) → NADPH',
    description: {
      tr: 'Plastosiyanin’den gelen elektron P700 (700 nm)’de yeniden uyarılır; Ferredoksin ve FNR enzimi aracılığıyla stromadaki NADP⁺ indirgenerek yüksek enerjili NADPH oluşur.',
      en: 'PSI (P700) re-excites electrons from plastocyanin and passes them via Ferredoxin and FNR to reduce NADP⁺ into NADPH in the stroma.',
    },
  },
  {
    id: 'ps-calvin-1',
    phaseGroup: 'calvin',
    order: 6,
    highlightPartId: 'stroma',
    title: { tr: '6. Karbon Sabitleme (RuBisCO & RuBP)', en: '6. Carbon Fixation (RuBisCO + 3 CO₂)'},
    equation: '3 CO₂ + 3 RuBP (5C) —(RuBisCO)→ 6 × 3-PGA (3C)',
    description: {
      tr: 'Stromadaki RuBisCO enzimi atmosferik CO₂’yi 5 karbonlu RuBP’ye bağlar; kararsız 6C ara ürünü hemen iki adet 3-fosfogliserat (3-PGA) molekülüne bölünür.',
      en: 'In the stroma, RuBisCO attaches CO₂ to 5-carbon RuBP; the unstable 6C intermediate splits instantly into six 3-carbon 3-PGA molecules.',
    },
  },
  {
    id: 'ps-calvin-2',
    phaseGroup: 'calvin',
    order: 7,
    highlightPartId: 'stroma',
    title: { tr: '7. İndirgenme (ATP & NADPH Tüketimi → G3P)', en: '7. Reduction Phase (ATP + NADPH → G3P)'},
    equation: '6 × 3-PGA + 6 ATP + 6 NADPH → 6 × G3P + 6 ADP + 6 NADP⁺',
    description: {
      tr: 'Işık reaksiyonlarından gelen ATP fosfat grubunu, NADPH ise yüksek enerjili elektronları verir; 3-PGA yüksek enerjili şeker fosfatı G3P’ye indirgenir.',
      en: 'ATP phosphorylates and NADPH reduces 3-PGA into Glyceraldehyde-3-phosphate (G3P), converting solar energy into chemical bond energy.',
    },
  },
  {
    id: 'ps-calvin-3',
    phaseGroup: 'calvin',
    order: 8,
    highlightPartId: 'starch-cpdna',
    title: { tr: '8. Net G3P Çıkışı & RuBP Yenilenmesi', en: '8. Net G3P Export & RuBP Regeneration'},
    equation: '1 G3P → ½ Glucose / Starch  |  5 G3P + 3 ATP → 3 RuBP',
    description: {
      tr: 'Üretilen 6 G3P’nin yalnızca 1’i glikoz, sükroz veya nişasta sentezi için döngüden ayrılır; kalan 5 G3P ise 3 ek ATP harcanarak yeniden RuBP’ye dönüştürülür.',
      en: '1 net G3P exits to synthesize glucose/sucrose/starch, while the remaining 5 G3P molecules consume 3 ATP to regenerate 3 RuBP acceptors.',
    },
  },
];

// ==========================================
// 3. MITOSIS & MEIOSIS CELL DIVISION LAB DATA
// ==========================================

export type DivisionModeId = 'mitosis' | 'meiosis1' | 'meiosis2';

export interface DivisionPhaseSpec {
  id: string;
  mode: DivisionModeId;
  order: number;
  name: LocalizedString;
  ploidy: string;
  chromatidsPerCell: string;
  dnaAmount: string;
  nuclearEnvelope: LocalizedString;
  spindleState: LocalizedString;
  chromosomeBehavior: LocalizedString;
  scientificNote: LocalizedString;
}

export const DIVISION_PHASES: DivisionPhaseSpec[] = [
  // MITOSIS (7 phases)
  {
    id: 'mit-interphase',
    mode: 'mitosis',
    order: 1,
    name: { tr: '1. İnterfaz (G1 → S → G2)', en: '1. Interphase (G1 / S / G2)'},
    ploidy: '2n = 4',
    chromatidsPerCell: '4 → 8 (S fazı sonrası)',
    dnaAmount: '2C → 4C',
    nuclearEnvelope: { tr: 'Sağlam çekirdek zarı + belirgin çekirdekçik', en: 'Intact nuclear envelope + visible nucleolus'},
    spindleState: { tr: 'Sentrozom eşlenmesi gerçekleşti (2 sentrozom)', en: 'Centrosome duplicated; radial interphase microtubules'},
    chromosomeBehavior: {
      tr: 'DNA gevşek kromatin halindedir; S fazında yarı korunumlu eşlenmeyle her kromozom iki kardeş kromatitten oluşur.',
      en: 'Chromatin remains decondensed; S-phase semi-conservative replication pairs sister chromatids via cohesin rings.',
    },
    scientificNote: {
      tr: 'G1/S ve G2/M kontrol noktalarında DNA hasarı varsa siklin-bağımlı kinazlar (CDK) döngüyü durdurur.',
      en: 'G1/S and G2/M checkpoints halt progression via p53/CDK pathways if DNA damage persists.',
    },
  },
  {
    id: 'mit-prophase',
    mode: 'mitosis',
    order: 2,
    name: { tr: '2. Profaz', en: '2. Prophase'},
    ploidy: '2n = 4',
    chromatidsPerCell: '8 (4 X-kromozom)',
    dnaAmount: '4C',
    nuclearEnvelope: { tr: 'Çekirdekçik kaybolur; zar fosforilasyonla çözülmeye başlar', en: 'Nucleolus disappears; nuclear envelope intact until late prophase'},
    spindleState: { tr: 'Sentrozomlar zıt kutuplara göç eder, iğ iplikleri uzar', en: 'Centrosomes migrate apart nucleating mitotic asters'},
    chromosomeBehavior: {
      tr: 'Kondensin kompleksleri kromatini yoğunlaştırır; her biri sentromerden birleşik iki kardeş kromatitten oluşan belirgin X şekilli kromozomlar görünür.',
      en: 'Condensins compact chromatin into discrete duplicated chromosomes joined at centromeres.',
    },
    scientificNote: {
      tr: 'Prokaryotlarda mitoz yoktur; bakteriler iğ ipliği yerine FtsZ halkası ve oriC ayrışmasıyla ikiye bölünür.',
      en: 'Prokaryotes lack mitosis and spindle microtubules; they divide by FtsZ-mediated binary fission.',
    },
  },
  {
    id: 'mit-prometaphase',
    mode: 'mitosis',
    order: 3,
    name: { tr: '3. Prometafaz', en: '3. Prometaphase'},
    ploidy: '2n = 4',
    chromatidsPerCell: '8 (4 X-kromozom)',
    dnaAmount: '4C',
    nuclearEnvelope: { tr: 'Nükleer laminlerin fosforilasyonuyla çekirdek zarı parçalanır', en: 'Nuclear envelope breaks down into vesicles'},
    spindleState: { tr: 'Kinetokor mikrotübülleri sentromer kinetokorlarına yakalanır', en: 'Spindle microtubules capture sister kinetochores from opposite poles'},
    chromosomeBehavior: {
      tr: 'Zıt kutuplardan gelen iğ ipliklerinin çekme dengesiyle kromozomlar hücrenin ortasına doğru salınarak hareket eder.',
      en: 'Bipolar tension pulls captured sister chromatid pairs toward the cell equator.',
    },
    scientificNote: {
      tr: 'Her kromozomun iki kardeş kinetokoru farklı kutuptan gelen iğ ipliklerine bağlanmalıdır (amfitelik bağlanma).',
      en: 'Bi-oriented amphitelic attachment ensures equal chromosome segregation.',
    },
  },
  {
    id: 'mit-metaphase',
    mode: 'mitosis',
    order: 4,
    name: { tr: '4. Metafaz', en: '4. Metaphase'},
    ploidy: '2n = 4',
    chromatidsPerCell: '8 (4 X-kromozom)',
    dnaAmount: '4C',
    nuclearEnvelope: { tr: 'Tamamen dağılmış durumda', en: 'Dissolved'},
    spindleState: { tr: 'Tam gerilimli metafaz iğ düzeneği', en: 'Maximal bipolar tension across metaphase spindle'},
    chromosomeBehavior: {
      tr: 'Tüm kromozomlar tek sıra halinde ekvatoral metafaz plağında dizilir; karyotip analizi için en net evredir.',
      en: 'Every chromosome aligns along the equatorial metaphase plate—the gold-standard stage for karyotyping.',
    },
    scientificNote: {
      tr: 'İğ İpliği Kontrol Noktası (SAC): Tek bir kinetokor bile bağlanmamışsa APC/C kompleksi aktifleşmez ve anafaza geçilmez.',
      en: 'Spindle Assembly Checkpoint prevents premature anaphase until every kinetochore experiences tension.',
    },
  },
  {
    id: 'mit-anaphase',
    mode: 'mitosis',
    order: 5,
    name: { tr: '5. Anafaz', en: '5. Anaphase'},
    ploidy: '2n → geçici 4n',
    chromatidsPerCell: '4 + 4 ayrışmış kromatit',
    dnaAmount: '4C (kutuplara 2C + 2C)',
    nuclearEnvelope: { tr: 'Yok', en: 'Absent'},
    spindleState: { tr: 'Kinetokor iplikleri kısalır, kutup iplikleri hücreyi uzatır', en: 'Kinetochore microtubules shorten (Anaphase A) while polar microtubules elongate the cell (Anaphase B)'},
    chromosomeBehavior: {
      tr: 'Separaz enzimi kohezin halkalarını keser; ayrılan kardeş kromatitlerin her biri artık bağımsız birer yavru kromozom olarak zıt kutuplara çekilir.',
      en: 'Separase cleaves cohesin; separated sister chromatids become independent daughter chromosomes migrating poleward.',
    },
    scientificNote: {
      tr: 'Mitoz anafazında ayrılan yapılar KARDEŞ KROMATİTLERDİR (Mayoz I anafazından temel farkı budur).',
      en: 'Mitosis Anaphase separates sister chromatids, whereas Meiosis I Anaphase separates homologous chromosomes.',
    },
  },
  {
    id: 'mit-telophase',
    mode: 'mitosis',
    order: 6,
    name: { tr: '6. Telofaz', en: '6. Telophase'},
    ploidy: '2 × (2n = 4)',
    chromatidsPerCell: '4 her çekirdekte',
    dnaAmount: '2C + 2C',
    nuclearEnvelope: { tr: 'İki kutupta yeni çift katmanlı çekirdek zarları ve çekirdekçikler yeniden kurulur', en: 'Twin nuclear envelopes and nucleoli reassemble around decondensing chromosomes'},
    spindleState: { tr: 'İğ iplikleri depolimerize olur', en: 'Mitotic spindle disassembles'},
    chromosomeBehavior: {
      tr: 'Kromozomlar gevşeyerek yeniden ince kromatin ipliklerine dönüşür.',
      en: 'Chromosomes decondense back into transcriptionally active interphase chromatin.',
    },
    scientificNote: {
      tr: 'Karyokinez (çekirdek bölünmesi) tamamlanır; sitokinez telofazın sonuyla eşzamanlı ilerler.',
      en: 'Karyokinesis completes while cytokinesis pinches or partitions the cytoplasm.',
    },
  },
  {
    id: 'mit-cytokinesis',
    mode: 'mitosis',
    order: 7,
    name: { tr: '7. Sitokinez (Sitoplazma Bölünmesi)', en: '7. Cytokinesis'},
    ploidy: '2 × (2n = 4)',
    chromatidsPerCell: '4 (özdeş diploit yavrular)',
    dnaAmount: '2C ve 2C',
    nuclearEnvelope: { tr: 'Tamamen kurulmuş iki bağımsız çekirdek', en: 'Two complete interphase nuclei'},
    spindleState: { tr: 'Hayvanlarda aktin-miyozin kasılma halkası; bitkilerde orta lamel / hücre plağı', en: 'Animal contractile actomyosin cleavage furrow vs. plant Golgi-derived cell plate'},
    chromosomeBehavior: {
      tr: 'Ana hücreyle birebir aynı genetik bilgiye sahip 2 diploit (2n) yavru hücre oluşur.',
      en: 'Yields two genetically identical diploid (2n) daughter cells.',
    },
    scientificNote: {
      tr: 'Çok hücreli canlılarda büyüme, doku onarımı ve eşeysiz üremenin temel mekanizmasıdır.',
      en: 'Drives growth, tissue regeneration, and clonal somatic maintenance.',
    },
  },

  // MEIOSIS I (5 phases)
  {
    id: 'mei1-interphase',
    mode: 'meiosis1',
    order: 1,
    name: { tr: '1. Mayoz Öncesi İnterfaz (S Fazı)', en: '1. Pre-Meiotic Interphase (S Phase)'},
    ploidy: '2n = 4',
    chromatidsPerCell: '4 → 8',
    dnaAmount: '2C → 4C',
    nuclearEnvelope: { tr: 'Sağlam çekirdek zarı', en: 'Intact nuclear envelope'},
    spindleState: { tr: 'Sentrozomlar eşlenir', en: 'Centrosomes duplicate'},
    chromosomeBehavior: {
      tr: 'DNA yalnızca Mayoz I öncesinde bir kez eşlenir; Mayoz I ile Mayoz II arasında tekrar DNA replikasyonu YAPILMAZ.',
      en: 'DNA replicates ONCE before Meiosis I (never again between Meiosis I and II).',
    },
    scientificNote: {
      tr: 'Anne (pembe/kırmızı) ve baba (mavi/turkuaz) kökenli homolog kromozom çiftleri eşleşmeye hazırlanır.',
      en: 'Maternal and paternal homologous chromosome sets prepare for pairing.',
    },
  },
  {
    id: 'mei1-prophase1',
    mode: 'meiosis1',
    order: 2,
    name: { tr: '2. Profaz I (Sinapsis, Kiyazma & Krossing-Over)', en: '2. Prophase I (Synapsis, Chiasma & Crossing-Over)'},
    ploidy: '2n = 4 (2 Tetrat)',
    chromatidsPerCell: '8 (4’lü tetrat demetleri)',
    dnaAmount: '4C',
    nuclearEnvelope: { tr: 'Çekirdek zarı erimeye başlar', en: 'Nuclear envelope breaks down late in Prophase I'},
    spindleState: { tr: 'Sentrozomlar ayrılır, meyotik iğ kurulur', en: 'Meiotic spindle forms from poles'},
    chromosomeBehavior: {
      tr: 'SİNAPSİS ile homolog kromozomlar yan yana gelip 4 kromatitli TETRAT oluşturur. Kardeş olmayan kromatitler KİYAZMA noktalarında KROSSİNG-OVER ile parça değiştirerek rekombinant kromozomlar oluşturur!',
      en: 'SYNAPSIS aligns homologs into 4-chromatid TETRADS; non-sister chromatids form CHIASMATA and exchange alleles via CROSSING-OVER!',
    },
    scientificNote: {
      tr: 'Krossing-over, aynı kromozom üzerindeki bağlı genleri yeniden düzenleyerek genetik çeşitliliğin başlıca kaynağını oluşturur.',
      en: 'Meiotic recombination generates novel allele combinations not present in either parent.',
    },
  },
  {
    id: 'mei1-metaphase1',
    mode: 'meiosis1',
    order: 3,
    name: { tr: '3. Metafaz I (Homolog Çiftlerin Rastgele Dizilimi)', en: '3. Metaphase I (Independent Assortment of Tetrads)'},
    ploidy: '2n = 4',
    chromatidsPerCell: '8',
    dnaAmount: '4C',
    nuclearEnvelope: { tr: 'Yok', en: 'Dissolved'},
    spindleState: { tr: 'Bir homologun iki kardeş kinetokoru AYNI kutuptan iğ ipliğine bağlanır', en: 'Co-oriented sister kinetochores attach both chromatids of one homolog to the SAME pole'},
    chromosomeBehavior: {
      tr: 'Mitozdan farklı olarak ekvator düzlemine tekli kromozomlar değil, HOMOLOG ÇİFTLER (tetratlar) karşılıklı iki sıra halinde dizilir; rastgele yönelim (Bağımsız Dağılım) burada gerçekleşir.',
      en: 'Homologous pairs (tetrads) straddle the equator in two rows; random maternal/paternal orientation drives Mendel’s Independent Assortment.',
    },
    scientificNote: {
      tr: 'İnsanda 23 homolog çifti için 2²³ ≈ 8.388.608 farklı kutupsal dizilim olasılığı vardır (krossing-over hariç).',
      en: 'Humans exhibit 2²³ (>8.3 million) possible Metaphase I alignment combinations even before crossing-over.',
    },
  },
  {
    id: 'mei1-anaphase1',
    mode: 'meiosis1',
    order: 4,
    name: { tr: '4. Anafaz I (Homolog Kromozomların Ayrılması)', en: '4. Anaphase I (Homolog Separation)'},
    ploidy: '2n → kutuplara n (kromozom sayısı yarılanır)',
    chromatidsPerCell: '4 + 4 (kardeş kromatitler hâlâ bitişik)',
    dnaAmount: '4C → 2C + 2C',
    nuclearEnvelope: { tr: 'Yok', en: 'Absent'},
    spindleState: { tr: 'Kiyazma çözülür, homologlar zıt kutuplara çekilir', en: 'Chiasmata resolve while centromeric cohesin remains protected by Shugoshin'},
    chromosomeBehavior: {
      tr: 'Kromozom sayısı bu evrede yarıya iner (2n=4 → n=2); ancak her kromozom hâlâ iki rekombinant kardeş kromatitten (X biçiminde) oluşur!',
      en: 'Ploidy halves as whole homologous chromosomes segregate poleward, with sister chromatids still joined at centromeres.',
    },
    scientificNote: {
      tr: 'Sentromerlerdeki kohezin Shugoshin proteini tarafından korunduğu için kardeş kromatitler Mayoz I’de ayrılmaz.',
      en: 'Shugoshin shields centromeric cohesin during Anaphase I so sister chromatids stay paired until Meiosis II.',
    },
  },
  {
    id: 'mei1-telophase1',
    mode: 'meiosis1',
    order: 5,
    name: { tr: '5. Telofaz I & Sitokinez I (2 Haploit Ara Hücre)', en: '5. Telophase I & Cytokinesis I'},
    ploidy: '2 × (n = 2) [eşlenmiş kromatitli]',
    chromatidsPerCell: '4 kromatit / hücre',
    dnaAmount: '2C ve 2C',
    nuclearEnvelope: { tr: 'Kısa süreli zar oluşabilir; interkinezde DNA eşlenmez', en: 'Transient nuclei reform; brief interkinesis with NO DNA synthesis'},
    spindleState: { tr: 'Mayoz I iği dağılır ve iki yavru hücre ayrılır', en: 'Cleavage splits cell into two haploid (n=2) cells containing recombinant X-chromosomes'},
    chromosomeBehavior: {
      tr: 'İki haploit (n = 2) hücre oluşur; ancak kromozomlar hâlâ ikişer kromatitli olduğu için Mayoz II ile kardeş kromatitler ayrılmalıdır.',
      en: 'Two haploid cells exist (n=2), each carrying recombinant duplicated chromosomes ready for Meiosis II.',
    },
    scientificNote: {
      tr: 'Mayoz I indirgenme (redüksiyon) bölünmesidir çünkü kromozom sayısı 2n’den n’ye düşer.',
      en: 'Meiosis I is the reductional division reducing chromosome number from 2n to n.',
    },
  },

  // MEIOSIS II (4 phases)
  {
    id: 'mei2-prophase2',
    mode: 'meiosis2',
    order: 1,
    name: { tr: '6. Profaz II (İki Haploit Hücrede Hazırlık)', en: '6. Prophase II'},
    ploidy: '2 × (n = 2)',
    chromatidsPerCell: '4 / hücre',
    dnaAmount: '2C / hücre',
    nuclearEnvelope: { tr: 'Varsa zar yeniden erir', en: 'Nuclear envelopes break down in both haploid cells'},
    spindleState: { tr: 'Yeni sentrozom çiftleri yeni eksenle kutuplara gider', en: 'New spindle apparatus forms perpendicular to Meiosis I axis'},
    chromosomeBehavior: {
      tr: 'Krossing-over geçirmiş rekombinant X kromozomları yeniden yoğunlaşır; DNA miktarı artmaz.',
      en: 'Recombinant sister-chromatid pairs recondense cleanly without intervening DNA replication.',
    },
    scientificNote: {
      tr: 'Mayoz II mekanik olarak haploit bir hücrede gerçekleşen mitoza benzer.',
      en: 'Mechanistically, Meiosis II parallels equational mitosis in haploid cells.',
    },
  },
  {
    id: 'mei2-metaphase2',
    mode: 'meiosis2',
    order: 2,
    name: { tr: '7. Metafaz II', en: '7. Metaphase II'},
    ploidy: '2 × (n = 2)',
    chromatidsPerCell: '4 / hücre',
    dnaAmount: '2C / hücre',
    nuclearEnvelope: { tr: 'Yok', en: 'Absent'},
    spindleState: { tr: 'Kardeş kinetokorlar zıt kutuplara bağlanır', en: 'Bipolar attachment to sister kinetochores in both cells'},
    chromosomeBehavior: {
      tr: 'İki haploit hücrenin her birinde n=2 kromozom tek sıra halinde ekvator düzlemine dizilir.',
      en: 'Haploid set of n=2 chromosomes lines up single-file along each cell’s metaphase plate.',
    },
    scientificNote: {
      tr: 'Kardeş kromatitler krossing-over nedeniyle artık genetik olarak özdeş değildir; bu da ek çeşitlilik yaratır.',
      en: 'Because crossing-over modified one chromatid of each pair, Metaphase II orientation adds further variation.',
    },
  },
  {
    id: 'mei2-anaphase2',
    mode: 'meiosis2',
    order: 3,
    name: { tr: '8. Anafaz II (Kardeş Kromatitlerin Ayrılması)', en: '8. Anaphase II (Sister Chromatid Separation)'},
    ploidy: 'n → 2 × n (her hücrede ayrışan kromatitler)',
    chromatidsPerCell: '2 + 2 / hücre',
    dnaAmount: '2C → C + C',
    nuclearEnvelope: { tr: 'Yok', en: 'Absent'},
    spindleState: { tr: 'Sentromer kohezini kesilir, kromatitler zıt kutuplara çekilir', en: 'Centromeric cohesin is cleaved; sister chromatids migrate to opposite poles'},
    chromosomeBehavior: {
      tr: 'Sentromerler bölünür ve rekombinant kardeş kromatitler bağımsız tek iplikli haploit kromozomlar olarak ayrılır.',
      en: 'Sister chromatids separate poleward as single-chromatid haploid chromosomes.',
    },
    scientificNote: {
      tr: 'Mayoz I’den farklı olarak burada kromozom sayısı değişmez (n → n); DNA miktarı ise 2C’den C’ye iner.',
      en: 'Chromosome number stays n while DNA content halves from 2C to 1C.',
    },
  },
  {
    id: 'mei2-telophase2',
    mode: 'meiosis2',
    order: 4,
    name: { tr: '9. Telofaz II & Sitokinez (4 Genetik Farklı Gamet)', en: '9. Telophase II & Cytokinesis (4 Haploid Cells)'},
    ploidy: '4 × (n = 2) [Haploit]',
    chromatidsPerCell: '2 / gamet',
    dnaAmount: '1C (4 genetik açıdan farklı gamet)',
    nuclearEnvelope: { tr: '4 yeni haploit çekirdekte zar yeniden oluşur', en: 'Four nuclear envelopes reform around haploid sets'},
    spindleState: { tr: 'İğ iplikleri tamamen kaybolur, 4 hücre ayrılır', en: 'Cytokinesis yields four genetically distinct haploid gametes (sperm/ova or spores)'},
    chromosomeBehavior: {
      tr: 'Sonuçta başlangıçtaki 2n=4 hücreden her biri n=2 kromozomlu ve krossing-over + bağımsız dağılım nedeniyle genetik olarak birbirinden farklı 4 haploit hücre oluşur.',
      en: 'Produces 4 genetically unique haploid (n=2) cells ready for fertilization or spore dispersal.',
    },
    scientificNote: {
      tr: 'Döllenmede iki n=23 gamet birleştiğinde türün 2n=46 kromozom sayısı sabit tutulur.',
      en: 'Restores species ploidy (n + n → 2n) upon fertilization across generations.',
    },
  },
];

export interface DivisionComparisonRow {
  criterion: LocalizedString;
  mitosis: LocalizedString;
  meiosis: LocalizedString;
}

export const DIVISION_COMPARISON_MATRIX: DivisionComparisonRow[] = [
  {
    criterion: { tr: 'Bölünme Sayısı', en: 'Divisions'},
    mitosis: { tr: '1 çekirdek + 1 sitokinez', en: '1 nuclear + 1 cytoplasmic division'},
    meiosis: { tr: '2 ardışık bölünme (Mayoz I + II)', en: '2 consecutive divisions (Meiosis I + II)'},
  },
  {
    criterion: { tr: 'Oluşan Hücre Sayısı & Ploidi', en: 'Daughter Cells & Ploidy'},
    mitosis: { tr: '2 diploit (2n → 2n) hücre', en: '2 diploid (2n → 2n) cells'},
    meiosis: { tr: '4 haploit (2n → n) gamet/spor', en: '4 haploid (2n → n) gametes/spores'},
  },
  {
    criterion: { tr: 'Sinapsis, Tetrat & Krossing-Over', en: 'Synapsis & Crossing-Over'},
    mitosis: { tr: 'Yok (homologlar eşleşmez)', en: 'Absent (homologs remain independent)'},
    meiosis: { tr: 'Profaz I’de gerçekleşir → rekombinasyon', en: 'Occurs in Prophase I → genetic recombination'},
  },
  {
    criterion: { tr: 'Anafazda Ayrılan Yapılar', en: 'Anaphase Separation'},
    mitosis: { tr: 'Anafazda kardeş kromatitler ayrılır', en: 'Sister chromatids separate'},
    meiosis: { tr: 'Anafaz I’de homologlar; Anafaz II’de kardeş kromatitler', en: 'Meiosis I: Homologs · Meiosis II: Sister chromatids'},
  },
  {
    criterion: { tr: 'Genetik Sonuç & Biyolojik Görev', en: 'Genetic Outcome & Role'},
    mitosis: { tr: 'Genetik olarak özdeş klonlar; büyüme ve doku onarımı', en: 'Genetically identical clones; growth, repair, asexual reproduction'},
    meiosis: { tr: 'Genetik çeşitlilik; eşeyli üreme için gamet oluşumu', en: 'Genetically unique gametes; sexual reproduction & variation'},
  },
  {
    criterion: { tr: 'DNA Replikasyonu', en: 'DNA Replication' },
    mitosis: { tr: 'S evresinde bir kez → iki özdeş hücre', en: 'Once during S phase → two identical cells' },
    meiosis: { tr: 'S evresinde bir kez, ardından iki bölünme → dört farklı hücre', en: 'Once during S phase, then two divisions → four unique cells' },
  },
];
