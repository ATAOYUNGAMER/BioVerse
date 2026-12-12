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
    name: { tr: 'Hücre Zarı (Plazmalemma)', en: 'Plasma Membrane', fa: 'غشای پلاسمایی', ar: 'الغشاء البلازمي' },
    latinName: 'Membrana cellularis',
    structure: {
      tr: 'Amfipatik fosfolipit çift katmanı, kolesterol (hayvanlarda) ve içine gömülü integral/periferal proteinlerden oluşan akışkan mozaik zar.',
      en: 'Fluid-mosaic amphipathic phospholipid bilayer stabilized by sterols and embedded transmembrane channels, pumps, and glycoproteins.',
      fa: 'دولایه فسفولیپیدی سیال همراه با پروتئین‌های کانالی، پمپ‌ها و گلیکوپروتئین‌ها.',
      ar: 'طبقة ثنائية الفسفوليبيد المائعة مع قنوات بروتينية ومضخات ومستقبلات.',
    },
    function: {
      tr: 'Seçici geçirgen madde alışverişi, sinyal iletimi, ozmotik denge ve hücreler arası tanıma sağlar.',
      en: 'Regulates selective ion/metabolite transport, signal transduction, and cell–cell recognition.',
      fa: 'تنظیم انتقال انتخابی مواد، پیام‌رسانی سلولی و تعادل اسمزی.',
      ar: 'تنظيم النقل الانتقائي ونقل الإشارات والتعرف الخلوي.',
    },
    presentIn: {
      tr: 'Tüm canlı hücrelerde evrensel olarak bulunur (Arkelerde ester yerine eter bağlı lipitler içerir).',
      en: 'Universal across all living cells (Archaea uniquely use ether-linked isoprenoid lipids).',
      fa: 'در تمام سلول‌های زنده وجود دارد (آرکئاها دارای پیوند اتری هستند).',
      ar: 'موجود في جميع الخلايا الحية (العتائق تمتلك روابط إيثرية فريدة).',
    },
    microscopy: {
      tr: '7.5–10 nm kalınlığında; TEM elektron mikroskobunda üç katmanlı (trilaminar) birim zar olarak görülür.',
      en: '7.5–10 nm thick; resolves as a trilaminar railroad-track boundary under Transmission Electron Microscopy (TEM).',
      fa: 'ضخامت ۷.۵ تا ۱۰ نانومتر؛ در میکروسکوپ الکترونی عبوری سه‌لایه دیده می‌شود.',
      ar: 'سمك 7.5–10 نانومتر؛ يظهر ثلاثي الطبقات بالمجهر الإلكتروني النافذ.',
    },
    relationships: {
      tr: 'Ekzositoz kesecikleriyle Golgi aygıtına ve mekanik destek için hücre iskeletine doğrudan bağlıdır.',
      en: 'Fuses continuously with Golgi secretory vesicles and anchors to the cortical actin cytoskeleton.',
      fa: 'با وزیکول‌های گلژی و اسکلت اکتینی قشری در ارتباط پیوسته است.',
      ar: 'يرتبط بحويصلات غولجي وبالهيكل الخلوي للأكتين.',
    },
  },
  'ether-membrane': {
    id: 'ether-membrane',
    layer: 'membrane-wall',
    colorHex: '#a855f7',
    colorInt: 0xa855f7,
    name: { tr: 'Arkeal Eter Lipit Zarı & S-Tabakası', en: 'Archaeal Ether-Lipid Membrane & S-Layer', fa: 'غشای اتری و لایه S آرکئا', ar: 'غشاء الدهون الإيثرية وطبقة S للعتائق' },
    latinName: 'Stratum S & Lipida aetherea',
    structure: {
      tr: 'Gliserole eter bağlarıyla tutunan dallı izoprenoit (fitanil/bifitanil) zincirleri; termofillerde tek katmanlı tetraeter zar ve dışta kristal glikoprotein S-tabakası.',
      en: 'Branched isoprenoid chains bound to glycerol-1-phosphate via ether bonds (often forming thermally fused tetraether monolayers) coated by a crystalline S-layer.',
      fa: 'زنجیره‌های ایزوپرنوئیدی با پیوند اتری (اغلب تک‌لایه تترااتری مقاوم به حرارت) و پوشش بلوری لایه S.',
      ar: 'سلاسل أيزوبرينويد متفرعة بروابط إيثرية شديدة الثبات مغطاة بطبقة S البلورية.',
    },
    function: {
      tr: 'Kaynayan hidrotermal sularda, aşırı tuzlu göllerde ve pH 1 asitlerde zarın erimesini veya parçalanmasını önler.',
      en: 'Resists hydrolysis and thermal melting under boiling hydrothermal, hypersaline, or hyper-acidic extremes.',
      fa: 'جلوگیری از ذوب و هیدرولیز غشا در دما، شوری و اسیدیته شدید.',
      ar: 'يمنع تمزق الغشاء في الينابيع المغلية والبحيرات عالية الملوحة والحموضة.',
    },
    presentIn: {
      tr: 'Yalnızca Arkeler (Archaea) üst âlemine özgüdür; bakteriyel peptidoglikan taşımaz.',
      en: 'Exclusive to Domain Archaea; lacks bacterial D-amino acid peptidoglycan.',
      fa: 'منحصر به حوزه آرکئا؛ فاقد پپتیدوگلیکان باکتریایی است.',
      ar: 'حصري لنطاق العتائق؛ يفتقر إلى الببتيدوغليكان البكتيري.',
    },
    microscopy: {
      tr: '4–8 nm eter lipit zarı üzerinde altıgen/kare simetrili 10–25 nm kalınlıkta S-tabakası kafesi.',
      en: '4–8 nm ether lipid core beneath a 10–25 nm hexagonal/tetragonal paracrystalline S-layer lattice.',
      fa: 'غشای ۴ تا ۸ نانومتری زیر شبکه بلوری ۱۰ تا ۲۵ نانومتری لایه S.',
      ar: 'غشاء 4–8 نانومتر أسفل شبكة بلورية سداسية بسمك 10–25 نانومتر.',
    },
    relationships: {
      tr: 'Bakteriorodopsin gibi proton pompalarına ev sahipliği yaparak arkeal ATP sentazı besler.',
      en: 'Hosts membrane bioenergetic pumps such as bacteriorhodopsin that power archaeal ATP synthases.',
      fa: 'میزبان پمپ‌های پروتونی مانند باکتریورودوپسین برای تغذیه ATP سنتاز.',
      ar: 'يستضيف مضخات البروتون مثل البكتيريورودوبسين لتشغيل ATP سينثاز.',
    },
  },
  'peptidoglycan-wall': {
    id: 'peptidoglycan-wall',
    layer: 'membrane-wall',
    colorHex: '#14b8a6',
    colorInt: 0x14b8a6,
    name: { tr: 'Peptidoglikan Hücre Duvarı', en: 'Peptidoglycan Cell Wall (Murein)', fa: 'دیواره سلولی پپتیدوگلیکان', ar: 'جدار الخلية الببتيدوغليكاني' },
    latinName: 'Mureinum (Peptidoglycanum)',
    structure: {
      tr: 'N-asetilglukozamin (NAG) ve N-asetilmuramik asit (NAM) zincirlerinin kısa D-amino asit peptit köprüleriyle çapraz bağlandığı ağ yapı.',
      en: 'Cross-linked polysaccharide mesh of alternating NAG and NAM sugars bridged by short D-amino-acid tetrapeptides.',
      fa: 'شبکه متقاطع قندهای NAG و NAM متصل‌شده با پل‌های پپتیدی حاوی D-آمینواسید.',
      ar: 'شبكة متصالبة من سكريات NAG وNAM مرتبطة بجسور ببتيدية قصيرة.',
    },
    function: {
      tr: 'Yüksek iç ozmotik turgor basıncına karşı bakterinin patlamasını (ozmotik lizis) önler ve hücre biçimini (kok/basil/spiril) korur.',
      en: 'Withstands high internal osmotic turgor pressure against lysis and maintains coccus/bacillus/spirillum morphology.',
      fa: 'مقاومت در برابر فشار تورگر اسمزی و حفظ شکل باکتری.',
      ar: 'يقاوم الضغط الاسموزي الداخلي ويحافظ على شكل البكتيريا.',
    },
    presentIn: {
      tr: 'Bakteriler (Bacteria) üst âlemi; Gram-pozitiflerde kalın, Gram-negatiflerde ince + dış zarlıdır.',
      en: 'Domain Bacteria (thick multilayered in Gram-positive; thin periplasmic layer + outer LPS membrane in Gram-negative).',
      fa: 'حوزه باکتری‌ها (ضخیم در گرم‌مثبت‌ها، نازک در گرم‌منفی‌ها).',
      ar: 'نطاق البكتيريا (سميك في موجبة الغرام ورقيق في سالبة الغرام).',
    },
    microscopy: {
      tr: 'Gram-pozitiflerde 20–80 nm; Gram-negatiflerde 2–7 nm kalınlıktadır; penisilin çapraz bağlanmasını hedefler.',
      en: '20–80 nm thick in Gram-positive vs. 2–7 nm in Gram-negative; primary target of beta-lactam antibiotics.',
      fa: 'ضخامت ۲۰ تا ۸۰ نانومتر در گرم‌مثبت و ۲ تا ۷ نانومتر در گرم‌منفی.',
      ar: 'سمك 20–80 نانومتر في موجبة الغرام و2–7 نانومتر في سالبة الغرام.',
    },
    relationships: {
      tr: 'Dışta kapsül tabakasına, içte periplazmik aralık üzerinden plazma zarına tutunur.',
      en: 'Anchored internally to plasma-membrane lipoproteins and externally beneath an optional polysaccharide capsule.',
      fa: 'از درون به غشای پلاسمایی و از بیرون در برخی گونه‌ها به کپسول متصل است.',
      ar: 'يرتبط داخلياً بالغشاء البلازمي وخارجياً بالكبسولة عند وجودها.',
    },
  },
  'cellulose-wall': {
    id: 'cellulose-wall',
    layer: 'membrane-wall',
    colorHex: '#15803d',
    colorInt: 0x15803d,
    name: { tr: 'Selüloz Hücre Duvarı ve Plazmodesmalar', en: 'Cellulose Cell Wall & Plasmodesmata', fa: 'دیواره سلولزی و پلاسمودسماتا', ar: 'الجدار السليلوزي والروابط البلازمية' },
    latinName: 'Paries cellularis (Cellulosum)',
    structure: {
      tr: 'Hemiselüloz ve pektin matriksine gömülü β-1,4-glukan selüloz mikrofibrilleri; komşu hücrelere uzanan plazmodesma sitoplazmik kanalları içerir.',
      en: 'Crystalline β-1,4-glucan cellulose microfibrils embedded in pectin and hemicellulose, perforated by plasmodesmata channels.',
      fa: 'میکروفیبریل‌های سلولزی در ماتریکس پکتین و همی‌سلولز همراه با کانال‌های پلاسمودسماتا.',
      ar: 'ألياف سليلوزية دقيقة مطمورة في البكتين تتخللها قنوات الروابط البلازمية.',
    },
    function: {
      tr: 'Mekanik dayanıklılık ve dik büyüme sağlar; turgor basıncını dengeleyerek su girişinde patlamayı engeller.',
      en: 'Provides structural rigidity, balances central-vacuole turgor pressure, and connects tissues symplastically.',
      fa: 'استحکام مکانیکی، تعادل فشار تورگر و تبادل میان‌سلولی از طریق پلاسمودسماتا.',
      ar: 'يوفر الصلابة الهيكلية ويوازن ضغط الامتلاء ويربط الخلايا المجاورة.',
    },
    presentIn: {
      tr: 'Bitkiler (Plantae) ve pek çok yeşil/esmer alg türü (Mantarlarda selüloz yerine kitin bulunur).',
      en: 'Plants and most photosynthetic algae (Fungi use chitin rather than cellulose).',
      fa: 'گیاهان و بسیاری از جلبک‌ها (قارچ‌ها به‌جای سلولز کیتین دارند).',
      ar: 'النباتات ومعظم الطحالب (بينما تمتلك الفطريات الكيتين).',
    },
    microscopy: {
      tr: '0.1–10 µm kalınlıkta; ışık mikroskobunda bile belirgin çokgen hücre sınırları oluşturur.',
      en: '0.1–10 µm thick; produces crisp polygonal cell boundaries visible even under bright-field light microscopy.',
      fa: 'ضخامت ۰.۱ تا ۱۰ میکرومتر؛ مرزهای چندضلعی واضح در میکروسکوپ نوری.',
      ar: 'سمك 0.1–10 ميكرومتر؛ يظهر حدوداً مضلعة واضحة بالمجهر الضوئي.',
    },
    relationships: {
      tr: 'Plazmodesmalar komşu hücrelerin endoplazmik retikulumlarını desmotübül köprüsüyle birleştirir.',
      en: 'Plasmodesmata house continuous ER desmotubules linking neighboring plant cells into a symplastic network.',
      fa: 'پلاسمودسماتا شبکه آندوپلاسمی سلول‌های همسایه را به هم متصل می‌کنند.',
      ar: 'تربط الروابط البلازمية الشبكة الإندوبلازمية للخلايا النباتية المتجاورة.',
    },
  },
  'chitin-wall': {
    id: 'chitin-wall',
    layer: 'membrane-wall',
    colorHex: '#d97706',
    colorInt: 0xd97706,
    name: { tr: 'Kitin & β-Glukan Hücre Duvarı', en: 'Chitin & β-Glucan Cell Wall', fa: 'دیواره کیتینی و بتا-گلوکان', ar: 'جدار الكيتين وبيتا-غلوكان' },
    latinName: 'Paries chitinosus',
    structure: {
      tr: 'İçte N-asetilglukozamin polimeri kitin mikrofibrilleri, ortada β-1,3/1,6-glukan ağı ve dışta mannan/glikoprotein tabakasından oluşur.',
      en: 'Inner fibrillar chitin layer cross-linked to β-1,3/β-1,6-glucans and an outer mannoprotein coat.',
      fa: 'لایه درونی فیبریلی کیتین متصل به بتا-گلوکان‌ها و لایه بیرونی مانوپروتئینی.',
      ar: 'طبقة داخلية من ألياف الكيتين مترابطة مع بيتا غلوكان وغلاف خارجي مانوبروتيني.',
    },
    function: {
      tr: 'Hif uçlarının toprakta ilerlemesine mekanik güç verir ve ozmotik basınca dayanım sağlar.',
      en: 'Supports invasive hyphal turgor growth and protects fungal cells from osmotic and enzymatic stress.',
      fa: 'تحمل فشار رشد ریسه‌ها در بستر و محافظت در برابر تنش‌های محیطی.',
      ar: 'يدعم نمو الخيوط الفطرية ويحمي من الإجهاد الأسموزي.',
    },
    presentIn: {
      tr: 'Mantarlar (Fungi) âlemi (mayalar ve küf/şapkalı mantar hifleri).',
      en: 'Kingdom Fungi (yeasts, molds, and filamentous mushroom hyphae).',
      fa: 'فرمانرو قارچ‌ها.',
      ar: 'مملكة الفطريات.',
    },
    microscopy: {
      tr: '100–300 nm kalınlığında çok katmanlı duvar; Kalkoflor beyazı (Calcofluor white) ile floresan verir.',
      en: '100–300 nm multilayered wall; stains brightly with Calcofluor white fluorescence.',
      fa: 'دیواره چندلایه ۱۰۰ تا ۳۰۰ نانومتری.',
      ar: 'جدار متعدد الطبقات بسمك 100–300 نانومتر.',
    },
    relationships: {
      tr: 'Golgi ve kitin sentaz kesecikleri (kitozomlar) tarafından hif ucuna taşınır.',
      en: 'Synthesized at plasma-membrane complexes fed by Golgi chitosome vesicles.',
      fa: 'توسط کمپلکس‌های کیتین‌سنتاز تغذیه‌شده از وزیکول‌های گلژی ساخته می‌شود.',
      ar: 'يُصنّع في الغشاء بمساعدة حويصلات غولجي.',
    },
  },
  capsule: {
    id: 'capsule',
    layer: 'membrane-wall',
    colorHex: '#38bdf8',
    colorInt: 0x38bdf8,
    name: { tr: 'Polisakkarit Kapsül (Glikokaliks)', en: 'Polysaccharide Capsule', fa: 'کپسول پلی‌ساکاریدی', ar: 'الكبسولة عديدة السكاريد' },
    latinName: 'Capsula bacterialis',
    structure: {
      tr: 'Hücre duvarının dışını saran sıkı örgülü hidrate polisakkarit veya polipeptit jel katmanı.',
      en: 'Tightly bound hydrated polysaccharide (or poly-D-glutamate) gel layer exterior to the cell wall.',
      fa: 'لایه ژله‌ای هیدراته پلی‌ساکاریدی در بیرون دیواره سلولی.',
      ar: 'طبقة هلامية رطبة من عديدات السكاريد تحيط بجدار الخلية.',
    },
    function: {
      tr: 'Fagositik bağışıklık hücrelerinden kaçışı sağlar, kurumaya karşı korur ve yüzeylere yapışmayı kolaylaştırır.',
      en: 'Evades host phagocytosis, prevents desiccation, and promotes surface attachment.',
      fa: 'فرار از فاگوسیتوز ایمنی، جلوگیری از خشکی و کمک به چسبندگی.',
      ar: 'تحمي من البلعمة المناعية وتمنع الجفاف وتسهل الالتصاق.',
    },
    presentIn: {
      tr: 'Kapsüllü patojen veya çevresel bakteriler (ör. Streptococcus pneumoniae, Klebsiella).',
      en: 'Encapsulated Gram-positive and Gram-negative bacteria.',
      fa: 'باکتری‌های کپسول‌دار.',
      ar: 'البكتيريا ذات الكبسولة.',
    },
    microscopy: {
      tr: 'Çini mürekkebi (India ink) negatif boyamada parlak hale olarak görünür.',
      en: 'Revealed as a bright unstained halo in India ink negative staining.',
      fa: 'در رنگ‌آمیزی منفی جوهر هندی به‌صورت هاله روشن دیده می‌شود.',
      ar: 'تظهر كهالة شفافة في صبغة الحبر الهندي السالبة.',
    },
    relationships: {
      tr: 'Pili ile birlikte biyofilm matriksi oluşumunu başlatır.',
      en: 'Cooperates with fimbriae/pili to initiate protective microbial biofilms.',
      fa: 'همراه با پیلی‌ها در تشکیل بیوفیلم همکاری می‌کند.',
      ar: 'تتعاون مع الأهداب في تكوين الأغشية الحيوية.',
    },
  },
  nucleus: {
    id: 'nucleus',
    layer: 'genetic',
    colorHex: '#6366f1',
    colorInt: 0x6366f1,
    name: { tr: 'Çekirdek (Nükleus), Porlar & Çekirdekçik', en: 'Nucleus, Nuclear Pores & Nucleolus', fa: 'هسته، منافذ هسته و هستک', ar: 'النواة والمسام النووية والنوية' },
    latinName: 'Nucleus & Nucleolus',
    structure: {
      tr: 'Perinükleer boşluklu çift zar, sekizgen nükleer por kompleksleri, nükleer lamina, histonlara sarılı ökaryotik kromatin ve zar-dışı yoğun RNA sentez merkezi çekirdekçikten oluşur.',
      en: 'Double nuclear envelope perforated by octagonal Nuclear Pore Complexes, lamin scaffold, histone-packed chromatin fibers, and the membraneless rRNA-transcribing Nucleolus.',
      fa: 'پوشش دولایه هسته دارای منافذ هشت‌ضلعی، کروماتین پیوسته با هیستون و هستک محل رونویسی rRNA.',
      ar: 'غلاف نووي مزدوج مثقب بالمسام النووية يحوي الكروماتين والنوية.',
    },
    function: {
      tr: 'Lineer kromozomları korur, DNA replikasyonunu, mRNA transkripsiyonunu ve çekirdekçikte ribozom alt birim montajını yönetir.',
      en: 'Safeguards linear chromosomes, orchestrates DNA replication, pre-mRNA transcription/splicing, and ribosomal subunit biogenesis.',
      fa: 'حفاظت از کروموزوم‌های خطی، همانندسازی DNA، رونویسی mRNA و ساخت ریبوزوم.',
      ar: 'يحفظ الكروموسومات الخطية ويدير التضاعف والنسخ وبناء الريبوسومات.',
    },
    presentIn: {
      tr: 'Yalnızca Ökaryotlarda (Hayvan, Bitki, Mantar, Protist; olgun memeli alyuvarlarında sonradan atılır). Prokaryotlarda KESİNLİKLE bulunmaz.',
      en: 'All Eukaryotes (except mature mammalian erythrocytes which enucleate). STRICTLY absent in Bacteria and Archaea.',
      fa: 'فقط در یوکاریوت‌ها (در باکتری‌ها و آرکئاها مطلقاً وجود ندارد).',
      ar: 'حقيقيات النوى فقط (يغيب تماماً في البكتيريا والعتائق).',
    },
    microscopy: {
      tr: '5–10 µm çapında, ökaryotik hücrenin en büyük organelidir; DAPI ile parlak mavi floresan verir.',
      en: '5–10 µm diameter; largest membrane-bound compartment in eukaryotes, staining intensely with DAPI/Hoechst.',
      fa: 'قطر ۵ تا ۱۰ میکرومتر؛ بزرگ‌ترین اندامک غشادار یوکاریوتی.',
      ar: 'قطر 5–10 ميكرومتر؛ أكبر عضية محاطة بغشاء في حقيقيات النوى.',
    },
    relationships: {
      tr: 'Dış çekirdek zarı Granüllü Endoplazmik Retikulum (RER) lümeni ile kesintisiz devam eder.',
      en: 'Outer nuclear membrane is physically continuous with the Rough Endoplasmic Reticulum lumen.',
      fa: 'غشای بیرونی هسته در امتداد پیوسته با شبکه آندوپلاسمی زبر است.',
      ar: 'يتصل الغشاء النووي الخارجي مباشرة بالشبكة الإندوبلازمية الخشنة.',
    },
  },
  nucleoid: {
    id: 'nucleoid',
    layer: 'genetic',
    colorHex: '#f59e0b',
    colorInt: 0xf59e0b,
    name: { tr: 'Nükleoit Bölgesi (Halkasal DNA)', en: 'Nucleoid Region (Circular DNA)', fa: 'منطقه نوکلئوئید (DNA حلقوی)', ar: 'منطقة النوكليويد (DNA حلقي)' },
    latinName: 'Nucleoidum',
    structure: {
      tr: 'Çekirdek zarı OLMAKSIZIN sitoplazmada süper-sarmal halkalar halinde yoğunlaşmış çift iplikli halkasal kromozom (Bakterilerde HU proteinleri; Arkelerde histon homologları ile sarılır).',
      en: 'Unenclosed supercoiled circular chromosome compacted inside the cytosol without a nuclear envelope (histone-like HU proteins in Bacteria; true archaeal histones in many Archaea).',
      fa: 'کروموزوم حلقوی ابرمارپیچ بدون غشای هسته در سیتوپلاسم پروکاریوت‌ها.',
      ar: 'كروموسوم حلقي فائق الالتفاف في السيتوبلازم دون غلاف نووي.',
    },
    function: {
      tr: 'Genetik bilgiyi depolar; zar bariyeri olmadığı için transkripsiyon ve translasyon eşzamanlı (coupled) yürür.',
      en: 'Encodes housekeeping genome and permits coupled transcription–translation directly on nascent mRNA.',
      fa: 'ذخیره اطلاعات ژنتیکی؛ رونویسی و ترجمه هم‌زمان انجام می‌شود.',
      ar: 'يخزن الجينوم ويسمح باقتران النسخ والترجمة في آن واحد.',
    },
    presentIn: {
      tr: 'Yalnızca Prokaryotlar: Bakteriler ve Arkeler.',
      en: 'Exclusively Prokaryotes (Bacteria and Archaea).',
      fa: 'فقط پروکاریوت‌ها (باکتری‌ها و آرکئاها).',
      ar: 'بدائيات النوى حصراً (البكتيريا والعتائق).',
    },
    microscopy: {
      tr: 'TEM kesitlerinde sitoplazma merkezinde daha açık elektron yoğunluklu fibriler alan olarak izlenir.',
      en: 'Electron-lucent fibrillar territory occupying 15–25% of prokaryotic cell volume.',
      fa: 'ناحیه فیبریلی روشن‌تر در مرکز سیتوپلاسم زیر میکروسکوپ الکترونی.',
      ar: 'منطقة ليفية فاتحة نسبياً في مركز سيتوبلازم بدائيات النوى.',
    },
    relationships: {
      tr: 'Sentezlenen mRNA doğrudan 70S ribozomlara bağlanır; ayrıca ek halkasal plazmitlerle gen paylaşır.',
      en: 'Nascent mRNA transcripts are immediately engaged by 70S ribosomes; supplemented by mobile plasmids.',
      fa: 'mRNA تازه‌ساخت بلافاصله به ریبوزوم‌های 70S متصل می‌شود.',
      ar: 'يرتبط mRNA الناشئ فوراً بالريبوسومات 70S.',
    },
  },
  plasmids: {
    id: 'plasmids',
    layer: 'genetic',
    colorHex: '#fbbf24',
    colorInt: 0xfbbf24,
    name: { tr: 'Plazmitler (Ekstrakromozomal DNA)', en: 'Plasmids', fa: 'پلاسمیدها', ar: 'البلازميدات' },
    latinName: 'Plasmida',
    structure: {
      tr: 'Ana kromozomdan bağımsız olarak eşlenebilen küçük, halkasal çift iplikli DNA moleküleri.',
      en: 'Small autonomous circular double-stranded DNA rings carrying specialized accessory genes.',
      fa: 'مولکول‌های کوچک DNA حلقوی مستقل از کروموزوم اصلی.',
      ar: 'جزيئات DNA حلقية صغيرة تتضاعف باستقلال عن الكروموسوم الرئيسي.',
    },
    function: {
      tr: 'Antibiyotik direnci, toksin sentezi veya ekstrem ortama adaptasyon genleri taşır; konjugasyonla yatay gen aktarımı sağlar.',
      en: 'Confer antibiotic resistance, metabolic traits, or virulence factors via horizontal gene transfer.',
      fa: 'انتقال ژن‌های مقاومت آنتی‌بیوتیکی و سازگاری از طریق هم‌یوغی.',
      ar: 'تنقل جينات مقاومة المضادات الحيوية عبر الاقتران البكتيري.',
    },
    presentIn: {
      tr: 'Başlıca Bakteriler ve Arkeler (nadiren maya gibi bazı ökaryotlarda).',
      en: 'Common across Bacteria and Archaea (rarely in yeasts).',
      fa: 'عمدتاً در باکتری‌ها و آرکئاها.',
      ar: 'شائعة في البكتيريا والعتائق.',
    },
    microscopy: {
      tr: '2–200 kilobaz çifti boyutunda; jel elektroforezi ve atomik kuvvet mikroskobuyla görüntülenir.',
      en: '2–200 kbp circular rings visualized via gel electrophoresis and AFM.',
      fa: 'اندازه ۲ تا ۲۰۰ کیلوباز.',
      ar: 'بحجم 2–200 كيلو قاعدة.',
    },
    relationships: {
      tr: 'Seks pilusları aracılığıyla komşu bakterilere aktarılabilir.',
      en: 'Transferred horizontally across conjugative pili bridges.',
      fa: 'از طریق پیلی جنسی بین سلول‌ها منتقل می‌شوند.',
      ar: 'تنتقل عبر أهداب الاقتران بين الخلايا.',
    },
  },
  mitochondria: {
    id: 'mitochondria',
    layer: 'bioenergetics',
    colorHex: '#ea580c',
    colorInt: 0xea580c,
    name: { tr: 'Mitokondri (Dış/İç Zar & Kristalar)', en: 'Mitochondrion (Cristae & Matrix)', fa: 'میتوکندری (کریستا و ماتریکس)', ar: 'الميتوكوندريا (الأعراف والحشوة)' },
    latinName: 'Mitochondrion',
    structure: {
      tr: 'Porin içeren pürüzsüz dış zar, yüzey alanını artıran kıvrımlı kristalara sahip iç zar, zarlar arası boşluk ve içinde halkasal mtDNA + 70S ribozomlar barındıran matriks.',
      en: 'Smooth porin-rich outer membrane, deeply folded cristae inner membrane housing ETC/ATP synthase, intermembrane H⁺ space, and mtDNA + 70S ribosomes in the matrix.',
      fa: 'غشای بیرونی صاف، غشای درونی چین‌خورده (کریستا) و ماتریکس دارای mtDNA و ریبوزوم‌های 70S.',
      ar: 'غشاء خارجي أملس وغشاء داخلي مطوي لأعراف وحشوة تحتوي mtDNA وريبوسومات 70S.',
    },
    function: {
      tr: 'Krebs döngüsü ve oksidatif fosforilasyon ile hücrenin başlıca ATP üretim merkezidir; ayrıca apoptoz ve Ca²⁺ tamponlamasında rol oynar.',
      en: 'Generates >90% of eukaryotic ATP via Krebs cycle and chemiosmosis; regulates intrinsic apoptosis via cytochrome c.',
      fa: 'تولید بخش عمده ATP یوکاریوتی از طریق چرخه کربس و فسفوریلاسیون اکسیداتیو.',
      ar: 'توليد معظم طاقة ATP الخلوية وتنظيم الموت الخلوي المبرمج.',
    },
    presentIn: {
      tr: 'Neredeyse tüm Ökaryotlar (insan alyuvarı hariç); kas ve nöron hücrelerinde binlerce bulunur. Prokaryotlarda YOKTUR.',
      en: 'Nearly all Eukaryotes (up to thousands in cardiomyocytes and neurons). Absent in Prokaryotes and mature RBCs.',
      fa: 'تقریباً همه یوکاریوت‌ها (در پروکاریوت‌ها وجود ندارد).',
      ar: 'معظم حقيقيات النوى (غائبة في بدائيات النوى وكريات الدم الحمراء الناضجة).',
    },
    microscopy: {
      tr: '0.5–1 µm eninde, 1–3 µm boyunda; endosimbiyotik α-proteobakteri kökenini yansıtır.',
      en: '0.5–1 × 1–3 µm dynamic organelle derived from ancestral α-proteobacterial endosymbiosis.',
      fa: 'ابعاد ۰.۵×۲ میکرومتر؛ یادگار هم‌زیستی درون‌سلولی باکتریایی.',
      ar: 'بأبعاد 0.5×2 ميكرومتر؛ نشأت من التعايش الداخلي البكتيري.',
    },
    relationships: {
      tr: 'ER ile MAM temas noktaları üzerinden Ca²⁺ ve lipit alışverişi yapar; bölünerek çoğalır.',
      en: 'Exchanges Ca²⁺ and phospholipids at ER–mitochondria contact sites (MAMs) and divides by fission.',
      fa: 'تبادل کلسیم و لیپید با شبکه آندوپلاسمی از طریق نقاط تماس MAM.',
      ar: 'تتبادل الكالسيوم والدهون مع الشبكة الإندوبلازمية عبر نقاط الاتصال.',
    },
  },
  chloroplast: {
    id: 'chloroplast',
    layer: 'bioenergetics',
    colorHex: '#16a34a',
    colorInt: 0x16a34a,
    name: { tr: 'Kloroplast (Tilakoit Grana & Stroma)', en: 'Chloroplast (Grana & Stroma)', fa: 'کلروپلاست (گرانا و استروما)', ar: 'البلاستيدة الخضراء (الغرانا والسدى)' },
    latinName: 'Chloroplastus',
    structure: {
      tr: 'Çift zarlı kılıf içinde jelimsi stroma, klorofil-a/b taşıyan disk biçimli tilakoitlerin üst üste dizildiği grana kümeleri, stroma lamelleri ve cpDNA.',
      en: 'Double-membrane envelope enclosing stroma rich in RuBisCO, stacked thylakoid grana discs embedded with photosystems I & II, stroma lamellae, and circular cpDNA.',
      fa: 'پوشش دولایه، استرومای غنی از روبیسکو، گراناهای تیلاکوئیدی حاوی کلروفیل و cpDNA.',
      ar: 'غلاف مزدوج يضم السدى وأقراص الثايلاكويد المكدسة في غرانا والكلوروفيل.',
    },
    function: {
      tr: 'Güneş ışığını soğurarak suyun fotoliziyle O₂ üretir; Calvin döngüsünde CO₂’yi organik karbonhidratlara (G3P/glikoz/nişasta) dönüştürür.',
      en: 'Captures solar photons to split water (O₂ release), generate ATP/NADPH on thylakoids, and fix CO₂ into carbohydrates in the stroma.',
      fa: 'جذب نور خورشید، فتولیز آب و تثبیت CO₂ به قند در چرخه کالوین.',
      ar: 'يمتص الضوء لتحليل الماء وإطلاق الأكسجين وتثبيت CO₂ إلى سكريات.',
    },
    presentIn: {
      tr: 'Bitkiler ve fotosentetik algler (ör. Chlamydomonas). Hayvan, mantar ve prokaryotlarda bulunmaz.',
      en: 'Land plants and photosynthetic algae. Absent in animals, fungi, bacteria, and archaea.',
      fa: 'گیاهان و جلبک‌های فتوسنتزکننده.',
      ar: 'النباتات والطحالب الضوئية فقط.',
    },
    microscopy: {
      tr: '4–8 µm çapında mercek biçimli organel; kızılötesi altında yoğun klorofil otofloresansı gösterir.',
      en: '4–8 µm biconvex plastid exhibiting intense red chlorophyll autofluorescence.',
      fa: 'پلاستید عدسی‌شکل ۴ تا ۸ میکرومتری.',
      ar: 'بلاستيدة عدسية بقطر 4–8 ميكرومتر.',
    },
    relationships: {
      tr: 'Fotosentezle ürettiği şekerleri mitokondri solunumuna ve merkezi koful/amiloplast depolamasına gönderir; peroksizomla fotorespirasyonu paylaşır.',
      en: 'Supplies triose phosphates to cytosol/mitochondria and collaborates with peroxisomes during photorespiration.',
      fa: 'تأمین قند برای میتوکندری و همکاری با پراکسی‌زوم در تنفس نوری.',
      ar: 'يزود الميتوكوندريا بالسكريات ويتعاون مع البيروكسيسوم في التنفس الضوئي.',
    },
  },
  'rough-er': {
    id: 'rough-er',
    layer: 'endomembrane',
    colorHex: '#0ea5e9',
    colorInt: 0x0ea5e9,
    name: { tr: 'Granüllü Endoplazmik Retikulum (RER)', en: 'Rough Endoplasmic Reticulum (RER)', fa: 'شبکه آندوپلاسمی زبر', ar: 'الشبكة الإندوبلازمية الخشنة' },
    latinName: 'Reticulum endoplasmaticum granulosum',
    structure: {
      tr: 'Çekirdek dış zarından uzanan, sitozolik yüzeyi 80S ribozomlarla kaplı yassılaşmış sisterna kesecikleri ağı.',
      en: 'Flattened membrane cisternae continuous with the outer nuclear envelope and studded externally with 80S translating ribosomes.',
      fa: 'کیسه‌های پهن غشایی متصل به پوشش هسته و پوشیده از ریبوزوم‌های 80S.',
      ar: 'أكياس غشائية مسطحة متصلة بغلاف النواة ومرصعة بالريبوسومات 80S.',
    },
    function: {
      tr: 'Salgılanacak proteinler, zar reseptörleri ve lizozomal enzimler burada sentezlenir, disülfit bağlarıyla katlanır ve ilk N-glikozilasyonları yapılır.',
      en: 'Co-translational translocation, folding (via chaperones/BiP), disulfide bonding, and initial N-linked glycosylation of secretory & membrane proteins.',
      fa: 'سنتز، تاخوردگی و گلیکوزیلاسیون اولیه پروتئین‌های ترشحی و غشایی.',
      ar: 'تصنيع وطيّ البروتينات الإفرازية والغشائية وإضافة السكريات الأولية.',
    },
    presentIn: {
      tr: 'Tüm çekirdekli ökaryotik hücreler (özellikle pankreas asiner, plazma ve nöron Nissl cisimciklerinde yoğun).',
      en: 'Nucleated eukaryotic cells; highly expanded in secretory cells and neuronal Nissl bodies.',
      fa: 'تمامی سلول‌های یوکاریوتی هسته‌دار.',
      ar: 'الخلايا حقيقية النوى ذات النواة.',
    },
    microscopy: {
      tr: '20–50 nm lümen aralığına sahip paralel zarsal istifler; bazofilik boyanır.',
      en: 'Parallel stacked cisternae (20–50 nm lumen) densely lined by 25–30 nm electron-dense ribosomes.',
      fa: 'کیسه‌های موازی با فاصله ۲۰ تا ۵۰ نانومتر.',
      ar: 'صفيحات متوازية بفجوة 20–50 نانومتر.',
    },
    relationships: {
      tr: 'Doğru katlanan proteinleri COPII taşıma kesecikleriyle Golgi cis yüzüne gönderir.',
      en: 'Exports folded cargo in COPII transport vesicles directly to the cis-Golgi network.',
      fa: 'انتقال پروتئین‌های تاخورده به دستگاه گلژی توسط وزیکول‌های COPII.',
      ar: 'ينقل البروتينات المطوية إلى جهاز غولجي عبر حويصلات COPII.',
    },
  },
  'smooth-er': {
    id: 'smooth-er',
    layer: 'endomembrane',
    colorHex: '#38bdf8',
    colorInt: 0x38bdf8,
    name: { tr: 'Düz Endoplazmik Retikulum (SER)', en: 'Smooth Endoplasmic Reticulum (SER)', fa: 'شبکه آندوپلاسمی صاف', ar: 'الشبكة الإندوبلازمية الملساء' },
    latinName: 'Reticulum endoplasmaticum agranulosum',
    structure: {
      tr: 'Üzerinde ribozom taşımayan, kıvrımlı ve dallanmış zarsal tübül ağı (kas hücrelerinde Sarkoplazmik Retikulum adını alır).',
      en: 'Ribosome-free anastomosing tubular membrane network (specialized as Sarcoplasmic Reticulum in myocytes).',
      fa: 'شبکه لوله‌ای منشعب فاقد ریبوزوم (در عضلات به نام شبکه سارکوپلاسمی).',
      ar: 'شبكة أنبوبية متفرعة خالية من الريبوسومات (تُعرف بالشبكة الساركوبلازمية في العضلات).',
    },
    function: {
      tr: 'Fosfolipit ve steroid hormon sentezi, sitokrom P450 ile ilaç/toksin detoksifikasyonu, glikojen yıkımı ve hızla salınabilen Ca²⁺ depolanması.',
      en: 'Synthesizes phospholipids & steroid hormones, detoxifies xenobiotics via CYP450, and sequesters Ca²⁺ ions.',
      fa: 'سنتز لیپیدها و استروئیدها، سم‌زدایی داروها و ذخیره یون کلسیم.',
      ar: 'تصنيع الدهون والستيرويدات وإزالة السموم وتخزين أيونات الكالسيوم.',
    },
    presentIn: {
      tr: 'Ökaryotik hücreler (karaciğer hepatositleri, steroid üreten bezler ve çizgili kaslarda çok gelişmiştir).',
      en: 'Eukaryotic cells; extraordinarily dense in hepatocytes, steroidogenic cells, and muscle fibers.',
      fa: 'سلول‌های یوکاریوتی، به‌ویژه کبد، غدد استروئیدی و عضلات.',
      ar: 'الخلايا حقيقية النوى ولا سيما خلايا الكبد والعضلات.',
    },
    microscopy: {
      tr: '30–60 nm çaplı kesintisiz tübüler kesitler.',
      en: '30–60 nm interconnected smooth membrane tubules without attached ribosomes.',
      fa: 'لوله‌های صاف ۳۰ تا ۶۰ نانومتری.',
      ar: 'أنابيب ملساء بقطر 30–60 نانومتر.',
    },
    relationships: {
      tr: 'Yeni ürettiği fosfolipitleri mitokondri ve plazma zarına transfer proteinleriyle dağıtır.',
      en: 'Supplies newly synthesized lipids to plasma membrane, Golgi, and mitochondrial contact sites.',
      fa: 'تأمین فسفولیپیدهای غشایی برای میتوکندری و غشای پلاسمایی.',
      ar: 'يزود الميتوكوندريا والغشاء البلازمي بالدهون الفسفورية الجديدة.',
    },
  },
  golgi: {
    id: 'golgi',
    layer: 'endomembrane',
    colorHex: '#eab308',
    colorInt: 0xeab308,
    name: { tr: 'Golgi Aygıtı (Diktiyozom) & Veziküller', en: 'Golgi Apparatus & Vesicles', fa: 'دستگاه گلژی و وزیکول‌ها', ar: 'جهاز غولجي والحويصلات' },
    latinName: 'Complexus Golgianus',
    structure: {
      tr: 'ER’ye bakan alıcı cis yüzü, ara medial keseler ve hücre zarına bakan paketleyici trans yüzünden oluşan 4–8 kıvrımlı sisterna istifi + tomurcuklanan kesecikler.',
      en: 'Polarized stack of 4–8 curved cisternae (cis, medial, trans faces) surrounded by budding COP/clathrin transport vesicles.',
      fa: 'پشته قطبی‌شده ۴ تا ۸ کیسه‌ای با وجوه cis و trans و وزیکول‌های جوانه‌زن.',
      ar: 'كومة قطبية من 4–8 صهاريج منحنية محاطة بحويصلات النقل.',
    },
    function: {
      tr: 'Protein ve lipitleri glikozile ve sülfatlayarak olgunlaştırır, mannoz-6-fosfat gibi etiketlerle lizozoma, salgıya veya hücre zarına adresler.',
      en: 'Modifies oligosaccharides, attaches sorting tags (e.g., M6P for lysosomes), synthesizes plant pectin, and dispatches secretory vesicles.',
      fa: 'اصلاح قندهای پروتئین‌ها، برچسب‌گذاری آدرس‌دهی و بسته‌بندی در وزیکول‌های ترشحی.',
      ar: 'تعديل وفرز وتغليف البروتينات والدهون وتوجيهها لغاياتها.',
    },
    presentIn: {
      tr: 'Ökaryotik hücreler (bitkilerde çoklu dağınık diktiyozomlar halinde bulunur).',
      en: 'Eukaryotic cells (dispersed as multiple dictyosomes in plants and fungi).',
      fa: 'سلول‌های یوکاریوتی.',
      ar: 'الخلايا حقيقية النوى.',
    },
    microscopy: {
      tr: '1–3 µm genişliğinde hilal biçimli zarsal yığınlar.',
      en: '1–3 µm curved ribbon-like cisternae stacks flanked by 50–90 nm vesicles.',
      fa: 'پشته‌های هلالی‌شکل ۱ تا ۳ میکرومتری.',
      ar: 'أكوام هلالية بعرض 1–3 ميكرومتر.',
    },
    relationships: {
      tr: 'ER ile plazma zarı, merkezi koful ve lizozom arasındaki merkezi lojistik dağıtım merkezidir.',
      en: 'Central sorting hub linking Endoplasmic Reticulum to lysosomes, vacuoles, and the plasma membrane.',
      fa: 'مرکز توزیع بین شبکه آندوپلاسمی، لیزوزوم و غشای پلاسمایی.',
      ar: 'محور الفرز الرئيسي بين الشبكة الإندوبلازمية والليزوزومات والغشاء.',
    },
  },
  ribosomes: {
    id: 'ribosomes',
    layer: 'genetic',
    colorHex: '#ec4899',
    colorInt: 0xec4899,
    name: { tr: 'Ribozomlar (80S / 70S)', en: 'Ribosomes (80S / 70S)', fa: 'ریبوزوم‌ها (80S / 70S)', ar: 'الريبوسومات (80S / 70S)' },
    latinName: 'Ribosoma',
    structure: {
      tr: 'Zarsız büyük ve küçük alt birimlerden oluşan rRNA + protein ribonükleoprotein makineleri (Ökaryot sitoplazmada 80S; Bakteri, Arke, Mitokondri ve Kloroplastta 70S).',
      en: 'Membraneless rRNA–protein ribozymes comprising small & large subunits (80S in eukaryotic cytosol; 70S in Bacteria, Archaea, mitochondria, and chloroplasts).',
      fa: 'ماشین‌های بدون غشای rRNA و پروتئین (80S در یوکاریوت، 70S در پروکاریوت، میتوکندری و کلروپلاست).',
      ar: 'معقدات غير غشائية من rRNA والبروتين (80S في سيتوبلازم حقيقيات النوى و70S في بدائيات النوى).',
    },
    function: {
      tr: 'mRNA kodonlarını tRNA antikodonlarıyla eşleştirerek amino asitleri peptit bağlarıyla birleştirir (translasyon).',
      en: 'Catalyzes peptidyl-transferase bond formation during mRNA translation into polypeptides.',
      fa: 'ترجمه کدون‌های mRNA به زنجیره پلی‌پپتیدی.',
      ar: 'ترجمة شيفرة mRNA إلى سلاسل ببتيدية.',
    },
    presentIn: {
      tr: 'TÜM hücresel canlılarda (Bakteri, Arke ve Ökaryotlar) evrenseldir; hücresiz virüslerde bulunmaz.',
      en: 'Universal in ALL living cells; absent in acellular viruses.',
      fa: 'در تمام سلول‌های زنده؛ ویروس‌ها فاقد ریبوزوم هستند.',
      ar: 'شامل لجميع الخلايا الحية؛ يغيب في الفيروسات.',
    },
    microscopy: {
      tr: '20–30 nm çapında elektronca yoğun granüller (Cryo-EM ile atomik düzeyde çözümlenmiştir).',
      en: '20–30 nm electron-dense particles resolved at atomic resolution by Cryo-EM.',
      fa: 'گرانول‌های ۲۰ تا ۳۰ نانومتری.',
      ar: 'حبيبات كثيفة إلكترونياً بقطر 20–30 نانومتر.',
    },
    relationships: {
      tr: 'Ökaryotlarda serbest polizomlar veya RER zarı üzerinde çalışır; prokaryotlarda doğrudan nükleoit mRNA’sını okur.',
      en: 'Operate free in cytosol (polysomes) or docked onto RER Sec61 translocons.',
      fa: 'آزاد در سیتوزول یا متصل به شبکه آندوپلاسمی زبر.',
      ar: 'تعمل حرة في السيتوسول أو مرتبطة بالشبكة الخشنة.',
    },
  },
  lysosome: {
    id: 'lysosome',
    layer: 'endomembrane',
    colorHex: '#f43f5e',
    colorInt: 0xf43f5e,
    name: { tr: 'Lizozom (Hücre İçi Sindirim)', en: 'Lysosome', fa: 'لیزوزوم', ar: 'الجسيم الحال (الليزوزوم)' },
    latinName: 'Lysosoma',
    structure: {
      tr: 'V-ATPaz proton pompasıyla içi pH ~4.5–5.0 asidik tutulan, 50’den fazla asit hidrolaz enzimi içeren tek zarlı küresel kesecik.',
      en: 'Single-membrane acidic organelle (pH ~4.5–5.0 via V-ATPase) packed with >50 hydrolytic enzymes.',
      fa: 'کیسه تک‌غشایی اسیدی (pH حدود ۴.۸) حاوی بیش از ۵۰ آنزیم هیدرولازی.',
      ar: 'حويصلة أحادية الغشاء عالية الحموضة تحوي أكثر من 50 إنزيماً محللاً.',
    },
    function: {
      tr: 'Fagositozla alınan bakterileri, yaşlanmış organelleri (otofaji) ve makromolekülleri parçalar.',
      en: 'Digests endocytosed macromolecules, phagocytosed pathogens, and damaged organelles (autophagy).',
      fa: 'گوارش عوامل بیگانه، ماکرومولکول‌ها و اندامک‌های فرسوده (اتوفاژی).',
      ar: 'هضم الممرضات والالتهام الذاتي للعضيات التالفة.',
    },
    presentIn: {
      tr: 'Hayvan hücreleri ve fagositik protistler (Bitki ve mantarlarda benzer görevi asidik merkezi koful üstlenir).',
      en: 'Animal cells and protozoa (leukocytes are particularly rich; vacuoles perform analogous hydrolysis in plants/fungi).',
      fa: 'سلول‌های جانوری و آغازیان (در گیاهان و قارچ‌ها واکوئل نقش مشابه دارد).',
      ar: 'الخلايا الحيوانية والأوليات (تؤدي الفجوة دوراً مماثلاً في النباتات والفطريات).',
    },
    microscopy: {
      tr: '0.2–0.8 µm çaplı koyu elektron yoğunluklu kesecikler.',
      en: '0.2–0.8 µm heterogeneous electron-dense vesicles.',
      fa: 'وزیکول‌های ۰.۲ تا ۰.۸ میکرومتری.',
      ar: 'حويصلات بقطر 0.2–0.8 ميكرومتر.',
    },
    relationships: {
      tr: 'Golgi trans ağından mannoz-6-fosfat reseptörleriyle enzim alır ve fagozo/endosomlarla kaynaşır.',
      en: 'Receives hydrolases from the Golgi and fuses with phagosomes and autophagosomes.',
      fa: 'دریافت آنزیم از گلژی و ادغام با فاگوزوم‌ها.',
      ar: 'يتلقى إنزيماته من غولجي ويندمج مع الجسيمات البلعمية.',
    },
  },
  peroxisome: {
    id: 'peroxisome',
    layer: 'bioenergetics',
    colorHex: '#10b981',
    colorInt: 0x10b981,
    name: { tr: 'Peroksizom (Katalaz & Oksidasyon)', en: 'Peroxisome', fa: 'پراکسی‌زوم', ar: 'البيروكسيسوم' },
    latinName: 'Peroxisoma',
    structure: {
      tr: 'İçinde kristalize katalaz enzim çekirdeği ve oksidazlar barındıran tek zarlı metabolik kesecik.',
      en: 'Single-membrane oxidative vesicle often containing a crystalline urate oxidase / catalase core.',
      fa: 'وزیکول تک‌غشایی اکسیداتیو حاوی آنزیم کاتالاز.',
      ar: 'حويصلة أحادية الغشاء غنية بإنزيم الكاتالاز والأوكسيداز.',
    },
    function: {
      tr: 'Çok uzun zincirli yağ asitlerini β-oksidasyonla parçalar ve toksik H₂O₂ hidrojen peroksidini katalazla H₂O + O₂’ye dönüştürür.',
      en: 'Performs β-oxidation of very-long-chain fatty acids, plasmalogen synthesis, and catalase detoxification of H₂O₂.',
      fa: 'بتا-اکسیداسیون اسیدهای چرب بلند و تجزیه H₂O₂ به آب و اکسیژن.',
      ar: 'أكسدة الأحماض الدهنية الطويلة وتفكيك بيروكسيد الهيدروجين السام.',
    },
    presentIn: {
      tr: 'Neredeyse tüm ökaryotlar (bitkilerde glioksizom ve fotorespirasyon peroksizomu özelleşmeleri bulunur).',
      en: 'Virtually all eukaryotes (specialized as glyoxysomes in germinating oilseeds).',
      fa: 'تقریباً همه یوکاریوت‌ها.',
      ar: 'معظم حقيقيات النوى.',
    },
    microscopy: {
      tr: '0.2–1.0 µm çapında yoğun kristal merkezli küresel organel.',
      en: '0.2–1.0 µm spherical microbody featuring a geometric crystalloid core in TEM.',
      fa: 'جسمک کروی ۰.۲ تا ۱ میکرومتری.',
      ar: 'جسم دقيق كروي بقطر 0.2–1.0 ميكرومتر.',
    },
    relationships: {
      tr: 'Kısalttığı yağ asitlerini asetil-CoA için mitokondriye gönderir; ER zarından tomurcuklanarak da oluşabilir.',
      en: 'Transfers shortened acyl chains to mitochondria and coordinates photorespiration with chloroplasts.',
      fa: 'همکاری متابولیک با میتوکندری و کلروپلاست.',
      ar: 'يتعاون أيضياً مع الميتوكوندريا والبلاستيدات الخضراء.',
    },
  },
  centrosome: {
    id: 'centrosome',
    layer: 'cytoskeleton',
    colorHex: '#f97316',
    colorInt: 0xf97316,
    name: { tr: 'Sentrozom & Sentriyoller + Mikrotübül Ağı', en: 'Centrosome, Centrioles & Cytoskeleton', fa: 'سانتروزوم، سانتریول‌ها و اسکلت سلولی', ar: 'الجسيم المركزي والمريكزات والهيكل الخلوي' },
    latinName: 'Centrosoma & Cytoskeletus',
    structure: {
      tr: 'Birbirine 90° dik duran, 9×3 mikrotübül üçlüsünden oluşmuş iki silindirik sentriyol ve çevreleyen perisentriyoler matriksten ışınlanan mikrotübül ağı.',
      en: 'Orthogonal pair of 9×3 microtubule-triplet centrioles embedded in pericentriolar material nucleating α/β-tubulin microtubules.',
      fa: 'دو سانتریول عمود بر هم با آرایش ۹×۳ میکروتوبولی به‌همراه شبکه میکروتوبولی پرتوهای ستاره‌ای.',
      ar: 'زوج متعامد من المريكزات بتنظيم 9×3 أنابيب دقيقة مع شبكة الأنابيب الدقيقة.',
    },
    function: {
      tr: 'Hücre iskeleti mikrotübüllerini organize eder; mitoz ve mayoz sırasında kromozomları ayıran iğ ipliklerini (mitotic spindle) oluşturur.',
      en: 'Main microtubule-organizing center (MTOC) organizing intracellular vesicle highways and assembling mitotic/meiotic spindles.',
      fa: 'سازمان‌دهی میکروتوبول‌ها و تشکیل دوک تقسیم در میتوز و میوز.',
      ar: 'ينظم الأنابيب الدقيقة ويبني خيوط المغزل أثناء الانقسام الخلوي.',
    },
    presentIn: {
      tr: 'Hayvan hücreleri ve kamçılı alg/protistler (Yüksek bitkilerde ve mantarlarda sentriyolsüz MTOC bulunur).',
      en: 'Animal cells and flagellated algae/protists (higher land plants lack centrioles and nucleate spindles at acentriolar MTOCs).',
      fa: 'سلول‌های جانوری و آغازیان تاژک‌دار (گیاهان عالی فاقد سانتریول هستند).',
      ar: 'الخلايا الحيوانية وبعض الطلائعيات (النباتات الزهرية تفتقر للمريكزات).',
    },
    microscopy: {
      tr: 'Her sentriyol ~200 nm çapında ve ~400 nm uzunluğunda; mikrotübüller 25 nm çaplıdır.',
      en: 'Centriole ~200 × 400 nm; radiating microtubules are 25 nm hollow cylinders.',
      fa: 'سانتریول ۲۰۰ در ۴۰۰ نانومتر؛ میکروتوبول ۲۵ نانومتر.',
      ar: 'المريكز 200×400 نانومتر؛ الأنابيب الدقيقة بقطر 25 نانومتر.',
    },
    relationships: {
      tr: 'Kinezin ve dinein motor proteinleri golgi keseciklerini ve mitokondrileri bu mikrotübül rayları boyunca taşır.',
      en: 'Kinesin and dynein motors transport Golgi vesicles and mitochondria along centrosomal microtubule tracks.',
      fa: 'پروتئین‌های حرکتی کینزین و داینئین وزیکول‌ها را روی این ریل‌ها جابه‌جا می‌کنند.',
      ar: 'تنقل بروتينات الكينيسين والداينئين الحويصلات على مساراته.',
    },
  },
  vacuole: {
    id: 'vacuole',
    layer: 'endomembrane',
    colorHex: '#06b6d4',
    colorInt: 0x06b6d4,
    name: { tr: 'Merkezi Koful (Tonoplast)', en: 'Central Vacuole (Tonoplast)', fa: 'واکوئل مرکزی (تونوپلاست)', ar: 'الفجوة المركزية (التونوبلاست)' },
    latinName: 'Vacuola centralis',
    structure: {
      tr: 'Tonoplast adı verilen seçici zarla çevrili, olgun bitki hücresi hacminin %80’ine kadarını kaplayabilen dev sıvı kesesi.',
      en: 'Massive osmotically active compartment bounded by the selectively permeable tonoplast membrane.',
      fa: 'محفظه بزرگ مایع محصور در غشای تونوپلاست که تا ۸۰٪ حجم سلول گیاهی را پر می‌کند.',
      ar: 'حجرة كبيرة مملوءة بالعصارة محاطة بغشاء التونوبلاست.',
    },
    function: {
      tr: 'Su ve iyon depolayarak turgor basıncı oluşturur, antosiyanin pigmentleri ile atıkları depolar ve pH dengesini korur.',
      en: 'Generates cell-expanding turgor pressure, stores solutes/anthocyanins/toxins, and performs acidic macromolecule recycling.',
      fa: 'ایجاد فشار تورگر، ذخیره آب و رنگدانه‌ها و بازیافت ترکیبات سلولی.',
      ar: 'يولد ضغط الامتلاء ويخزن الماء والأصبغة ويفكك الجزيئات.',
    },
    presentIn: {
      tr: 'Bitkiler, mantarlar ve bazı alg/protistler (Hayvanlarda küçük geçici kofullar vardır).',
      en: 'Prominent central vacuole in Plants and Fungi; contractile/food vacuoles in Protists.',
      fa: 'گیاهان، قارچ‌ها و برخی آغازیان.',
      ar: 'النباتات والفطريات وبعض الطلائعيات.',
    },
    microscopy: {
      tr: 'Hücre merkezini kaplayarak çekirdeği ve kloroplastları hücre zarına doğru iter.',
      en: 'Expands to fill 50–85% of mature plant cell volume, pressing the nucleus and chloroplasts against the cortex.',
      fa: '۵۰ تا ۸۵ درصد حجم سلول بالغ گیاهی را اشغال می‌کند.',
      ar: 'تشغل 50–85% من حجم الخلية النباتية الناضجة.',
    },
    relationships: {
      tr: 'Hücre duvarına içeriden hidrostatik basınç uygulayarak otsu bitkilerin dik durmasını sağlar.',
      en: 'Presses outward against the cellulose cell wall to maintain mechanical plant stiffness.',
      fa: 'با فشار بر دیواره سلولزی موجب استواری بافت‌های گیاهی می‌شود.',
      ar: 'تضغط على الجدار السليلوزي للحفاظ على انتصاب النبات.',
    },
  },
  flagellum: {
    id: 'flagellum',
    layer: 'cytoskeleton',
    colorHex: '#22d3ee',
    colorInt: 0x22d3ee,
    name: { tr: 'Kamçı / Arkeallum / Pili', en: 'Flagellum / Archaellum & Pili', fa: 'تاژک / آرکئالوم و پیلی', ar: 'السوط والأهداب' },
    latinName: 'Flagellum & Pili',
    structure: {
      tr: 'Bakterilerde proton güdümlü bazal motorla dönen flagellin sarmalı; Arkelerde ATP güdümlü arkeallum; Ökaryotlarda (sperm, Chlamydomonas) zarla kaplı 9+2 mikrotübül aksonemi.',
      en: 'In Bacteria: H⁺-driven rotary flagellin propeller; in Archaea: ATP-driven archaellum; in Eukaryotes (sperm/algae): membrane-sheathed 9+2 microtubule axoneme.',
      fa: 'پروانه چرخان فلاژلینی در باکتری (نیروی پروتون) یا آکسونم ۹+۲ میکروتوبولی در یوکاریوت‌ها (اسپرم/جلبک).',
      ar: 'سوط دوار مدفوع بالبروتونات في البكتيريا أو محور 9+2 من الأنابيب الدقيقة في حقيقيات النوى.',
    },
    function: {
      tr: 'Kemotaksi ve fototaksi ile sıvı ortamda aktif yüzme; fimbria/pili ise yüzey tutunması ve konjugasyon sağlar.',
      en: 'Propels cells through fluids along chemical/light gradients (chemotaxis/phototaxis); pili mediate adhesion and conjugation.',
      fa: 'حرکت فعال در محیط مایع و چسبندگی/هم‌یوغی.',
      ar: 'يدفع الخلية للسباحة النشطة والالتصاق بالأسطح.',
    },
    presentIn: {
      tr: 'Pek çok Bakteri ve Arke türü, insan spermi ve yeşil algler (Chlamydomonas).',
      en: 'Motile Bacteria, Archaea, mammalian spermatozoa, and flagellated algae.',
      fa: 'بسیاری از باکتری‌ها، آرکئاها، اسپرم و جلبک‌های تاژک‌دار.',
      ar: 'معظم البكتيريا والعتائق والحيوانات المنوية والطحالب السوطية.',
    },
    microscopy: {
      tr: 'Bakteriyel kamçı ~20 nm ince; ökaryotik 9+2 kamçı ~250 nm çaplıdır.',
      en: 'Prokaryotic flagellum ~20 nm diameter vs. eukaryotic 9+2 flagellum ~250 nm diameter.',
      fa: 'قطر ۲۰ نانومتر در باکتری در برابر ۲۵۰ نانومتر در یوکاریوت.',
      ar: 'قطر 20 نانومتر في البكتيريا مقابل 250 نانومتر في حقيقيات النوى.',
    },
    relationships: {
      tr: 'Ökaryotik kamçı tabanında sentriyolle homolog olan bazal cisimcikten doğar; mitokondri ATP’si dineini çalıştırır.',
      en: 'Eukaryotic axonemes extend from basal bodies and consume mitochondrial ATP via dynein arms.',
      fa: 'در یوکاریوت‌ها از جسم پایه می‌روید و با ATP میتوکندری حرکت می‌کند.',
      ar: 'يمتد في حقيقيات النوى من الجسم القاعدي ويستهلك ATP الميتوكوندريا.',
    },
  },
  'myelin-axon': {
    id: 'myelin-axon',
    layer: 'cytoskeleton',
    colorHex: '#facc15',
    colorInt: 0xfacc15,
    name: { tr: 'Miyelin Kılıf, Ranvier Boğumu & Akson', en: 'Myelin Sheath, Node of Ranvier & Axon', fa: 'غلاف میلین، گره رانویه و آکسون', ar: 'غمد الميالين وعقدة رانفييه والمحور' },
    latinName: 'Axon & Stratum myelini',
    structure: {
      tr: 'Nöron gövdesinden uzanan uzun iletim kablosu (akson), Schwann/Oligodendrosit hücrelerinin sardığı çok katmanlı lipit miyelin kılıf ve aralarındaki Ranvier boğumları.',
      en: 'Elongated conducting axon insulated by multilamellar lipid myelin segments separated by voltage-gated Na⁺-rich Nodes of Ranvier.',
      fa: 'آکسون دراز پوشیده با غلاف لیپیدی میلین و گره‌های رانویه حاوی کانال‌های سدیمی.',
      ar: 'محور عصبي طويل مغلف بطبقات الميالين مع عقد رانفييه.',
    },
    function: {
      tr: 'Sıçramalı iletim (saltatory conduction) ile aksiyon potansiyelini 120 m/s hıza kadar iletir ve aksonal nörotransmitter keseciklerini sinapsa ulaştırır.',
      en: 'Enables rapid saltatory action potential propagation up to 120 m/s to presynaptic terminal boutons.',
      fa: 'انتقال جهشی پتانسیل عمل تا سرعت ۱۲۰ متر بر ثانیه به پایانه سیناپسی.',
      ar: 'يسرّع توصيل جهد الفعل قفزياً حتى 120 م/ث إلى المشبك.',
    },
    presentIn: {
      tr: 'Omurgalı ve yüksek sinir sistemli hayvan nöronları.',
      en: 'Myelinated vertebrate motor and sensory neurons.',
      fa: 'نورون‌های عصبی میلین‌دار مهره‌داران.',
      ar: 'العصبونات الميالينية في الفقاريات.',
    },
    microscopy: {
      tr: 'Klasik Golgi gümüş boyama veya floresan nörofilament belirteçleriyle dendrit-akson ağacı net görülür.',
      en: '100+ mm axon length with 1–20 µm diameter; myelin resolves as concentric lamellae in TEM.',
      fa: 'غلاف چندلایه هم‌مرکز در میکروسکوپ الکترونی.',
      ar: 'طبقات متحدة المركز واضحة في المجهر الإلكتروني.',
    },
    relationships: {
      tr: 'Soma içindeki Nissl cisimciklerinden (RER) gelen sinaptik veziküller mikrotübüllerle akson ucuna taşınır.',
      en: 'Fast axonal transport moves Golgi vesicles and mitochondria down microtubules from the soma.',
      fa: 'انتقال آکسونی سریع وزیکول‌ها و میتوکندری‌ها روی میکروتوبول‌ها.',
      ar: 'ينقل الحويصلات والميتوكوندريا عبر الأنابيب الدقيقة نحو المشابك.',
    },
  },
  myofibril: {
    id: 'myofibril',
    layer: 'cytoskeleton',
    colorHex: '#dc2626',
    colorInt: 0xdc2626,
    name: { tr: 'Miyofibril & Sarkomer Demetleri', en: 'Myofibrils & Sarcomeres', fa: 'میوفیبریل‌ها و سارکومرها', ar: 'اللييفات العضلية والقسيمات العضلية' },
    latinName: 'Myofibrilla & Sarcomerum',
    structure: {
      tr: 'İnce aktin ve kalın miyozin filamentlerinin Z-diskleri arasında düzenli dizildiği, açık I ve koyu A bantlı silindirik kasılma demetleri.',
      en: 'Repeating contractile sarcomere arrays of interdigitating thin actin and thick myosin II filaments anchored at Z-discs.',
      fa: 'آرایه‌های منظم سارکومری از رشته‌های اکتین و میوزین بین خطوط Z.',
      ar: 'مصفوفات منتظمة من خيوط الأكتين والميوسين المتداخلة بين أقراص Z.',
    },
    function: {
      tr: 'ATP hidrolizi ve sarkoplazmik retikulumdan salınan Ca²⁺ ile kayan filament mekanizmasıyla mekanik kasılma üretir.',
      en: 'Generates mechanical contractile force via Ca²⁺-triggered actin–myosin cross-bridge cycling.',
      fa: 'تولید نیروی انقباضی مکانیکی با مصرف ATP و یون کلسیم.',
      ar: 'توليد القوة الانقباضية الميكانيكية بآلية الخيوط المنزلقة.',
    },
    presentIn: {
      tr: 'Hayvan iskelet ve kalp kası hücreleri (çok çekirdekli sinsityum yapılı çizgili kas lifi).',
      en: 'Animal skeletal and cardiac myocytes.',
      fa: 'سلول‌های عضلانی اسکلتی و قلبی.',
      ar: 'خلايا العضلات الهيكلية والقلبية.',
    },
    microscopy: {
      tr: 'Işık mikroskobunda karakteristik enine açık/koyu bantlaşma (çizgili görünüm) oluşturur.',
      en: '1–2 µm diameter cylindrical bundles producing visible A/I sarcomeric striations.',
      fa: 'نواربندی عرضی روشن و تیره مشخص زیر میکروسکوپ نوری.',
      ar: 'تخطيطات عرضية داكنة وفاتحة واضحة بالمجهر الضوئي.',
    },
    relationships: {
      tr: 'Sarkoplazmik retikulum (SER) Ca²⁺ sağlar; aralarındaki yoğun mitokondriler sürekli ATP üretir.',
      en: 'Tightly wrapped by Sarcoplasmic Reticulum cisternae and packed alongside dense rows of mitochondria.',
      fa: 'محصور در شبکه سارکوپلاسمی و ردیف‌های متراکم میتوکندری.',
      ar: 'تحيط بها الشبكة الساركوبلازمية وصفوف كثيفة من الميتوكوندريا.',
    },
  },
  hemoglobin: {
    id: 'hemoglobin',
    layer: 'bioenergetics',
    colorHex: '#b91c1c',
    colorInt: 0xb91c1c,
    name: { tr: 'Hemoglobin Kuaterner Kompleksleri (Çekirdeksiz Sitoplazma)', en: 'Hemoglobin Complexes (Anucleate Cytosol)', fa: 'کمپلکس‌های هموگلوبین (سیتوپلاسم بی‌هسته)', ar: 'معقدات الهيموغلوبين (سيتوبلازم بلا نواة)' },
    latinName: 'Haemoglobinum (α₂β₂)',
    structure: {
      tr: 'Olgun memeli alyuvarı (eritrosit), daha fazla O₂ taşımak amacıyla çekirdeğini ve mitokondrisini atmıştır; sitoplazma ~270 milyon α₂β₂ Fe²⁺-hem taşıyan hemoglobin tetrameriyle doludur.',
      en: 'Mature mammalian erythrocytes shed nucleus and mitochondria during erythropoiesis to pack ~270 million α₂β₂ Fe²⁺-heme tetramers inside a flexible biconcave spectrin shell.',
      fa: 'گلبول قرمز بالغ پستانداران هسته و میتوکندری ندارد تا ~۲۷۰ میلیون تترامر هموگلوبین را در خود جای دهد.',
      ar: 'تطرح كرية الدم الحمراء الناضجة نواتها وميتوكوندرياها لتتسع لنحو 270 مليون جزيء هيموغلوبين.',
    },
    function: {
      tr: 'Akciğerlerden dokulara kooperatif O₂ taşınımını (4 O₂/molekül) sağlar ve yalnızca anaerobik glikolizle enerji üretir (kendi taşıdığı O₂’yi tüketmez).',
      en: 'Binds 4 O₂ cooperatively for systemic delivery and relies solely on glycolysis so it never consumes the O₂ it carries.',
      fa: 'انتقال تعاونی اکسیژن به بافت‌ها و اتکا به گلیکولیز بی‌هوازی.',
      ar: 'ينقل الأكسجين تعاونياً دون استهلاكه لاعتماده على التحلل السكري.',
    },
    presentIn: {
      tr: 'Memeli olgun eritrositleri (Balık, kurbağa, sürüngen ve kuş alyuvarlarında çekirdek korunur).',
      en: 'Mature mammalian erythrocytes (non-mammalian vertebrate RBCs retain condensed nuclei).',
      fa: 'گلبول‌های قرمز بالغ پستانداران.',
      ar: 'كريات الدم الحمراء الناضجة للثدييات.',
    },
    microscopy: {
      tr: '7.5 µm çapında ortası basık bikonkav disk; ince kenarları dar kılcallardan bükülerek geçer.',
      en: '7.5 µm biconcave disc with high surface-area-to-volume ratio for rapid capillary gas diffusion.',
      fa: 'دیسک مقعرالطرفین ۷.۵ میکرومتری.',
      ar: 'قرص مقعر الوجهين بقطر 7.5 ميكرومتر.',
    },
    relationships: {
      tr: 'Spektrin hücre iskeleti esnekliği korurken karbonik anhidraz enzimi CO₂’yi HCO₃⁻ iyonuna çevirir.',
      en: 'Supported by submembranous spectrin meshwork and carbonic anhydrase CO₂ transport.',
      fa: 'اسکلت اسپکترین غشایی انعطاف‌پذیری در مویرگ‌ها را تضمین می‌کند.',
      ar: 'يدعمه هيكل السبكترين المرن داخل الشعيرات الدموية.',
    },
  },
  microvilli: {
    id: 'microvilli',
    layer: 'membrane-wall',
    colorHex: '#0284c7',
    colorInt: 0x0284c7,
    name: { tr: 'Mikrovillus Fırçamsı Kenar & Sıkı Bağlantılar', en: 'Apical Microvilli & Tight Junctions', fa: 'میکروویلی‌ها و اتصالات محکم', ar: 'الزغيبات الدقيقة والروابط المحكمة' },
    latinName: 'Microvilli & Zonula occludens',
    structure: {
      tr: 'Aktin filament demetleriyle desteklenen apikal zar parmaksı çıkıntıları ile hücreler arası sızdırmaz sıkı bağlantı (tight junction) kemerleri.',
      en: 'Actin-cored apical brush-border membrane projections paired with claudin/occludin intercellular tight junction seals.',
      fa: 'برجستگی‌های انگشتی غشا با هسته اکتینی و اتصالات محکم بین‌سلولی.',
      ar: 'امتدادات غشائية دقيقة مدعومة بالأكتين مع روابط محكمة بين الخلايا.',
    },
    function: {
      tr: 'Bağırsak ve böbrek epitelinde emilim yüzey alanını ~20–30 kat artırır ve tek yönlü bariyer bütünlüğünü korur.',
      en: 'Multiplies absorptive surface area 20–30× in intestinal enterocytes while sealing paracellular leakage.',
      fa: 'افزایش ۲۰ تا ۳۰ برابری سطح جذب و حفظ یکپارچگی سد پوششی.',
      ar: 'تضاعف مساحة الامتصاص 20–30 مرة وتمنع التسرب بين الخلايا.',
    },
    presentIn: {
      tr: 'İnce bağırsak enterositleri ve böbrek proksimal tübül epitel hücreleri.',
      en: 'Polarized absorptive animal epithelial cells.',
      fa: 'سلول‌های پوششی جذبی روده و کلیه.',
      ar: 'الخلايا الظهارية الامتصاصية المستقطبة.',
    },
    microscopy: {
      tr: 'Her mikrovillus ~0.1 µm çapında ve ~1 µm yüksekliğindedir; bir hücrede binlercesi fırçamsı kenar oluşturur.',
      en: '0.1 × 1 µm cylindrical protrusions forming a dense apical brush border.',
      fa: 'زائده‌های ۰.۱ در ۱ میکرومتری.',
      ar: 'زوائد بقطر 0.1 وطول 1 ميكرومتر.',
    },
    relationships: {
      tr: 'Aktin çekirdekleri terminal ağa, apikal enzimler ve taşıyıcılar ise RER-Golgi yoluna bağlıdır.',
      en: 'F-actin cores anchor into the terminal web while Golgi delivers apical nutrient transporters.',
      fa: 'وابسته به شبکه اکتینی و ترابری گلژی به سطح راسی.',
      ar: 'ترتبط خيوط الأكتين بشبكة النهاية وتنقل النواقل من غولجي.',
    },
  },
};

