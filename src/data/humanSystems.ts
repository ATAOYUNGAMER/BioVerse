import type { BodySystemEntry } from '../types/bioverse';
import { resolveEntityImage } from '../utils/speciesImage';

const ANATOMY_SOURCE = {
  name: 'OpenStax Anatomy and Physiology 2e',
  url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
  lastUpdated: '2026-01-15',
  reliability: 'peer-reviewed' as const,
};

const BASE_BODY_SYSTEMS: BodySystemEntry[] = [
  {
    id: 'circulatory',
    name: { tr: 'Dolaşım Sistemi', en: 'Circulatory System'},
    latinName: 'Systema cardiovasculare',
    shortDesc: {
      tr: 'Kalp, atardamarlar, toplardamarlar ve kılcal damarlarla oksijen, besin ve hormonları tüm dokulara taşıyan çift döngülü pompa ağı.',
      en: 'Closed double-loop cardiovascular network pumping oxygenated and deoxygenated blood between lungs and systemic tissues.',
    },
    accentColor: '#DC2626',
    image: '/src/assets/images/human_anatomy_cardiovascular_1796319154324.jpg',
    animationType: 'circulation',
    organs: [
      {
        id: 'heart-right',
        name: { tr: 'Sağ Kalp (Sağ Kulakçık & Karıncık)', en: 'Right Heart (Atrium & Ventricle)'},
        latinName: 'Atrium dextrum & Ventriculus dexter',
        location: {
          tr: 'Orta mediasten içinde sternum arkasında, kalbin ön-sağ yüzünü oluşturur.',
          en: 'Anterior-right mediastinum behind the sternum.',
        },
        role: {
          tr: 'Vücuttan gelen oksijence fakir (venöz) kanı toplar ve pulmoner atardamarla akciğerlere pompalar.',
          en: 'Receives deoxygenated systemic venous blood and pumps it into the pulmonary trunk toward the lungs.',
        },
        structure: {
          tr: 'Triküspit kapak, sinoatriyal (SA) düğüm ve sol karıncığa kıyasla daha ince miyokard (~3–5 mm) duvarı içerir.',
          en: 'Features the tricuspid valve, sinoatrial pacemaker node, and thinner myocardium (~3–5 mm) tailored for low-pressure pulmonary flow.',
        },
        systemRelation: {
          tr: 'Üst ve alt ana toplardamardan gelen kanı Küçük Kan Dolaşımına (akciğer devresine) aktarır.',
          en: 'Connects systemic venous return from superior/inferior vena cava into the pulmonary circulation.',
        },
        scientificNote: {
          tr: 'Pulmoner damar yatağı düşük dirençli olduğu için sağ karıncık, sol karıncıkla aynı debiyi yaklaşık altıda bir basınçla pompalar.',
          en: 'Because pulmonary vascular resistance is low, the right ventricle ejects the same stroke volume at roughly one-sixth of systemic pressure.',
        },
        keyMetric: '25/8 mmHg pulmoner basınç',
      },
      {
        id: 'lungs-capillaries',
        name: { tr: 'Akciğer Alveol Kılcalları', en: 'Pulmonary Alveolar Capillaries'},
        latinName: 'Rete capillare alveolare',
        location: {
          tr: 'Her iki göğüs boşluğunda (~300 milyon alveol duvarını saran) yoğun mikrodamar ağı.',
          en: 'Dense microvascular mesh enveloping ~300 million alveoli across both pleural cavities.',
        },
        role: {
          tr: 'CO₂ dışarı verilirken hemoglobine O₂ bağlanır; kan oksijenlenerek pulmoner toplardamarlarla sol kalbe döner.',
          en: 'Offloads CO₂ and binds O₂ onto hemoglobin before returning oxygen-rich blood via pulmonary veins.',
        },
        structure: {
          tr: 'Tek katlı yassı endotel ve bazal laminadan oluşan ~0.5 µm kalınlığında solunum zarıyla alveollere bitişiktir.',
          en: 'Single-layer endothelium fused with type I pneumocyte basement membrane forming a 0.5 µm diffusion barrier.',
        },
        systemRelation: {
          tr: 'Küçük Kan Dolaşımının gaz değişim durağıdır; Dolaşım ve Solunum sistemlerinin anatomik kesişim noktasıdır.',
          en: 'Core gas-exchange interface linking the pulmonary circuit directly with respiratory alveoli.',
        },
        scientificNote: {
          tr: 'Her alyuvar kılcaldan yalnızca ~0.75 saniyede geçer; buna karşın hemoglobin tam oksijen doygunluğuna ilk 0.25 saniyede ulaşır.',
          en: 'Red blood cells traverse alveolar capillaries in ~0.75 s, reaching near-complete O₂ saturation within the first 0.25 s.',
        },
        keyMetric: '~98% SpO₂ doygunluk',
      },
      {
        id: 'heart-left',
        name: { tr: 'Sol Kalp (Sol Kulakçık & Karıncık)', en: 'Left Heart (Atrium & Ventricle)'},
        latinName: 'Atrium sinistrum & Ventriculus sinister',
        location: {
          tr: 'Göğüs kafesinin sol-alt bölgesinde apeks 5. kaburgalar arası aralığa yaslanır.',
          en: 'Left-inferior mediastinum; cardiac apex extends toward the 5th left intercostal space.',
        },
        role: {
          tr: 'Kalın kaslı sol karıncık oksijenlenmiş kanı yüksek basınçla aort üzerinden tüm vücuda pompalar.',
          en: 'Thick-walled left ventricle ejects oxygenated blood into the aorta to perfuse every organ.',
        },
        structure: {
          tr: 'Mitral (biküspit) kapak, aort yarımay kapağı ve ~10–12 mm kalınlığında güçlü miyokard tabakasına sahiptir.',
          en: 'Houses the mitral (bicuspid) valve, aortic semilunar valve, and dense ~10–12 mm helical myocardium.',
        },
        systemRelation: {
          tr: 'Akciğerlerden gelen temiz kanı Büyük Kan Dolaşımına (aort ve sistemik arterlere) sevk eden ana basınç pompasıdır.',
          en: 'Receives pulmonary venous blood and powers the entire systemic arterial circulation via the aorta.',
        },
        scientificNote: {
          tr: 'Aort kapağının hemen üzerindeki koroner arterler, kalp kasının kendi oksijen ihtiyacını diyastol sırasında besler.',
          en: 'Coronary arteries branch immediately above the aortic valve, perfusing myocardium mainly during diastole.',
        },
        keyMetric: '120/80 mmHg sistemik basınç',
      },
      {
        id: 'systemic-capillaries',
        name: { tr: 'Sistemik Kılcal Damar Ağı', en: 'Systemic Capillary Beds'},
        latinName: 'Vasa capillaria systemica',
        location: {
          tr: 'Beyin, karaciğer, kaslar ve tüm organların hücrelerarası boşluklarına dağılmış mikro-ağ.',
          en: 'Microvascular beds distributed within millimeters of virtually every parenchymal cell in the body.',
        },
        role: {
          tr: 'Tek katlı endotel duvarı üzerinden dokulara O₂ ve glikoz verir, hücresel atık CO₂’yi toplar.',
          en: 'Exchanges O₂, glucose, and metabolites across single-cell-thick endothelium and collects CO₂.',
        },
        structure: {
          tr: '5–10 µm çapında (alyuvarların tek sıra geçtiği), düz kas içermeyen ince endotel tüplerinden oluşur.',
          en: '5–10 µm diameter single-cell-thick endothelial tubes lacking smooth muscle, permitting rapid diffusion.',
        },
        systemRelation: {
          tr: 'Aort ve arteriollerden aldığı yüksek basınçlı kanı yavaşlatıp venüllere ve ana toplardamarlara devreder.',
          en: 'Bridges high-pressure systemic arterioles with low-pressure venules returning to the right heart.',
        },
        scientificNote: {
          tr: 'Starling kuvvetleri (hidrostatik ve onkotik basınç dengesi) kılcal damarlarda sıvı süzülmesini ve geri emilimini belirler.',
          en: 'Starling forces balance hydrostatic outward filtration against plasma oncotic inward reabsorption.',
        },
        keyMetric: '~100.000 km toplam damar',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Sağ Kulakçık Dolumu', en: 'Right Atrium Filling'},
        description: {
          tr: 'Üst ve alt ana toplardamarlardan gelen oksijence fakir kan sağ kulakçığa dolar.',
          en: 'Deoxygenated blood from superior and inferior vena cava enters the right atrium.',
        },
        organId: 'heart-right',
      },
      {
        step: 2,
        title: { tr: 'Akciğerlere Pompalanma', en: 'Pulmonary Ejection'},
        description: {
          tr: 'Sağ karıncık kasılarak kanı pulmoner atardamar yoluyla akciğer kılcallarına gönderir.',
          en: 'Right ventricle contracts, driving blood through the pulmonary artery to alveolar capillaries.',
        },
        organId: 'lungs-capillaries',
      },
      {
        step: 3,
        title: { tr: 'Gaz Değişimi ve Sol Kalbe Dönüş', en: 'Oxygenation & Return'},
        description: {
          tr: 'Alveollerde oksijenlenen kan pulmoner toplardamarlarla sol kulakçığa ve sol karıncığa geçer.',
          en: 'Oxygen-rich blood returns via four pulmonary veins into the left atrium and left ventricle.',
        },
        organId: 'heart-left',
      },
      {
        step: 4,
        title: { tr: 'Aort ve Sistemik Dağıtım', en: 'Systemic Aortic Perfusion'},
        description: {
          tr: 'Sol karıncık kanı aorttan dokulara pompalar; kılcal damarlarda O₂ bırakılıp CO₂ alınır.',
          en: 'Left ventricle ejects blood into the aorta; systemic capillaries deliver O₂ to cells.',
        },
        organId: 'systemic-capillaries',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Kalp Debisi', en: 'Cardiac Output'}, value: '~5.2 L/dk' },
      { label: { tr: 'Dinlenim Nabzı', en: 'Resting Heart Rate'}, value: '60–80 atım/dk' },
      { label: { tr: 'Kan Hacmi', en: 'Blood Volume'}, value: '~5.0 L' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'respiratory',
    name: { tr: 'Solunum Sistemi', en: 'Respiratory System'},
    latinName: 'Systema respiratorium',
    shortDesc: {
      tr: 'Burun, trake, bronşlar ve 300 milyonu aşkın alveol keseciği ile O₂ alıp CO₂ atan gaz değişim sistemi.',
      en: 'Airway and >300 million pulmonary alveoli driving oxygen uptake, CO₂ clearance, and blood pH buffering.',
    },
    accentColor: '#0284C7',
    animationType: 'respiration',
    organs: [
      {
        id: 'trachea',
        name: { tr: 'Trake (Soluk Borusu) ve Bronşlar', en: 'Trachea & Bronchial Tree'},
        latinName: 'Trachea & Arbor bronchialis',
        location: {
          tr: 'Boynun ön orta hattında yemek borusunun önünde yer alır; C6–T4 omurları arasında iki ana bronşa ayrılır.',
          en: 'Anterior neck and superior mediastinum anterior to the esophagus, bifurcating at T4–T5 (carina).',
        },
        role: {
          tr: 'C-şekilli hiyalin kıkırdak halkalarıyla hava yolunu açık tutar; silli epitel partikülleri süpürür.',
          en: 'C-shaped hyaline cartilage rings maintain airway patency while ciliated epithelium clears debris.',
        },
        structure: {
          tr: '16–20 C-şekilli hiyalin kıkırdak halka ve mukosiliyer yürüyen merdiven oluşturan yalancı çok katlı silli epitel içerir.',
          en: '16–20 incomplete hyaline cartilage rings lined by pseudostratified ciliated columnar epithelium and goblet cells.',
        },
        systemRelation: {
          tr: 'Gırtlaktan gelen havayı ısıtıp nemlendirerek 23 dallanma kuşağıyla alveollere ulaştırır.',
          en: 'Conducts, warms, and humidifies air across 23 branching airway generations to the alveoli.',
        },
        scientificNote: {
          tr: 'C-halkalarının arka kısmının açık ve düz kaslı (trachealis) olması, yutkunma sırasında yemek borusunun genişlemesine izin verir.',
          en: 'The posterior fibromuscular gap of each C-ring allows the esophagus to expand anteriorly during swallowing.',
        },
        keyMetric: '23 dallanma kuşağı',
      },
      {
        id: 'alveoli',
        name: { tr: 'Alveoller', en: 'Pulmonary Alveoli'},
        latinName: 'Alveoli pulmonis',
        location: {
          tr: 'Akciğer parankiminin terminal solunum bronşiyollerinin ucundaki mikroskobik üzüm salkımı kesecikleri.',
          en: 'Terminal air sacs clustered around alveolar ducts throughout both pulmonary lobes.',
        },
        role: {
          tr: '0.5 µm kalınlığındaki solunum zarından pasif difüzyonla O₂ ve CO₂ alışverişi yapar; sürfaktan çökmesini önler.',
          en: 'Gas exchange across a 0.5 µm blood–air barrier; pulmonary surfactant prevents alveolar collapse.',
        },
        structure: {
          tr: 'Gaz difüzyonu yapan Tip I pnömositler, sürfaktan salgılayan Tip II pnömositler ve alveoler makrofajlardan oluşur.',
          en: 'Thin Type I pneumocytes for diffusion, cuboidal Type II pneumocytes secreting surfactant, and dust macrophages.',
        },
        systemRelation: {
          tr: 'Pulmoner kılcal damarlarla doğrudan temas kurarak Dolaşım Sistemine oksijen sağlar ve CO₂ atar.',
          en: 'Pairs intimately with pulmonary capillaries to oxygenate venous blood returning from the right heart.',
        },
        scientificNote: {
          tr: 'Alveollerin toplam ~75 m² yüzeyi tek bir katta açılsa neredeyse bir tenis kortunun yarısını kaplar.',
          en: 'Combined alveolar surface area (~75 m²) is roughly forty times larger than the body’s external skin surface.',
        },
        keyMetric: '~75 m² yüzey alanı',
      },
      {
        id: 'diaphragm',
        name: { tr: 'Diyafram Kası', en: 'Diaphragm'},
        latinName: 'Diaphragma thoracis',
        location: {
          tr: 'Göğüs boşluğu ile karın boşluğunu birbirinden ayıran kubbe biçimli kas-tendon bölme.',
          en: 'Dome-shaped musculotendinous partition separating the thoracic cavity from the abdominal cavity.',
        },
        role: {
          tr: 'Kasılarak aşağı indiğinde göğüs boşluğu hacmini artırır ve negatif basınçla nefes almayı başlatır.',
          en: 'Primary inspiratory muscle flattening downward to drop intrathoracic pressure (Boyle’s Law).',
        },
        structure: {
          tr: 'Merkezi aponevroz tendon ve çevresel çizgili iskelet kası liflerinden oluşur; frenik sinir (C3–C5) ile uyarılır.',
          en: 'Central trifoliate tendon surrounded by radiating skeletal muscle fibers innervated by the phrenic nerve (C3–C5).',
        },
        systemRelation: {
          tr: 'Boyle Yasası uyarınca akciğer içi basıncı atmosfer basıncının altına düşürerek havalandırmayı yönetir.',
          en: 'Generates the negative intrapleural pressure gradient that draws air through the trachea and bronchi.',
        },
        scientificNote: {
          tr: 'Dinlenim solunumu sırasında diyafram yaklaşık 1–2 cm, derin nefes almada ise 10 cm’ye kadar aşağı hareket eder.',
          en: 'Descends ~1–2 cm during quiet tidal breathing and up to ~10 cm during maximal inspiration.',
        },
        keyMetric: '~75% solunum işi',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'İnspirasyon (Nefes Alma)', en: 'Inspiration'},
        description: {
          tr: 'Diyafram kasılır ve düzleşir; kaburga kasları göğüs kafesini genişletir, hava alveollere dolar.',
          en: 'Diaphragm contracts downward and external intercostals elevate ribs, drawing air into alveoli.',
        },
        organId: 'diaphragm',
      },
      {
        step: 2,
        title: { tr: 'Alveolar Difüzyon', en: 'Alveolar Gas Exchange'},
        description: {
          tr: 'Yüksek kısmi basınç farkıyla O₂ kılcal kana, CO₂ ise alveol boşluğuna geçer.',
          en: 'O₂ diffuses into hemoglobin along partial pressure gradients while CO₂ exits into alveolar air.',
        },
        organId: 'alveoli',
      },
      {
        step: 3,
        title: { tr: 'Ekspirasyon (Nefes Verme)', en: 'Expiration'},
        description: {
          tr: 'Diyafram gevşeyerek kubbeleşir; akciğerlerin elastik geri çekilmesiyle CO₂ dışarı atılır.',
          en: 'Diaphragm relaxes upward and elastic lung recoil expels CO₂-enriched air.',
        },
        organId: 'trachea',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Soluk Hacmi', en: 'Tidal Volume'}, value: '~500 mL' },
      { label: { tr: 'Alveol Yüzey Alanı', en: 'Alveolar Area'}, value: '~70–80 m²' },
      { label: { tr: 'Dakika Solunum', en: 'Respiratory Rate'}, value: '12–16 / dk' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'digestive',
    name: { tr: 'Sindirim Sistemi', en: 'Digestive System'},
    latinName: 'Systema digestorium',
    shortDesc: {
      tr: 'Makromolekülleri enzimatik hidrolizle monomerlere parçalayıp villuslar üzerinden kana ve lenfe emen kanal ve bezler bütünü.',
      en: 'Gastrointestinal tract and accessory glands breaking down polymers via enzymatic hydrolysis for nutrient absorption.',
    },
    accentColor: '#D97706',
    animationType: 'digestion',
    organs: [
      {
        id: 'stomach',
        name: { tr: 'Mide', en: 'Stomach'},
        latinName: 'Gaster (Ventriculus)',
        location: {
          tr: 'Karın boşluğunun sol üst kadranında, diyaframın hemen altında ve yemek borusunun devamında yer alır.',
          en: 'Left upper abdominal quadrant beneath the left dome of the diaphragm.',
        },
        role: {
          tr: 'HCl asidi (pH ~1.5–2) ile patojenleri yok eder ve pepsin enzimiyle protein sindirimini başlatır.',
          en: 'Secretes HCl (pH 1.5–2.0) and pepsinogen to denature and cleave dietary proteins into peptides.',
        },
        structure: {
          tr: 'Üç katmanlı düz kas (oblik, dairesel, boyuna) duvarı ile parietal (HCl) ve şef (pepsinojen) hücre bezleri içerir.',
          en: 'Three smooth-muscle layers (oblique, circular, longitudinal) with gastric pits containing parietal and chief cells.',
        },
        systemRelation: {
          tr: 'Yutulan lokmayı asidik kimusa dönüştürerek pilor sfinkteri üzerinden kontrollü biçimde onikiparmak bağırsağına aktarır.',
          en: 'Converts ingested bolus into acidic chyme metered through the pyloric sphincter into the duodenum.',
        },
        scientificNote: {
          tr: 'Bikarbonatça zengin mukus tabakası ve sıkı epitel bağlantıları midenin kendi asit ve pepsiniyle sindirilmesini önler.',
          en: 'A bicarbonate-buffered mucus barrier and tight junctions protect the gastric mucosa from self-digestion.',
        },
        keyMetric: 'pH 1.5 – 2.5',
      },
      {
        id: 'liver-pancreas',
        name: { tr: 'Karaciğer ve Pankreas', en: 'Liver & Pancreas'},
        latinName: 'Hepar & Pancreas',
        location: {
          tr: 'Karaciğer sağ üst kadranda diyafram altında; pankreas ise midenin arkasında retroperitoneal konumdadır.',
          en: 'Liver occupies the right upper quadrant; pancreas lies retroperitoneally posterior to the stomach.',
        },
        role: {
          tr: 'Safra tuzları yağları emülsifiye eder; pankreas amilaz, lipaz, tripsin ve bikarbonat salgılar.',
          en: 'Bile salts emulsify lipids while pancreatic enzymes (amylase, lipase, proteases) and HCO₃⁻ neutralize chyme.',
        },
        structure: {
          tr: 'Karaciğer lobüllerindeki hepatositler safra üretir; pankreas asinüsleri enzim zimojenlerini Wirsung kanalıyla iletir.',
          en: 'Hepatic lobules synthesize bile while pancreatic acini secrete zymogens into the main pancreatic duct.',
        },
        systemRelation: {
          tr: 'Hem mideden gelen asidik kimusu nötralize eder hem de bağırsaktan portal toplardamarla gelen besinleri işler.',
          en: 'Neutralizes gastric chyme in the duodenum and processes absorbed nutrients via the hepatic portal vein.',
        },
        scientificNote: {
          tr: 'Pankreas aynı zamanda ekzokrin sindirim ve endokrin insülin/glukagon salınımını birlikte yürüten karma bir bezdir.',
          en: 'The pancreas functions simultaneously as an exocrine digestive gland and an endocrine glucose regulator.',
        },
        keyMetric: '~1.5 L pankreas özsuyu/gün',
      },
      {
        id: 'small-intestine',
        name: { tr: 'İnce Bağırsak (Villuslar)', en: 'Small Intestine (Villi)'},
        latinName: 'Intestinum tenue (Duodenum, Jejunum, Ileum)',
        location: {
          tr: 'Mide pilorundan kalın bağırsağın çekumuna kadar orta-alt karın boşluğunu doldurur.',
          en: 'Central and lower abdominal cavity, coiled from the gastric pylorus to the ileocecal valve.',
        },
        role: {
          tr: 'Villus ve mikrovillus kıvrımları emilim yüzeyini ~250 m²’ye çıkararak glikoz, amino asit ve yağ asitlerini emer.',
          en: 'Villi and microvilli expand absorptive surface to ~250 m², absorbing monosaccharides, amino acids, and chylomicrons.',
        },
        structure: {
          tr: 'Dairesel pililer, parmak biçimli villuslar ve enterositlerin fırçamsı kenarındaki mikrovilluslarla üç katmanlı yüzey büyütmesine sahiptir.',
          en: 'Three-level amplification via circular folds (plicae circulares), finger-like villi, and enterocyte microvilli.',
        },
        systemRelation: {
          tr: 'Suda çözünen besinleri kapı toplardamarı üzerinden karaciğere, yağları ise lakteal lenf damarlarına aktarır.',
          en: 'Routes water-soluble nutrients to the liver via portal blood and chylomicrons into lymphatic lacteals.',
        },
        scientificNote: {
          tr: 'Sindirim ve besin emiliminin %90’ından fazlası ince bağırsak mukozası boyunca tamamlanır.',
          en: 'Over 90% of chemical digestion and nutrient absorption occurs along the small intestinal mucosa.',
        },
        keyMetric: '~6 m uzunluk / ~250 m²',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Mekanik ve Kimyasal Parçalama', en: 'Gastric Acid & Pepsin'},
        description: {
          tr: 'Peristalsis hareketiyle besin kimusa dönüşür; pepsin protein zincirlerini kısaltır.',
          en: 'Peristalsis churns food into acidic chyme while pepsin cleaves polypeptides.',
        },
        organId: 'stomach',
      },
      {
        step: 2,
        title: { tr: 'Duodenumda Enzim ve Safra Karışımı', en: 'Duodenal Emulsification'},
        description: {
          tr: 'Pankreas bikarbonatı pH’ı ~7.5’e yükseltir; safra ve lipaz yağları yağ asitlerine ayırır.',
          en: 'Bicarbonate buffers chyme; bile salts and lipase hydrolyze triglycerides.',
        },
        organId: 'liver-pancreas',
      },
      {
        step: 3,
        title: { tr: 'Villuslardan Emilim', en: 'Villus Absorption'},
        description: {
          tr: 'Glikoz ve amino asitler kan kılcallarına, şilomikronlar lenf lakteallerine emilir.',
          en: 'Monosaccharides and amino acids enter capillaries while lipids enter lacteals.',
        },
        organId: 'small-intestine',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Emilim Yüzeyi', en: 'Absorptive Area'}, value: '~250 m²' },
      { label: { tr: 'Mide pH', en: 'Gastric pH'}, value: '1.5 – 2.0' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'nervous',
    name: { tr: 'Sinir Sistemi', en: 'Nervous System'},
    latinName: 'Systema nervosum',
    shortDesc: {
      tr: 'Beyin, omurilik ve periferik sinir ağlarıyla elektrokimyasal aksiyon potansiyelleri üreten hızlı kontrol merkezi.',
      en: 'Central and peripheral neural networks propagating rapid action potentials and synaptic neurotransmitters.',
    },
    accentColor: '#7C3AED',
    animationType: 'nervous-impulse',
    organs: [
      {
        id: 'brain',
        name: { tr: 'Beyin (Serebrum, Beyincik, Beyin Sapı)', en: 'Brain'},
        latinName: 'Encephalon (Cerebrum, Cerebellum, Truncus encephali)',
        location: {
          tr: 'Kafatası boşluğu (cavitas cranii) içinde meninks zarları ve beyin-omurilik sıvısıyla korunur.',
          en: 'Cranial cavity encased by the skull, three meningeal layers, and cerebrospinal fluid.',
        },
        role: {
          tr: 'Biliş, bellek, duyusal bütünleme, motor koordinasyon ve solunum-kalp otonom kontrolünü yönetir.',
          en: 'Integrates sensory processing, memory, cognition, motor control, and vital autonomic rhythms.',
        },
        structure: {
          tr: 'Kıvrımlı gri madde korteksi, miyelinli ak madde yolları, talamus, hipotalamus, beyincik ve beyin sapından oluşur.',
          en: 'Folded gray-matter cerebral cortex, white-matter tracts, basal nuclei, cerebellum, and brainstem.',
        },
        systemRelation: {
          tr: 'Omurilik ve kraniyal sinirler üzerinden gelen duyuları değerlendirip iskelet kasları ile iç organlara yanıt emirleri gönderir.',
          en: 'Processes ascending sensory signals from the spinal cord and issues descending motor and autonomic commands.',
        },
        scientificNote: {
          tr: 'Vücut kütlesinin yalnızca %2’sini oluşturmasına karşın istirahatte vücut oksijeninin ve glikozunun ~%20’sini tüketir.',
          en: 'Although only ~2% of body mass, the brain consumes ~20% of resting oxygen and glucose.',
        },
        keyMetric: '~86 milyar nöron',
      },
      {
        id: 'spinal-cord',
        name: { tr: 'Omurilik', en: 'Spinal Cord'},
        latinName: 'Medulla spinalis',
        location: {
          tr: 'Omurga kanalı içinde foramen magnumdan L1–L2 bel omuru hizasına kadar uzanır.',
          en: 'Vertebral canal extending from the foramen magnum down to the L1–L2 lumbar level.',
        },
        role: {
          tr: 'Beyin ile vücut arasında çift yönlü iletim hattı ve hızlı refleks arklarının merkezidir.',
          en: 'Bidirectional tract linking brain and periphery plus spinal reflex arcs.',
        },
        structure: {
          tr: 'İçte kelebek biçimli gri madde (duyu arka boynuzu, motor ön boynuzu), dışta ise miyelinli çıkıcı-inici ak madde bulunur.',
          en: 'Central butterfly-shaped gray matter (dorsal sensory and ventral motor horns) surrounded by myelinated white-matter columns.',
        },
        systemRelation: {
          tr: '31 çift omurilik siniriyle gövde ve uzuvları beyne bağlar; beyin korteksine ulaşmadan refleks yanıtı başlatabilir.',
          en: 'Connects 31 spinal nerve pairs to the brain and executes rapid protective spinal reflexes independently.',
        },
        scientificNote: {
          tr: 'Diz kapağı (patellar) refleks arkı yalnızca tek bir sinaps içerdiği için uyarandan ~20–30 ms sonra kas yanıtı oluşur.',
          en: 'The monosynaptic patellar stretch reflex produces a motor response in ~20–30 milliseconds before conscious awareness.',
        },
        keyMetric: '31 spinal sinir çifti',
      },
      {
        id: 'neuron-synapse',
        name: { tr: 'Miyelinli Nöron ve Sinaps', en: 'Myelinated Neuron & Synapse'},
        latinName: 'Neuron myelinatum & Synapsis',
        location: {
          tr: 'Merkezi sinir sisteminde gri/ak maddede ve tüm vücuda yayılan periferik sinir liflerinde.',
          en: 'Distributed throughout brain, spinal cord, and peripheral nerve trunks across every organ.',
        },
        role: {
          tr: 'Ranvier boğumlarında sıçramalı iletimle (saltatory conduction) sinyali 120 m/s’ye kadar taşır.',
          en: 'Propagates Na⁺/K⁺ action potentials up to 120 m/s via saltatory conduction across nodes of Ranvier.',
        },
        structure: {
          tr: 'Dentritler, çekirdekli soma, Schwann/oligodendrosit miyelin kılıfıyla sarılı akson ve nörotransmitter veziküllü sinaps ucundan oluşur.',
          en: 'Dendrites, soma, axon insulated by myelin segments separated by nodes of Ranvier, and presynaptic terminal.',
        },
        systemRelation: {
          tr: 'Sinir sisteminin temel bilgi işleme birimi olup elektriksel aksiyon potansiyelini kimyasal sinaptik sinyale dönüştürür.',
          en: 'Fundamental signaling unit converting electrical impulses into targeted chemical neurotransmission.',
        },
        scientificNote: {
          tr: 'Na⁺/K⁺-ATPaz pompası her döngüde 3 Na⁺ dışarı, 2 K⁺ içeri taşıyarak -70 mV dinlenim potansiyelini korur.',
          en: 'The Na⁺/K⁺-ATPase pump exports 3 Na⁺ for every 2 K⁺ imported to sustain the -70 mV resting potential.',
        },
        keyMetric: '120 m/s azami iletim',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Depolarizasyon (Na⁺ Girişi)', en: 'Depolarization (Na⁺ Influx)'},
        description: {
          tr: 'Eşik değer (-55 mV) aşılınca voltaj kapılı Na⁺ kanalları açılır ve zar potansiyeli +30 mV’a sıçrar.',
          en: 'Crossing threshold (-55 mV) opens voltage-gated Na⁺ channels, spiking membrane potential to +30 mV.',
        },
        organId: 'neuron-synapse',
      },
      {
        step: 2,
        title: { tr: 'Miyelin Üzerinden Sıçramalı İletim', en: 'Saltatory Propagation'},
        description: {
          tr: 'Aksiyon potansiyeli Schwann/oligodendrosit miyelin kılıfları arasındaki Ranvier boğumlarından atlayarak ilerler.',
          en: 'Impulse jumps between nodes of Ranvier, dramatically accelerating conduction velocity.',
        },
        organId: 'spinal-cord',
      },
      {
        step: 3,
        title: { tr: 'Sinaptik Nörotransmitter Salımı', en: 'Synaptic Transmission'},
        description: {
          tr: 'Akson ucuna giren Ca²⁺ iyonları vezikülleri kaynaştırır; nörotransmitterler komşu hücreyi uyarır.',
          en: 'Presynaptic Ca²⁺ influx triggers neurotransmitter exocytosis across the synaptic cleft.',
        },
        organId: 'brain',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Dinlenim Zar Potansiyeli', en: 'Resting Potential'}, value: '-70 mV' },
      { label: { tr: 'İletim Hızı', en: 'Max Conduction'}, value: '120 m/s' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'muscular',
    name: { tr: 'Kas Sistemi', en: 'Muscular System'},
    latinName: 'Systema musculare',
    shortDesc: {
      tr: '600’den fazla iskelet kası, düz kas ve kalp kası ile ATP enerjisini mekanik kuvvete dönüştüren hareket sistemi.',
      en: 'Over 600 skeletal muscles plus smooth and cardiac muscle converting ATP chemical energy into mechanical force.',
    },
    accentColor: '#E11D48',
    animationType: 'muscle-contraction',
    organs: [
      {
        id: 'sarcomere',
        name: { tr: 'Sarkomer (Aktin & Miyozin)', en: 'Sarcomere (Actin & Myosin)'},
        latinName: 'Sarcomerum (Myofilamenta)',
        location: {
          tr: 'Çizgili iskelet ve kalp kası liflerindeki miyofibriller boyunca iki Z çizgisi arasında dizilir.',
          en: 'Repeating structural segments aligned between Z-discs inside striated myofibrils.',
        },
        role: {
          tr: 'Kayan filamentler teorisine göre miyozin başları ATP hidroliziyle aktin iplikçiklerini merkeze çeker.',
          en: 'Fundamental contractile unit where myosin cross-bridges pull actin filaments inward using ATP.',
        },
        structure: {
          tr: 'İnce aktin-troponin-tropomiyozin iplikçikleri ile kalın miyozin iplikçiklerinin altıgen kafes düzeninde iç içe geçmesinden oluşur.',
          en: 'Hexagonal lattice of thin actin/troponin/tropomyosin filaments overlapping thick myosin cross-bridge filaments.',
        },
        systemRelation: {
          tr: 'Binlerce sarkomerin eşzamanlı kısalması tüm kas lifinin boyunu kısaltarak tendonlar aracılığıyla kemikleri çeker.',
          en: 'Simultaneous shortening of thousands of series sarcomeres contracts the muscle belly to pull bone tendons.',
        },
        scientificNote: {
          tr: 'ATP yokluğunda miyozin başları aktinden ayrılamaz; bu mekanizma ölüm sertliğinin (rigor mortis) biyokimyasal nedenidir.',
          en: 'ATP binding is required to detach myosin from actin; ATP depletion explains post-mortem rigor mortis.',
        },
        keyMetric: '2.2 µm dinlenim boyu',
      },
      {
        id: 'skeletal-muscle',
        name: { tr: 'İskelet Kasları', en: 'Skeletal Muscles'},
        latinName: 'Musculi skeleti',
        location: {
          tr: 'Baş, gövde ve ekstremite kemiklerine tendonlarla tutunan tüm istemli kas grupları.',
          en: 'Attached across joints throughout the trunk, head, and limbs via collagenous tendons.',
        },
        role: {
          tr: 'İstemli hareket, duruş stabilitesi ve titreme yoluyla ısı üretimi sağlar.',
          en: 'Voluntary locomotion, postural stabilization, and thermogenesis.',
        },
        structure: {
          tr: 'Çok çekirdekli çizgili kas lifleri epimisyum, perimisyum ve endomisyum bağ dokusu kılıflarıyla demetlenir.',
          en: 'Multinucleated striated muscle fibers bundled within endomysium, perimysium, and epimysium fascia.',
        },
        systemRelation: {
          tr: 'İskelet Sistemi ile antagonist çiftler (örn. biseps-triseps) halinde çalışarak eklem hareketlerini üretir.',
          en: 'Operates in antagonistic flexor/extensor pairs across skeletal joints controlled by motor neurons.',
        },
        scientificNote: {
          tr: 'Tip I yavaş oksidatif lifler dayanıklılığı, Tip IIb hızlı glikolitik lifler ise yüksek patlayıcı gücü sağlar.',
          en: 'Slow-twitch Type I fibers sustain endurance while fast-twitch Type II fibers generate rapid peak force.',
        },
        keyMetric: 'Vücut kütlesinin ~%40’ı',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Ca²⁺ Salımı ve Troponin Bağlanması', en: 'Ca²⁺ Release'},
        description: {
          tr: 'Sarkoplazmik retikulumdan salınan Ca²⁺ troponine bağlanarak aktin üzerindeki bağlanma bölgelerini açar.',
          en: 'Ca²⁺ released from sarcoplasmic reticulum binds troponin, shifting tropomyosin to expose actin sites.',
        },
        organId: 'sarcomere',
      },
      {
        step: 2,
        title: { tr: 'Çapraz Köprü ve Güç Vuruşu', en: 'Cross-Bridge Power Stroke'},
        description: {
          tr: 'Miyozin başları aktine tutunup ADP+Pi salarak aktin ipliklerini Z çizgilerinden merkeze kaydırır.',
          en: 'Myosin heads pivot, sliding thin actin filaments toward the M-line and shortening the sarcomere.',
        },
        organId: 'skeletal-muscle',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'İskelet Kası Sayısı', en: 'Skeletal Muscles'}, value: '640+' },
      { label: { tr: 'Kasılma Yakıtı', en: 'Energy Currency'}, value: 'ATP + Kreatin-P' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'skeletal',
    name: { tr: 'İskelet Sistemi', en: 'Skeletal System'},
    latinName: 'Systema skeletale',
    shortDesc: {
      tr: '206 kemik, kıkırdak ve eklemlerden oluşan; organları koruyan, kalsiyum depolayan ve kemik iliğinde kan hücresi üreten yapısal çatı.',
      en: '206 bones, cartilage, and joints providing mechanical leverage, mineral homeostasis (Ca²⁺/PO₄³⁻), and hematopoiesis.',
    },
    accentColor: '#64748B',
    animationType: 'skeletal-biomechanics',
    organs: [
      {
        id: 'bone-marrow',
        name: { tr: 'Kırmızı Kemik İliği', en: 'Red Bone Marrow'},
        latinName: 'Medulla ossium rubra',
        location: {
          tr: 'Yetişkinlerde sternum, kaburgalar, pelvis, omurlar ve uzun kemiklerin epifiz süngerimsi boşluklarında.',
          en: 'Trabecular cavities of the sternum, ribs, vertebrae, pelvis, and proximal femur/humerus epiphyses.',
        },
        role: {
          tr: 'Hematopoietik kök hücrelerden saniyede ~2 milyon kırmızı kan hücresi, lökosit ve trombosit üretir.',
          en: 'Generates ~2 million erythrocytes per second alongside leukocytes and platelets.',
        },
        structure: {
          tr: 'Retiküler bağ doku ağında çok potansiyelli hematopoietik kök hücreler ve sinüzoidal kılcallardan oluşur.',
          en: 'Reticular stroma housing multipotent hematopoietic stem cells intertwined with fenestrated sinusoids.',
        },
        systemRelation: {
          tr: 'Dolaşım ve Bağışıklık sistemlerinin tüm hücresel bileşenlerini (alyuvar, akyuvar, trombosit) üretir.',
          en: 'Supplies erythrocytes for Circulatory oxygen transport and leukocytes for Immune defense.',
        },
        scientificNote: {
          tr: 'Hipoksi (düşük oksijen) durumunda böbreklerden salınan eritropoietin (EPO) kırmızı ilikte alyuvar üretimini hızlandırır.',
          en: 'During hypoxia, renal erythropoietin (EPO) stimulates red marrow to accelerate erythrocyte production.',
        },
        keyMetric: '~2 × 10⁶ alyuvar/sn',
      },
      {
        id: 'osteon',
        name: { tr: 'Sıkı Kemik ve Osteonlar', en: 'Cortical Bone & Osteons'},
        latinName: 'Substantia compacta & Osteonum',
        location: {
          tr: 'Femur ve humerus gibi uzun kemiklerin diyafiz (gövde) dış duvarını ve tüm kemiklerin dış kabuğunu oluşturur.',
          en: 'Dense outer cortex of all bones and thick shaft (diaphysis) of long weight-bearing bones.',
        },
        role: {
          tr: 'Osteoblastlar yeni kemik matriksi (kollajen + hidroksiapatit) kurarken osteoklastlar kemiği sürekli yeniler.',
          en: 'Osteoblasts deposit collagen/hydroxyapatite while osteoclasts remodel bone along mechanical stress lines.',
        },
        structure: {
          tr: 'Merkezinde kan damarı ve sinir taşıyan Havers kanalı etrafında eşmerkezli mineralize lameller ve osteositlerden oluşur.',
          en: 'Concentric calcified lamellae and osteocytes arranged around vascularized central Haversian canals.',
        },
        systemRelation: {
          tr: 'Kas kasılması için rijit kaldıraçlar sağlar ve paratiroit/kalsitonin kontrolünde Ca²⁺ mineral deposu görevi görür.',
          en: 'Acts as rigid mechanical levers for Skeletal Muscles and a dynamic Ca²⁺ reservoir for Endocrine regulation.',
        },
        scientificNote: {
          tr: 'Wolff Yasası’na göre kemik dokusu maruz kaldığı mekanik yüke uyum sağlayarak her yıl yaklaşık %10 oranında yenilenir.',
          en: 'Under Wolff’s Law, bone remodels (~10% of the adult skeleton annually) along lines of mechanical loading.',
        },
        keyMetric: '206 yetişkin kemiği',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Mekanik Yük ve Kaldıraç', en: 'Joint Leverage'},
        description: {
          tr: 'Kemikler kas kuvvetini eklemler üzerinden kaldıraca dönüştürerek hareketi sağlar.',
          en: 'Bones act as rigid levers around synovial joint fulcrums.',
        },
        organId: 'osteon',
      },
      {
        step: 2,
        title: { tr: 'Hematopoez (Kan Üretimi)', en: 'Hematopoiesis'},
        description: {
          tr: 'Süngerimsi kemik boşluklarındaki kırmızı ilik sürekli yeni kan hücreleri sentezler.',
          en: 'Red marrow in trabecular cavities continuously differentiates blood lineages.',
        },
        organId: 'bone-marrow',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Kemik Sayısı', en: 'Adult Bones'}, value: '206' },
      { label: { tr: 'Ana Mineral', en: 'Primary Mineral'}, value: 'Ca₁₀(PO₄)₆(OH)₂' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'endocrine',
    name: { tr: 'Endokrin Sistem', en: 'Endocrine System'},
    latinName: 'Systema endocrinum',
    shortDesc: {
      tr: 'Hipofiz, tiroid, pankreas ve böbreküstü bezlerinden kana salgılanan hormonlarla metabolizma ve büyümeyi düzenleyen geri bildirim ağı.',
      en: 'Ductless glands secreting hormones into the bloodstream to coordinate homeostasis via negative feedback loops.',
    },
    accentColor: '#9333EA',
    animationType: 'endocrine-feedback',
    organs: [
      {
        id: 'pituitary-hypothalamus',
        name: { tr: 'Hipotalamus ve Hipofiz Bezi', en: 'Hypothalamus & Pituitary'},
        latinName: 'Hypothalamus & Hypophysis',
        location: {
          tr: 'Beyin tabanında diensefalonun altında ve sfenoid kemiğin sella turcica çukurunda yerleşir.',
          en: 'Base of the diencephalon resting within the sella turcica of the sphenoid bone.',
        },
        role: {
          tr: 'Sinir sistemiyle endokrin sistemi birleştiren ana komuta eksenidir (TSH, ACTH, GH, ADH).',
          en: 'Master neuroendocrine hub linking neural inputs to systemic trophic hormones.',
        },
        structure: {
          tr: 'Salgılatıcı hormonları taşıyan hipofizer portal sistemle bağlı ön (adenohipofiz) ve nöral arka (nörohipofiz) loblardan oluşur.',
          en: 'Glandular anterior lobe (adenohypophysis) linked via portal capillaries and neural posterior lobe (neurohypophysis).',
        },
        systemRelation: {
          tr: 'Sinir sisteminden aldığı uyaranları tiroid, adrenal ve gonad bezlerini kontrol eden tropik hormonlara dönüştürür.',
          en: 'Translates hypothalamic neural signals into systemic hormones regulating thyroid, adrenals, and gonads.',
        },
        scientificNote: {
          tr: 'Arka hipofiz hormon sentezlemez; hipotalamus nöronlarında üretilen ADH ve oksitosini depolar ve kana salgılar.',
          en: 'The posterior pituitary does not synthesize hormones; it stores and releases hypothalamic ADH and oxytocin.',
        },
        keyMetric: '9+ temel hormon',
      },
      {
        id: 'pancreas-islets',
        name: { tr: 'Pankreas Langerhans Adacıkları', en: 'Pancreatic Islets'},
        latinName: 'Insulae pancreaticae (Langerhans)',
        location: {
          tr: 'Midenin arkasında uzanan pankreas dokusu içine dağılmış ~1 milyon mikroskobik endokrin küme.',
          en: '~1 million microscopic endocrine clusters scattered throughout the retroperitoneal pancreas.',
        },
        role: {
          tr: 'Beta hücreleri insülin ile kan glikozunu düşürürken alfa hücreleri glukagon ile yükseltir.',
          en: 'Beta cells secrete insulin and alpha cells secrete glucagon to clamp blood glucose.',
        },
        structure: {
          tr: 'İnsülin salgılayan beta (%70), glukagon salgılayan alfa (%20) ve somatostatin üreten delta hücrelerinden oluşur.',
          en: 'Vascularized micro-organs composed of insulin-secreting beta (~70%), glucagon-secreting alpha (~20%), and delta cells.',
        },
        systemRelation: {
          tr: 'İnce bağırsaktan emilen glikozun karaciğer ve kas hücrelerine alınmasını koordine ederek homeostazı korur.',
          en: 'Coordinates liver glycogen storage and muscle glucose uptake after Digestive absorption.',
        },
        scientificNote: {
          tr: 'İnsülin hedef hücre zarında GLUT4 taşıyıcılarının yüzeye çıkmasını tetikleyerek glikoz girişini hızlandırır.',
          en: 'Insulin signaling triggers GLUT4 transporter translocation to muscle and adipose membranes within minutes.',
        },
        keyMetric: '70–99 mg/dL açlık',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Uyaran ve Hormon Salımı', en: 'Stimulus & Secretion'},
        description: {
          tr: 'Kan glikozu veya hormon seviyesi değiştiğinde ilgili bez kana hormon salgılar.',
          en: 'Sensor cells detect a shift (e.g., rising glucose) and release hormones into blood.',
        },
        organId: 'pituitary-hypothalamus',
      },
      {
        step: 2,
        title: { tr: 'Negatif Geri Bildirim Dengesi', en: 'Negative Feedback'},
        description: {
          tr: 'Hedef hücre yanıtı parametreyi normale döndürünce bez salgısı otomatik olarak durdurulur.',
          en: 'Once target tissues restore the set point, upstream secretion is inhibited.',
        },
        organId: 'pancreas-islets',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Kontrol Mekanizması', en: 'Control Loop'}, value: 'Negatif Geri Bildirim' },
      { label: { tr: 'Kan Şekeri Dengesi', en: 'Glucose Setpoint'}, value: '~5.0 mmol/L' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'excretory',
    name: { tr: 'Boşaltım Sistemi', en: 'Excretory (Urinary) System'},
    latinName: 'Systema urinarium',
    shortDesc: {
      tr: 'Böbreklerdeki yaklaşık 2 milyon nefron ile kanı süzen, üreyi uzaklaştıran ve su-elektrolit dengesini koruyan sistem.',
      en: 'Renal system filtering ~180 L of plasma daily across ~2 million nephrons to excrete urea and regulate blood osmolarity.',
    },
    accentColor: '#0891B2',
    animationType: 'excretory-nephron',
    organs: [
      {
        id: 'nephron-glomerulus',
        name: { tr: 'Nefron (Glomerulus & Bowman)', en: 'Nephron (Glomerulus)'},
        latinName: 'Corpusculum renale (Glomerulus)',
        location: {
          tr: 'Karın arka duvarında T12–L3 omurları hizasındaki her iki böbreğin dış kabuk (korteks) tabakasında.',
          en: 'Renal cortex of both retroperitoneal kidneys flanking the T12–L3 vertebrae.',
        },
        role: {
          tr: 'Yüksek basınçlı ultrafiltrasyonla su, iyonlar, glikoz ve üreyi kan hücrelerinden ayırır.',
          en: 'High-pressure filtration separates water, ions, glucose, and urea while retaining blood cells and albumin.',
        },
        structure: {
          tr: 'Getirici/götürücü arterioller arasındaki pencereli kapiller yumak, bazal membran ve podosit ayakçıklarından oluşur.',
          en: 'Fenestrated capillary tuft between afferent/efferent arterioles wrapped by podocyte filtration slits.',
        },
        systemRelation: {
          tr: 'Kalp debisinin yaklaşık %20–25’ini alarak kan plazmasını günde yaklaşık 60 kez süzer.',
          en: 'Receives ~20–25% of cardiac output from the Circulatory System to filter plasma ~60 times daily.',
        },
        scientificNote: {
          tr: 'Efferent arteriyolün dar olması glomerulus içi hidrostatik basıncı (~55 mmHg) normal kılcalların iki katı üzerinde tutar.',
          en: 'Narrow efferent arteriolar tone maintains glomerular hydrostatic pressure (~55 mmHg), more than double typical capillaries.',
        },
        keyMetric: '~180 L süzüntü/gün',
      },
      {
        id: 'henle-collecting',
        name: { tr: 'Henle Kulpu ve Toplama Kanalı', en: 'Loop of Henle & Duct'},
        latinName: 'Ansa nephroni & Tubulus colligens',
        location: {
          tr: 'Böbrek korteksinden iç öz (medulla) piramitlerine doğru derinlemesine uzanır ve üreterlere açılır.',
          en: 'Descends from renal cortex deep into medullary pyramids before draining into renal calyces and ureters.',
        },
        role: {
          tr: 'Süzüntünün %99’unu geri emer; ADH hormonu su geri emilimini hassas biçimde ayarlar.',
          en: 'Reabsorbs ~99% of filtered water and solutes via counter-current multiplication and ADH aquaporins.',
        },
        structure: {
          tr: 'İnen su geçirgen kol, çıkan aktif tuz pompalayan kol ve akuaporin-2 kanallı toplama kanalından oluşur.',
          en: 'Water-permeable descending limb, salt-pumping ascending limb, and ADH-responsive aquaporin collecting duct.',
        },
        systemRelation: {
          tr: 'Hipofizden salgılanan ADH ve böbreküstü aldosteron hormonlarıyla kan basıncını ve ozmolariteyi dengeler.',
          en: 'Responds to Endocrine ADH and aldosterone signals to preserve blood volume and electrolyte balance.',
        },
        scientificNote: {
          tr: '180 litre glomerüler süzüntünün yalnızca ~1.5 litresi idrar olarak atılır; glikoz ve amino asitlerin tamamı proksimal tüpte geri emilir.',
          en: 'Of 180 L filtered daily, ~178.5 L is reabsorbed and 100% of glucose is reclaimed in the proximal tubule.',
        },
        keyMetric: '~1.5 L idrar/gün',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Glomerüler Süzülme', en: 'Glomerular Filtration'},
        description: {
          tr: 'Kan basıncı küçük molekülleri Bowman kapsülüne süzer.',
          en: 'Hydrostatic capillary pressure filters small solutes into Bowman’s capsule.',
        },
        organId: 'nephron-glomerulus',
      },
      {
        step: 2,
        title: { tr: 'Geri Emilim ve Salgılama', en: 'Reabsorption & Secretion'},
        description: {
          tr: 'Glikoz ve yararlı iyonlar kana geri alınır; fazla H⁺ ve üre idrarda yoğunlaştırılır.',
          en: 'Glucose and essential electrolytes return to blood while urea concentrates into urine.',
        },
        organId: 'henle-collecting',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Nefron Sayısı', en: 'Total Nephrons'}, value: '~2.0 Milyon' },
      { label: { tr: 'GFR Hızı', en: 'GFR Rate'}, value: '~125 mL/dk' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'reproductive',
    name: { tr: 'Üreme Sistemi', en: 'Reproductive System'},
    latinName: 'Systema genitale',
    shortDesc: {
      tr: 'Mayoz bölünme ile haploid gamet (n=23) üreten, eşey hormonları salgılayan ve genetik çeşitliliği nesillere aktaran sistem.',
      en: 'Gonads and reproductive tract generating haploid gametes (n=23) via meiosis and supporting embryonic development.',
    },
    accentColor: '#DB2777',
    animationType: 'reproductive-meiosis',
    organs: [
      {
        id: 'gonads',
        name: { tr: 'Gonadlar (Yumurtalık & Testis)', en: 'Gonads (Ovaries & Testes)'},
        latinName: 'Ovarium & Testis',
        location: {
          tr: 'Yumurtalıklar pelvis boşluğunun iki yanında; testisler vücut sıcaklığından ~2–3 °C serin skrotum kesesinde.',
          en: 'Ovaries sit within the lateral pelvic cavity; testes reside in the scrotum ~2–3 °C below core temperature.',
        },
        role: {
          tr: 'Mayoz bölünme ile gamet üretir; östrojen, progesteron ve testosteron salgılar.',
          en: 'Perform gametogenesis via meiosis and secrete steroid sex hormones.',
        },
        structure: {
          tr: 'Yumurtalıklarda gelişen foliküller, testislerde Sertoli ve Leydig hücreleriyle sarılı seminifer tübüller bulunur.',
          en: 'Ovarian follicles and seminiferous tubules lined with Sertoli support cells and interstitial Leydig cells.',
        },
        systemRelation: {
          tr: 'Hipofizden gelen FSH ve LH gonadotropinleriyle denetlenerek hem üremeyi hem ikincil eşey özelliklerini yönetir.',
          en: 'Regulated by pituitary FSH and LH to synchronize gametogenesis with endocrine steroid secretion.',
        },
        scientificNote: {
          tr: 'Mayoz I profazındaki krossing-over ve bağımsız dağılım her bireyde 8 milyondan fazla kromozom kombinasyonu yaratır.',
          en: 'Independent assortment alone yields 2²³ (~8.4 million) chromosomal combinations per gamete before crossing-over.',
        },
        keyMetric: '2n (46) → n (23)',
      },
      {
        id: 'uterus',
        name: { tr: 'Uterus ve Plasenta Arayüzü', en: 'Uterus & Placental Interface'},
        latinName: 'Uterus & Placenta',
        location: {
          tr: 'Pelvis merkezinde idrar kesesinin arkasında ve rektumun önünde armut biçimli kaslı organ.',
          en: 'Central pelvic cavity positioned between the urinary bladder anteriorly and rectum posteriorly.',
        },
        role: {
          tr: 'Döllenmiş zigotun implantasyonunu ve gebelik süresince besin-gaz alışverişini sağlar.',
          en: 'Supports blastocyst implantation and nutrient/gas exchange across the placenta.',
        },
        structure: {
          tr: 'Dış perimetriyum, kalın düz kaslı miyometriyum ve döngüsel olarak yenilenen damarlı endometriyum katmanlarından oluşur.',
          en: 'Serosal perimetrium, thick smooth-muscle myometrium, and hormone-responsive vascular endometrium.',
        },
        systemRelation: {
          tr: 'Plasenta aracılığıyla anne ve fetüs kanını karıştırmadan O₂, glikoz ve IgG antikorlarını seçici biçimde aktarır.',
          en: 'Placental chorionic villi transfer O₂, nutrients, and maternal IgG without mixing maternal and fetal blood.',
        },
        scientificNote: {
          tr: 'Fetal hemoglobin (HbF) yetişkin hemoglobine göre oksijene daha yüksek afiniteye sahip olduğundan plasentadan O₂ geçişi kolaylaşır.',
          en: 'Fetal hemoglobin (HbF) has higher oxygen affinity than adult HbA, driving net O₂ transfer across the placenta.',
        },
        keyMetric: '~40 hafta gebelik',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Mayoz I (Krossing-Over)', en: 'Meiosis I & Recombination'},
        description: {
          tr: 'Homolog kromozomlar arasında parça değişimi gerçekleşir ve kromozom sayısı yarıya iner.',
          en: 'Homologous chromosomes exchange segments (crossing-over) and segregate to halve ploidy.',
        },
        organId: 'gonads',
      },
      {
        step: 2,
        title: { tr: 'Döllenme ve Diploid Restorasyon', en: 'Fertilization (n + n = 2n)'},
        description: {
          tr: 'Haploid sperm (23) ve yumurta (23) birleşerek genetik olarak benzersiz diploid zigot (46) oluşturur.',
          en: 'Fusion of haploid gametes restores diploid 2n=46 chromosome count in the zygote.',
        },
        organId: 'uterus',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Gamet Kromozomu', en: 'Gamete Ploidy'}, value: 'n = 23' },
      { label: { tr: 'Zigot Kromozomu', en: 'Zygote Ploidy'}, value: '2n = 46' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'immune',
    name: { tr: 'Bağışıklık Sistemi', en: 'Immune System'},
    latinName: 'Systema immunitatis',
    shortDesc: {
      tr: 'Doğuştan (makrofaj, nötrofil) ve kazanılmış (B ve T lenfositleri, antikorlar) savunma hatlarıyla patojenleri tanıyan sistem.',
      en: 'Innate phagocytes and adaptive B/T lymphocytes providing pathogen recognition, antigen neutralization, and immunological memory.',
    },
    accentColor: '#059669',
    animationType: 'immune-phagocytosis',
    organs: [
      {
        id: 'macrophage',
        name: { tr: 'Makrofajlar ve Nötrofiller', en: 'Macrophages & Neutrophils'},
        latinName: 'Macrophagocyti & Neutrophili',
        location: {
          tr: 'Kanda dolaşır ve akciğer, karaciğer (Kupffer), dalak ile bağ dokularında yerleşik nöbet tutar.',
          en: 'Circulate in blood and patrol resident tissues (alveoli, liver Kupffer cells, spleen, dermis).',
        },
        role: {
          tr: 'Patojenleri fagositozla yutar ve antijen parçalarını T hücrelerine sunar.',
          en: 'Engulf pathogens via phagocytosis and present antigens on MHC-II to helper T cells.',
        },
        structure: {
          tr: 'Aktin güdümlü yalancı ayaklar (psödopod), reaktif oksijen türleri üreten fagolizozomlar ve MHC-II sunum molekülleri içerir.',
          en: 'Motile phagocytes packed with hydrolytic lysosomes, ROS-generating phagosomes, and MHC-II surface complexes.',
        },
        systemRelation: {
          tr: 'Doğuştan gelen hızlı savunma ile kazanılmış lenfosit yanıtı arasındaki bilgi köprüsünü kurar.',
          en: 'Bridges immediate innate pathogen clearance with antigen-specific adaptive T/B lymphocyte activation.',
        },
        scientificNote: {
          tr: 'Makrofajlar kemik iliğindeki monositlerden türeyip dokulara göç ettikten sonra aylarca yaşayabilir.',
          en: 'Differentiating from circulating monocytes, tissue-resident macrophages can persist for months to years.',
        },
        keyMetric: 'Dakikalar içinde yanıt',
      },
      {
        id: 'lymphocytes',
        name: { tr: 'B ve T Lenfositleri', en: 'B & T Lymphocytes'},
        latinName: 'Lymphocyti B et T',
        location: {
          tr: 'Kemik iliğinde ve timusta olgunlaştıktan sonra lenf düğümleri, dalak, BALT/GALT ve kanda yoğunlaşır.',
          en: 'Mature in bone marrow (B) and thymus (T), then circulate through lymph nodes, spleen, and blood.',
        },
        role: {
          tr: 'B hücreleri spesifik antikorlar (IgG, IgM) üretir; sitotoksik T hücreleri virüsle enfekte hücreleri yok eder.',
          en: 'B cells secrete high-affinity antibodies; cytotoxic CD8+ T cells eliminate virus-infected cells.',
        },
        structure: {
          tr: 'V(D)J rekombinasyonuyla üretilmiş milyonlarca farklı yüzey reseptörü (BCR ve TCR) taşır.',
          en: 'Carry clonally unique antigen receptors (BCR/TCR) generated via somatic V(D)J gene recombination.',
        },
        systemRelation: {
          tr: 'Lenf düğümlerinde antijenle karşılaşınca klonal çoğalma başlatarak immünolojik bellek oluşturur.',
          en: 'Undergo clonal expansion inside Lymph Nodes upon antigen encounter to establish lifelong immunity.',
        },
        scientificNote: {
          tr: 'Aşılar antijene özgü bellek B ve T hücreleri oluşturarak gerçek enfeksiyonda ikincil yanıtı kat kat hızlandırır.',
          en: 'Vaccination primes antigen-specific memory B/T clones, enabling rapid, high-titer secondary responses.',
        },
        keyMetric: 'Uzun süreli bellek',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Fagositoz ve Antijen Sunumu', en: 'Phagocytosis'},
        description: {
          tr: 'Makrofaj bakteriyi yalancı ayaklarla sarar, fagolizozomda parçalar ve antijeni yüzeyine taşır.',
          en: 'Macrophage engulfs microbe, fuses phagosome with lysosome, and displays antigen fragments.',
        },
        organId: 'macrophage',
      },
      {
        step: 2,
        title: { tr: 'Antikor Üretimi ve Bellek', en: 'Antibody Neutralization'},
        description: {
          tr: 'Aktifleşen B lenfositleri plazma hücrelerine dönüşerek antikor salgılar ve bellek hücreleri bırakır.',
          en: 'Clonal B cells differentiate into plasma cells secreting antibodies and memory cells.',
        },
        organId: 'lymphocytes',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Antikor Çeşitliliği', en: 'Antibody Repertoire'}, value: '>10¹¹ varyant' },
      { label: { tr: 'Savunma Katmanları', en: 'Defense Tiers'}, value: 'Doğuştan + Kazanılmış' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'lymphatic',
    name: { tr: 'Lenf Sistemi', en: 'Lymphatic System'},
    latinName: 'Systema lymphoideum',
    shortDesc: {
      tr: 'Kılcallardan sızan doku sıvısını toplayan, bağırsaktan emilen yağları taşıyan ve lenf düğümlerinde filtreleyen tek yönlü drenaj ağı.',
      en: 'One-way drainage network returning interstitial fluid to venous circulation while transporting dietary fats and filtering lymph.',
    },
    accentColor: '#10B981',
    animationType: 'lymphatic-drainage',
    organs: [
      {
        id: 'lymph-nodes',
        name: { tr: 'Lenf Düğümleri ve Dalak', en: 'Lymph Nodes & Spleen'},
        latinName: 'Nodi lymphoidei & Splen',
        location: {
          tr: 'Boyun, koltuk altı ve kasık bölgelerinde kümelenmiş düğümler; dalak ise sol üst karın boşluğundadır.',
          en: 'Clustered in cervical, axillary, and inguinal regions; spleen occupies the left upper abdomen.',
        },
        role: {
          tr: 'Lenf sıvısındaki bakteri ve yabancı partikülleri süzer, lenfosit aktivasyonu sağlar.',
          en: 'Filter lymph fluid through dense macrophages and concentrate B/T lymphocyte encounters.',
        },
        structure: {
          tr: 'Lifli kapsül, B hücre foliküllerini barındıran korteks ve makrofajlarla dolu medüller kordonlardan oluşur.',
          en: 'Fibrous capsule enclosing germinal-center B-cell follicles, paracortical T-cell zones, and medullary sinuses.',
        },
        systemRelation: {
          tr: 'Dokulardan toplanan lenfi kan dolaşımına geri dönmeden önce Bağışıklık Sistemi için biyolojik kontrol noktasından geçirir.',
          en: 'Inspects drained tissue fluid as biological checkpoints before returning lymph to the Circulatory System.',
        },
        scientificNote: {
          tr: 'Enfeksiyon sırasında antijen sunumu arttığı için bölgesel lenf düğümlerinde lenfosit çoğalmasıyla şişme (lenfadenopati) görülür.',
          en: 'Rapid clonal lymphocyte proliferation during infection causes palpable swelling of draining lymph nodes.',
        },
        keyMetric: '~600 lenf düğümü',
      },
      {
        id: 'thoracic-duct',
        name: { tr: 'Göğüs Lenf Kanalı (Ductus Thoracicus)', en: 'Thoracic Duct'},
        latinName: 'Ductus thoracicus',
        location: {
          tr: 'Karındaki sisterna kiliden başlayıp omurga önünden göğüs kafesine yükselir ve sol köprücükaltı venine açılır.',
          en: 'Ascends from the cisterna chyli along the anterior thoracic vertebrae into the left subclavian vein.',
        },
        role: {
          tr: 'Günlük ~2–3 litre lenfi sol subklavyen toplardamara boşaltarak kan hacmini dengeler.',
          en: 'Returns ~2–3 L/day of lymph and chyle into the left subclavian vein.',
        },
        structure: {
          tr: 'Geri akışı önleyen yarımay kapakçıklar ve lenfi yukarı iten ritmik kasılmalı düz kas duvarına sahiptir.',
          en: 'Thin-walled vessel lined with semilunar one-way valves and intrinsic smooth muscle lymphangions.',
        },
        systemRelation: {
          tr: 'Hem doku ödemini önler hem de Sindirim Sistemindeki ince bağırsaktan emilen yağlı şilomikronları kana ulaştırır.',
          en: 'Prevents tissue edema and delivers lipid-rich chyle absorbed from the Digestive System into blood.',
        },
        scientificNote: {
          tr: 'Lenf sisteminde kalp benzeri merkezi bir pompa yoktur; akış iskelet kası kasılması ve solunum basınç farkıyla sağlanır.',
          en: 'Lacking a central heart pump, lymph propulsion relies on skeletal muscle milking and respiratory pressure shifts.',
        },
        keyMetric: '2–3 L/gün dönüş',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Doku Sıvısı Alımı', en: 'Interstitial Fluid Uptake'},
        description: {
          tr: 'Kapakçıklı kör uçlu lenf kılcalları dokulardaki fazla sıvıyı tek yönlü toplar.',
          en: 'Blind-ended lymphatic capillaries absorb excess interstitial fluid through overlapping endothelial valves.',
        },
        organId: 'lymph-nodes',
      },
      {
        step: 2,
        title: { tr: 'Toplardamara Geri Dönüş', en: 'Venous Return'},
        description: {
          tr: 'Lenf düğümlerinde süzülen temiz lenf sıvısı göğüs kanalıyla ana toplardamara karışır.',
          en: 'Filtered lymph ascends through valved vessels into the thoracic duct and venous blood.',
        },
        organId: 'thoracic-duct',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Lenf Düğümü Sayısı', en: 'Lymph Nodes'}, value: '500–700' },
      { label: { tr: 'Günlük Drenaj', en: 'Daily Flow'}, value: '2–3 L/gün' },
    ],
    sources: [ANATOMY_SOURCE],
  },
  {
    id: 'integumentary',
    name: { tr: 'Örtü Sistemi (Deri)', en: 'Integumentary System'},
    latinName: 'Systema integumentarium',
    shortDesc: {
      tr: 'Epidermis, dermis ve hipodermis katmanlarıyla fiziksel bariyer, D vitamini sentezi, duyu algısı ve ısı düzenlemesi sağlayan en büyük organ.',
      en: 'Skin, hair, nails, and sweat/sebaceous glands forming the body’s largest barrier, thermoregulator, and Vitamin D factory.',
    },
    accentColor: '#F59E0B',
    animationType: 'integumentary-thermoregulation',
    organs: [
      {
        id: 'epidermis-dermis',
        name: { tr: 'Epidermis ve Dermis', en: 'Epidermis & Dermis'},
        latinName: 'Epidermis & Dermis (Corium)',
        location: {
          tr: 'Tüm vücut dış yüzeyini kesintisiz biçimde örten ~1.8 m² alanlı en büyük organ.',
          en: 'Continuous external envelope covering ~1.8 m² across the entire body surface.',
        },
        role: {
          tr: 'Keratinositler su geçirmez bariyer, melanositler UV koruyucu melanin üretir; dermis damarları ısıyı ayarlar.',
          en: 'Keratinized epidermis blocks microbes/water loss; dermal vasculature dilates or constricts for thermoregulation.',
        },
        structure: {
          tr: 'Damar içermeyen çok katlı yassı keratinize epidermis altında kollajen-elastin lifli ve kapiller ağlı dermis yer alır.',
          en: 'Avascular stratified squamous keratinized epidermis overlying collagen-rich vascularized dermis.',
        },
        systemRelation: {
          tr: 'İlk fiziksel Bağışıklık bariyerini oluşturur ve güneş UVB ışığıyla kemik sağlığı için D3 vitamini öncülünü sentezler.',
          en: 'Forms the primary innate Immune barrier and synthesizes Vitamin D3 precursor essential for Skeletal Ca²⁺ uptake.',
        },
        scientificNote: {
          tr: 'Bazal tabakada doğan keratinositler ~28 günlük göçün sonunda tamamen keratinleşerek ölü koruyucu korneum katmanına dönüşür.',
          en: 'Epidermal keratinocytes migrate from the stratum basale to shed from the stratum corneum roughly every 28 days.',
        },
        keyMetric: '~1.8 m² yüzey alanı',
      },
      {
        id: 'sweat-glands',
        name: { tr: 'Ter Bezleri ve Duyu Reseptörleri', en: 'Eccrine Sweat Glands & Mechanoreceptors'},
        latinName: 'Glandulae sudoriferae & Corpuscula tactus',
        location: {
          tr: 'Dermis derinliklerinde yer alır; avuç içi, ayak tabanı ve alında yoğunlaşmıştır.',
          en: 'Coiled within the reticular dermis across the body, densest on palms, soles, and forehead.',
        },
        role: {
          tr: 'Buharlaşmalı soğutma ile vücudu serinletir; Meissner ve Pacini cisimcikleri dokunma/basıncı algılar.',
          en: 'Evaporative cooling dissipates excess heat while mechanoreceptors sense touch, pressure, and temperature.',
        },
        structure: {
          tr: 'Kıvrımlı salgı yumağı, epidermis poruna uzanan boşaltım kanalı ve kapsüllü mekanoreseptör sinir sonlanmalarından oluşur.',
          en: 'Coiled secretory tubule opening onto skin pores alongside encapsulated Meissner and Pacinian nerve endings.',
        },
        systemRelation: {
          tr: 'Hipotalamik termostat tarafından otonom Sinir Sistemi aracılığıyla yönetilerek vücut çekirdek sıcaklığını ~37 °C’de sabitler.',
          en: 'Controlled by the hypothalamic thermoregulatory center via autonomic sympathetic fibers to hold core temp at ~37 °C.',
        },
        scientificNote: {
          tr: '1 gram terin deri yüzeyinden buharlaşması vücuttan yaklaşık 2.4 kilojoule (580 kalori) ısı enerjisi uzaklaştırır.',
          en: 'Evaporating just 1 gram of sweat removes roughly 2.4 kJ (580 calories) of thermal energy from the skin.',
        },
        keyMetric: '2–4 milyon ter bezi',
      },
    ],
    simulationSteps: [
      {
        step: 1,
        title: { tr: 'Vazodilatasyon ve Terleme', en: 'Heat Dissipation'},
        description: {
          tr: 'Vücut ısındığında dermis damarları genişler ve ter bezlerinin buharlaşması ısıyı uzaklaştırır.',
          en: 'Heat triggers dermal vasodilation and eccrine sweat evaporation.',
        },
        organId: 'sweat-glands',
      },
      {
        step: 2,
        title: { tr: 'UV Savunması ve D Vitamini', en: 'UV Barrier & Vitamin D'},
        description: {
          tr: 'Melanin UV ışınlarını soğururken epidermis D3 vitamini öncülünü sentezler.',
          en: 'Melanin shields DNA from UV while keratinocytes synthesize cholecalciferol (Vitamin D3).',
        },
        organId: 'epidermis-dermis',
      },
    ],
    physiologyFacts: [
      { label: { tr: 'Yüzey Alanı', en: 'Surface Area'}, value: '1.5 – 2.0 m²' },
      { label: { tr: 'Epidermis Yenilenmesi', en: 'Turnover Cycle'}, value: '~28 gün' },
    ],
    sources: [ANATOMY_SOURCE],
  },
];

export const HUMAN_BODY_SYSTEMS: BodySystemEntry[] = BASE_BODY_SYSTEMS.map((system) => ({
  ...system,
  image: resolveEntityImage('system', {
    id: system.id,
    label: system.name.en,
    accentColor: system.accentColor,
  }),
}));