export const CELL_ARCHITECTURES: CellArchitectureSpec[] = [
  {
    id: 'animal',
    category: 'core',
    domainLabel: 'Eukarya · Animalia',
    title: { tr: 'Hayvan Hücresi', en: 'Animal Cell', fa: 'سلول جانوری', ar: 'خلية حيوانية' },
    subtitle: {
      tr: 'Hücre duvarsız, zarlı çekirdekli, sentrozomlu, lizozomlu ve dinamik endomembran sistemli tipik ökaryotik hücre.',
      en: 'Wall-less eukaryotic cell featuring a double-membraned nucleus, centrosome/centrioles, lysosomes, and rich endomembrane trafficking.',
      fa: 'سلول یوکاریوتی بدون دیواره با هسته غشادار، سانتروزوم و لیزوزوم.',
      ar: 'خلية حقيقية النوى بلا جدار خلوي تحوي نواة وجسيماً مركزياً وليزوزومات.',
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
    title: { tr: 'Bitki Hücresi', en: 'Plant Cell', fa: 'سلول گیاهی', ar: 'خلية نباتية' },
    subtitle: {
      tr: 'Sert selüloz hücre duvarı, plazmodesmalar, geniş merkezi koful ve fotosentetik kloroplastlar içeren ökaryotik hücre.',
      en: 'Eukaryotic plant cell enclosed by a rigid cellulose cell wall with plasmodesmata, large central tonoplast vacuole, and chloroplasts.',
      fa: 'سلول گیاهی با دیواره سلولزی، واکوئل مرکزی بزرگ و کلروپلاست‌های فتوسنتزکننده.',
      ar: 'خلية نباتية محاطة بجدار سليلوزي تحوي فجوة مركزية كبيرة وبلاستيدات خضراء.',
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
    title: { tr: 'Prokaryotik Bakteri Hücresi', en: 'Prokaryotic Bacterial Cell', fa: 'سلول پروکاریوتی باکتری', ar: 'خلية بكتيرية بدائية النوى' },
    subtitle: {
      tr: 'ZARLI ÇEKİRDEK YOKTUR. Peptidoglikan hücre duvarı, süper-sarmal nükleoit halkasal DNA, plazmitler, 70S ribozomlar, pili ve döner kamçı içerir.',
      en: 'NO NUCLEUS. Features a peptidoglycan cell wall, unenclosed circular nucleoid DNA, plasmids, 70S ribosomes, capsule, pili, and rotary flagellum.',
      fa: 'فاقد هسته غشادار. دارای دیواره پپتیدوگلیکانی، نوکلئوئید حلقوی، پلاسمید، ریبوزوم 70S و تاژک.',
      ar: 'بلا نواة. تحتوي جدار ببتيدوغليكان ونوكليويد حلقي وبلازميدات وريبوسومات 70S وسوط.',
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
    title: { tr: 'Prokaryotik Arke Hücresi', en: 'Prokaryotic Archaeal Cell', fa: 'سلول پروکاریوتی آرکئا', ar: 'خلية عتيقة بدائية النوى' },
    subtitle: {
      tr: 'ZARLI ÇEKİRDEK YOKTUR. Peptidoglikansız; dallı eter-lipit zarı, kristal S-tabakası, histonlu nükleoit ve ökaryot benzeri RNA polimerazıyla ayrı bir üst âlem.',
      en: 'NO NUCLEUS. Lacks peptidoglycan; features ether-linked isoprenoid lipids, crystalline S-layer, circular nucleoid, plasmids, 70S ribosomes, and archaellum.',
      fa: 'فاقد هسته. با لیپیدهای اتری، لایه S بلوری، بدون پپتیدوگلیکان و با ریبوزوم‌های 70S.',
      ar: 'بلا نواة. خالية من الببتيدوغليكان، تتميز بدهون إيثرية وطبقة S بلورية وريبوسومات 70S.',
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
    title: { tr: 'Mantar (Fungi) Hücresi', en: 'Fungal Cell', fa: 'سلول قارچی', ar: 'خلية فطرية' },
    subtitle: {
      tr: 'Kitin ve β-glukan hücre duvarı, ergosterollü zar, koful, çekirdek ve mitokondri taşıyan heterotrof ökaryotik hücre.',
      en: 'Heterotrophic eukaryotic cell wrapped in a chitin/β-glucan cell wall with ergosterol membrane, vacuoles, and secretory Golgi.',
      fa: 'سلول یوکاریوتی هتروتروف با دیواره کیتینی، واکوئل و هسته.',
      ar: 'خلية حقيقية النوى غيرية التغذية بجدار كيتيني وفجوة ونواة.',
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
    title: { tr: 'Sinir Hücresi (Nöron)', en: 'Neuron (Nerve Cell)', fa: 'نورون (سلول عصبی)', ar: 'العصبون (الخلية العصبية)' },
    subtitle: {
      tr: 'Dendritler, Nissl cisimcikli soma, miyelin kılıflı uzun akson ve Ranvier boğumlarıyla elektrokimyasal sinyal ileten özelleşmiş hücre.',
      en: 'Electrically excitable cell with branched dendrites, Nissl-rich soma, long myelinated axon, and Nodes of Ranvier.',
      fa: 'سلول تحریک‌پذیر عصبی با دندریت‌ها، جسم سلولی و آکسون میلین‌دار.',
      ar: 'خلية عصبية ذات تغصنات ومحور مغلف بالميالين وعقد رانفييه.',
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
    title: { tr: 'Çizgili Kas Hücresi (Miyosit)', en: 'Skeletal Muscle Fiber', fa: 'فیبر عضله اسکلتی', ar: 'الخلية العضلية المخططة' },
    subtitle: {
      tr: 'Çok çekirdekli, yoğun miyofibril/sarkomer demetleri, gelişmiş düz ER (sarkoplazmik retikulum) ve bol mitokondri içeren kasılma hücresi.',
      en: 'Multinucleated syncytium packed with striated actin-myosin myofibrils, Sarcoplasmic Reticulum, and dense mitochondria.',
      fa: 'سلول چند‌هسته‌ای سرشار از میوفیبریل، شبکه سارکوپلاسمی و میتوکندری.',
      ar: 'ليف متعدد النوى مملوء باللييفات العضلية والشبكة الساركوبلازمية والميتوكوندريا.',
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
    title: { tr: 'Kırmızı Kan Hücresi (Eritrosit)', en: 'Erythrocyte (Red Blood Cell)', fa: 'گلبول قرمز (اریتروسیت)', ar: 'كرية الدم الحمراء' },
    subtitle: {
      tr: 'Olgun memeli halinde ÇEKİRDEK VE MİTOKONDRİ ATILMIŞTIR; bikonkav disk geometrisiyle maksimum O₂ taşıma yüzeyi ve hemoglobin yükü sağlar.',
      en: 'Mature mammalian RBC sheds nucleus and mitochondria to maximize biconcave O₂ diffusion and ~270M hemoglobin packing.',
      fa: 'گلبول قرمز بالغ فاقد هسته و میتوکندری با شکل مقعرالطرفین و سرشار از هموگلوبین.',
      ar: 'قرص مقعر الوجهين يفقد نواته وميتوكوندرياه عند النضج ليحمل أقصى قدر من الهيموغلوبين.',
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
    title: { tr: 'Akyuvar Hücresi (Lökosit)', en: 'Leukocyte (White Blood Cell)', fa: 'گلبول سفید (لکوسیت)', ar: 'كرية الدم البيضاء' },
    subtitle: {
      tr: 'Çok loblu çekirdek, yalancı ayak (psödopod) oluşturan dinamik aktin zarı ve patojen sindiren bol lizozom içeren savunma hücresi.',
      en: 'Motile immune cell featuring a multi-lobed nucleus, abundant degradative lysosomes, Golgi, and phagocytic pseudopods.',
      fa: 'سلول ایمنی متحرک با هسته چندلوبی و لیزوزوم‌های فراوان برای فاگوسیتوز.',
      ar: 'خلية مناعية بنواة مفصصة ووفرة من الليزوزومات للبلعمة.',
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
    title: { tr: 'Sperm Hücresi (Spermatozoon)', en: 'Spermatozoon (Sperm Cell)', fa: 'اسپرماتوزوئید (سلول اسپرم)', ar: 'الحيوان المنوي (النطفة)' },
    subtitle: {
      tr: 'Akrozom enzim başlığı ve haploit (n) yoğun çekirdekli baş, sarmal mitokondrili orta parça ve 9+2 mikrotübül kamçılı kuyruk.',
      en: 'Streamlined haploid gamete: acrosomal enzyme cap + condensed nucleus, mitochondrial spiral midpiece, and 9+2 flagellum.',
      fa: 'گامت هاپلوئید با کلاهک آکروزومی، میتوکندری مارپیچی در قطعه میانی و تاژک.',
      ar: 'مشيج أحادي الصيغة برأس أكروزومي وقطعة وسطى غنية بالميتوكوندريا وسوط 9+2.',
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
    title: { tr: 'Yumurta Hücresi (Oosit)', en: 'Ovum (Egg Cell)', fa: 'تخمک (اووسیت)', ar: 'البويضة' },
    subtitle: {
      tr: 'Zona pellusida koruyucu glikoprotein kılıfı, besin ve maternal mRNA zengini hacimli sitoplazması ile en büyük insan hücresi.',
      en: 'Largest human cell wrapped in Zona Pellucida; stores nutrient yolk granules, cortical granules, maternal mRNA, and ~100k mitochondria.',
      fa: 'بزرگ‌ترین سلول انسانی با لایه زونا پلوسیدا، گرانول‌های قشری و انبوه میتوکندری.',
      ar: 'أكبر خلية بشرية محاطة بالمنطقة الشفافة وغنية بالميتوكوندريا والمغذيات.',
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
    title: { tr: 'Epitel Hücresi (Emici Prizmatik)', en: 'Polarized Epithelial Cell', fa: 'سلول پوششی استوانه‌ای', ar: 'الخلية الظهارية العمودية' },
    subtitle: {
      tr: 'Üst yüzeyde emilim alanını katlayan mikrovillus fırçamsı kenar, sıkı bağlantı kemeri, kutuplaşmış Golgi-ER ve tabanda çekirdek.',
      en: 'Polarized absorptive cell with apical actin microvilli, tight junctions, supranuclear Golgi, and basal nucleus.',
      fa: 'سلول قطبی‌شده با میکروویلی‌های راسی، اتصالات محکم و هسته قاعده‌ای.',
      ar: 'خلية مستقطبة بزغيبات قميّة وروابط محكمة ونواة قاعدية.',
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
    title: { tr: 'Fotosentetik Alg Hücresi (Chlamydomonas)', en: 'Photosynthetic Alga (Chlamydomonas)', fa: 'سلول جلبک فتوسنتزکننده', ar: 'خلية طحلب ضوئي (Chlamydomonas)' },
    subtitle: {
      tr: 'Kadeh biçimli dev kloroplast ve pirenoid merkezi, fototaktik göz lekesi, çekirdek, kontraktil koful ve iki ön kamçıyla hareket eden tek hücreli alg.',
      en: 'Unicellular green alga combining a giant cup-shaped chloroplast + pyrenoid, photoreceptive eyespot, nucleus, and twin anterior flagella.',
      fa: 'جلبک تک‌سلولی با کلروپلاست فنجانی بزرگ، پیرنوئید، لکه چشمی و دو تاژک.',
      ar: 'طحلب وحيد الخلية يجمع بين بلاستيدة فنجانية كبيرة وبقعة عينية وسوطين.',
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
    name: { tr: 'Dış Zar (Outer Membrane)', en: 'Outer Chloroplast Membrane', fa: 'غشای بیرونی کلروپلاست', ar: 'الغشاء الخارجي للبلاستيدة' },
    structure: {
      tr: 'Porin kanalları içeren, küçük iyon ve metabolitlere büyük ölçüde geçirgen düz fosfolipit çift katmanı.',
      en: 'Smooth lipid bilayer studded with wide β-barrel porin channels permeable to small solutes (<10 kDa).',
      fa: 'دولایه لیپیدی صاف دارای کانال‌های پورین.',
      ar: 'طبقة ثنائية الدهون الملساء المزودة بقنوات البورين.',
    },
    role: {
      tr: 'Kloroplastı sitozolden ayırır ve nükleer kodlanmış kloroplast proteinlerinin TOC kompleksiyle içeri alınmasını başlatır.',
      en: 'Separates the plastid from cytosol and initiates import of nucleus-encoded proteins via TOC translocons.',
      fa: 'جداسازی پلاستید از سیتوزول و آغاز ورود پروتئین‌ها.',
      ar: 'يفصل البلاستيدة عن السيتوسول وينظم دخول البروتينات.',
    },
    stageLink: 'overview',
  },
  {
    id: 'inner-membrane',
    colorHex: '#22c55e',
    colorInt: 0x22c55e,
    name: { tr: 'İç Zar & Zarlar Arası Boşluk', en: 'Inner Membrane & Intermembrane Space', fa: 'غشای درونی و فضای بین‌غشایی', ar: 'الغشاء الداخلي والحيز بين الغشائين' },
    structure: {
      tr: 'Dış zarın altında yer alan seçici geçirgen bariyer ve iki zar arasındaki ~10–20 nm boşluk.',
      en: 'Highly selective permeability barrier enclosing the stroma, separated from the outer membrane by a 10–20 nm intermembrane space.',
      fa: 'سد انتخابی پیرامون استروما با فضای ۱۰ تا ۲۰ نانومتری بین دو غشا.',
      ar: 'حاجز انتقائي النفاذية يحيط بالسدى ويفصل الغشائين.',
    },
    role: {
      tr: 'Trioz fosfat / ortofosfat taşıyıcılarıyla fotosentez ürünlerinin sitozole çıkışını sıkı biçimde düzenler.',
      en: 'Strictly regulates metabolite export (triose-phosphate/phosphate antiporter) and TIC protein import.',
      fa: 'کنترل دقیق خروج تریوز فسفات‌ها به سیتوزول.',
      ar: 'ينظم بدقة تصدير الفوسفات الثلاثية إلى السيتوسول.',
    },
    stageLink: 'overview',
  },
  {
    id: 'stroma',
    colorHex: '#84cc16',
    colorInt: 0x84cc16,
    name: { tr: 'Stroma (Sıvı Matriks)', en: 'Stroma', fa: 'استروما (بستره)', ar: 'السدى (الحشوة السائلة)' },
    structure: {
      tr: 'İç zarın içini dolduran, pH ~8.0 alkali özellikte enzim, cpDNA halkaları ve 70S ribozom zengini sıvı ortam.',
      en: 'Alkaline (pH ~8.0 in light) enzyme-rich aqueous compartment surrounding thylakoids, housing RuBisCO, circular cpDNA, and 70S ribosomes.',
      fa: 'محیط آبی قلیایی سرشار از آنزیم روبیسکو، cpDNA حلقوی و ریبوزوم‌های 70S.',
      ar: 'الوسط السائل القلوي الغني بإنزيم روبيسكو وcpDNA والريبوسومات 70S.',
    },
    role: {
      tr: 'Işığa bağımlı tepkimelerde üretilen ATP ve NADPH’ı kullanarak Calvin-Benson döngüsüyle CO₂’yi G3P şekerine bağlar.',
      en: 'Site of the Calvin-Benson Cycle: RuBisCO fixes CO₂ into 3-PGA and reduces it to G3P using ATP & NADPH.',
      fa: 'محل انجام چرخه کالوین-بنسون و تثبیت CO₂ به قند.',
      ar: 'موقع حلقة كالفن-بنسون لتثبيت CO₂ وبناء السكريات.',
    },
    stageLink: 'calvin',
  },
  {
    id: 'thylakoid-grana',
    colorHex: '#059669',
    colorInt: 0x059669,
    name: { tr: 'Tilakoit Zarları, Grana & Stroma Lamelleri', en: 'Thylakoid Membranes, Grana & Stroma Lamellae', fa: 'غشاهای تیلاکوئید، گرانا و لاملاها', ar: 'أغشية الثايلاكويد والغرانا والصفائح' },
    structure: {
      tr: 'Bozuk para yığını gibi dizilmiş yassı disk keseler (grana) ile bu yığınları birleştiren stroma lamelleri (ara köprüler); içinde asidik tilakoit lümeni bulunur.',
      en: 'Coin-like stacked thylakoid discs (grana) bridged by unstacked stroma lamellae, enclosing a continuous acidic thylakoid lumen.',
      fa: 'دیسک‌های روی‌هم‌چیده تیلاکوئیدی (گرانا) متصل با پل‌های استرومایی و فضای درونی لومن.',
      ar: 'أقراص ثايلاكويد مكدسة (غرانا) متصلة بصفائح السدى وتحيط بتجويف الثايلاكويد.',
    },
    role: {
      tr: 'Işığa bağımlı reaksiyonların merkezi: PSII, Plastoquinon, Sitokrom b6f, Plastocyanin, PSI ve ATP sentaz komplekslerini taşır.',
      en: 'Hosts Photosystems II & I, electron transport chain, and ATP synthase rotor for light-driven photophosphorylation.',
      fa: 'جایگاه فتوسیستم‌های I و II، زنجیره انتقال الکترون و ATP سنتاز.',
      ar: 'مقر الأنظمة الضوئية I وII وسلسلة نقل الإلكترون وإنزيم ATP سينثاز.',
    },
    stageLink: 'light',
  },
  {
    id: 'thylakoid-lumen',
    colorHex: '#38bdf8',
    colorInt: 0x38bdf8,
    name: { tr: 'Tilakoit Lümeni (H⁺ Proton Havuzu)', en: 'Thylakoid Lumen (H⁺ Reservoir)', fa: 'لومن تیلاکوئید (مخزن پروتون)', ar: 'تجويف الثايلاكويد (خزان البروتونات)' },
    structure: {
      tr: 'Tüm grana ve stroma lamellerinin içinde yer alan kesintisiz tek iç boşluk (aydınlıkta pH ~5.5’e düşer).',
      en: 'Continuous internal aqueous cavity enclosed by the thylakoid membrane (acidifies to pH ~5.5 under illumination).',
      fa: 'حفره درونی پیوسته درون تیلاکوئید که در روشنایی اسیدی می‌شود.',
      ar: 'تجويف داخلي متصل يزداد حموضة أثناء الإضاءة بتراكم أيونات H⁺.',
    },
    role: {
      tr: 'Su fotolizinden ve Sitokrom b6f pompalarından gelen H⁺ iyonlarını biriktirerek ATP sentazı döndüren proton itici gücü (ΔpH) yaratır.',
      en: 'Accumulates H⁺ from H₂O photolysis and Cyt b6f pumping to power rotary photophosphorylation via ATP synthase.',
      fa: 'انباشت پروتون برای چرخاندن توربین ATP سنتاز.',
      ar: 'يجمع البروتونات لدفع توربين ATP سينثاز.',
    },
    stageLink: 'light',
  },
  {
    id: 'chlorophyll-complex',
    colorHex: '#eab308',
    colorInt: 0xeab308,
    name: { tr: 'Klorofil & Karotenoid Anten Kompleksleri', en: 'Chlorophyll & Carotenoid Pigments', fa: 'کمپلکس‌های کلروفیل و کاروتنوئید', ar: 'معقدات الكلوروفيل والكاروتينات' },
    structure: {
      tr: 'Merkezinde Mg²⁺ taşıyan porfirin halkalı klorofil-a/b molekülleri ve fotokoruyucu yardımcı karotenoidlerden oluşan LHC anten kümeleri.',
      en: 'Light-Harvesting Complexes packing Mg²⁺-centered chlorophyll a/b tetrapyrroles and photoprotective carotenoids.',
      fa: 'کلروفیل‌های a/b دارای منیزیم و کاروتنوئیدهای محافظ نوری.',
      ar: 'جزيئات الكلوروفيل المحتوية على المغنيسيوم مع أصباغ الكاروتين.',
    },
    role: {
      tr: 'Mavi (~430–470 nm) ve kırmızı (~640–680 nm) fotonları soğurup reaksiyon merkezlerine (P680 ve P700) rezonans enerjisi aktarır.',
      en: 'Absorbs red and blue photons and funnels excitation energy to P680 (PSII) and P700 (PSI) reaction centers.',
      fa: 'جذب فوتون‌های آبی و قرمز و انتقال انرژی برانگیختگی به مراکز واکنش P680 و P700.',
      ar: 'يمتص الفوتونات الزرقاء والحمراء ويوجه الطاقة لمراكز التفاعل P680 وP700.',
    },
    stageLink: 'light',
  },
  {
    id: 'starch-cpdna',
    colorHex: '#f1f5f9',
    colorInt: 0xf1f5f9,
    name: { tr: 'Nişasta Granülleri, Plastoglobül & cpDNA', en: 'Starch Granules, Plastoglobules & cpDNA', fa: 'دانه‌های نشاسته، پلاستوگلوبول و cpDNA', ar: 'حبيبات النشا وcpDNA' },
    structure: {
      tr: 'Stroma içinde depolanan geçici asimilasyon nişastası tanecikleri, lipit damlacıkları (plastoglobüller) ve halkasal ~120–160 kb kloroplast DNA’sı.',
      en: 'Daytime transient starch grains, lipoprotein plastoglobules, and circular ~150 kbp cpDNA nucleoids.',
      fa: 'دانه‌های نشاسته موقت، قطرات لیپیدی و DNA حلقوی کلروپلاست.',
      ar: 'حبيبات النشا المؤقتة والقطيرات الدهنية والحمض النووي الحلقي للبلاستيدة.',
    },
    role: {
      tr: 'Fazla üretilen G3P’yi gündüz nişasta olarak depolar (gece solunuma verir); cpDNA endosimbiyotik kökeni kanıtlayarak kendi proteinlerinin bir kısmını kodlar.',
      en: 'Stores daytime excess photosynthate as starch and encodes core photosystem subunits on its prokaryotic-type genome.',
      fa: 'ذخیره مازاد قند روزانه به‌شکل نشاسته و کدگذاری زیرواحدهای اصلی فتوسنتز.',
      ar: 'يخزن فائض السكر نهاراً كنشا ويشفر وحدات الأنظمة الضوئية.',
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
    title: { tr: '1. Foton Soğurulması & PSII (P680) Uyarılması', en: '1. Photon Capture & PSII (P680) Excitation', fa: '۱. جذب فوتون و برانگیختگی PSII', ar: '1. امتصاص الفوتون وإثارة PSII' },
    equation: 'hν (680 nm) + P680 → P680* → P680⁺ + e⁻',
    description: {
      tr: 'Tilakoit zarındaki anten klorofil kompleksi ışık fotonlarını yakalar; P680 merkezindeki bir elektron yüksek enerji seviyesine sıçrayarak birincil elektron alıcısı feofitine aktarılır.',
      en: 'Antenna chlorophylls absorb 680 nm photons, exciting P680* to donate a high-energy electron to pheophytin.',
      fa: 'کلروفیل آنتن فوتون را جذب کرده و الکترون برانگیخته را به زنجیره انتقال می‌دهد.',
      ar: 'تمتص أصباغ الهوائي الفوتون وتنقل إلكتروناً عالي الطاقة من P680.',
    },
  },
  {
    id: 'ps-light-2',
    phaseGroup: 'light',
    order: 2,
    highlightPartId: 'thylakoid-lumen',
    title: { tr: '2. Suyun Fotolizi ve O₂ Açığa Çıkması', en: '2. Water Photolysis & O₂ Evolution', fa: '۲. فتولیز آب و رهایش اکسیژن', ar: '2. التحلل الضوئي للماء وإطلاق O₂' },
    equation: '2 H₂O → O₂↑ + 4 H⁺ (lumen) + 4 e⁻',
    description: {
      tr: 'PSII’nin lümen tarafındaki Mn₄CaO₅ su parçalama kompleksi elektron açığını kapatmak için suyu parçalar; lümene H⁺ salınır ve atmosfere O₂ verilir.',
      en: 'The oxygen-evolving Mn₄CaO₅ cluster on the lumenal side splits water to replenish P680⁺, releasing H⁺ into the lumen and O₂ gas.',
      fa: 'کمپلکس تجزیه آب در لومن، آب را شکسته و پروتون و اکسیژن آزاد می‌کند.',
      ar: 'يشطر معقد تحرير الأكسجين جزيئات الماء لتعويض الإلكترونات وإطلاق الأكسجين.',
    },
  },
  {
    id: 'ps-light-3',
    phaseGroup: 'light',
    order: 3,
    highlightPartId: 'thylakoid-grana',
    title: { tr: '3. Elektron Taşıma Zinciri & H⁺ Pompalama', en: '3. Electron Transport Chain & Cyt b6f Proton Pumping', fa: '۳. زنجیره انتقال الکترون و پمپ پروتون', ar: '3. سلسلة نقل الإلكترون وضخ البروتونات' },
    equation: 'PQH₂ → Cytochrome b6f → Plastocyanin (PC) (+ H⁺ into lumen)',
    description: {
      tr: 'Plastokinon (PQ) ve Sitokrom b6f kompleksi üzerinden elektronlar taşınırken açığa çıkan enerjiyle stromadan tilakoit lümenine ek H⁺ protonları pompalanır.',
      en: 'Electrons flow through plastoquinone and Cytochrome b6f, driving active translocation of additional H⁺ protons from stroma to lumen.',
      fa: 'الکترون‌ها از PQ و سیتوکروم b6f عبور کرده و پروتون‌های بیشتری به لومن پمپ می‌شوند.',
      ar: 'تُضخ بروتونات إضافية إلى تجويف الثايلاكويد أثناء مرور الإلكترونات.',
    },
  },
  {
    id: 'ps-light-4',
    phaseGroup: 'light',
    order: 4,
    highlightPartId: 'thylakoid-lumen',
    title: { tr: '4. Kemiosmoz & ATP Sentaz Fotofosforilasyonu', en: '4. Chemiosmosis & ATP Synthase Rotary Synthesis', fa: '۴. شیمی‌اسمز و سنتز ATP', ar: '4. الأسموزية الكيميائية وتخليق ATP' },
    equation: 'H⁺ (lumen → stroma) + ADP + Pᵢ → ATP',
    description: {
      tr: 'Tilakoit lümeninde biriken H⁺ iyonları elektrokimyasal gradyan boyunca CF₀CF₁ ATP sentaz türbininden stromaya akarak ADP + Pᵢ’den ATP sentezler.',
      en: 'Accumulated lumenal H⁺ protons rush down the ΔpH gradient through the rotary CF₀CF₁ ATP synthase complex into the stroma, driving ATP synthesis.',
      fa: 'عبور پروتون‌ها از توربین ATP سنتاز به سمت استروما باعث تولید ATP می‌شود.',
      ar: 'يتدفق الهيدروجين عبر توربين ATP سينثاز ليحفز تكوين ATP في السدى.',
    },
  },
  {
    id: 'ps-light-5',
    phaseGroup: 'light',
    order: 5,
    highlightPartId: 'stroma',
    title: { tr: '5. PSI (P700), Ferredoksin ve NADPH Oluşumu', en: '5. PSI (P700), Ferredoxin & NADPH Reduction', fa: '۵. فتوسیستم I و تولید NADPH', ar: '5. النظام الضوئي I وتكوين NADPH' },
    equation: 'NADP⁺ + 2 e⁻ + H⁺ (stroma) → NADPH',
    description: {
      tr: 'Plastosiyanin’den gelen elektron P700 (700 nm)’de yeniden uyarılır; Ferredoksin ve FNR enzimi aracılığıyla stromadaki NADP⁺ indirgenerek yüksek enerjili NADPH oluşur.',
      en: 'PSI (P700) re-excites electrons from plastocyanin and passes them via Ferredoxin and FNR to reduce NADP⁺ into NADPH in the stroma.',
      fa: 'الکترون‌های PSI پس از برانگیختگی مجدد، NADP⁺ را به NADPH کاهش می‌دهند.',
      ar: 'تُعاد إثارة الإلكترونات في PSI لاختزال NADP⁺ إلى NADPH في السدى.',
    },
  },
  {
    id: 'ps-calvin-1',
    phaseGroup: 'calvin',
    order: 6,
    highlightPartId: 'stroma',
    title: { tr: '6. Karbon Sabitleme (RuBisCO & RuBP)', en: '6. Carbon Fixation (RuBisCO + 3 CO₂)', fa: '۶. تثبیت کربن توسط آنزیم روبیسکو', ar: '6. تثبيت الكربون بإنزيم روبيسكو' },
    equation: '3 CO₂ + 3 RuBP (5C) —(RuBisCO)→ 6 × 3-PGA (3C)',
    description: {
      tr: 'Stromadaki RuBisCO enzimi atmosferik CO₂’yi 5 karbonlu RuBP’ye bağlar; kararsız 6C ara ürünü hemen iki adet 3-fosfogliserat (3-PGA) molekülüne bölünür.',
      en: 'In the stroma, RuBisCO attaches CO₂ to 5-carbon RuBP; the unstable 6C intermediate splits instantly into six 3-carbon 3-PGA molecules.',
      fa: 'روبیسکو دی‌اکسید کربن را به RuBP پنج‌کربنی متصل کرده و 3-PGA می‌سازد.',
      ar: 'يربط إنزيم روبيسكو CO₂ مع RuBP لتكوين ستة جزيئات 3-PGA.',
    },
  },
  {
    id: 'ps-calvin-2',
    phaseGroup: 'calvin',
    order: 7,
    highlightPartId: 'stroma',
    title: { tr: '7. İndirgenme (ATP & NADPH Tüketimi → G3P)', en: '7. Reduction Phase (ATP + NADPH → G3P)', fa: '۷. مرحله احیا و تولید قند G3P', ar: '7. مرحلة الاختزال وتكوين الغليسرالدهيد ثلاثي الفوسفات' },
    equation: '6 × 3-PGA + 6 ATP + 6 NADPH → 6 × G3P + 6 ADP + 6 NADP⁺',
    description: {
      tr: 'Işık reaksiyonlarından gelen ATP fosfat grubunu, NADPH ise yüksek enerjili elektronları verir; 3-PGA yüksek enerjili şeker fosfatı G3P’ye indirgenir.',
      en: 'ATP phosphorylates and NADPH reduces 3-PGA into Glyceraldehyde-3-phosphate (G3P), converting solar energy into chemical bond energy.',
      fa: 'با مصرف ATP و NADPH حاصل از مرحله نوری، 3-PGA به قند سه‌کربنی G3P تبدیل می‌شود.',
      ar: 'يُستهلك ATP وNADPH لاختزال 3-PGA إلى سكر G3P عالي الطاقة.',
    },
  },
  {
    id: 'ps-calvin-3',
    phaseGroup: 'calvin',
    order: 8,
    highlightPartId: 'starch-cpdna',
    title: { tr: '8. Net G3P Çıkışı & RuBP Yenilenmesi', en: '8. Net G3P Export & RuBP Regeneration', fa: '۸. خروج خالص G3P و بازسازی RuBP', ar: '8. تصدير G3P الصافي وإعادة بناء RuBP' },
    equation: '1 G3P → ½ Glucose / Starch  |  5 G3P + 3 ATP → 3 RuBP',
    description: {
      tr: 'Üretilen 6 G3P’nin yalnızca 1’i glikoz, sükroz veya nişasta sentezi için döngüden ayrılır; kalan 5 G3P ise 3 ek ATP harcanarak yeniden RuBP’ye dönüştürülür.',
      en: '1 net G3P exits to synthesize glucose/sucrose/starch, while the remaining 5 G3P molecules consume 3 ATP to regenerate 3 RuBP acceptors.',
      fa: '۱ مولکول G3P برای ساخت گلوکز/نشاسته خارج می‌شود و ۵ مولکول باقی‌مانده RuBP را بازسازی می‌کنند.',
      ar: 'يخرج جزيء G3P صافي لبناء الغلوكوز والنشا، وتُستهلك 3 ATP لتجديد RuBP.',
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
    name: { tr: '1. İnterfaz (G1 → S → G2)', en: '1. Interphase (G1 / S / G2)', fa: '۱. اینترفاز (G1 / S / G2)', ar: '1. الطور البيني (G1 / S / G2)' },
    ploidy: '2n = 4',
    chromatidsPerCell: '4 → 8 (S fazı sonrası)',
    dnaAmount: '2C → 4C',
    nuclearEnvelope: { tr: 'Sağlam çekirdek zarı + belirgin çekirdekçik', en: 'Intact nuclear envelope + visible nucleolus', fa: 'پوشش هسته سالم و هستک آشکار', ar: 'غلاف نووي سليم ونوية واضحة' },
    spindleState: { tr: 'Sentrozom eşlenmesi gerçekleşti (2 sentrozom)', en: 'Centrosome duplicated; radial interphase microtubules', fa: 'سانتروزوم همانندسازی شده است', ar: 'تضاعف الجسيم المركزي' },
    chromosomeBehavior: {
      tr: 'DNA gevşek kromatin halindedir; S fazında yarı korunumlu eşlenmeyle her kromozom iki kardeş kromatitten oluşur.',
      en: 'Chromatin remains decondensed; S-phase semi-conservative replication pairs sister chromatids via cohesin rings.',
      fa: 'DNA در حالت کروماتین باز است و در فاز S دو کروماتید خواهری ساخته می‌شوند.',
      ar: 'يتضاعف DNA في طور S فتتكوّن كروماتيدات شقيقة مرتبطة بالكوهيسين.',
    },
    scientificNote: {
      tr: 'G1/S ve G2/M kontrol noktalarında DNA hasarı varsa siklin-bağımlı kinazlar (CDK) döngüyü durdurur.',
      en: 'G1/S and G2/M checkpoints halt progression via p53/CDK pathways if DNA damage persists.',
      fa: 'نقاط وارسی G1 و G2 پیش از ورود به میتوز سلامت DNA را می‌سنجند.',
      ar: 'تفحص نقاط التفتيش G1 وG2 سلامة DNA قبل بدء الانقسام.',
    },
  },
  {
    id: 'mit-prophase',
    mode: 'mitosis',
    order: 2,
    name: { tr: '2. Profaz', en: '2. Prophase', fa: '۲. پروفاز', ar: '2. الطور التمهيدي' },
    ploidy: '2n = 4',
    chromatidsPerCell: '8 (4 X-kromozom)',
    dnaAmount: '4C',
    nuclearEnvelope: { tr: 'Çekirdekçik kaybolur; zar fosforilasyonla çözülmeye başlar', en: 'Nucleolus disappears; nuclear envelope intact until late prophase', fa: 'ناپدید شدن هستک و تراکم کروموزوم‌ها', ar: 'تختفي النوية وتبدأ الكروموسومات بالتكثف' },
    spindleState: { tr: 'Sentrozomlar zıt kutuplara göç eder, iğ iplikleri uzar', en: 'Centrosomes migrate apart nucleating mitotic asters', fa: 'مهاجرت سانتروزوم‌ها به قطب‌های مقابل', ar: 'يتهاجر الجسيمان المركزيان نحو القطبين' },
    chromosomeBehavior: {
      tr: 'Kondensin kompleksleri kromatini yoğunlaştırır; her biri sentromerden birleşik iki kardeş kromatitten oluşan belirgin X şekilli kromozomlar görünür.',
      en: 'Condensins compact chromatin into discrete duplicated chromosomes joined at centromeres.',
      fa: 'کروموزوم‌های مضاعف به‌شکل X متراکم و قابل مشاهده می‌شوند.',
      ar: 'يتكثف الكروماتين إلى كروموسومات واضحة ذات كروماتيدين شقيقين.',
    },
    scientificNote: {
      tr: 'Prokaryotlarda mitoz yoktur; bakteriler iğ ipliği yerine FtsZ halkası ve oriC ayrışmasıyla ikiye bölünür.',
      en: 'Prokaryotes lack mitosis and spindle microtubules; they divide by FtsZ-mediated binary fission.',
      fa: 'پروکاریوت‌ها میتوز ندارند و با تقسیم دوتایی تکثیر می‌شوند.',
      ar: 'بدائيات النوى لا تخضع للانقسام المتساوي بل للانشطار الثنائي.',
    },
  },
  {
    id: 'mit-prometaphase',
    mode: 'mitosis',
    order: 3,
    name: { tr: '3. Prometafaz', en: '3. Prometaphase', fa: '۳. پرومتافاز', ar: '3. طليعة الطور الاستوائي' },
    ploidy: '2n = 4',
    chromatidsPerCell: '8 (4 X-kromozom)',
    dnaAmount: '4C',
    nuclearEnvelope: { tr: 'Nükleer laminlerin fosforilasyonuyla çekirdek zarı parçalanır', en: 'Nuclear envelope breaks down into vesicles', fa: 'تجزیه پوشش هسته به وزیکول‌ها', ar: 'يتفكك الغلاف النووي إلى حويصلات' },
    spindleState: { tr: 'Kinetokor mikrotübülleri sentromer kinetokorlarına yakalanır', en: 'Spindle microtubules capture sister kinetochores from opposite poles', fa: 'اتصال میکروتوبول‌های دوک به کینتوکورها', ar: 'ترتبط خيوط المغزل بالسنتروميرات من القطبين' },
    chromosomeBehavior: {
      tr: 'Zıt kutuplardan gelen iğ ipliklerinin çekme dengesiyle kromozomlar hücrenin ortasına doğru salınarak hareket eder.',
      en: 'Bipolar tension pulls captured sister chromatid pairs toward the cell equator.',
      fa: 'تنش دو قطبی کروموزوم‌ها را به‌سمت صفحه استوایی هدایت می‌کند.',
      ar: 'الشد المتوازن من القطبين يوجه الكروموسومات نحو خط الاستواء.',
    },
    scientificNote: {
      tr: 'Her kromozomun iki kardeş kinetokoru farklı kutuptan gelen iğ ipliklerine bağlanmalıdır (amfitelik bağlanma).',
      en: 'Bi-oriented amphitelic attachment ensures equal chromosome segregation.',
      fa: 'اتصال دوقطبی صحیح از توزیع نابرابر کروموزوم جلوگیری می‌کند.',
      ar: 'الارتباط ثنائي القطبية الصحيح يمنع اختلال الصيغة الصبغية.',
    },
  },
  {
    id: 'mit-metaphase',
    mode: 'mitosis',
    order: 4,
    name: { tr: '4. Metafaz', en: '4. Metaphase', fa: '۴. متافاز', ar: '4. الطور الاستوائي' },
    ploidy: '2n = 4',
    chromatidsPerCell: '8 (4 X-kromozom)',
    dnaAmount: '4C',
    nuclearEnvelope: { tr: 'Tamamen dağılmış durumda', en: 'Dissolved', fa: 'کاملاً تجزیه‌شده', ar: 'متفكك بالكامل' },
    spindleState: { tr: 'Tam gerilimli metafaz iğ düzeneği', en: 'Maximal bipolar tension across metaphase spindle', fa: 'حداکثر کشش دوک تقسیم در صفحه استوایی', ar: 'أقصى شد متوازن على خيوط المغزل' },
    chromosomeBehavior: {
      tr: 'Tüm kromozomlar tek sıra halinde ekvatoral metafaz plağında dizilir; karyotip analizi için en net evredir.',
      en: 'Every chromosome aligns along the equatorial metaphase plate—the gold-standard stage for karyotyping.',
      fa: 'تمام کروموزوم‌ها روی صفحه استوایی ردیف می‌شوند؛ بهترین زمان تهیه کاریوتیپ.',
      ar: 'تصطف الكروموسومات في صفيحة الاستواء؛ أفضل مرحلة لفحص النمط النووي.',
    },
    scientificNote: {
      tr: 'İğ İpliği Kontrol Noktası (SAC): Tek bir kinetokor bile bağlanmamışsa APC/C kompleksi aktifleşmez ve anafaza geçilmez.',
      en: 'Spindle Assembly Checkpoint prevents premature anaphase until every kinetochore experiences tension.',
      fa: 'نقطه وارسی دوک تا اتصال کامل همه کینتوکورها اجازه آنافاز نمی‌دهد.',
      ar: 'تمنع نقطة التفتيش بدء الانفصال قبل ارتباط كل السنتروميرات.',
    },
  },
  {
    id: 'mit-anaphase',
    mode: 'mitosis',
    order: 5,
    name: { tr: '5. Anafaz', en: '5. Anaphase', fa: '۵. آنافاز', ar: '5. الطور الانفصالي' },
    ploidy: '2n → geçici 4n',
    chromatidsPerCell: '4 + 4 ayrışmış kromatit',
    dnaAmount: '4C (kutuplara 2C + 2C)',
    nuclearEnvelope: { tr: 'Yok', en: 'Absent', fa: 'ندارد', ar: 'غير موجود' },
    spindleState: { tr: 'Kinetokor iplikleri kısalır, kutup iplikleri hücreyi uzatır', en: 'Kinetochore microtubules shorten (Anaphase A) while polar microtubules elongate the cell (Anaphase B)', fa: 'کوتاه شدن رشته‌های کینتوکوری و طویل شدن رشته‌های قطبی', ar: 'تقصر خيوط الكينيتوكور وتستطيل الخيوط القطبية' },
    chromosomeBehavior: {
      tr: 'Separaz enzimi kohezin halkalarını keser; ayrılan kardeş kromatitlerin her biri artık bağımsız birer yavru kromozom olarak zıt kutuplara çekilir.',
      en: 'Separase cleaves cohesin; separated sister chromatids become independent daughter chromosomes migrating poleward.',
      fa: 'آنزیم سپاراز حلقه کوهزین را می‌برد و کروماتیدهای خواهری به‌سوی دو قطب کشیده می‌شوند.',
      ar: 'يشق إنزيم السيباراز حلقات الكوهيسين فتنفصل الكروماتيدات الشقيقة نحو القطبين.',
    },
    scientificNote: {
      tr: 'Mitoz anafazında ayrılan yapılar KARDEŞ KROMATİTLERDİR (Mayoz I anafazından temel farkı budur).',
      en: 'Mitosis Anaphase separates sister chromatids, whereas Meiosis I Anaphase separates homologous chromosomes.',
      fa: 'در آنافاز میتوز کروماتیدهای خواهری جدا می‌شوند، نه کروموزوم‌های همولوگ.',
      ar: 'تنفصل هنا الكروماتيدات الشقيقة بخلاف الطور الانفصالي الأول للانقسام المنصف.',
    },
  },
  {
    id: 'mit-telophase',
    mode: 'mitosis',
    order: 6,
    name: { tr: '6. Telofaz', en: '6. Telophase', fa: '۶. تلوفاز', ar: '6. الطور النهائي' },
    ploidy: '2 × (2n = 4)',
    chromatidsPerCell: '4 her çekirdekte',
    dnaAmount: '2C + 2C',
    nuclearEnvelope: { tr: 'İki kutupta yeni çift katmanlı çekirdek zarları ve çekirdekçikler yeniden kurulur', en: 'Twin nuclear envelopes and nucleoli reassemble around decondensing chromosomes', fa: 'بازسازی پوشش هسته و هستک در دو قطب', ar: 'إعادة تكوين غلافي النواة والنويتين عند القطبين' },
    spindleState: { tr: 'İğ iplikleri depolimerize olur', en: 'Mitotic spindle disassembles', fa: 'فروپاشی دوک تقسیم', ar: 'يتفكك المغزل الانقسامي' },
    chromosomeBehavior: {
      tr: 'Kromozomlar gevşeyerek yeniden ince kromatin ipliklerine dönüşür.',
      en: 'Chromosomes decondense back into transcriptionally active interphase chromatin.',
      fa: 'کروموزوم‌ها باز شده و به کروماتین فعال بازمی‌گردند.',
      ar: 'تنبسط الكروموسومات عائدة إلى هيئة الكروماتين.',
    },
    scientificNote: {
      tr: 'Karyokinez (çekirdek bölünmesi) tamamlanır; sitokinez telofazın sonuyla eşzamanlı ilerler.',
      en: 'Karyokinesis completes while cytokinesis pinches or partitions the cytoplasm.',
      fa: 'تقسیم هسته پایان می‌یابد و سیتوکینز هم‌زمان پیش می‌رود.',
      ar: 'يكتمل انقسام النواة بالتزامن مع انقسام السيتوبلازم.',
    },
  },
  {
    id: 'mit-cytokinesis',
    mode: 'mitosis',
    order: 7,
    name: { tr: '7. Sitokinez (Sitoplazma Bölünmesi)', en: '7. Cytokinesis', fa: '۷. سیتوکینز (تقسیم سیتوپلاسم)', ar: '7. انقسام السيتوبلازم' },
    ploidy: '2 × (2n = 4)',
    chromatidsPerCell: '4 (özdeş diploit yavrular)',
    dnaAmount: '2C ve 2C',
    nuclearEnvelope: { tr: 'Tamamen kurulmuş iki bağımsız çekirdek', en: 'Two complete interphase nuclei', fa: 'دو هسته کامل مستقل', ar: 'نواتان مستقلتان مكتملتان' },
    spindleState: { tr: 'Hayvanlarda aktin-miyozin kasılma halkası; bitkilerde orta lamel / hücre plağı', en: 'Animal contractile actomyosin cleavage furrow vs. plant Golgi-derived cell plate', fa: 'حلقه انقباضی در سلول جانوری؛ صفحه سلولی در گیاهان', ar: 'أخدود تفلج في الخلايا الحيوانية وصفيحة خلوية في النباتية' },
    chromosomeBehavior: {
      tr: 'Ana hücreyle birebir aynı genetik bilgiye sahip 2 diploit (2n) yavru hücre oluşur.',
      en: 'Yields two genetically identical diploid (2n) daughter cells.',
      fa: 'دو سلول دختری دیپلوئید (2n) کاملاً همسان پدید می‌آیند.',
      ar: 'تنتج خليتان ثنائيتا الصيغة (2n) متطابقتان وراثياً.',
    },
    scientificNote: {
      tr: 'Çok hücreli canlılarda büyüme, doku onarımı ve eşeysiz üremenin temel mekanizmasıdır.',
      en: 'Drives growth, tissue regeneration, and clonal somatic maintenance.',
      fa: 'اساس رشد، ترمیم بافت و تولیدمثل غیرجنسی است.',
      ar: 'أساس النمو وتجديد الأنسجة والتكاثر اللاجنسي.',
    },
  },

  // MEIOSIS I (5 phases)
  {
    id: 'mei1-interphase',
    mode: 'meiosis1',
    order: 1,
    name: { tr: '1. Mayoz Öncesi İnterfaz (S Fazı)', en: '1. Pre-Meiotic Interphase (S Phase)', fa: '۱. اینترفاز پیش از میوز (فاز S)', ar: '1. الطور البيني قبل المنصف (S)' },
    ploidy: '2n = 4',
    chromatidsPerCell: '4 → 8',
    dnaAmount: '2C → 4C',
    nuclearEnvelope: { tr: 'Sağlam çekirdek zarı', en: 'Intact nuclear envelope', fa: 'پوشش هسته سالم', ar: 'غلاف نووي سليم' },
    spindleState: { tr: 'Sentrozomlar eşlenir', en: 'Centrosomes duplicate', fa: 'سانتروزوم‌ها همانندسازی می‌شوند', ar: 'يتضاعف الجسيم المركزي' },
    chromosomeBehavior: {
      tr: 'DNA yalnızca Mayoz I öncesinde bir kez eşlenir; Mayoz I ile Mayoz II arasında tekrar DNA replikasyonu YAPILMAZ.',
      en: 'DNA replicates ONCE before Meiosis I (never again between Meiosis I and II).',
      fa: 'DNA فقط یک‌بار پیش از میوز I همانندسازی می‌شود و میان میوز I و II تکرار نمی‌شود.',
      ar: 'يتضاعف DNA مرة واحدة فقط قبل الانقسام المنصف الأول.',
    },
    scientificNote: {
      tr: 'Anne (pembe/kırmızı) ve baba (mavi/turkuaz) kökenli homolog kromozom çiftleri eşleşmeye hazırlanır.',
      en: 'Maternal and paternal homologous chromosome sets prepare for pairing.',
      fa: 'جفت‌های همولوگ مادری و پدری آماده جفت‌شدن می‌شوند.',
      ar: 'تستعد أزواج الكروموسومات المتماثلة الأبوية والأمومية للاقتران.',
    },
  },
  {
    id: 'mei1-prophase1',
    mode: 'meiosis1',
    order: 2,
    name: { tr: '2. Profaz I (Sinapsis, Kiyazma & Krossing-Over)', en: '2. Prophase I (Synapsis, Chiasma & Crossing-Over)', fa: '۲. پروفاز I (سیناپس و کراسینگ‌اور)', ar: '2. التمهيدي الأول (التشابك والعبور الوراثي)' },
    ploidy: '2n = 4 (2 Tetrat)',
    chromatidsPerCell: '8 (4’lü tetrat demetleri)',
    dnaAmount: '4C',
    nuclearEnvelope: { tr: 'Çekirdek zarı erimeye başlar', en: 'Nuclear envelope breaks down late in Prophase I', fa: 'شروع تجزیه پوشش هسته', ar: 'يبدأ تفكك الغلاف النووي' },
    spindleState: { tr: 'Sentrozomlar ayrılır, meyotik iğ kurulur', en: 'Meiotic spindle forms from poles', fa: 'تشکیل دوک میوزی', ar: 'يتكون المغزل المنصف' },
    chromosomeBehavior: {
      tr: 'SİNAPSİS ile homolog kromozomlar yan yana gelip 4 kromatitli TETRAT oluşturur. Kardeş olmayan kromatitler KİYAZMA noktalarında KROSSİNG-OVER ile parça değiştirerek rekombinant kromozomlar oluşturur!',
      en: 'SYNAPSIS aligns homologs into 4-chromatid TETRADS; non-sister chromatids form CHIASMATA and exchange alleles via CROSSING-OVER!',
      fa: 'کروموزوم‌های همولوگ در سیناپس تتراد می‌سازند و در کیاسما تبادل قطعه (کراسینگ‌اور) رخ می‌دهد!',
      ar: 'تصطف المتماثلات في رباعيات وتتبادل القطع الوراثية بالعبور عند نقاط التصالب!',
    },
    scientificNote: {
      tr: 'Krossing-over, aynı kromozom üzerindeki bağlı genleri yeniden düzenleyerek genetik çeşitliliğin başlıca kaynağını oluşturur.',
      en: 'Meiotic recombination generates novel allele combinations not present in either parent.',
      fa: 'کراسینگ‌اور منبع اصلی تنوع ژنتیکی گامت‌هاست.',
      ar: 'العبور الوراثي مصدر أساسي للتنوع الجيني في الأمشاج.',
    },
  },
  {
    id: 'mei1-metaphase1',
    mode: 'meiosis1',
    order: 3,
    name: { tr: '3. Metafaz I (Homolog Çiftlerin Rastgele Dizilimi)', en: '3. Metaphase I (Independent Assortment of Tetrads)', fa: '۳. متافاز I (آرایش تصادفی تترادها)', ar: '3. الاستوائي الأول (التوزيع الحر للرباعيات)' },
    ploidy: '2n = 4',
    chromatidsPerCell: '8',
    dnaAmount: '4C',
    nuclearEnvelope: { tr: 'Yok', en: 'Dissolved', fa: 'تجزیه‌شده', ar: 'متفكك' },
    spindleState: { tr: 'Bir homologun iki kardeş kinetokoru AYNI kutuptan iğ ipliğine bağlanır', en: 'Co-oriented sister kinetochores attach both chromatids of one homolog to the SAME pole', fa: 'هر همولوگ به یک قطب متصل می‌شود', ar: 'يرتبط كل كروموسوم متماثل بقطب واحد مقابل شريكه' },
    chromosomeBehavior: {
      tr: 'Mitozdan farklı olarak ekvator düzlemine tekli kromozomlar değil, HOMOLOG ÇİFTLER (tetratlar) karşılıklı iki sıra halinde dizilir; rastgele yönelim (Bağımsız Dağılım) burada gerçekleşir.',
      en: 'Homologous pairs (tetrads) straddle the equator in two rows; random maternal/paternal orientation drives Mendel’s Independent Assortment.',
      fa: 'تترادها دو طرف صفحه استوا قرار می‌گیرند و آرایش تصادفی آن‌ها تنوع می‌آفریند.',
      ar: 'تصطف الرباعيات على جانبي خط الاستواء مما يحقق التوزيع المستقل لمندل.',
    },
    scientificNote: {
      tr: 'İnsanda 23 homolog çifti için 2²³ ≈ 8.388.608 farklı kutupsal dizilim olasılığı vardır (krossing-over hariç).',
      en: 'Humans exhibit 2²³ (>8.3 million) possible Metaphase I alignment combinations even before crossing-over.',
      fa: 'در انسان بیش از ۸.۳ میلیون ترکیب ممکن در متافاز I وجود دارد.',
      ar: 'في الإنسان يوجد أكثر من 8.3 مليون احتمال للاصطفاف هنا.',
    },
  },
  {
    id: 'mei1-anaphase1',
    mode: 'meiosis1',
    order: 4,
    name: { tr: '4. Anafaz I (Homolog Kromozomların Ayrılması)', en: '4. Anaphase I (Homolog Separation)', fa: '۴. آنافاز I (جدایش کروموزوم‌های همولوگ)', ar: '4. الانفصالي الأول (انفصال المتماثلات)' },
    ploidy: '2n → kutuplara n (kromozom sayısı yarılanır)',
    chromatidsPerCell: '4 + 4 (kardeş kromatitler hâlâ bitişik)',
    dnaAmount: '4C → 2C + 2C',
    nuclearEnvelope: { tr: 'Yok', en: 'Absent', fa: 'ندارد', ar: 'غائب' },
    spindleState: { tr: 'Kiyazma çözülür, homologlar zıt kutuplara çekilir', en: 'Chiasmata resolve while centromeric cohesin remains protected by Shugoshin', fa: 'کروموزوم‌های همولوگ جدا می‌شوند اما کروماتیدهای خواهری به هم چسبیده می‌مانند', ar: 'تنفصل الكروموسومات المتماثلة وتبقى الكروماتيدات الشقيقة ملتصقة' },
    chromosomeBehavior: {
      tr: 'Kromozom sayısı bu evrede yarıya iner (2n=4 → n=2); ancak her kromozom hâlâ iki rekombinant kardeş kromatitten (X biçiminde) oluşur!',
      en: 'Ploidy halves as whole homologous chromosomes segregate poleward, with sister chromatids still joined at centromeres.',
      fa: 'تعداد کروموزوم‌ها نصف می‌شود (کاهشی)، ولی کروماتیدهای خواهری هنوز جدا نشده‌اند.',
      ar: 'ينتصف عدد الكروموسومات هنا مع بقاء الكروماتيدات الشقيقة متصلة بالسنترومير.',
    },
    scientificNote: {
      tr: 'Sentromerlerdeki kohezin Shugoshin proteini tarafından korunduğu için kardeş kromatitler Mayoz I’de ayrılmaz.',
      en: 'Shugoshin shields centromeric cohesin during Anaphase I so sister chromatids stay paired until Meiosis II.',
      fa: 'پروتئین شوگوشین از کوهزین سانترومری در میوز I محافظت می‌کند.',
      ar: 'يحمي بروتين شوغوشين الكوهيسين السنتروميري حتى الانقسام المنصف الثاني.',
    },
  },
  {
    id: 'mei1-telophase1',
    mode: 'meiosis1',
    order: 5,
    name: { tr: '5. Telofaz I & Sitokinez I (2 Haploit Ara Hücre)', en: '5. Telophase I & Cytokinesis I', fa: '۵. تلوفاز I و سیتوکینز I', ar: '5. النهائي الأول وانقسام السيتوبلازم' },
    ploidy: '2 × (n = 2) [eşlenmiş kromatitli]',
    chromatidsPerCell: '4 kromatit / hücre',
    dnaAmount: '2C ve 2C',
    nuclearEnvelope: { tr: 'Kısa süreli zar oluşabilir; interkinezde DNA eşlenmez', en: 'Transient nuclei reform; brief interkinesis with NO DNA synthesis', fa: 'تشکیل موقت هسته بدون همانندسازی DNA', ar: 'انقسام مؤقت دون تضاعف DNA في المرحلة البينية القصيرة' },
    spindleState: { tr: 'Mayoz I iği dağılır ve iki yavru hücre ayrılır', en: 'Cleavage splits cell into two haploid (n=2) cells containing recombinant X-chromosomes', fa: 'دو سلول هاپلوئید با کروموزوم‌های نوترکیب تشکیل می‌شوند', ar: 'تتشكل خليتان أحاديتان (n) تحوي كل منهما كروموسومات مأشوبة' },
    chromosomeBehavior: {
      tr: 'İki haploit (n = 2) hücre oluşur; ancak kromozomlar hâlâ ikişer kromatitli olduğu için Mayoz II ile kardeş kromatitler ayrılmalıdır.',
      en: 'Two haploid cells exist (n=2), each carrying recombinant duplicated chromosomes ready for Meiosis II.',
      fa: 'دو سلول n کروموزومی آماده ورود به میوز II می‌شوند.',
      ar: 'تنتج خليتان أحاديتان تدخلان الانقسام المنصف الثاني لفصل الكروماتيدات.',
    },
    scientificNote: {
      tr: 'Mayoz I indirgenme (redüksiyon) bölünmesidir çünkü kromozom sayısı 2n’den n’ye düşer.',
      en: 'Meiosis I is the reductional division reducing chromosome number from 2n to n.',
      fa: 'میوز I تقسیم کاهشی است.',
      ar: 'الانقسام المنصف الأول هو الانقسام الاختزالي.',
    },
  },

  // MEIOSIS II (4 phases)
  {
    id: 'mei2-prophase2',
    mode: 'meiosis2',
    order: 1,
    name: { tr: '6. Profaz II (İki Haploit Hücrede Hazırlık)', en: '6. Prophase II', fa: '۶. پروفاز II', ar: '6. التمهيدي الثاني' },
    ploidy: '2 × (n = 2)',
    chromatidsPerCell: '4 / hücre',
    dnaAmount: '2C / hücre',
    nuclearEnvelope: { tr: 'Varsa zar yeniden erir', en: 'Nuclear envelopes break down in both haploid cells', fa: 'تجزیه پوشش هسته در هر دو سلول', ar: 'يتفكك الغلاف النووي في الخليتين' },
    spindleState: { tr: 'Yeni sentrozom çiftleri yeni eksenle kutuplara gider', en: 'New spindle apparatus forms perpendicular to Meiosis I axis', fa: 'تشکیل دوک جدید در هر دو سلول', ar: 'يتكون مغزل جديد في كل خلية' },
    chromosomeBehavior: {
      tr: 'Krossing-over geçirmiş rekombinant X kromozomları yeniden yoğunlaşır; DNA miktarı artmaz.',
      en: 'Recombinant sister-chromatid pairs recondense cleanly without intervening DNA replication.',
      fa: 'کروموزوم‌های نوترکیب مجدداً متراکم می‌شوند.',
      ar: 'تتكثف الكروموسومات المأشوبة مجدداً دون تضاعف.',
    },
    scientificNote: {
      tr: 'Mayoz II mekanik olarak haploit bir hücrede gerçekleşen mitoza benzer.',
      en: 'Mechanistically, Meiosis II parallels equational mitosis in haploid cells.',
      fa: 'میوز II از نظر مکانیکی شبیه میتوز در سلول‌های هاپلوئید است.',
      ar: 'يشبه الانقسام المنصف الثاني الانقسام المتساوي في آلية فصل الكروماتيدات.',
    },
  },
  {
    id: 'mei2-metaphase2',
    mode: 'meiosis2',
    order: 2,
    name: { tr: '7. Metafaz II', en: '7. Metaphase II', fa: '۷. متافاز II', ar: '7. الاستوائي الثاني' },
    ploidy: '2 × (n = 2)',
    chromatidsPerCell: '4 / hücre',
    dnaAmount: '2C / hücre',
    nuclearEnvelope: { tr: 'Yok', en: 'Absent', fa: 'ندارد', ar: 'غائب' },
    spindleState: { tr: 'Kardeş kinetokorlar zıt kutuplara bağlanır', en: 'Bipolar attachment to sister kinetochores in both cells', fa: 'اتصال دوقطبی به کینتوکورهای خواهری', ar: 'ارتباط ثنائي القطبية بالكروماتيدات الشقيقة' },
    chromosomeBehavior: {
      tr: 'İki haploit hücrenin her birinde n=2 kromozom tek sıra halinde ekvator düzlemine dizilir.',
      en: 'Haploid set of n=2 chromosomes lines up single-file along each cell’s metaphase plate.',
      fa: 'کروموزوم‌ها تک‌ردیفه در صفحه استوای هر سلول قرار می‌گیرند.',
      ar: 'تصطف الكروموسومات في صف واحد عند استواء كل خلية.',
    },
    scientificNote: {
      tr: 'Kardeş kromatitler krossing-over nedeniyle artık genetik olarak özdeş değildir; bu da ek çeşitlilik yaratır.',
      en: 'Because crossing-over modified one chromatid of each pair, Metaphase II orientation adds further variation.',
      fa: 'به دلیل کراسینگ‌اور، دو کروماتید خواهری دیگر همسان نیستند.',
      ar: 'بسبب العبور الوراثي لم تعد الكروماتيدات الشقيقة متطابقة تماماً.',
    },
  },
  {
    id: 'mei2-anaphase2',
    mode: 'meiosis2',
    order: 3,
    name: { tr: '8. Anafaz II (Kardeş Kromatitlerin Ayrılması)', en: '8. Anaphase II (Sister Chromatid Separation)', fa: '۸. آنافاز II (جدایش کروماتیدهای خواهری)', ar: '8. الانفصالي الثاني (انفصال الكروماتيدات الشقيقة)' },
    ploidy: 'n → 2 × n (her hücrede ayrışan kromatitler)',
    chromatidsPerCell: '2 + 2 / hücre',
    dnaAmount: '2C → C + C',
    nuclearEnvelope: { tr: 'Yok', en: 'Absent', fa: 'ندارد', ar: 'غائب' },
    spindleState: { tr: 'Sentromer kohezini kesilir, kromatitler zıt kutuplara çekilir', en: 'Centromeric cohesin is cleaved; sister chromatids migrate to opposite poles', fa: 'کوهزین بریده شده و کروماتیدها به دو قطب کشیده می‌شوند', ar: 'يُقطع الكوهيسين وتنفصل الكروماتيدات نحو الأقطاب' },
    chromosomeBehavior: {
      tr: 'Sentromerler bölünür ve rekombinant kardeş kromatitler bağımsız tek iplikli haploit kromozomlar olarak ayrılır.',
      en: 'Sister chromatids separate poleward as single-chromatid haploid chromosomes.',
      fa: 'کروماتیدهای خواهری به‌عنوان کروموزوم‌های تک‌کروماتیدی جدا می‌شوند.',
      ar: 'تنفصل الكروماتيدات الشقيقة لتصبح كروموسومات أحادية.',
    },
    scientificNote: {
      tr: 'Mayoz I’den farklı olarak burada kromozom sayısı değişmez (n → n); DNA miktarı ise 2C’den C’ye iner.',
      en: 'Chromosome number stays n while DNA content halves from 2C to 1C.',
      fa: 'تعداد کروموزوم ثابت (n) می‌ماند ولی مقدار DNA نصف می‌شود.',
      ar: 'يبقى عدد الكروموسومات n بينما ينتصف محتوى DNA إلى النصف.',
    },
  },
  {
    id: 'mei2-telophase2',
    mode: 'meiosis2',
    order: 4,
    name: { tr: '9. Telofaz II & Sitokinez (4 Genetik Farklı Gamet)', en: '9. Telophase II & Cytokinesis (4 Haploid Cells)', fa: '۹. تلوفاز II و تشکیل ۴ سلول هاپلوئید', ar: '9. النهائي الثاني وتكوين 4 خلايا أحادية الصيغة' },
    ploidy: '4 × (n = 2) [Haploit]',
    chromatidsPerCell: '2 / gamet',
    dnaAmount: '1C (4 genetik açıdan farklı gamet)',
    nuclearEnvelope: { tr: '4 yeni haploit çekirdekte zar yeniden oluşur', en: 'Four nuclear envelopes reform around haploid sets', fa: 'تشکیل ۴ هسته هاپلوئید جدید', ar: 'تتكوّن أربعة أغلفة نووية جديدة' },
    spindleState: { tr: 'İğ iplikleri tamamen kaybolur, 4 hücre ayrılır', en: 'Cytokinesis yields four genetically distinct haploid gametes (sperm/ova or spores)', fa: 'تشکیل ۴ گامت هاپلوئید متمایز از نظر ژنتیکی', ar: 'انقسام السيتوبلازم لإنتاج 4 أمشاج أحادية متباينة وراثياً' },
    chromosomeBehavior: {
      tr: 'Sonuçta başlangıçtaki 2n=4 hücreden her biri n=2 kromozomlu ve krossing-over + bağımsız dağılım nedeniyle genetik olarak birbirinden farklı 4 haploit hücre oluşur.',
      en: 'Produces 4 genetically unique haploid (n=2) cells ready for fertilization or spore dispersal.',
      fa: 'تولید ۴ سلول هاپلوئید غیرهمسان آماده لقاح.',
      ar: 'تنتج 4 خلايا أحادية (n) فريدة وراثياً جاهزة للإخصاب.',
    },
    scientificNote: {
      tr: 'Döllenmede iki n=23 gamet birleştiğinde türün 2n=46 kromozom sayısı sabit tutulur.',
      en: 'Restores species ploidy (n + n → 2n) upon fertilization across generations.',
      fa: 'با لقاح دو گامت هاپلوئید، تعداد کروموزوم گونه در نسل‌ها ثابت می‌ماند.',
      ar: 'تستعيد عملية الإخصاب الصيغة الثنائية (2n) للنوع عبر الأجيال.',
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
    criterion: { tr: 'Bölünme Sayısı', en: 'Divisions', fa: 'تعداد تقسیم‌ها', ar: 'عدد الانقسامات' },
    mitosis: { tr: '1 çekirdek + 1 sitokinez', en: '1 nuclear + 1 cytoplasmic division', fa: '۱ تقسیم هسته و سیتوپلاسم', ar: 'انقسام نووي وخلوي واحد' },
    meiosis: { tr: '2 ardışık bölünme (Mayoz I + II)', en: '2 consecutive divisions (Meiosis I + II)', fa: '۲ تقسیم پی‌درپی (میوز I و II)', ar: 'انقسامان متتاليان (الأول والثاني)' },
  },
  {
    criterion: { tr: 'Oluşan Hücre Sayısı & Ploidi', en: 'Daughter Cells & Ploidy', fa: 'تعداد و پلوئیدی سلول‌ها', ar: 'الخلايا الناتجة والصيغة' },
    mitosis: { tr: '2 diploit (2n → 2n) hücre', en: '2 diploid (2n → 2n) cells', fa: '۲ سلول دیپلوئید (2n)', ar: 'خليتان ثنائيتا الصيغة (2n)' },
    meiosis: { tr: '4 haploit (2n → n) gamet/spor', en: '4 haploid (2n → n) gametes/spores', fa: '۴ سلول هاپلوئید (n)', ar: '4 خلايا أحادية الصيغة (n)' },
  },
  {
    criterion: { tr: 'Sinapsis, Tetrat & Krossing-Over', en: 'Synapsis & Crossing-Over', fa: 'سیناپس و کراسینگ‌اور', ar: 'التشابك والعبور الوراثي' },
    mitosis: { tr: 'Yok (homologlar eşleşmez)', en: 'Absent (homologs remain independent)', fa: 'رخ نمی‌دهد', ar: 'لا يحدث' },
    meiosis: { tr: 'Profaz I’de gerçekleşir → rekombinasyon', en: 'Occurs in Prophase I → genetic recombination', fa: 'در پروفاز I رخ می‌دهد', ar: 'يحدث في التمهيدي الأول' },
  },
  {
    criterion: { tr: 'Anafazda Ayrılan Yapılar', en: 'Anaphase Separation', fa: 'ساختارهای جداشده در آنافاز', ar: 'التركيب المنفصل في الانفصالي' },
    mitosis: { tr: 'Anafazda kardeş kromatitler ayrılır', en: 'Sister chromatids separate', fa: 'کروماتیدهای خواهری', ar: 'الكروماتيدات الشقيقة' },
    meiosis: { tr: 'Anafaz I’de homologlar; Anafaz II’de kardeş kromatitler', en: 'Meiosis I: Homologs · Meiosis II: Sister chromatids', fa: 'میوز I: همولوگ‌ها · میوز II: کروماتیدها', ar: 'الأول: المتماثلات · الثاني: الكروماتيدات الشقيقة' },
  },
  {
    criterion: { tr: 'Genetik Sonuç & Biyolojik Görev', en: 'Genetic Outcome & Role', fa: 'نتیجه ژنتیکی و نقش زیستی', ar: 'النتيجة الوراثية والدور' },
    mitosis: { tr: 'Genetik olarak özdeş klonlar; büyüme ve doku onarımı', en: 'Genetically identical clones; growth, repair, asexual reproduction', fa: 'همسان ژنتیکی؛ رشد و ترمیم', ar: 'متطابقة وراثياً؛ للنمو والترميم' },
    meiosis: { tr: 'Genetik çeşitlilik; eşeyli üreme için gamet oluşumu', en: 'Genetically unique gametes; sexual reproduction & variation', fa: 'تنوع ژنتیکی و تولید گامت', ar: 'تنوع وراثي وتكوين الأمشاج' },
  },
  {
    criterion: { tr: 'DNA Replikasyonu', en: 'DNA Replication' },
    mitosis: { tr: 'S evresinde bir kez → iki özdeş hücre', en: 'Once during S phase → two identical cells' },
    meiosis: { tr: 'S evresinde bir kez, ardından iki bölünme → dört farklı hücre', en: 'Once during S phase, then two divisions → four unique cells' },
  },
];
