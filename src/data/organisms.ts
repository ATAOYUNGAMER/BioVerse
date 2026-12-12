import type { OrganismEntry, TaxonomyNode } from '../types/bioverse';
import { resolveOrganismImage } from '../utils/speciesImage';
import { ARCHAEA_SPECIES } from './species/archaeaSpecies';
import { BACTERIA_SPECIES } from './species/bacteriaSpecies';
import { BIRDS_SPECIES } from './species/birdsSpecies';
import { FISH_SPECIES } from './species/fishSpecies';
import { FUNGI_SPECIES } from './species/fungiSpecies';
import { INVERTS_SPECIES } from './species/invertsSpecies';
import { MAMMALS_SPECIES } from './species/mammalsSpecies';
import { PLANTS_SPECIES } from './species/plantsSpecies';
import { PROTISTS_SPECIES } from './species/protistsSpecies';
import { REPTILES_AND_AMPHIBIANS_SPECIES } from './species/reptilesAmphibiansSpecies';

export const TAXONOMY_TREE: TaxonomyNode[] = [
  {
    id: 'domain-bacteria',
    rank: 'domain',
    scientificName: 'Bacteria',
    name: { tr: 'Bakteriler (Bacteria)', en: 'Bacteria', fa: 'باکتری‌ها (Bacteria)', ar: 'البكتيريا (Bacteria)' },
    summary: {
      tr: 'Peptidoglikan hücre duvarına sahip, çekirdeksiz prokaryotik tek hücreli canlılar.',
      en: 'Prokaryotic unicellular microorganisms typically possessing a peptidoglycan cell wall.',
      fa: 'تک‌سلولی‌های پروکاریوتی بدون هسته، معمولاً دارای دیواره سلولی پپتیدوگلیکان.',
      ar: 'كائنات دقيقة وحيدة الخلية بدائية النواة تمتلك غالباً جداراً خلوياً من الببتيدوغليكان.',
    },
    children: [
      {
        id: 'phylum-pseudomonadota',
        rank: 'phylum',
        scientificName: 'Pseudomonadota',
        name: { tr: 'Proteobakteriler', en: 'Pseudomonadota', fa: 'پروتئوباکتریا', ar: 'البروتيوباكتيريا' },
        summary: {
          tr: 'Gram-negatif dış zara sahip geniş bakteri şubesi.',
          en: 'Major phylum of Gram-negative bacteria with an outer lipopolysaccharide membrane.',
          fa: 'شاخه گسترده باکتری‌های گرم‌منفی با غشای بیرونی لیپوپلی‌ساکاریدی.',
          ar: 'شعبة رئيسية من البكتيريا سالبة الغرام ذات غشاء خارجي.',
        },
        children: [
          {
            id: 'species-ecoli',
            rank: 'species',
            scientificName: 'Escherichia coli',
            name: { tr: 'Escherichia coli (Koli Basili)', en: 'Escherichia coli', fa: 'اشریشیا کلی', ar: 'الإشريكية القولونية' },
            summary: {
              tr: 'Moleküler biyolojinin temel model organizması olan fakültatif anaerobik çubuk bakteri.',
              en: 'Facultative anaerobic rod-shaped bacterium and foundational model organism in molecular biology.',
              fa: 'باکتری میله‌ای بی‌هوازی اختیاری و ارگانیسم مدل بنیادین در زیست‌شناسی مولکولی.',
              ar: 'بكتيريا عصوية لاهوائية اختيارية وكائن نموذجي أساسي في البيولوجيا الجزيئية.',
            },
            organismId: 'escherichia-coli',
          },
        ],
      },
      {
        id: 'phylum-cyanobacteria',
        rank: 'phylum',
        scientificName: 'Cyanobacteriota',
        name: { tr: 'Siyanobakteriler', en: 'Cyanobacteria', fa: 'سیانوباکتری‌ها', ar: 'البكتيريا الزرقاء' },
        summary: {
          tr: 'Oksijenli fotosentez yaparak Dünya atmosferini dönüştüren prokaryotlar.',
          en: 'Oxygenic photosynthetic prokaryotes that oxygenated Earth’s early atmosphere.',
          fa: 'پروکاریوت‌های فتوسنتزکننده اکسیژن‌زا که جو اولیه زمین را متحول کردند.',
          ar: 'بدائيات نواة تقوم بالبناء الضوئي المنتج للأكسجين.',
        },
        children: [
          {
            id: 'species-anabaena',
            rank: 'species',
            scientificName: 'Anabaena cylindrica',
            name: { tr: 'Anabaena (Azot Bağlayıcı İpliksi Siyanobakteri)', en: 'Anabaena cylindrica', fa: 'آنابنا سیلندریکا', ar: 'أنابينا أسطوانية' },
            summary: {
              tr: 'Heterosist hücreleriyle atmosferik azotu bağlayabilen fotosentetik bakteri.',
              en: 'Filamentous cyanobacterium capable of both oxygenic photosynthesis and nitrogen fixation.',
              fa: 'سیانوباکتری رشته‌ای توانا در فتوسنتز و تثبیت نیتروژن جوی.',
              ar: 'بكتيريا زرقاء خيطية قادرة على البناء الضوئي وتثبيت النيتروجين.',
            },
            organismId: 'anabaena-cylindrica',
          },
        ],
      },
    ],
  },
  {
    id: 'domain-archaea',
    rank: 'domain',
    scientificName: 'Archaea',
    name: { tr: 'Arkeler (Archaea)', en: 'Archaea', fa: 'آرکئا (باستانیان)', ar: 'العتائق (Archaea)' },
    summary: {
      tr: 'Eter bağlı zar lipitlerine sahip, ekstrem koşullarda da yaşayabilen benzersiz prokaryotlar.',
      en: 'Distinct domain of prokaryotes featuring ether-linked membrane lipids and unique RNA polymerases.',
      fa: 'حوزه مستقل پروکاریوت‌ها با لیپیدهای غشایی اتری و سازگاری با محیط‌های افراطی.',
      ar: 'نطاق متميز من بدائيات النواة يتميز بدهون غشائية إيثرية والقدرة على العيش في البيئات القاسية.',
    },
    children: [
      {
        id: 'phylum-euryarchaeota',
        rank: 'phylum',
        scientificName: 'Methanobacteriota',
        name: { tr: 'Halofil ve Metanojen Arkeler', en: 'Euryarchaeota / Methanobacteriota', fa: 'یوری‌آرکئوتا', ar: 'العريقيات العريضة' },
        summary: {
          tr: 'Aşırı tuzcul ve metan üreten arkeleri barındıran şube.',
          en: 'Phylum encompassing extreme halophiles and methane-producing archaea.',
          fa: 'شاخه دربرگیرنده آرکئاهای نمک‌دوست شدید و متان‌زا.',
          ar: 'شعبة تضم العتائق المحبة للملوحة الشديدة والمنتجة للميثان.',
        },
        children: [
          {
            id: 'species-halobacterium',
            rank: 'species',
            scientificName: 'Halobacterium salinarum',
            name: { tr: 'Halobacterium salinarum', en: 'Halobacterium salinarum', fa: 'هالوباکتریوم سالیناروم', ar: 'هالوباكتيريوم ساليناروم' },
            summary: {
              tr: 'Doymuş tuz göllerinde yaşayan ve bakteriorodopsin ile ışık enerjisi kullanan arke.',
              en: 'Extreme halophilic archaeon using bacteriorhodopsin proton pumps in hypersaline brines.',
              fa: 'آرکئون شدیداً نمک‌دوست که از پمپ پروتونی باکتریورودوپسین برای جذب نور استفاده می‌کند.',
              ar: 'عتيقة محبة للملوحة الشديدة تستخدم مضخات البروتون بكتيريورودوبسين.',
            },
            organismId: 'halobacterium-salinarum',
          },
        ],
      },
    ],
  },
  {
    id: 'domain-eukarya',
    rank: 'domain',
    scientificName: 'Eukarya',
    name: { tr: 'Ökaryotlar (Eukarya)', en: 'Eukarya', fa: 'یوکاریوت‌ها (Eukarya)', ar: 'حقيقيات النوى (Eukarya)' },
    summary: {
      tr: 'Zarlı çekirdek ve mitokondri gibi organellere sahip tüm çok hücreli ve karmaşık tek hücreli canlılar.',
      en: 'Organisms whose cells possess a membrane-bound nucleus and specialized organelles.',
      fa: 'جاندارانی که سلول‌هایشان دارای هسته غشادار و اندامک‌های تخصصی هستند.',
      ar: 'كائنات تمتلك خلاياها نواة محاطة بغشاء وعضيات متخصصة.',
    },
    children: [
      {
        id: 'kingdom-animalia',
        rank: 'kingdom',
        scientificName: 'Animalia',
        name: { tr: 'Hayvanlar (Animalia)', en: 'Animals (Animalia)', fa: 'جانوران (Animalia)', ar: 'الحيوانات (Animalia)' },
        summary: {
          tr: 'Hücre duvarsız, heterotrofik, genellikle hareketli çok hücreli ökaryotlar.',
          en: 'Multicellular heterotrophic eukaryotes lacking cell walls and exhibiting specialized tissues.',
          fa: 'یوکاریوت‌های پرسلولی هتروتروف بدون دیواره سلولی با بافت‌های تخصصی.',
          ar: 'حقيقيات نوى متعددة الخلايا غيرية التغذية تفتقر لجدار خلوي.',
        },
        children: [
          {
            id: 'phylum-chordata',
            rank: 'phylum',
            scientificName: 'Chordata',
            name: { tr: 'Kordalılar / Omurgalılar', en: 'Chordata (Vertebrates)', fa: 'طنابداران / مهره‌داران', ar: 'الحبليات / الفقاريات' },
            summary: {
              tr: 'Notokord, sırt sinir şeridi ve solungaç yarıkları taşıyan hayvan şubesi.',
              en: 'Phylum defined by a notochord, dorsal hollow nerve cord, and pharyngeal slits.',
              fa: 'شاخه‌ای دارای نوتوکورد، طناب عصبی پشتی و شکاف‌های حلقی.',
              ar: 'شعبة تتميز بالحبل الظهري والحبل العصبي الظهري.',
            },
            children: [
              {
                id: 'class-mammalia',
                rank: 'class',
                scientificName: 'Mammalia',
                name: { tr: 'Memeliler (Mammalia)', en: 'Mammals', fa: 'پستانداران', ar: 'الثدييات' },
                summary: {
                  tr: 'Süt bezleri, kıl örtüsü ve üç orta kulak kemiği ile tanımlanan sıcakkanlı omurgalılar.',
                  en: 'Endothermic vertebrates defined by mammary glands, hair, and neocortex.',
                  fa: 'مهره‌داران خونگرم دارای غدد شیری، مو و نئوکورتکس.',
                  ar: 'فقاريات ثابتة الحرارة تتميز بالغدد اللبنية والشعر.',
                },
                children: [
                  {
                    id: 'order-primates',
                    rank: 'order',
                    scientificName: 'Primates',
                    name: { tr: 'Primatlar', en: 'Primates', fa: 'نخستی‌ها', ar: 'الرئيسيات' },
                    summary: {
                      tr: 'Gelişmiş beyin hacmi, binoküler görme ve kavrayıcı ellere sahip memeli takımı.',
                      en: 'Order characterized by large brains, stereoscopic vision, and grasping digits.',
                      fa: 'راسته‌ای از پستانداران با مغز بزرگ، دید دوچشمی و دست‌های گیرنده.',
                      ar: 'رتبة تتميز بأدمغة كبيرة ورؤية مجسمة وأيدٍ قابضة.',
                    },
                    children: [
                      {
                        id: 'species-homo-sapiens',
                        rank: 'species',
                        scientificName: 'Homo sapiens',
                        name: { tr: 'İnsan (Homo sapiens)', en: 'Human (Homo sapiens)', fa: 'انسان خردمند (Homo sapiens)', ar: 'الإنسان العاقل (Homo sapiens)' },
                        summary: {
                          tr: 'İki ayaklı duruş, karmaşık dil yeteneği ve gelişmiş prefrontal kortekse sahip primat.',
                          en: 'Bipedal primate with advanced prefrontal cortex, symbolic language, and tool culture.',
                          fa: 'نخستی دوپا با قشر پیش‌پیشانی پیشرفته و توانمندی زبان نمادین.',
                          ar: 'رئيسي ثنائي القدمين يتميز بقشرة أمام جبهية متطورة ولغة رمزية.',
                        },
                        organismId: 'homo-sapiens',
                      },
                      {
                        id: 'species-pan-troglodytes',
                        rank: 'species',
                        scientificName: 'Pan troglodytes',
                        name: { tr: 'Şempanze (Pan troglodytes)', en: 'Chimpanzee', fa: 'شامپانزه', ar: 'الشمبانزي' },
                        summary: {
                          tr: 'İnsanla yaklaşık %98.8 DNA dizisi paylaşan en yakın yaşayan akrabalarımızdan biri.',
                          en: 'Closest living hominid relative to humans, sharing ~98.8% genomic sequence similarity.',
                          fa: 'نزدیک‌ترین خویشاوند زنده انسان با حدود ۹۸.۸٪ شباهت توالی DNA.',
                          ar: 'أقرب الكائنات الحية صلة بالإنسان وراثياً بنسبة تقارب 98.8%.',
                        },
                        organismId: 'pan-troglodytes',
                      },
                    ],
                  },
                ],
              },
              {
                id: 'class-aves',
                rank: 'class',
                scientificName: 'Aves',
                name: { tr: 'Kuşlar (Aves)', en: 'Birds', fa: 'پرندگان', ar: 'الطيور' },
                summary: {
                  tr: 'Tüylü, dişsiz gagalı ve tek yönlü hava keseli akciğerlere sahip sıcakkanlı omurgalılar.',
                  en: 'Feathered, endothermic theropod dinosaurs with unidirectional air-sac lungs.',
                  fa: 'مهره‌داران پرپوش خونگرم با سیستم تنفس یک‌طرفه و کیسه‌های هوایی.',
                  ar: 'فقاريات مكسوة بالريش ذات تنفس رئوي أحادي الاتجاه.',
                },
                children: [
                  {
                    id: 'species-aquila',
                    rank: 'species',
                    scientificName: 'Aquila chrysaetos',
                    name: { tr: 'Kaya Kartalı', en: 'Golden Eagle', fa: 'عقاب طلایی', ar: 'العقاب الذهبي' },
                    summary: {
                      tr: 'Yüksek irtifa uçuşuna uyumlu keskin görme ve hava keseli solunum sistemine sahip yırtıcı kuş.',
                      en: 'Apex avian raptor featuring unidirectional pulmonary airflow and high-acuity vision.',
                      fa: 'پرنده شکاری اوج‌گیر با بینایی تیز و تنفس کیسه‌هوایی کارآمد.',
                      ar: 'طائر جارح يتميز برؤية حادة وجهاز تنفسي فائق الكفاءة.',
                    },
                    organismId: 'aquila-chrysaetos',
                  },
                ],
              },
              {
                id: 'class-reptilia',
                rank: 'class',
                scientificName: 'Reptilia',
                name: { tr: 'Sürüngenler (Reptilia)', en: 'Reptiles', fa: 'خزندگان', ar: 'الزواحف' },
                summary: {
                  tr: 'Keratin pullu deriye ve amniyotik yumurtaya sahip ektotermik omurgalılar.',
                  en: 'Ectothermic amniotes with keratinized scales and cleidoic eggs.',
                  fa: 'مهره‌داران خونسرد دارای فلس‌های کراتینی و تخم آمنیوتیک.',
                  ar: 'فقاريات متغيرة الحرارة ذات حراشف كيراتينية وبيوض سلوية.',
                },
                children: [
                  {
                    id: 'species-crocodylus',
                    rank: 'species',
                    scientificName: 'Crocodylus niloticus',
                    name: { tr: 'Nil Timsahı', en: 'Nile Crocodile', fa: 'تمساح نیل', ar: 'تمساح النيل' },
                    summary: {
                      tr: 'Dört odacıklı kalbe ve dalış sırasında kanı yönlendiren Panizza deliğine sahip sürüngen.',
                      en: 'Large semi-aquatic archosaur reptile with a four-chambered heart and foramen of Panizza.',
                      fa: 'خزنده نیمه‌آبزی با قلب چهارحفره‌ای و دریچه پانیتزا برای غواصی طولانی.',
                      ar: 'زاحف شبه مائي يمتلك قلباً رباعي الحجرات وثقبة بانيزا.',
                    },
                    organismId: 'crocodylus-niloticus',
                  },
                ],
              },
              {
                id: 'class-amphibia',
                rank: 'class',
                scientificName: 'Amphibia',
                name: { tr: 'İki Yaşamlılar (Amphibia)', en: 'Amphibians', fa: 'دوزیستان', ar: 'البرمائيات' },
                summary: {
                  tr: 'Nemli deri solunumu yapabilen, suda ve karada yaşam evreleri geçiren omurgalılar.',
                  en: 'Vertebrates undergoing metamorphosis with permeable skin for cutaneous respiration.',
                  fa: 'مهره‌داران دارای پوست مرطوب برای تنفس پوستی و دگردیسی زیستی.',
                  ar: 'فقاريات ذات جلد رطب للتنفس الجلدي وتخضع للتحول.',
                },
                children: [
                  {
                    id: 'species-axolotl',
                    rank: 'species',
                    scientificName: 'Ambystoma mexicanum',
                    name: { tr: 'Aksolotl (Meksika Semenderi)', en: 'Axolotl', fa: 'اکسولوتل', ar: 'عفريت الماء (أكسولوتل)' },
                    summary: {
                      tr: 'Neoteni gösteren ve uzuv, kalp dokusu ile omuriliği yenileyebilen model semender.',
                      en: 'Neotenic salamander renowned for complete limb, spinal cord, and cardiac regeneration.',
                      fa: 'سمندر نئوتنیک مشهور به بازسازی کامل اندام، نخاع و بافت قلب.',
                      ar: 'سلمندر يتميز بقدرة فائقة على تجديد الأطراف والحبل الشوكي.',
                    },
                    organismId: 'ambystoma-mexicanum',
                  },
                ],
              },
              {
                id: 'class-actinopterygii',
                rank: 'class',
                scientificName: 'Actinopterygii',
                name: { tr: 'Balıklar (Işınsal Yüzgeçliler)', en: 'Ray-finned Fishes', fa: 'ماهیان شعاعی‌باله', ar: 'الأسماك شعاعية الزعانف' },
                summary: {
                  tr: 'Ters akımlı solungaç değişimi ile suda çözünmüş oksijeni alan sucul omurgalılar.',
                  en: 'Aquatic vertebrates extracting dissolved oxygen via counter-current gill exchange.',
                  fa: 'مهره‌داران آبزی دارای آبشش با جریان ناهمسو برای جذب اکسیژن.',
                  ar: 'فقاريات مائية تستخلص الأكسجين المذاب عبر التبادل المعاكس في الخياشيم.',
                },
                children: [
                  {
                    id: 'species-salmo',
                    rank: 'species',
                    scientificName: 'Salmo salar',
                    name: { tr: 'Atlantik Somonu', en: 'Atlantic Salmon', fa: 'ماهی آزاد اطلس', ar: 'سلمون الأطلسي' },
                    summary: {
                      tr: 'Tatlı su ve tuzlu su arasında osmoregülasyon değiştirebilen göçmen kemikli balık.',
                      en: 'Anadromous teleost fish adapting osmoregulation between freshwater and marine habitats.',
                      fa: 'ماهی استخوانی مهاجر با قابلیت تنظیم اسمزی میان آب شیرین و شور.',
                      ar: 'سمكة عظمية مهاجرة تتكيف أسموزياً بين المياه العذبة والمالحة.',
                    },
                    organismId: 'salmo-salar',
                  },
                ],
              },
            ],
          },
          {
            id: 'phylum-arthropoda',
            rank: 'phylum',
            scientificName: 'Arthropoda',
            name: { tr: 'Eklembacaklılar', en: 'Arthropods', fa: 'بندپایان', ar: 'مفصليات الأرجل' },
            summary: {
              tr: 'Kitin dış iskelet, eklemli uzantılar ve trake veya kitap akciğeri solunumuna sahip en kalabalık şube.',
              en: 'Largest animal phylum featuring chitinous exoskeletons and segmented appendages.',
              fa: 'بزرگ‌ترین شاخه جانوری با اسکلت بیرونی کیتینی و اندام‌های بندبند.',
              ar: 'أكبر شعب الحيوانات وتتميز بهيكل خارجي كيتيني وزوائد مفصلية.',
            },
            children: [
              {
                id: 'species-apis',
                rank: 'species',
                scientificName: 'Apis mellifera',
                name: { tr: 'Bal Arısı', en: 'Western Honey Bee', fa: 'زنبور عسل', ar: 'نحلة العسل' },
                summary: {
                  tr: 'Trake borucuklarıyla solunum yapan ve ekosistemlerde kritik tozlaşma rolü üstlenen sosyal böcek.',
                  en: 'Eusocial pollinator insect breathing through a branching tracheal network.',
                  fa: 'حشره اجتماعی گرده‌افشان که از طریق شبکه لوله‌های نایی تنفس می‌کند.',
                  ar: 'حشرة اجتماعية ملقحة تتنفس عبر شبكة قصيبات هوائية.',
                },
                organismId: 'apis-mellifera',
              },
            ],
          },
          {
            id: 'phylum-mollusca',
            rank: 'phylum',
            scientificName: 'Mollusca',
            name: { tr: 'Yumuşakçalar', en: 'Mollusks', fa: 'نرم‌تنان', ar: 'الرخويات' },
            summary: {
              tr: 'Manto, radula ve kaslı ayak yapısıyla tanımlanan çeşitliliği yüksek şube.',
              en: 'Diverse invertebrate phylum defined by a mantle, radula, and muscular foot.',
              fa: 'شاخه‌ای متنوع با ساختار جبه، سوهانک (رادولا) و پای عضلانی.',
              ar: 'شعبة متنوعة تتميز بالبرنس والمبرد والقدم العضلية.',
            },
            children: [
              {
                id: 'species-octopus',
                rank: 'species',
                scientificName: 'Octopus vulgaris',
                name: { tr: 'Adi Ahtapot', en: 'Common Octopus', fa: 'اختاپوس معمولی', ar: 'الأخطبوط الشائع' },
                summary: {
                  tr: 'Üç kalp, hemosiyaninli mavi kan ve gelişmiş sinir sistemine sahip kafadanbacaklı.',
                  en: 'Cephalopod mollusk with three hearts, copper-based hemocyanin blood, and high neural plasticity.',
                  fa: 'سرپایی با سه قلب، خون آبی هموسیانینی و سیستم عصبی بسیار پیشرفته.',
                  ar: 'رخوي رأسي القدم يمتلك ثلاثة قلوب ودماً أزرق غنياً بالهيموسيانين.',
                },
                organismId: 'octopus-vulgaris',
              },
            ],
          },
          {
            id: 'phylum-annelida',
            rank: 'phylum',
            scientificName: 'Annelida',
            name: { tr: 'Halkalı Solucanlar', en: 'Annelids', fa: 'کرم‌های حلقوی', ar: 'الحلقيات' },
            summary: {
              tr: 'Metamerik segmentasyon ve kapalı dolaşım sistemine sahip sölomlu solucanlar.',
              en: 'Coelomate segmented worms with closed circulatory systems and metanephridia.',
              fa: 'کرم‌های بندبند سلوم‌دار با گردش خون بسته و متانفریدی.',
              ar: 'ديدان مقسمة ذات جوف حقيقي وجهاز دوري مغلق.',
            },
            children: [
              {
                id: 'species-lumbricus',
                rank: 'species',
                scientificName: 'Lumbricus terrestris',
                name: { tr: 'Toprak Solucanı', en: 'Common Earthworm', fa: 'کرم خاکی', ar: 'دودة الأرض' },
                summary: {
                  tr: 'Toprak havalandırması ve organik madde dönüşümünde temel rol oynayan halkalı solucan.',
                  en: 'Keystone soil decomposer driving nutrient cycling and aeration.',
                  fa: 'تجزیه‌کننده کلیدی خاک که در هوادهی و چرخه مواد مغذی نقش حیاتی دارد.',
                  ar: 'كائن رئيسي في تهوية التربة وتدوير العناصر الغذائية.',
                },
                organismId: 'lumbricus-terrestris',
              },
            ],
          },
          {
            id: 'phylum-cnidaria',
            rank: 'phylum',
            scientificName: 'Cnidaria',
            name: { tr: 'Sölenterler (Knidliler)', en: 'Cnidarians', fa: 'مرجانیان (گزنده‌تباران)', ar: 'اللاسعات' },
            summary: {
              tr: 'Işınsal simetrili ve av yakalamak için knidosit yakıcı hücrelerine sahip sucul hayvanlar.',
              en: 'Radially symmetrical aquatic animals armed with specialized stinging cnidocytes.',
              fa: 'جانوران آبزی با تقارن شعاعی و سلول‌های گزنده نیدوسیت.',
              ar: 'حيوانات مائية ذات تناظر شعاعي مزودة بخلايا لاسعة.',
            },
            children: [
              {
                id: 'species-aurelia',
                rank: 'species',
                scientificName: 'Aurelia aurita',
                name: { tr: 'Ay Denizanası', en: 'Moon Jellyfish', fa: 'عروس دریایی ماه', ar: 'قنديل البحر القمري' },
                summary: {
                  tr: 'Polip ve medüz evrelerini kapsayan metagenez yaşam döngüsüne sahip deniz canlısı.',
                  en: 'Scyphozoan jellyfish alternating between benthic polyp and pelagic medusa stages.',
                  fa: 'عروس دریایی با چرخه زندگی تناوبی میان مرحله پولیپ و مدوز.',
                  ar: 'قنديل بحر يتعاقب في دورة حياته بين طور البوليب والميدوزا.',
                },
                organismId: 'aurelia-aurita',
              },
            ],
          },
          {
            id: 'phylum-echinodermata',
            rank: 'phylum',
            scientificName: 'Echinodermata',
            name: { tr: 'Derisidikenliler', en: 'Echinoderms', fa: 'خارپوستان', ar: 'شوكيات الجلد' },
            summary: {
              tr: 'Yetişkinlerde beşli ışınsal simetri ve su-damar sistemi taşıyan denizel ikincil ağızlılar.',
              en: 'Marine deuterostomes featuring pentaradial symmetry and a hydraulic water vascular system.',
              fa: 'دهان‌دومیان دریایی با تقارن پنج‌گانه و دستگاه گردش آب هیدرولیکی.',
              ar: 'ثانويات الفم البحرية ذات التناظر الخماسي والجهاز الوعائي المائي.',
            },
            children: [
              {
                id: 'species-asterias',
                rank: 'species',
                scientificName: 'Asterias rubens',
                name: { tr: 'Adi Denizyıldızı', en: 'Common Starfish', fa: 'ستاره دریایی معمولی', ar: 'نجم البحر الشائع' },
                summary: {
                  tr: 'Tüp ayaklarla hareket eden ve yüksek kol rejenerasyonu kapasitesine sahip denizyıldızı.',
                  en: 'Asteroidean using hydraulic tube feet and capable of remarkable arm regeneration.',
                  fa: 'ستاره دریایی با پاهای لوله‌ای هیدرولیکی و توانایی بازسازی بازو.',
                  ar: 'نجم بحر يتحرك بالأقدام الأنبوبية ويتميز بقدرة تجديد الأذرع.',
                },
                organismId: 'asterias-rubens',
              },
            ],
          },
        ],
      },
      {
        id: 'kingdom-plantae',
        rank: 'kingdom',
        scientificName: 'Plantae',
        name: { tr: 'Bitkiler (Plantae)', en: 'Plants (Plantae)', fa: 'گیاهان (Plantae)', ar: 'النباتات (Plantae)' },
        summary: {
          tr: 'Selüloz hücre duvarı ve kloroplastlar aracılığıyla oksijenli fotosentez yapan ototrof ökaryotlar.',
          en: 'Autotrophic eukaryotes with cellulose cell walls performing photosynthesis in chloroplasts.',
          fa: 'یوکاریوت‌های خودپرورد با دیواره سلولزی که در کلروپلاست فتوسنتز می‌کنند.',
          ar: 'حقيقيات نوى ذاتية التغذية تقوم بالبناء الضوئي في البلاستيدات الخضراء.',
        },
        children: [
          {
            id: 'species-arabidopsis',
            rank: 'species',
            scientificName: 'Arabidopsis thaliana',
            name: { tr: 'Fare Kulağı Teresi (Model Bitki)', en: 'Thale Cress', fa: 'رشادی گوش‌موشی (گیاه مدل)', ar: 'رشاد أذن الفأر' },
            summary: {
              tr: 'Genomu ilk dizilenen çiçekli bitki; bitki genetiği ve fotosentez araştırmalarının temel modeli.',
              en: 'First flowering plant to have its genome sequenced; foundational model in plant genetics.',
              fa: 'نخستین گیاه گلدار با ژنوم توالی‌یابی‌شده؛ مدل اصلی در ژنتیک گیاهی.',
              ar: 'أول نبات مزهر تم تسلسل جينومه؛ كائن نموذجي في علم وراثة النبات.',
            },
            organismId: 'arabidopsis-thaliana',
          },
        ],
      },
      {
        id: 'kingdom-fungi',
        rank: 'kingdom',
        scientificName: 'Fungi',
        name: { tr: 'Mantarlar (Fungi)', en: 'Fungi', fa: 'قارچ‌ها (Fungi)', ar: 'الفطريات (Fungi)' },
        summary: {
          tr: 'Kitin hücre duvarına sahip, hücre dışı enzimlerle sindirim yapan absorptif heterotroflar.',
          en: 'Chitin-walled absorptive heterotrophs digesting organic matter via extracellular enzymes.',
          fa: 'دگرپروردهای جاذب با دیواره کیتینی که با آنزیم‌های برون‌سلولی تغذیه می‌کنند.',
          ar: 'كائنات غيرية التغذية ذات جدار خلوي من الكيتين.',
        },
        children: [
          {
            id: 'species-yeast',
            rank: 'species',
            scientificName: 'Saccharomyces cerevisiae',
            name: { tr: 'Ekmek Mayası', en: 'Baker’s Yeast', fa: 'مخمر نانوایی', ar: 'خميرة الخبز' },
            summary: {
              tr: 'Tomurcuklanarak bölünen, ökaryotik hücre döngüsü ve mayoz araştırmalarının kilit tek hücreli mantarı.',
              en: 'Budding unicellular fungus pivotal to cell-cycle genetics and fermentation biochemistry.',
              fa: 'قارچ تک‌سلولی جوانه‌زننده، کلیدی در پژوهش‌های چرخه سلولی و تخمیر.',
              ar: 'فطر وحيد الخلية يتكاثر بالتبرعم ومحوري في أبحاث دورة الخلية.',
            },
            organismId: 'saccharomyces-cerevisiae',
          },
        ],
      },
      {
        id: 'kingdom-protista',
        rank: 'kingdom',
        scientificName: 'Protista (SAR / Excavata)',
        name: { tr: 'Protistler ve Diğer Ökaryotlar', en: 'Protists & Microbial Eukaryotes', fa: 'آغازیان و سایر یوکاریوت‌ها', ar: 'الطلائعيات' },
        summary: {
          tr: 'Hayvan, bitki veya mantar âlemleri dışındaki çok çeşitli ökaryotik mikroorganizma grupları.',
          en: 'Paraphyletic assemblage of diverse unicellular and colonial eukaryotic lineages.',
          fa: 'گروه‌های متنوع یوکاریوت‌های میکروسکوپی خارج از فرمانروهای جانوران، گیاهان و قارچ‌ها.',
          ar: 'مجموعة متنوعة من حقيقيات النوى المجهرية خارج الممالك الثلاث الكبرى.',
        },
        children: [
          {
            id: 'species-paramecium',
            rank: 'species',
            scientificName: 'Paramecium caudatum',
            name: { tr: 'Terliksi Hayvan (Paramesyum)', en: 'Paramecium caudatum', fa: 'پارامسیوم کاداتوم', ar: 'البراميسيوم المذنب' },
            summary: {
              tr: 'Sillerle hareket eden, kontraktil koful ile osmoz dengesini sağlayan iki çekirdekli sillidir.',
              en: 'Ciliated protist featuring dual nuclei (macronucleus & micronucleus) and contractile vacuoles.',
              fa: 'آغازی مژک‌دار دارای دو هسته و واکوئل انقباضی برای تنظیم اسمزی.',
              ar: 'طلائعي هدبي يمتلك نواتين وفجوات منقبضة لتنظيم الضغط الأسموزي.',
            },
            organismId: 'paramecium-caudatum',
          },
        ],
      },
    ],
  },
];

const NCBI_SOURCE = {
  name: 'NCBI Taxonomy Database',
  url: 'https://www.ncbi.nlm.nih.gov/taxonomy',
  lastUpdated: '2026-02-14',
  reliability: 'taxonomic-authority' as const,
};

const COL_SOURCE = {
  name: 'Catalogue of Life (COL)',
  url: 'https://www.catalogueoflife.org',
  lastUpdated: '2026-01-28',
  reliability: 'taxonomic-authority' as const,
};

const BASE_ORGANISMS: OrganismEntry[] = [
  {
    id: 'homo-sapiens',
    category: 'animal',
    scientificName: 'Homo sapiens',
    commonName: { tr: 'Modern İnsan', en: 'Modern Human', fa: 'انسان خردمند', ar: 'الإنسان العاقل' },
    synonyms: ['İnsan', 'Human', 'Biped Hominin'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Chordata',
      class: 'Mammalia',
      order: 'Primates',
      family: 'Hominidae',
      genus: 'Homo',
      species: 'Homo sapiens',
    },
    accentColor: '#0D9488',
    habitat: 'terrestrial',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Dik iki ayaklı duruşu, yaklaşık 86 milyar nöronluk beyni, gelişmiş soyut düşünme ve dil yeteneğiyle biyosferin en karmaşık sosyal primatıdır.',
      en: 'The only extant species of genus Homo, characterized by habitual bipedalism, an ~86-billion-neuron brain, and symbolic language.',
      fa: 'تنها گونه زنده سرده Homo با ایستادن دوپا، مغزی با حدود ۸۶ میلیارد نورون و توانایی زبان نمادین و فرهنگ پیچیده.',
      ar: 'النوع الحي الوحيد من جنس Homo، يتميز بالمشي المنتصب على قدمين ودماغ يضم نحو 86 مليار عصبون.',
    },
    evolutionaryHistory: {
      tr: 'Yaklaşık 6–7 milyon yıl önce Afrika’da şempanze soyundan ayrılan hominin dalından evrimleşmiştir. Homo sapiens fosil kayıtları yaklaşık 300.000 yıl öncesine (Jebel Irhoud, Fas) uzanır.',
      en: 'Diverged from the Pan lineage ~6–7 million years ago in Africa; anatomically modern Homo sapiens fossils date back ~300,000 years (Jebel Irhoud).',
      fa: 'حدود ۶ تا ۷ میلیون سال پیش از تبار شامپانزه در آفریقا منشعب شد؛ قدیمی‌ترین فسیل‌های Homo sapiens مربوط به حدود ۳۰۰٬۰۰۰ سال پیش است.',
      ar: 'تفرع عن سلالة الشمبانزي قبل 6–7 ملايين سنة في أفريقيا؛ وتعود أقدم مستحاثات الإنسان العاقل إلى نحو 300 ألف سنة.',
    },
    origin: {
      tr: 'Doğu ve Kuzey Afrika kökenli olup yaklaşık 60.000–70.000 yıl önce Afrika dışına yayılarak tüm kıtalara yerleşmiştir.',
      en: 'Originated in Africa and dispersed globally across all continents beginning ~60,000–70,000 years ago.',
      fa: 'خاستگاه آن آفریقا بوده و حدود ۶۰ تا ۷۰ هزار سال پیش به تمامی قاره‌ها گسترش یافت.',
      ar: 'نشأ في أفريقيا وانتشر عبر القارات منذ نحو 60 إلى 70 ألف سنة.',
    },
    anatomy: {
      tr: '206 kemikten oluşan iç iskelet, S-kıvrımlı omurga, kavrayıcı başparmaklı eller, 4 odacıklı kalp ve 12 entegre organ sistemine sahiptir.',
      en: 'Endoskeleton of 206 bones, S-curved vertebral column for bipedal balance, opposable thumbs, four-chambered heart, and 12 integrated organ systems.',
      fa: 'اسکلت درونی با ۲۰۶ استخوان، ستون فقرات Sشکل، شست متقابل، قلب چهارحفره‌ای و ۱۲ دستگاه زیستی یکپارچه.',
      ar: 'هيكل داخلي من 206 عظمات وعمود فقري منحني وقلب رباعي الحجرات و12 جهازاً عضوياً.',
    },
    physiology: {
      tr: 'Homeostatik sıcaklık düzenlemesi (36.5–37.5 °C), kapalı çift kan dolaşımı, alveolar gaz değişimi ve gelişmiş adaptif bağışıklık yanıtı gösterir.',
      en: 'Endothermic thermoregulation (~37 °C), closed double circulation, alveolar gas exchange, and adaptive immunity.',
      fa: 'تنظیم دمایی درون‌گرم (~۳۷ درجه)، گردش خون بسته مضاعف، تبادل گازی کیسه‌هوایی و ایمنی تطبیقی.',
      ar: 'تنظيم حراري داخلي (~37 درجة) ودوران دموي مزدوج مغلق ومناعة تكيفية.',
    },
    cellStructure: {
      tr: 'Yaklaşık 30–37 trilyon ökaryotik hücreden oluşur; hücrelerde mitokondri, zarlı çekirdek, endoplazmik retikulum ve 200’den fazla özelleşmiş hücre tipi bulunur.',
      en: 'Composed of ~30–37 trillion eukaryotic cells organized into >200 specialized cell types with mitochondria and membrane-bound nuclei.',
      fa: 'متشکل از حدود ۳۰ تا ۳۷ تریلیون سلول یوکاریوتی در بیش از ۲۰۰ نوع سلول تخصصی.',
      ar: 'يتكون من نحو 30 إلى 37 تريليون خلية حقيقية النواة في أكثر من 200 نوع متخصص.',
    },
    genetics: {
      chromosomeCount: '46 (2n = 46; 22 otozom çifti + XX/XY)',
      genomeSize: '~3.1 milyar baz çifti (~20.000 protein kodlayan gen)',
      notes: {
        tr: 'Nükleer genoma ek olarak anneden aktarılan 16.569 baz çiftlik dairesel mitokondriyal DNA (mtDNA) içerir.',
        en: 'Includes nuclear diploid genome plus maternally inherited 16,569 bp circular mitochondrial DNA (mtDNA).',
        fa: 'علاوه بر ژنوم هسته‌ای، دارای DNA میتوکندریایی حلقوی ۱۶٬۵۶۹ جفت‌بازی با وراثت مادری است.',
        ar: 'يشمل الجينوم النووي إضافة إلى الحمض النووي الميتوكوندري الدائري الموروث من الأم.',
      },
    },
    reproduction: {
      tr: 'Eşeyli üreme; mayoz bölünme ile oluşan haploid gametlerin (n=23) iç döllenmesi ve yaklaşık 40 haftalık plasental gebelik.',
      en: 'Sexual reproduction with internal fertilization of haploid gametes (n=23) and ~40-week placental gestation.',
      fa: 'تولیدمثل جنسی با لقاح درونی گامت‌های هاپلوئید (n=23) و بارداری جفتی حدود ۴۰ هفته.',
      ar: 'تكاثر جنسي بإخصاب داخلي لأمشاج أحادية الصيغة وحمل مشيمي نحو 40 أسبوعاً.',
    },
    metabolism: {
      tr: 'Oksijenli hücresel solunum (glikoliz, Krebs döngüsü, oksidatif fosforilasyon) ile ATP sentezleyen omnivor heterotrof metabolizma.',
      en: 'Omnivorous heterotroph generating ATP predominantly via aerobic cellular respiration (glycolysis, TCA cycle, oxidative phosphorylation).',
      fa: 'هتروتروف همه‌چیزخوار با تولید ATP عمدتاً از طریق تنفس سلولی هوازی.',
      ar: 'غيري التغذية قارت ينتج ATP أساساً عبر التنفس الخلوي الهوائي.',
    },
    lifeCycle: {
      tr: 'Zigot → embriyo → fetüs → bebeklik → çocukluk → ergenlik → yetişkinlik ve yaşlanma evrelerinden oluşur.',
      en: 'Zygote → embryo → fetus → infancy → childhood → adolescence → adulthood and senescence.',
      fa: 'زیگوت ← جنین ← نوزادی ← کودکی ← نوجوانی ← بزرگسالی و پیری.',
      ar: 'لاقحة ← جنين ← طفولة ← مراهقة ← بلوغ ← شيخوخة.',
    },
    ecologicalRole: {
      tr: 'Biyojeokimyasal döngüleri, arazi kullanımını ve küresel biyoçeşitliliği doğrudan şekillendiren baskın ekosistem mühendisi tür.',
      en: 'Global ecosystem engineer profoundly influencing biogeochemical cycles, habitats, and biodiversity.',
      fa: 'مهندس اکوسیستم جهانی که چرخه‌های زیست‌زمین‌شیمیایی و تنوع زیستی را عمیقاً تحت تأثیر قرار می‌دهد.',
      ar: 'مهندس بيئي عالمي يؤثر بعمق في الدورات الجيوكيميائية والتنوع الحيوي.',
    },
    behaviorAndAdaptations: {
      tr: 'Ter bezleriyle soğutma, karmaşık araç yapımı, kültürel bilgi aktarımı, iş birliği ve yüksek bilişsel esneklik.',
      en: 'Eccrine thermoregulatory sweating, cumulative cultural transmission, tool innovation, and cooperative social networks.',
      fa: 'تعریق تنظیم‌کننده دما، انتقال فرهنگی انباشتی، ساخت ابزار و شبکه‌های اجتماعی همکارانه.',
      ar: 'التعرق المنظم للحرارة، ونقل المعرفة الثقافية، وصنع الأدوات المعقدة.',
    },
    keyFacts: [
      { label: { tr: 'Kromozom Sayısı', en: 'Chromosomes', fa: 'کروموزوم‌ها', ar: 'الكروموسومات' }, value: '2n = 46' },
      { label: { tr: 'Nöron Sayısı', en: 'Brain Neurons', fa: 'نورون‌های مغز', ar: 'عصبونات الدماغ' }, value: '~86 × 10⁹' },
      { label: { tr: 'Vücut Sıcaklığı', en: 'Core Temp', fa: 'دمای بدن', ar: 'حرارة الجسم' }, value: '37.0 °C' },
      { label: { tr: 'Genom Boyutu', en: 'Genome Size', fa: 'اندازه ژنوم', ar: 'حجم الجينوم' }, value: '3.1 Gbp' },
    ],
    animationType: 'circulation',
    sources: [
      NCBI_SOURCE,
      {
        name: 'National Human Genome Research Institute (NHGRI)',
        url: 'https://www.genome.gov',
        lastUpdated: '2026-01-12',
        reliability: 'peer-reviewed',
      },
    ],
  },
  {
    id: 'escherichia-coli',
    category: 'bacteria',
    scientificName: 'Escherichia coli',
    commonName: { tr: 'Escherichia coli (Koli Basili)', en: 'Escherichia coli', fa: 'اشریشیا کلی', ar: 'الإشريكية القولونية' },
    synonyms: ['E. coli', 'Koli Basili'],
    taxonomy: {
      domain: 'Bacteria',
      kingdom: 'Pseudomonadati',
      phylum: 'Pseudomonadota',
      class: 'Gammaproteobacteria',
      order: 'Enterobacterales',
      family: 'Enterobacteriaceae',
      genus: 'Escherichia',
      species: 'Escherichia coli',
    },
    accentColor: '#0284C7',
    habitat: 'host-associated',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Sıcakkanlı canlıların alt bağırsağında yaşayan, moleküler genetik ve biyoteknolojinin en iyi incelenmiş Gram-negatif bakterisidir.',
      en: 'Gram-negative, rod-shaped bacterium inhabiting the lower intestine of warm-blooded organisms and serving as biology’s premier model prokaryote.',
      fa: 'باکتری میله‌ای گرم‌منفی ساکن روده جانداران خونگرم و مهم‌ترین ارگانیسم مدل پروکاریوتی در زیست‌شناسی.',
      ar: 'بكتيريا عصوية سالبة الغرام تعيش في أمعاء الكائنات ذوات الدم الحار وهي أهم كائن نموذجي بدائي النواة.',
    },
    evolutionaryHistory: {
      tr: 'Yaklaşık 100 milyon yıl önce Salmonella soyundan ayrılmış, memeli ve kuş bağırsak ekosistemleriyle birlikte evrimleşmiştir.',
      en: 'Diverged from Salmonella ~100 million years ago, co-evolving with vertebrate intestinal ecosystems.',
      fa: 'حدود ۱۰۰ میلیون سال پیش از سالمونلا منشعب شد و همراه با اکوسیستم روده مهره‌داران تکامل یافت.',
      ar: 'تفرعت عن السالمونيلا قبل نحو 100 مليون سنة وتطورت مع أمعاء الفقاريات.',
    },
    origin: {
      tr: '1885 yılında Alman pediatrist Theodor Escherich tarafından keşfedilmiştir.',
      en: 'First described in 1885 by German-Austrian pediatrician Theodor Escherich.',
      fa: 'نخستین بار در سال ۱۸۸۵ توسط تئودور اشریش شناسایی شد.',
      ar: 'اكتشفها الطبيب ثيودور إيشريش عام 1885.',
    },
    anatomy: {
      tr: '1–2 µm uzunluğunda basil (çubuk) şekilli hücre; hareket için peritrikoz kamçılar (flagella) ve tutunma için fimbrialar taşır.',
      en: 'Rod-shaped cell (~1–2 µm long, 0.5 µm wide) with peritrichous flagella for chemotaxis and fimbriae for adhesion.',
      fa: 'سلول میله‌ای ۱ تا ۲ میکرومتری دارای تاژک‌های پیرامونی برای حرکت و پیلی برای چسبندگی.',
      ar: 'خلية عصوية بطول 1-2 ميكرومتر مزودة بأسواط للحركة وأهداب للالتصاق.',
    },
    physiology: {
      tr: 'Hem oksijenli solunum hem de oksijensiz ortamda fermantasyon yapabilen fakültatif anaerobdur.',
      en: 'Facultative anaerobe capable of switching between aerobic respiration, anaerobic respiration, and mixed-acid fermentation.',
      fa: 'بی‌هوازی اختیاری که میان تنفس هوازی، بی‌هوازی و تخمیر جابه‌جا می‌شود.',
      ar: 'لاهوائية اختيارية قادرة على التبديل بين التنفس الهوائي واللاهوائي والتخمر.',
    },
    cellStructure: {
      tr: 'Çekirdek zarı yoktur; nükleoid bölgesinde dairesel kromozom, ince peptidoglikan tabakası, dış lipopolisakkarit zarı ve 70S ribozomlar içerir.',
      en: 'Lacks a membrane-bound nucleus; features a nucleoid region, thin peptidoglycan cell wall, outer LPS membrane, and 70S ribosomes.',
      fa: 'فاقد هسته غشادار؛ دارای ناحیه نوکلئوئیدی، دیواره نازک پپتیدوگلیکان و ریبوزوم‌های 70S.',
      ar: 'تفتقر لغشاء النواة وتحتوي على منطقة نووية وجدار ببتيدوغليكان رقيق وريبوسومات 70S.',
    },
    genetics: {
      chromosomeCount: '1 dairesel kromozom (+ konjugasyon plazmitleri)',
      genomeSize: '~4.64 milyon baz çifti (~4.400 gen, K-12 suşu)',
      notes: {
        tr: 'Lac operon gibi gen düzenleme mekanizmaları ve rekombinant DNA teknolojisi ilk kez bu türde aydınlatılmıştır.',
        en: 'Operon gene regulation (lac operon) and recombinant plasmid expression were pioneered in E. coli.',
        fa: 'تنظیم ژنی اپرون لاکتوز و فناوری DNA نوترکیب نخستین بار در این باکتری کشف شد.',
        ar: 'اكتُشفت آليات تنظيم الجينات مثل أوبيرون اللاكتوز في هذه البكتيريا.',
      },
    },
    reproduction: {
      tr: 'Eşeysiz ikili bölünme (binary fission) ile ideal koşullarda 20 dakikada bir çoğalır; konjugasyon ile plazmit aktarabilir.',
      en: 'Reproduces asexually by binary fission (~20 min generation time at 37 °C) and exchanges plasmids via conjugation.',
      fa: 'تکثیر غیرجنسی از طریق تقسیم دوتایی (هر ۲۰ دقیقه در دمای ۳۷ درجه) و انتقال پلاسمید با هم‌یوغی.',
      ar: 'تتكاثر لاجنسياً بالانشطار الثنائي كل 20 دقيقة تقريباً وتتبادل البلازميدات بالاقتران.',
    },
    metabolism: {
      tr: 'Kemoorganoheterotrof; glikoz ve laktoz gibi şekerleri enerji ve karbon kaynağı olarak kullanır.',
      en: 'Chemoorganoheterotroph metabolizing glucose, lactose, and organic acids.',
      fa: 'شیمیو‌ارگانوهتروتروف با مصرف قندهایی چون گلوکز و لاکتوز.',
      ar: 'كيميائية التغذية العضوية تستخدم السكريات مثل الجلوكوز واللاكتوز.',
    },
    lifeCycle: {
      tr: 'Lag fazı → logaritmik (üssel) büyüme fazı → durgunluk fazı → ölüm fazı büyüme eğrisi izler.',
      en: 'Exhibits classic bacterial growth kinetics: lag, exponential (log), stationary, and death phases.',
      fa: 'دارای منحنی رشد باکتریایی شامل فاز تأخیر، رشد نمایی، پایدار و مرگ.',
      ar: 'تتبع منحنى النمو البكتيري: طور التمهيد، النمو الأسي، الثبات، والموت.',
    },
    ecologicalRole: {
      tr: 'Kommensal suşlar konak bağırsağında K2 vitamini üretir ve patojen kolonizasyonunu engeller.',
      en: 'Commensal strains synthesize vitamin K2 in the host gut and competitively exclude pathogens.',
      fa: 'سویه‌های همزیست در روده میزبان ویتامین K2 تولید کرده و مانع استقرار عوامل بیماری‌زا می‌شوند.',
      ar: 'تنتج السلالات المتعايشة فيتامين K2 في الأمعاء وتمنع استيطان الممرضات.',
    },
    behaviorAndAdaptations: {
      tr: 'Kemotaksi reseptörleriyle besin gradyanlarına doğru yüzer; biyofilm oluşturarak antibiyotik stresine direnç geliştirebilir.',
      en: 'Chemotactic swimming toward nutrient gradients and biofilm formation under environmental stress.',
      fa: 'شنای کموتاکتیک به سوی مواد مغذی و تشکیل بیوفیلم در برابر استرس‌های محیطی.',
      ar: 'السباحة الكيميائية نحو المغذيات وتكوين الأغشية الحيوية عند الإجهاد.',
    },
    keyFacts: [
      { label: { tr: 'Bölünme Süresi', en: 'Doubling Time', fa: 'زمان دو برابر شدن', ar: 'زمن التضاعف' }, value: '~20 min' },
      { label: { tr: 'Genom Boyutu', en: 'Genome (K-12)', fa: 'اندازه ژنوم', ar: 'حجم الجينوم' }, value: '4.64 Mbp' },
      { label: { tr: 'Ribozom', en: 'Ribosomes', fa: 'ریبوزوم', ar: 'الريبوسومات' }, value: '70S' },
      { label: { tr: 'Gram Boyama', en: 'Gram Stain', fa: 'رنگ‌آمیزی گرم', ar: 'صبغة غرام' }, value: 'Gram (-)' },
    ],
    animationType: 'binary-fission',
    sources: [
      NCBI_SOURCE,
      {
        name: 'LPSN — List of Prokaryotic names with Standing in Nomenclature',
        url: 'https://lpsn.dsmz.de/species/escherichia-coli',
        lastUpdated: '2026-01-20',
        reliability: 'taxonomic-authority',
      },
    ],
  },
  {
    id: 'halobacterium-salinarum',
    category: 'archaea',
    scientificName: 'Halobacterium salinarum',
    commonName: { tr: 'Halobacterium salinarum (Aşırı Tuzcul Arke)', en: 'Halobacterium salinarum', fa: 'هالوباکتریوم سالیناروم', ar: 'هالوباكتيريوم ساليناروم' },
    synonyms: ['Halobacterium halobium', 'Halofil Arke', 'Extreme Halophile'],
    taxonomy: {
      domain: 'Archaea',
      kingdom: 'Methanobacteriati',
      phylum: 'Methanobacteriota',
      class: 'Halobacteria',
      order: 'Halobacteriales',
      family: 'Halobacteriaceae',
      genus: 'Halobacterium',
      species: 'Halobacterium salinarum',
    },
    accentColor: '#D97706',
    habitat: 'extreme',
    nutrition: 'phototroph',
    summary: {
      tr: 'İsminde "bacterium" geçmesine rağmen bakteri değil, %20–30 tuzluluğa sahip tuz göllerinde yaşayan ekstremofil bir arkedir. Mor zar proteini bakteriorodopsin ile ışıktan doğrudan ATP üretir.',
      en: 'Despite its historical name, an extreme halophilic archaeon thriving in saturated brines (up to 4–5 M NaCl) and using bacteriorhodopsin to pump protons from light.',
      fa: 'با وجود نام تاریخی‌اش یک آرکئون است که در دریاچه‌های بسیار شور (تا ۵ مولار NaCl) زندگی می‌کند و با باکتریورودوپسین از نور مستقیماً ATP می‌سازد.',
      ar: 'رغم اسمها التاريخي فهي عتيقة محبة للملوحة الشديدة تعيش في البحيرات شديدة الملوحة وتستخدم البكتيريورودوبسين لإنتاج ATP من الضوء.',
    },
    evolutionaryHistory: {
      tr: 'Arkeler üst âlemine aittir; zar lipitleri ve transkripsiyon mekanizmaları bakterilerden ziyade ökaryotlara yakınlık gösterir.',
      en: 'Belongs to domain Archaea; shares RNA polymerase homology and chromatin-associated proteins closer to Eukarya than Bacteria.',
      fa: 'متعلق به حوزه آرکئا است؛ دستگاه رونویسی و پروتئین‌های کروماتینی آن شباهت بیشتری به یوکاریوت‌ها دارد.',
      ar: 'تنتمي لنطاق العتائق وتشترك مع حقيقيات النوى في آليات النسخ.',
    },
    origin: {
      tr: 'İlk kez 1922’de tuzlanmış morina balığı örneklerinden izole edilmiştir.',
      en: 'Originally isolated from salted codfish and solar salterns in the early 20th century.',
      fa: 'نخستین بار از ماهی نمک‌سود و حوضچه‌های تبخیر نمک جدا شد.',
      ar: 'عُزلت لأول مرة من الأسماك المملحة وأحواض الملح الشمسية.',
    },
    anatomy: {
      tr: 'Çubuk biçimli hücre (~3–5 µm); ışığa ve oksijen gradyanına göre yüzmeyi sağlayan arkellum (arke kamçısı) ve gaz kesecikleri (gas vesicles) taşır.',
      en: 'Rod-shaped cell containing buoyant gas vesicles to float toward sunlight and archaella for motility.',
      fa: 'سلول میله‌ای دارای کیسه‌های گازی شناور برای رسیدن به نور و آرکئلوم برای حرکت.',
      ar: 'خلية عصوية تحتوي على حويصلات غازية للطفو نحو الضوء وسياط عتيقية للحركة.',
    },
    physiology: {
      tr: 'Dış ortamdaki aşırı NaCl basıncını dengelemek için sitoplazmasında yüksek potasyum klorür (KCl) biriktirir ("salt-in" stratejisi).',
      en: 'Maintains osmotic balance in saturated brines by accumulating molar concentrations of intracellular KCl ("salt-in" strategy).',
      fa: 'برای تعادل اسمزی در آب‌های اشباع نمک، غلظت بالایی از KCl را درون سیتوپلاسم ذخیره می‌کند.',
      ar: 'تحافظ على التوازن الأسموزي بتجميع تراكيز عالية من كلوريد البوتاسيوم داخل الخلية.',
    },
    cellStructure: {
      tr: 'Peptidoglikan içermez; glikoprotein S-tabakası ve dallı izoprenoid eter-bağlı fosfolipit zar yapısına sahiptir.',
      en: 'Lacks peptidoglycan; enclosed by an S-layer glycoprotein coat and ether-linked phytanyl membrane lipids.',
      fa: 'فاقد پپتیدوگلیکان است؛ دارای پوشش گلیکوپروتئینی S-layer و لیپیدهای غشایی اتر-پیوندی.',
      ar: 'تخلو من الببتيدوغليكان ومحاطة بطبقة S-layer غليكوبروتينية ودهون إيثرية.',
    },
    genetics: {
      chromosomeCount: '1 ana dairesel kromozom + 2 büyük megaplazmit (pNRC100, pNRC200)',
      genomeSize: '~2.57 Mbp',
      notes: {
        tr: 'Genomunda çok sayıda tekrarlı insersiyon dizisi (IS elementleri) ve yüksek G+C oranı (%66) bulunur.',
        en: 'High GC content (~66%) organized into one main chromosome and two AT-richer megaplasmids.',
        fa: 'دارای محتوای GC بالا (حدود ۶۶٪) شامل یک کروموزوم اصلی و دو مگاپلاسمید.',
        ar: 'محتوى GC مرتفع (66%) موزع بين كروموسوم رئيسي وبلازميدين عملاقين.',
      },
    },
    reproduction: {
      tr: 'İkili bölünme (binary fission) ile eşeysiz çoğalır.',
      en: 'Asexual reproduction via binary fission.',
      fa: 'تکثیر غیرجنسی از طریق تقسیم دوتایی.',
      ar: 'تكاثر لاجنسي عن طريق الانشطار الثنائي.',
    },
    metabolism: {
      tr: 'Klorofil yerine retinal bazlı bakteriorodopsin kullanarak proton gradyanı oluşturur ve ATP sentezler; oksijenli ortamda kemoorganotrof olarak da büyür.',
      en: 'Facultative phototroph using retinal-based bacteriorhodopsin (not chlorophyll) to drive ATP synthase under low oxygen.',
      fa: 'فتوتروف اختیاری که به جای کلروفیل از باکتریورودوپسین برای ایجاد شیب پروتون و ساخت ATP استفاده می‌کند.',
      ar: 'تغذية ضوئية اختيارية تستخدم البكتيريورودوبسين بدلاً من الكلوروفيل لتوليد ATP.',
    },
    lifeCycle: {
      tr: 'Yüksek tuzlulukta ve güneşli yüzey katmanlarında yoğunlaşarak tuz göllerine karakteristik pembe-mor rengi verir.',
      en: 'Blooms in hypersaline evaporation ponds, imparting a characteristic pink-purple hue due to carotenoid bacterioruberin.',
      fa: 'در حوضچه‌های تبخیر نمک تکثیر شده و به دلیل کاروتنوئیدها رنگ صورتی-بنفش ایجاد می‌کند.',
      ar: 'تزدهر في البحيرات المالحة وتمنحها اللون الوردي الأرجواني المميز.',
    },
    ecologicalRole: {
      tr: 'Ekstrem tuzcul ekosistemlerin birincil ve ikincil üreticisi olup tuzcul göl besin ağının temelini oluşturur.',
      en: 'Primary haloalkaliphilic/halophilic producer in hypersaline food webs.',
      fa: 'تولیدکننده کلیدی در شبکه‌های غذایی اکوسیستم‌های بسیار شور.',
      ar: 'منتج أساسي في الشبكات الغذائية للبيئات شديدة الملوحة.',
    },
    behaviorAndAdaptations: {
      tr: 'Optogenetik bilimine ilham veren ışıkla tetiklenen iyon pompaları (bakteriorodopsin, halorodopsin) ve yüksek UV radyasyonu onarım sistemleri taşır.',
      en: 'Source of microbial rhodopsins foundational to optogenetics, plus robust DNA repair against intense solar UV radiation.',
      fa: 'منشأ پروتئین‌های رودوپسین میکروبی الهام‌بخش اپتوژنتیک و دارای سامانه ترمیم قوی DNA در برابر UV.',
      ar: 'مصدر رودوبسينات الميكروبات الملهمة لعلم البصريات الوراثية مع قدرة عالية على إصلاح DNA.',
    },
    keyFacts: [
      { label: { tr: 'Optimum Tuzluluk', en: 'Optimal Salinity', fa: 'شوری بهینه', ar: 'الملوحة المثلى' }, value: '4.0–4.5 M NaCl' },
      { label: { tr: 'Işık Pompası', en: 'Light Pump', fa: 'پمپ نوری', ar: 'مضخة الضوء' }, value: 'Bacteriorhodopsin' },
      { label: { tr: 'Genom GC Oranı', en: 'GC Content', fa: 'درصد GC', ar: 'نسبة GC' }, value: '65.9%' },
      { label: { tr: 'Hücre Duvarı', en: 'Cell Wall', fa: 'دیواره سلولی', ar: 'الجدار الخلوي' }, value: 'S-layer (No peptidoglycan)' },
    ],
    animationType: 'binary-fission',
    sources: [
      NCBI_SOURCE,
      {
        name: 'LPSN — Halobacterium salinarum',
        url: 'https://lpsn.dsmz.de/species/halobacterium-salinarum',
        lastUpdated: '2026-01-18',
        reliability: 'taxonomic-authority',
      },
    ],
  },
  {
    id: 'anabaena-cylindrica',
    category: 'bacteria',
    scientificName: 'Anabaena cylindrica',
    commonName: { tr: 'Anabaena (İpliksi Siyanobakteri)', en: 'Anabaena cylindrica', fa: 'آنابنا سیلندریکا', ar: 'أنابينا أسطوانية' },
    synonyms: ['Mavi-Yeşil Alg', 'Nitrogen-fixing Cyanobacterium'],
    taxonomy: {
      domain: 'Bacteria',
      kingdom: 'Bacillati',
      phylum: 'Cyanobacteriota',
      class: 'Cyanophyceae',
      order: 'Nostocales',
      family: 'Nostocaceae',
      genus: 'Anabaena',
      species: 'Anabaena cylindrica',
    },
    accentColor: '#059669',
    habitat: 'aquatic',
    nutrition: 'phototroph',
    summary: {
      tr: 'Hem oksijenli fotosentez hem de heterosist adlı özelleşmiş hücrelerde azot fiksasyonu yapabilen çok hücreli benzeri ipliksi siyanobakteri.',
      en: 'Filamentous cyanobacterium separating oxygenic photosynthesis (vegetative cells) from nitrogen fixation (heterocysts).',
      fa: 'سیانوباکتری رشته‌ای که فتوسنتز اکسیژن‌زا و تثبیت نیتروژن را در سلول‌های مجزا انجام می‌دهد.',
      ar: 'بكتيريا زرقاء خيطية تفصل البناء الضوئي عن تثبيت النيتروجين في خلايا متخصصة.',
    },
    evolutionaryHistory: {
      tr: 'Kloroplastların endosimbiyotik ataları olan eski siyanobakteri soyunun modern bir temsilcisidir.',
      en: 'Modern representative of the ancient cyanobacterial lineage that gave rise to plant chloroplasts via endosymbiosis.',
      fa: 'نماینده امروزی تبار باستانی سیانوباکتری‌ها که منشأ کلروپلاست گیاهان بوده‌اند.',
      ar: 'ممثل حديث لسلالة البكتيريا الزرقاء التي نشأت منها البلاستيدات الخضراء عبر التكافل الداخلي.',
    },
    origin: {
      tr: 'Dünya’daki tatlı su gölleri ve nemli toprak biyomlarında yaygın olarak evrimleşmiştir.',
      en: 'Evolved across freshwater and moist terrestrial ecosystems worldwide.',
      fa: 'در دریاچه‌های آب شیرین و خاک‌های مرطوب سراسر جهان تکامل یافته است.',
      ar: 'تطورت في المياه العذبة والتربة الرطبة حول العالم.',
    },
    anatomy: {
      tr: 'Vejetatif fotosentetik hücreler, kalın duvarlı azot bağlayıcı heterosistler ve dinlenme sporları (akinetler) içeren zincir yapı.',
      en: 'Beaded filament comprising vegetative cells, thick-walled heterocysts, and resistant akinetes.',
      fa: 'زنجیره‌ای متشکل از سلول‌های رویشی، هتروسیست‌های دیوارضخیم و آکینت‌ها.',
      ar: 'سلسلة خلوية تضم خلايا خضرية وحويصلات مغايرة وأكينيتات مقاومة.',
    },
    physiology: {
      tr: 'Oksijene duyarlı azotaz enzimini korumak için heterosistlerde Fotosistem II’yi kapatır ve anaerobik mikroortam sağlar.',
      en: 'Heterocysts shut down O2-evolving Photosystem II to protect oxygen-sensitive nitrogenase.',
      fa: 'در هتروسیست‌ها فتوسیستم II غیرفعال می‌شود تا آنزیم نیتروژناز از اکسیژن محافظت گردد.',
      ar: 'تعطل الحويصلات المغايرة النظام الضوئي الثاني لحماية إنزيم النيتروجيناز من الأكسجين.',
    },
    cellStructure: {
      tr: 'Tilakoid zar sistemine sahip Gram-negatif prokaryotik hücre; klorofil-a ve fikobilizom pigmentleri taşır.',
      en: 'Gram-negative prokaryotic cell containing photosynthetic thylakoid membranes, chlorophyll a, and phycobilisomes.',
      fa: 'سلول پروکاریوتی گرم‌منفی دارای غشاهای تیلاکوئیدی، کلروفیل a و فیکوبیلیزوم‌ها.',
      ar: 'خلية بدائية النواة سالبة الغرام تحوي أغشية ثايلاكويد وكلوروفيل أ.',
    },
    genetics: {
      chromosomeCount: '1 dairesel kromozom',
      genomeSize: '~6.4–7.2 Mbp',
      notes: {
        tr: 'Azot kıtlığında nif gen kümesinin kromozomal yeniden düzenlenmesiyle heterosist farklılaşması başlar.',
        en: 'Heterocyst differentiation involves developmentally regulated DNA excision in nitrogen-fixation (nif) operons.',
        fa: 'تمایز هتروسیست با بازآرایی ژنی اپرون‌های تثبیت نیتروژن (nif) کنترل می‌شود.',
        ar: 'يتضمن تمايز الحويصلة المغايرة إعادة ترتيب جيني في أوبيرونات تثبيت النيتروجين.',
      },
    },
    reproduction: {
      tr: 'İpliklerin parçalanması (hormogonya) ve ikili bölünme ile eşeysiz çoğalır.',
      en: 'Asexual reproduction via filament fragmentation (hormogonia) and binary fission.',
      fa: 'تکثیر غیرجنسی با قطعه‌قطعه شدن رشته و تقسیم دوتایی.',
      ar: 'تكاثر لاجنسي بتجزؤ الخيوط والانشطار الثنائي.',
    },
    metabolism: {
      tr: 'Fotoautotrof ve diazotrof: CO₂’yi organik karbona, N₂’yi amonyağa (NH₃) dönüştürür.',
      en: 'Photoautotrophic and diazotrophic: fixes both atmospheric CO₂ and N₂.',
      fa: 'فتوآتوتروف و دی‌ازوتروف: تثبیت هم‌زمان دی‌اکسید کربن و نیتروژن جو.',
      ar: 'ذاتية التغذية الضوئية وتثبت ثاني أكسيد الكربون والنيتروجين الجوي.',
    },
    lifeCycle: {
      tr: 'Kış veya kuraklık koşullarında kalın çeperli akinetlere dönüşerek hayatta kalır.',
      en: 'Forms dormant akinetes under cold or nutrient-depleted conditions.',
      fa: 'در شرایط نامساعد به آکینت‌های مقاوم و خفته تبدیل می‌شود.',
      ar: 'تتحول إلى خلايا أكينيت ساكنة ومقاومة في الظروف القاسية.',
    },
    ecologicalRole: {
      tr: 'Sucul ekosistemlerin azot ve oksijen bütçesinde temel birincil üreticidir; Azolla su eğreltisi ile simbiyoz kurar.',
      en: 'Primary producer supplying bioavailable nitrogen and oxygen; forms symbiosis with water fern Azolla.',
      fa: 'تولیدکننده اصلی اکسیژن و نیتروژن زیست‌دسترس؛ همزیست با سرخس آبی آزولا.',
      ar: 'منتج أولي يمد النظم المائية بالنيتروجين والأكسجين ويتكافل مع سرخس الأزولا.',
    },
    behaviorAndAdaptations: {
      tr: 'Gaz kofulları yardımıyla su sütununda ışık seviyesine göre dikey konum değiştirir.',
      en: 'Regulates buoyancy via proteinaceous gas vesicles to optimize light exposure.',
      fa: 'تنظیم شناوری با کیسه‌های گازی برای دریافت بهینه نور خورشید.',
      ar: 'تنظم طفوها عبر حويصلات غازية لتحسين التعرض للضوء.',
    },
    keyFacts: [
      { label: { tr: 'Fotosentez Tipi', en: 'Photosynthesis', fa: 'نوع فتوسنتز', ar: 'نوع البناء الضوئي' }, value: 'Oxygenic (Chl-a)' },
      { label: { tr: 'Azot Fiksasyonu', en: 'N2 Fixation', fa: 'تثبیت نیتروژن', ar: 'تثبيت النيتروجين' }, value: 'Heterocysts' },
      { label: { tr: 'Hücre Tipi', en: 'Cell Type', fa: 'نوع سلول', ar: 'نوع الخلية' }, value: 'Prokaryotic' },
    ],
    animationType: 'photosynthesis',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'pan-troglodytes',
    category: 'animal',
    scientificName: 'Pan troglodytes',
    commonName: { tr: 'Şempanze', en: 'Chimpanzee', fa: 'شامپانزه معمولی', ar: 'الشمبانزي الشائع' },
    synonyms: ['Common Chimpanzee', 'Şempanze'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Chordata',
      class: 'Mammalia',
      order: 'Primates',
      family: 'Hominidae',
      genus: 'Pan',
      species: 'Pan troglodytes',
    },
    accentColor: '#0D9488',
    habitat: 'terrestrial',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Orta ve Batı Afrika ormanlarında yaşayan, alet kullanımı ve karmaşık sosyal davranışlar sergileyen büyük insansı maymun.',
      en: 'Great ape native to Central and West Africa, noted for tool use, cooperative hunting, and ~98.8% DNA similarity to Homo sapiens.',
      fa: 'کپی بزرگ بومی آفریقای مرکزی و غربی، مشهور به استفاده از ابزار و ۹۸.۸٪ شباهت DNA با انسان.',
      ar: 'قرد عظيم موطنه أفريقيا الوسطى والغربية، يشتهر باستخدام الأدوات وتطابق DNA بنسبة 98.8% مع الإنسان.',
    },
    evolutionaryHistory: {
      tr: 'İnsan soyundan yaklaşık 6–7 milyon yıl önce ayrılmış; bonobo (Pan paniscus) ile ise ~1.5–2 milyon yıl önce ayrışmıştır.',
      en: 'Diverged from Homo ~6–7 Ma and from bonobos (Pan paniscus) ~1.5–2 Ma.',
      fa: 'حدود ۶ تا ۷ میلیون سال پیش از تبار انسان و حدود ۱.۵ تا ۲ میلیون سال پیش از بونوبو جدا شد.',
      ar: 'تفرع عن سلالة الإنسان قبل 6–7 ملايين سنة وعن البونوبو قبل 1.5–2 مليون سنة.',
    },
    origin: {
      tr: 'Ekvatoral Afrika yağmur ormanları ve savan-orman mozaikleri.',
      en: 'Equatorial African rainforests and woodland-savanna mosaics.',
      fa: 'جنگل‌های بارانی استوایی و ساواناهای آفریقا.',
      ar: 'الغابات الاستوائية والسافانا في أفريقيا.',
    },
    anatomy: {
      tr: 'Uzun ön kollar, parmak eklemi üzerinde yürüyüşe (knuckle-walking) uyumlu bilekler ve ağaç tırmanışına elverişli kavrayıcı ayak başparmağı.',
      en: 'Long forelimbs adapted for knuckle-walking and suspensory climbing, with opposable hallux.',
      fa: 'دست‌های بلند سازگار با راه رفتن روی بند انگشت و شست پای گیرنده برای بالا رفتن از درخت.',
      ar: 'أطراف أمامية طويلة ملائمة للمشي على المفاصل والتسلق.',
    },
    physiology: {
      tr: 'Endotermik memeli fizyolojisi; kalp hızı, kan grupları ve bağışıklık sistemi insanla büyük benzerlik taşır.',
      en: 'Endothermic mammalian physiology closely paralleling human cardiovascular and immune systems.',
      fa: 'فیزیولوژی پستانداران خونگرم با شباهت بسیار زیاد به قلب و ایمنی انسان.',
      ar: 'فسيولوجيا ثديية ثابتة الحرارة تشبه كثيراً جهازي القلب والمناعة في الإنسان.',
    },
    cellStructure: {
      tr: 'Tipik ökaryotik memeli hücre yapısı.',
      en: 'Standard eukaryotic mammalian cellular architecture.',
      fa: 'ساختار سلولی استاندارد یوکاریوتی پستانداران.',
      ar: 'بنية خلوية نموذجية لحقيقيات النوى الثديية.',
    },
    genetics: {
      chromosomeCount: '48 (2n = 48; 24 çift)',
      genomeSize: '~3.2 Gbp',
      notes: {
        tr: 'İnsan 2. kromozomu, şempanzedeki iki ayrı ata kromozomun (2A ve 2B) uç uca birleşmesiyle oluşmuştur.',
        en: 'Human chromosome 2 corresponds to the evolutionary fusion of chimpanzee chromosomes 2A and 2B.',
        fa: 'کروموزوم ۲ انسان حاصل ادغام تکاملی دو کروموزوم 2A و 2B در نیای مشترک با شامپانزه است.',
        ar: 'ينتج الكروموسوم 2 في الإنسان عن اندماج الكروموسومين 2A و2B الموجودين لدى الشمبانزي.',
      },
    },
    reproduction: {
      tr: 'Eşeyli üreme; ~230 günlük gebelik süresi ve uzun süreli anne bakımı.',
      en: 'Sexual reproduction; ~230-day gestation followed by prolonged maternal care.',
      fa: 'تولیدمثل جنسی با دوره بارداری حدود ۲۳۰ روز و مراقبت طولانی مادر.',
      ar: 'تكاثر جنسي بفترة حمل تقارب 230 يوماً ورعاية أمومية طويلة.',
    },
    metabolism: {
      tr: 'Meyve ağırlıklı omnivor metabolizma; yaprak, tohum, böcek ve küçük memelilerle beslenir.',
      en: 'Frugivorous-omnivorous metabolism consuming fruit, leaves, insects, and occasional vertebrate prey.',
      fa: 'متابولیسم همه‌چیزخوار میوه‌محور شامل میوه، برگ، حشرات و مهره‌داران کوچک.',
      ar: 'أيض قارت يعتمد على الفواكه والأوراق والحشرات.',
    },
    lifeCycle: {
      tr: 'Bebeklik (0–5 yıl) → gençlik → ergenlik → yetişkinlik; doğada ortalama 40–50 yıl yaşam süresi.',
      en: 'Infancy (0–5 y) → juvenile → adolescence → adulthood; lifespan ~40–50 years in the wild.',
      fa: 'نوزادی تا پنج‌سالگی، نوجوانی و بزرگسالی؛ طول عمر طبیعی ۴۰ تا ۵۰ سال.',
      ar: 'طفولة حتى 5 سنوات ثم بلوغ؛ متوسط العمر في البرية 40–50 عاماً.',
    },
    ecologicalRole: {
      tr: 'Büyük meyve tohumlarının orman içinde dağıtılmasında kritik tohum yayıcı rolü üstlenir.',
      en: 'Vital seed disperser maintaining tropical forest tree diversity.',
      fa: 'پخش‌کننده حیاتی دانه‌ها برای حفظ تنوع درختان جنگل‌های استوایی.',
      ar: 'ناشر رئيسي للبذور يحافظ على تنوع أشجار الغابات الاستوائية.',
    },
    behaviorAndAdaptations: {
      tr: 'Termit avlamak için dal soyma, fındık kırmak için taş çekiç kullanma ve işaret/ses iletişimi.',
      en: 'Modifies sticks for termite fishing, uses stone hammers for nut-cracking, and exhibits cultural traditions.',
      fa: 'ساخت ابزار چوبی برای شکار موریانه، استفاده از سنگ برای شکستن دانه و سنت‌های فرهنگی گروهی.',
      ar: 'استخدام العصي لصيد النمل الأبيض والأحجار لكسر المكسرات مع تقاليد ثقافية جماعية.',
    },
    keyFacts: [
      { label: { tr: 'Kromozom Sayısı', en: 'Chromosomes', fa: 'کروموزوم‌ها', ar: 'الكروموسومات' }, value: '2n = 48' },
      { label: { tr: 'İnsanla DNA Benzerliği', en: 'DNA Similarity', fa: 'شباهت DNA با انسان', ar: 'التشابه الجيني' }, value: '~98.8%' },
      { label: { tr: 'Gebelik Süresi', en: 'Gestation', fa: 'دوره بارداری', ar: 'فترة الحمل' }, value: '~230 days' },
    ],
    animationType: 'circulation',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'aquila-chrysaetos',
    category: 'animal',
    scientificName: 'Aquila chrysaetos',
    commonName: { tr: 'Kaya Kartalı', en: 'Golden Eagle', fa: 'عقاب طلایی', ar: 'العقاب الذهبي' },
    synonyms: ['Golden Eagle', 'Altın Kartal'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Chordata',
      class: 'Aves',
      order: 'Accipitriformes',
      family: 'Accipitridae',
      genus: 'Aquila',
      species: 'Aquila chrysaetos',
    },
    accentColor: '#B45309',
    habitat: 'terrestrial',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Kuzey Yarımküre’nin dağlık bölgelerinde yaşayan, kanat açıklığı 2 metreyi aşan ve tek yönlü hava keseli solunum sistemine sahip yırtıcı kuş.',
      en: 'Apex raptor of the Northern Hemisphere with >2 m wingspan, pneumatic bones, and high-efficiency unidirectional respiration.',
      fa: 'پرنده شکاری اوج‌گیر نیمکره شمالی با پهنای بال بیش از ۲ متر و استخوان‌های هوایی.',
      ar: 'طائر جارح في نصف الكرة الشمالي يتجاوز باع جناحيه مترين ويمتلك عظاماً مجوفة.',
    },
    evolutionaryHistory: {
      tr: 'Teropod dinozor soyundan gelen kuşlar sınıfı içinde Miyosen döneminden bu yana yırtıcı nişe adapte olmuştur.',
      en: 'Avian theropod lineage specialized for soaring predation since the Miocene.',
      fa: 'از تبار دایناسورهای تروپود و سازگارشده برای شکار اوج‌گیر از دوره میوسن.',
      ar: 'سلالة طيور منحدرة من الديناصورات الثيروبودية تكيفت للصيد منذ الميوسين.',
    },
    origin: {
      tr: 'Kuzey Yarımküre’nin dağlık ve açık stepleri (Avrasya, Kuzey Amerika, Kuzey Afrika).',
      en: 'Montane and open steppe regions across Eurasia, North America, and North Africa.',
      fa: 'مناطق کوهستانی و استپ‌های اوراسیا، آمریکای شمالی و شمال آفریقا.',
      ar: 'المناطق الجبلية والسهوب في أوراسيا وأمريكا الشمالية وشمال أفريقيا.',
    },
    anatomy: {
      tr: 'Hafif pnömatik (hava boşluklu) kemikler, güçlü pektoral uçuş kasları ve yüksek çözünürlüklü çift fovealı gözler.',
      en: 'Hollow pneumatic bones, enlarged keeled sternum, and bifoveate retinas providing ~4–8× human visual acuity.',
      fa: 'استخوان‌های توخالی پنوماتیک، جناغ تیغه‌دار و شبکیه دوفووئه‌ای با حدت بینایی بسیار بالا.',
      ar: 'عظام مجوفة خفيفة وعظم قص بارز وشبكية مزدوجة النقرة بحدة بصر فائقة.',
    },
    physiology: {
      tr: '9 hava kesesi ile akciğerlerden yalnızca tek yönlü hava akışı geçer; böylece 4.000 m üzeri irtifalarda dahi yüksek O₂ alımı korunur.',
      en: 'Unidirectional airflow through parabronchi driven by 9 air sacs enables effortless oxygen uptake at high altitudes.',
      fa: 'جریان یک‌طرفه هوا از طریق ۹ کیسه هوایی جذب اکسیژن را در ارتفاعات بالا تضمین می‌کند.',
      ar: 'تدفق هواء أحادي الاتجاه عبر 9 أكياس هوائية يضمن امتصاص الأكسجين في الارتفاعات الشاهقة.',
    },
    cellStructure: {
      tr: 'Kuşlara özgü çekirdekli kırmızı kan hücreleri (eritrositler) ve yüksek mitokondri yoğunluklu uçuş kası lifleri.',
      en: 'Nucleated erythrocytes (typical of birds) and mitochondria-rich pectoral muscle fibers.',
      fa: 'گلبول‌های قرمز هسته‌دار (ویژه پرندگان) و فیبرهای عضلانی پر از میتوکندری.',
      ar: 'كريات دم حمراء ذات نواة وألياف عضلية غنية بالميتوكوندريا.',
    },
    genetics: {
      chromosomeCount: '2n ≈ 66–80 (makro ve mikrokromozomlar)',
      genomeSize: '~1.2 Gbp',
      notes: {
        tr: 'ZW cinsiyet belirleme sistemine sahiptir (dişiler ZW, erkekler ZZ).',
        en: 'Uses the avian ZW sex-determination system (females ZW, males ZZ).',
        fa: 'دارای سامانه تعیین جنسیت ZW (ماده ZW و نر ZZ).',
        ar: 'يتبع نظام تحديد الجنس ZW (الإناث ZW والذكور ZZ).',
      },
    },
    reproduction: {
      tr: 'Ovipar (yumurtlayarak üreme); yüksek kayalıklarda kurulan yuvalarda 1–3 yumurta ve ~43 günlük kuluçka.',
      en: 'Oviparous; typically lays 1–3 eggs on cliff eyries with ~43 days of incubation.',
      fa: 'تخم‌گذار؛ گذاشتن ۱ تا ۳ تخم در آشیانه‌های صخره‌ای با حدود ۴۳ روز جوجه‌کشی.',
      ar: 'بيوض؛ يضع 1–3 بيضات في أعشاش صخرية بحضانة تقارب 43 يوماً.',
    },
    metabolism: {
      tr: 'Yüksek bazal metabolizma hızı (~40–41 °C vücut sıcaklığı) ve zorunlu etçil beslenme.',
      en: 'High-metabolic obligate carnivore maintaining ~40–41 °C body temperature.',
      fa: 'گوشتخوار اجباری با سوخت‌وساز بالا و دمای بدن حدود ۴۰ تا ۴۱ درجه سانتی‌گراد.',
      ar: 'لاحم إجباري بمعدل أيض مرتفع ودرجة حرارة جسم 40–41 درجة.',
    },
    lifeCycle: {
      tr: 'Yumurta → civciv → tüylenmiş yavru → erişkin (4–5 yaşından itibaren altın ense tüyleri belirginleşir).',
      en: 'Egg → nestling → fledgling → subadult → breeding adult (~4–5 years to full plumage).',
      fa: 'تخم ← جوجه ← پروازی ← نابالغ ← بالغ (حدود ۴ تا ۵ سال).',
      ar: 'بيضة ← فرخ ← يافع ← بالغ (يكتمل ريش البلوغ بعمر 4–5 سنوات).',
    },
    ecologicalRole: {
      tr: 'Dağ ve bozkır ekosistemlerinin tepe yırtıcısı olarak kemirgen ve tavşan popülasyonlarını dengeler.',
      en: 'Apex predator regulating lagomorph and medium mammal populations.',
      fa: 'شکارچی رأس هرم غذایی در تنظیم جمعیت جوندگان و خرگوش‌ها.',
      ar: 'مفترس قمة ينظم أعداد القوارض والأرانب البرية.',
    },
    behaviorAndAdaptations: {
      tr: 'Dalış hızı 240–320 km/saate ulaşabilir; termal hava akımlarını kullanarak enerji harcamadan süzülür.',
      en: 'Capable of stoops exceeding 240 km/h and energy-saving thermal soaring.',
      fa: 'توانایی شیرجه با سرعت بیش از ۲۴۰ کیلومتر بر ساعت و اوج‌گیری با جریان‌های حرارتی.',
      ar: 'قادر على الانقضاض بسرعة تتجاوز 240 كم/ساعة والتحليق بالتيارات الحرارية.',
    },
    keyFacts: [
      { label: { tr: 'Kanat Açıklığı', en: 'Wingspan', fa: 'پهنای بال', ar: 'باع الجناحين' }, value: '1.8 – 2.3 m' },
      { label: { tr: 'Solunum Tipi', en: 'Respiration', fa: 'نوع تنفس', ar: 'نوع التنفس' }, value: 'Unidirectional Air-Sac' },
      { label: { tr: 'Dalış Hızı', en: 'Stoop Speed', fa: 'سرعت شیرجه', ar: 'سرعة الانقضاض' }, value: '240+ km/h' },
    ],
    animationType: 'bird-respiration',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'salmo-salar',
    category: 'animal',
    scientificName: 'Salmo salar',
    commonName: { tr: 'Atlantik Somonu', en: 'Atlantic Salmon', fa: 'ماهی آزاد اطلس', ar: 'سلمون الأطلسي' },
    synonyms: ['Atlantic Salmon', 'Somon Balığı'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Chordata',
      class: 'Actinopterygii',
      order: 'Salmoniformes',
      family: 'Salmonidae',
      genus: 'Salmo',
      species: 'Salmo salar',
    },
    accentColor: '#0284C7',
    habitat: 'aquatic',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Tatlı sularda yumurtadan çıkıp okyanusta büyüyen, ardından üremek için doğduğu nehre geri dönen (anadrom) ve solungaçlarında ters akımlı gaz değişimi yapan kemikli balık.',
      en: 'Anadromous teleost fish hatching in freshwater rivers, maturing in the North Atlantic, and extracting oxygen via counter-current gill lamellae.',
      fa: 'ماهی استخوانی آنادروموس که در آب شیرین متولد می‌شود، در اقیانوس رشد می‌کند و با آبشش ناهمسو تنفس می‌کند.',
      ar: 'سمكة عظمية مهاجرة تفقس في المياه العذبة وتنمو في المحيط وتتنفس عبر خياشيم ذات تبادل معاكس.',
    },
    evolutionaryHistory: {
      tr: 'Salmonidae familyası, yaklaşık 80–100 milyon yıl önce gerçekleşen tüm genom duplikasyonu (WGD) olayıyla yüksek adaptasyon esnekliği kazanmıştır.',
      en: 'Salmonids underwent an ancestral whole-genome duplication (~80–100 Ma), fueling adaptive osmoregulation.',
      fa: 'خانواده آزادماهیان با دو برابر شدن کامل ژنوم حدود ۸۰ تا ۱۰۰ میلیون سال پیش سازگاری بالایی یافتند.',
      ar: 'خضعت السلمونيات لتضاعف كامل في الجينوم قبل 80–100 مليون سنة مما عزز تكيفها.',
    },
    origin: {
      tr: 'Kuzey Atlantik havzası nehirleri ve açık okyanus suları.',
      en: 'North Atlantic rivers and temperate marine waters.',
      fa: 'رودخانه‌ها و آب‌های معتدل اقیانوس اطلس شمالی.',
      ar: 'أنهار ومياه شمال المحيط الأطلسي.',
    },
    anatomy: {
      tr: 'Hidrodinamik mekik gövde, operkulum (solungaç kapağı) altında 4 çift solungaç yayı ve ikincil lameller.',
      en: 'Streamlined fusiform body with 4 pairs of gill arches protected by opercula and richly vascularized secondary lamellae.',
      fa: 'بدن دوکی هیدرودینامیک با ۴ جفت کمان آبششی در زیر سرپوش آبششی.',
      ar: 'جسم انسيابي يحوي 4 أزواج من الأقواس الخيشومية تحت الغطاء الخيشومي.',
    },
    physiology: {
      tr: 'Ters akımlı (counter-current) değişim sayesinde su ve kan zıt yönlerde akar; bu sayede suda çözünmüş oksijenin %80’inden fazlası tutulur.',
      en: 'Counter-current exchange flows water opposite to blood across gill lamellae, extracting >80% of dissolved O₂.',
      fa: 'تبادل ناهمسو میان آب و خون در آبشش‌ها بیش از ۸۰٪ اکسیژن محلول را جذب می‌کند.',
      ar: 'التبادل المعاكس بين الماء والدم في الخياشيم يستخلص أكثر من 80% من الأكسجين المذاب.',
    },
    cellStructure: {
      tr: 'Solungaç epitelinde tuzlu/tatlı su geçişinde iyon pompalarını tersine çeviren klorür hücreleri (iyonositler) bulunur.',
      en: 'Gill epithelium houses specialized ionocytes (chloride cells) that reverse Na⁺/Cl⁻ transport during smoltification.',
      fa: 'بافت آبشش دارای سلول‌های کلراید (یونوسیت) برای تغییر جهت پمپ‌های یونی میان آب شیرین و شور است.',
      ar: 'يحوي نسيج الخياشيم خلايا أيونية تعكس ضخ الصوديوم والكلوريد عند الانتقال بين المياه العذبة والمالحة.',
    },
    genetics: {
      chromosomeCount: '2n = 54–58 (popülasyona bağlı Robertsonian polimorfizmi)',
      genomeSize: '~2.97 Gbp',
      notes: {
        tr: 'Atasal tetraploidi kalıntıları taşır.',
        en: 'Retains rediploidized remnants of the salmonid-specific 4th whole-genome duplication.',
        fa: 'بقایای دو برابر شدن چهارم ژنوم ویژه آزادماهیان را حفظ کرده است.',
        ar: 'يحتفظ ببقايا التضاعف الجينومي الرابع الخاص بالسلمونيات.',
      },
    },
    reproduction: {
      tr: 'Dış döllenme; çakıllı akarsu yataklarında açılan yuvalara (redd) yumurta bırakma.',
      en: 'External fertilization in oxygenated gravel riverbeds (redds).',
      fa: 'لقاح بیرونی در بسترهای سنگریزه‌ای رودخانه‌های پر اکسیژن.',
      ar: 'إخصاب خارجي في قيعان الأنهار الحصوية الغنية بالأكسجين.',
    },
    metabolism: {
      tr: 'Ektotermik etçil; böcek larvaları, kabuklular ve küçük balıklarla beslenir.',
      en: 'Ectothermic carnivore feeding on aquatic invertebrates in rivers and crustaceans/fish at sea.',
      fa: 'گوشتخوار خونسرد تغذیه‌کننده از بی‌مهرگان آبزی و ماهی‌های کوچک.',
      ar: 'لاحم متغير الحرارة يتغذى على اللافقاريات والأسماك الصغيرة.',
    },
    lifeCycle: {
      tr: 'Yumurta → Alevin → Fry → Parr → Smolt (deniz göçüne hazırlık) → Yetişkin → Yumurtlama göçü.',
      en: 'Egg → Alevin → Fry → Parr → Smolt (seawater adaptation) → Marine Adult → Spawning migration.',
      fa: 'تخم ← آلوین ← بچه ماهی ← پار ← اسمولت ← بالغ دریایی ← مهاجرت تخم‌ریزی.',
      ar: 'بيضة ← يرقة ← زريعة ← سمولت ← بالغ بحري ← هجرة التبويض.',
    },
    ecologicalRole: {
      tr: 'Okyanus kaynaklı besin maddelerini (azot ve fosfor) tatlı su ve kıyı ormanı ekosistemlerine taşır.',
      en: 'Transfers marine-derived nutrients upstream into freshwater and riparian forest ecosystems.',
      fa: 'انتقال مواد مغذی اقیانوسی به رودخانه‌های آب شیرین و جنگل‌های حاشیه‌ای.',
      ar: 'ينقل المغذيات البحرية إلى النظم النهرية والغابات المحيطة.',
    },
    behaviorAndAdaptations: {
      tr: 'Koku alma hafızası ve manyetik alan algılamasıyla binlerce kilometre öteden doğduğu nehri bulur.',
      en: 'Combines geomagnetic navigation at sea with olfactory imprinting to home back to natal streams.',
      fa: 'ترکیب جهت‌یابی مغناطیسی در اقیانوس و حافظه بویایی برای بازگشت به رودخانه زادگاه.',
      ar: 'يجمع بين الملاحة المغناطيسية وحاسة الشم للعودة إلى نهر ولادته.',
    },
    keyFacts: [
      { label: { tr: 'Solunum', en: 'Gas Exchange', fa: 'تبادل گاز', ar: 'تبادل الغازات' }, value: 'Counter-Current Gills' },
      { label: { tr: 'Kalp Yapısı', en: 'Heart Chambers', fa: 'حفره‌های قلب', ar: 'حجرات القلب' }, value: '2 Chambers (Single Loop)' },
      { label: { tr: 'Göç Tipi', en: 'Migration', fa: 'نوع مهاجرت', ar: 'نوع الهجرة' }, value: 'Anadromous' },
    ],
    animationType: 'fish-gills',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'apis-mellifera',
    category: 'animal',
    scientificName: 'Apis mellifera',
    commonName: { tr: 'Bal Arısı', en: 'Western Honey Bee', fa: 'زنبور عسل غربی', ar: 'نحلة العسل الغربية' },
    synonyms: ['Honey Bee', 'Batı Bal Arısı'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Arthropoda',
      class: 'Insecta',
      order: 'Hymenoptera',
      family: 'Apidae',
      genus: 'Apis',
      species: 'Apis mellifera',
    },
    accentColor: '#CA8A04',
    habitat: 'terrestrial',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Trake borucukları ağıyla oksijeni doğrudan dokulara ileten, sallanma dansı (waggle dance) ile iletişim kuran ösosyal tozlayıcı böcek.',
      en: 'Eusocial hymenopteran delivering oxygen directly to flight muscles via tracheal tubes and communicating food vectors through the waggle dance.',
      fa: 'حشره اجتماعی که اکسیژن را مستقیماً با شبکه نایی به عضلات پرواز می‌رساند و با رقص دم‌جنبانی ارتباط برقرار می‌کند.',
      ar: 'حشرة اجتماعية توصل الأكسجين مباشرة إلى العضلات عبر القصيبات الهوائية وتتواصل برقصة الاهتزاز.',
    },
    evolutionaryHistory: {
      tr: 'Çiçekli bitkilerin (angiospermler) Kretase dönemindeki çeşitlenmesiyle eş-evrimleşmiştir.',
      en: 'Co-evolved with angiosperm radiation during the Cretaceous period.',
      fa: 'هم‌زمان با گسترش گیاهان گلدار در دوره کرتاسه هم‌تکامل یافته است.',
      ar: 'تطورت بالتوازي مع انتشار النباتات المزهرة في العصر الطباشيري.',
    },
    origin: {
      tr: 'Afrika, Avrupa ve Batı Asya kökenli olup günümüzde Antarktika dışındaki tüm kıtalara yayılmıştır.',
      en: 'Native to Europe, Africa, and Western Asia; now established across every continent except Antarctica.',
      fa: 'بومی اروپا، آفریقا و غرب آسیا و اکنون گسترده در سراسر جهان به جز قطب جنوب.',
      ar: 'موطنها الأصلي أوروبا وأفريقيا وغرب آسيا وانتشرت في معظم القارات.',
    },
    anatomy: {
      tr: 'Kitin dış iskelet, baş-göğüs-karın segmentasyonu, 5 göz (2 bileşik + 3 osellus), polen sepetçikleri ve abdomen yanlarında solunum delikleri (stigma/spiracle).',
      en: 'Chitinous exoskeleton divided into head, thorax, and abdomen with lateral spiracles opening into branching tracheae.',
      fa: 'اسکلت بیرونی کیتینی، سه بخش سر، سینه و شکم با سوراخ‌های تنفسی (اسپیراکل) متصل به نای‌ها.',
      ar: 'هيكل خارجي كيتيني مقسم إلى رأس وصدر وبطن مع فتحات تنفسية جانبية.',
    },
    physiology: {
      tr: 'Açık dolaşım sistemi (hemolenf) solunum gazı taşımaz; oksijen stigma deliklerinden trake ve trakeollerle doğrudan hücrelere ulaşır.',
      en: 'Open hemolymph circulation transports nutrients while the tracheal system delivers O₂ directly to tissues without hemoglobin.',
      fa: 'گردش خون باز همولنف اکسیژن حمل نمی‌کند؛ شبکه نایی اکسیژن را مستقیم به سلول‌ها می‌رساند.',
      ar: 'الدوران المفتوح ينقل المغذيات بينما توصل القصيبات الهوائية الأكسجين مباشرة للخلايا.',
    },
    cellStructure: {
      tr: 'Asenkron uçuş kası lifleri saniyede ~200+ kanat çırpışını destekleyen yoğun mitokondri ve trakeol ağıyla sarılıdır.',
      en: 'Asynchronous flight muscle cells densely packed with mitochondria and terminal tracheoles.',
      fa: 'سلول‌های عضله پرواز ناهمگام سرشار از میتوکندری و انتهای لوله‌های نایی.',
      ar: 'خلايا عضلات الطيران غنية بالميتوكوندريا وتفرعات القصيبات الدقيقة.',
    },
    genetics: {
      chromosomeCount: 'Dişiler diploid (2n=32), erkek arılar (dronlar) haploid (n=16)',
      genomeSize: '~236 Mbp',
      notes: {
        tr: 'Haplodiploid cinsiyet belirleme sistemi (döllenmemiş yumurtalardan erkek arılar gelişir).',
        en: 'Exhibits haplodiploidy: fertilized eggs yield diploid females, unfertilized eggs yield haploid males.',
        fa: 'دارای نظام هاپلودیپلوئیدی: تخم‌های بارور ماده دیپلوئید و تخم‌های نابارور نر هاپلوئید می‌سازند.',
        ar: 'نظام تحديد جنس أحادي-ثنائي الصيغة: البيوض المخصبة تنتج إناثاً وغير المخصبة تنتج ذكوراً.',
      },
    },
    reproduction: {
      tr: 'Kraliçe arı kolonideki başlıca üreyen dişidir; işçi arılar kısır dişilerdir.',
      en: 'Reproductive division of labor led by a single fertile queen and sterile female workers.',
      fa: 'تقسیم کار تولیدمثلی با یک ملکه بارور و کارگران ماده عقیم.',
      ar: 'تقسيم عمل تكاثري تقوده ملكة خصبة واحدة وعاملات عقيمات.',
    },
    metabolism: {
      tr: 'Nektar (karbonhidrat) ve polen (protein/lipit) odaklı aerobik metabolizma.',
      en: 'High-rate aerobic metabolism fueled by floral nectar sugars and pollen proteins.',
      fa: 'متابولیسم هوازی پرسرعت با سوخت قند شهد و پروتئین گرده گل.',
      ar: 'أيض هوائي سريع يعتمد على سكريات الرحيق وبروتينات حبوب اللقاح.',
    },
    lifeCycle: {
      tr: 'Tam başkalaşım (holometabolizm): Yumurta → Larva → Pupa → Ergin.',
      en: 'Holometabolous metamorphosis: Egg → Larva → Pupa → Adult.',
      fa: 'دگردیسی کامل: تخم ← لارو ← شفیره ← حشره بالغ.',
      ar: 'تحول كامل: بيضة ← يرقة ← خادرة ← حشرة بالغة.',
    },
    ecologicalRole: {
      tr: 'Çiçekli bitkilerin %70’inden fazlasının üremesine katkı sağlayan kilit tozlayıcı tür.',
      en: 'Keystone pollinator supporting wild flora and global agricultural ecosystems.',
      fa: 'گرده‌افشان کلیدی حامی پوشش گیاهی وحشی و کشاورزی جهان.',
      ar: 'ملقح رئيسي يدعم النباتات البرية والنظم الزراعية العالمية.',
    },
    behaviorAndAdaptations: {
      tr: 'Güneşe göre açı ve mesafeyi kodlayan waggle dansı, balmumu petek mimarisi ve koloni içi termoregülasyon.',
      en: 'Symbolic waggle dance encoding floral distance and solar azimuth, hexagonal wax engineering, and hive thermoregulation.',
      fa: 'رقص دم‌جنبانی برای کدگذاری فاصله و زاویه خورشید، ساخت شان شش‌ضلعی و تنظیم دمای کندو.',
      ar: 'رقصة الاهتزاز لتحديد المسافة والاتجاه بالنسبة للشمس وبناء أقراص الشمع السداسية.',
    },
    keyFacts: [
      { label: { tr: 'Solunum Sistemi', en: 'Respiratory System', fa: 'دستگاه تنفس', ar: 'الجهاز التنفسي' }, value: 'Tracheal Tubes + Spiracles' },
      { label: { tr: 'Cinsiyet Genetigi', en: 'Ploidy', fa: 'پلوئیدی', ar: 'الصيغة الصبغية' }, value: 'Haplodiploid (n=16 / 2n=32)' },
      { label: { tr: 'Kanat Frekansı', en: 'Wingbeat', fa: 'بسامد بال', ar: 'تردد الأجنحة' }, value: '~230 Hz' },
    ],
    animationType: 'insect-trachea',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'crocodylus-niloticus',
    category: 'animal',
    scientificName: 'Crocodylus niloticus',
    commonName: { tr: 'Nil Timsahı', en: 'Nile Crocodile', fa: 'تمساح نیل', ar: 'تمساح النيل' },
    synonyms: ['Nile Crocodile'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Chordata',
      class: 'Reptilia',
      order: 'Crocodylia',
      family: 'Crocodylidae',
      genus: 'Crocodylus',
      species: 'Crocodylus niloticus',
    },
    accentColor: '#15803D',
    habitat: 'aquatic',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Sürüngenler arasında dört odacıklı kalbe sahip olan ve su altında dalış sırasında akciğer dolaşımını baypas edebilen büyük arkozor.',
      en: 'Large African archosaur reptile possessing a true four-chambered heart with the Foramen of Panizza shunt for prolonged underwater dives.',
      fa: 'خزنده بزرگ آفریقایی دارای قلب چهارحفره‌ای واقعی و دریچه پانیتزا برای غواصی طولانی.',
      ar: 'زاحف أفريقي ضخم يمتلك قلباً رباعي الحجرات وثقبة بانيزا للغوص الطويل.',
    },
    evolutionaryHistory: {
      tr: 'Kuşların en yakın yaşayan akrabaları olan arkozorlar grubundandır; vücut planı 80 milyon yılı aşkın süredir büyük ölçüde korunmuştur.',
      en: 'Member of Archosauria (closest living reptilian relatives of birds) with a conserved semi-aquatic body plan.',
      fa: 'عضو کلاد آرکوسورها (نزدیک‌ترین خویشاوندان زنده پرندگان).',
      ar: 'ينتمي إلى الأركوصورات، أقرب الزواحف الحية صلة بالطيور.',
    },
    origin: {
      tr: 'Sahra Altı Afrika nehirleri, gölleri ve Nil havzası.',
      en: 'Freshwater rivers, lakes, and wetlands of Sub-Saharan Africa and the Nile Basin.',
      fa: 'رودخانه‌ها و تالاب‌های آفریقای جنوب صحرا و حوضه نیل.',
      ar: 'أنهار وبحيرات أفريقيا جنوب الصحراء وحوض النيل.',
    },
    anatomy: {
      tr: 'Osteoderm (kemik plakalı) zırhlı sırt derisi, ikincil damak ve hayvanlar âlemindeki en yüksek ısırma kuvvetlerinden biri.',
      en: 'Armored osteoderm scutes, secondary bony palate enabling breathing while submerged, and extreme bite force.',
      fa: 'پوست زره‌پوش با صفحات استخوانی، کام ثانویه و یکی از قوی‌ترین نیروهای گاز گرفتن.',
      ar: 'جلد مدرع بصفائح عظمية وحنك ثانوي وقوة عض هائلة.',
    },
    physiology: {
      tr: 'Ektotermiktir; güneşlenerek ısınır ve su içinde serinler. Kalbindeki Panizza deliği dalış sırasında kanı akciğerlerden sistemik dolaşıma yönlendirir.',
      en: 'Ectothermic thermoregulator; uses the Foramen of Panizza to divert blood from lungs during dives and boost gastric acid secretion.',
      fa: 'خونسرد؛ با دریچه پانیتزا در غواصی خون را از ریه به گردش عمومی منحرف می‌کند.',
      ar: 'متغير الحرارة؛ يوجه الدم أثناء الغوص بعيداً عن الرئتين عبر ثقبة بانيزا.',
    },
    cellStructure: {
      tr: 'Çekirdekli oval eritrositler ve bikarbonata duyarlı özelleşmiş hemoglobin içerir.',
      en: 'Nucleated erythrocytes containing hemoglobin uniquely regulated by bicarbonate ions for sustained hypoxia tolerance.',
      fa: 'گلبول‌های قرمز هسته‌دار با هموگلوبین حساس به بی‌کربنات برای تحمل کم‌اکسیژنی.',
      ar: 'كريات دم حمراء ذات نواة وهيموغلوبين منظم بالبيكربونات لتحمل نقص الأكسجين.',
    },
    genetics: {
      chromosomeCount: '2n = 32',
      genomeSize: '~2.1 Gbp',
      notes: {
        tr: 'Cinsiyet kromozomu taşımaz; cinsiyet kuluçka yuvasının sıcaklığına göre belirlenir (TSD).',
        en: 'Exhibits temperature-dependent sex determination (TSD) rather than heteromorphic sex chromosomes.',
        fa: 'تعیین جنسیت وابسته به دمای آشیانه (TSD) بدون کروموزوم‌های جنسی مجزا.',
        ar: 'تحديد الجنس يعتمد على حرارة العش بدلاً من الكروموسومات الجنسية.',
      },
    },
    reproduction: {
      tr: 'Ovipar; dişi 40–60 yumurtayı kum çukurlara gömer ve yavruları ağız içinde suya taşır.',
      en: 'Oviparous with rare reptilian maternal care—guarding nests and gently carrying hatchlings to water.',
      fa: 'تخم‌گذار همراه با مراقبت مادرانه نادر در خزندگان و حمل نوزادان به آب.',
      ar: 'بيوض مع رعاية أمومية نادرة بحراسة العش وحمل الصغار إلى الماء.',
    },
    metabolism: {
      tr: 'Düşük bazal metabolizma sayesinde tek büyük öğünle aylarca hayatta kalabilir.',
      en: 'Low resting metabolic rate permitting survival for months after a large meal.',
      fa: 'نرخ متابولیسم پایه پایین که بقای ماه‌ها بدون غذا پس از یک وعده بزرگ را ممکن می‌سازد.',
      ar: 'معدل أيض منخفض يسمح بالبقاء لأشهر بعد وجبة كبيرة.',
    },
    lifeCycle: {
      tr: 'Yumurta (80–90 gün) → yavru → genç → yetişkin (ömrü 60–70 yılı aşabilir).',
      en: 'Egg (~85 days) → hatchling → juvenile → adult (lifespan >60 years).',
      fa: 'تخم ← نوزاد ← جوان ← بالغ (عمر بیش از ۶۰ سال).',
      ar: 'بيضة ← فقس ← يافع ← بالغ (عمر يتجاوز 60 عاماً).',
    },
    ecologicalRole: {
      tr: 'Tatlı su ekosistemlerinde tepe yırtıcı ve leş temizleyici olarak nehir sağlığını korur.',
      en: 'Apex aquatic predator and scavenger maintaining riverine trophic balance.',
      fa: 'شکارچی رأس هرم و لاشه‌خوار حافظ تعادل زیست‌محیطی رودخانه‌ها.',
      ar: 'مفترس قمة مائي يحافظ على التوازن الغذائي للأنهار.',
    },
    behaviorAndAdaptations: {
      tr: 'Çene çevresindeki basınç reseptörleri (ISO) sudaki en küçük titreşimleri algılar.',
      en: 'Integumentary sensory organs (ISOs) along the jaws detect minute water surface ripples.',
      fa: 'اندام‌های حسی پوستی روی آرواره‌ها کوچک‌ترین لرزش‌های سطح آب را تشخیص می‌دهند.',
      ar: 'أعضاء حسية جلدية على الفكين ترصد أدق تموجات سطح الماء.',
    },
    keyFacts: [
      { label: { tr: 'Kalp Yapısı', en: 'Heart', fa: 'قلب', ar: 'القلب' }, value: '4 Chambers + Panizza' },
      { label: { tr: 'Cinsiyet Belirleme', en: 'Sex Determination', fa: 'تعیین جنسیت', ar: 'تحديد الجنس' }, value: 'Temperature (TSD)' },
      { label: { tr: 'Kromozom', en: 'Chromosomes', fa: 'کروموزوم', ar: 'الكروموسومات' }, value: '2n = 32' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'ambystoma-mexicanum',
    category: 'animal',
    scientificName: 'Ambystoma mexicanum',
    commonName: { tr: 'Aksolotl (Meksika Semenderi)', en: 'Axolotl', fa: 'اکسولوتل', ar: 'أكسولوتل' },
    synonyms: ['Meksika Semenderi', 'Mexican Salamander'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Chordata',
      class: 'Amphibia',
      order: 'Urodela',
      family: 'Ambystomatidae',
      genus: 'Ambystoma',
      species: 'Ambystoma mexicanum',
    },
    accentColor: '#EC4899',
    habitat: 'aquatic',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Metamorfoz geçirmeden larva özelliklerini (dış solungaçlar) koruyarak cinsel olgunluğa ulaşan (neoteni) ve uzuvlarını iz bırakmadan yenileyebilen amfibi.',
      en: 'Neotenic salamander retaining larval external gills into adulthood and famous for scar-free regeneration of limbs, heart, and spinal cord.',
      fa: 'سمندر نئوتنیک که آبشش‌های بیرونی لاروی را در بزرگسالی حفظ کرده و اندام‌ها و نخاع را بدون اسکار بازسازی می‌کند.',
      ar: 'سلمندر يحتفظ بخياشيمه الخارجية طوال حياته ويشتهر بتجديد الأطراف والحبل الشوكي دون ندوب.',
    },
    evolutionaryHistory: {
      tr: 'Kaplan semenderi kompleksinden ayrılmış olup Xochimilco Gölü’nün serin sucul habitatında neotenik yaşam biçimi seçilmiştir.',
      en: 'Evolved from the tiger salamander complex, retaining aquatic neoteny in Lake Xochimilco.',
      fa: 'از تبار سمندر ببری تکامل یافته و در دریاچه شوچیمیلکو شکل نئوتنیک یافته است.',
      ar: 'تطور من مجموعة سلمندر النمر محتفظاً بالطور المائي في بحيرة شوشيميلكو.',
    },
    origin: {
      tr: 'Meksika Vadisi’ndeki Xochimilco ve Chalco göl sistemleri.',
      en: 'Endemic to the Lake Xochimilco canal system near Mexico City.',
      fa: 'بومی انحصاری دریاچه شوچیمیلکو در مکزیک.',
      ar: 'مستوطن في بحيرة شوشيميلكو بالمكسيك.',
    },
    anatomy: {
      tr: 'Başın iki yanında üçer çift tüylü dış solungaç, yüzgeç kenarlı kuyruk ve ince geçirgen deri.',
      en: 'Three pairs of feathery external gill stalks, finned tail, and permeable skin.',
      fa: 'سه جفت آبشش بیرونی پرمانند، دم باله‌دار و پوست نازک نفوذپذیر.',
      ar: 'ثلاثة أزواج من الخياشيم الخارجية الريشية وذيل زعنفي وجلد رطب.',
    },
    physiology: {
      tr: 'Dış solungaçlara ek olarak deri solunumu ve ilkel akciğer solunumu yapabilir; tiroksin hormonu eksikliği nedeniyle doğal olarak suda kalır.',
      en: 'Respires via external gills, cutaneous diffusion, and rudimentary lungs; low thyroid hormone signaling preserves aquatic larval traits.',
      fa: 'تنفس از راه آبشش بیرونی، پوست و شش ابتدایی؛ سطح پایین هورمون تیروئید حالت لاروی را حفظ می‌کند.',
      ar: 'يتنفس بالخياشيم والجلد والرئتين البدائيتين مع بقاء الصفات اليرقية لنقص إشارات الغدة الدرقية.',
    },
    cellStructure: {
      tr: 'Yüksek rejeneratif blastema oluşturma kapasitesine sahip büyük çekirdekli amfibi hücreleri.',
      en: 'Large amphibian cells capable of dedifferentiating into regenerative blastema tissue upon injury.',
      fa: 'سلول‌های دوزیستی درشت با قابلیت تمایززدایی به بافت بلاستما برای بازسازی اندام.',
      ar: 'خلايا كبيرة قادرة على التمايز العكسي لتكوين نسيج البلاستيما المجدد للأعضاء.',
    },
    genetics: {
      chromosomeCount: '2n = 28',
      genomeSize: '~32 Gbp (İnsan genomunun ~10 katı)',
      notes: {
        tr: 'Bilinen en büyük dizilenmiş hayvan genomlarından birine sahiptir (~32 milyar baz çifti).',
        en: 'Possesses one of the largest sequenced animal genomes (~32 Gbp, ~10× the size of the human genome).',
        fa: 'دارای یکی از بزرگ‌ترین ژنوم‌های توالی‌یابی‌شده جانوری (حدود ۱۰ برابر ژنوم انسان).',
        ar: 'يمتلك أحد أكبر الجينومات الحيوانية المسلسلة (نحو 10 أضعاف جينوم الإنسان).',
      },
    },
    reproduction: {
      tr: 'İç döllenme (spermatofor aktarımı) sonrası suya bırakılan yüzlerce jelatinimsi yumurta.',
      en: 'Internal fertilization via spermatophore followed by aquatic deposition of 100–600 eggs.',
      fa: 'لقاح درونی از طریق اسپرماتوفور و تخم‌گذاری صدها تخم ژلاتینی در آب.',
      ar: 'إخصاب داخلي عبر حاملات النطاف ووضع مئات البيوض الهلامية في الماء.',
    },
    metabolism: {
      tr: 'Ektotermik etçil; solucan, böcek larvası ve küçük kabukluları vakumlayarak avlar.',
      en: 'Ectothermic suction-feeding carnivore preying on worms, insect larvae, and small crustaceans.',
      fa: 'گوشتخوار خونسرد با شکار مکشی کرم‌ها، لارو حشرات و سخت‌پوستان کوچک.',
      ar: 'لاحم متغير الحرارة يصطاد الديدان ويرقات الحشرات بالشفط.',
    },
    lifeCycle: {
      tr: 'Yumurta → larva → neotenik cinsel olgun yetişkin.',
      en: 'Egg → aquatic larva → sexually mature neotenic adult.',
      fa: 'تخم ← لارو آبزی ← بالغ نئوتنیک.',
      ar: 'بيضة ← يرقة مائية ← بالغ يافع الصفات.',
    },
    ecologicalRole: {
      tr: 'Doğal göl ekosistemlerinde bentik omurgasız avcısıdır; günümüzde IUCN’ye göre Kritik Tehlikede (CR) türdür.',
      en: 'Benthic predator in native canals; critically endangered (CR) in the wild while abundant in research labs.',
      fa: 'شکارچی کف‌زی؛ در طبیعت به‌شدت در معرض خطر انقراض (CR) است.',
      ar: 'مفترس قاعي مهدد بالانقراض بشدة (CR) في الطبيعة.',
    },
    behaviorAndAdaptations: {
      tr: 'Kayıp bir bacağı, kuyruğu, göz merceğini ve hatta ön beyin dokusunu makroskobik ve fonksiyonel olarak yeniden üretebilir.',
      en: 'Regenerates entire limbs, tail, retina, and forebrain regions without fibrotic scarring.',
      fa: 'بازسازی کامل پا، دم، شبکیه و بخش‌هایی از مغز بدون بافت اسکار.',
      ar: 'يجدد الأطراف والذيل والشبكية وأجزاء من الدماغ دون تندب.',
    },
    keyFacts: [
      { label: { tr: 'Genom Boyutu', en: 'Genome Size', fa: 'اندازه ژنوم', ar: 'حجم الجينوم' }, value: '~32 Gbp' },
      { label: { tr: 'Kromozom', en: 'Chromosomes', fa: 'کروموزوم', ar: 'الكروموسومات' }, value: '2n = 28' },
      { label: { tr: 'Özellik', en: 'Key Trait', fa: 'ویژگی کلیدی', ar: 'الميزة الرئيسية' }, value: 'Neoteny + Regeneration' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'octopus-vulgaris',
    category: 'animal',
    scientificName: 'Octopus vulgaris',
    commonName: { tr: 'Adi Ahtapot', en: 'Common Octopus', fa: 'اختاپوس معمولی', ar: 'الأخطبوط الشائع' },
    synonyms: ['Common Octopus'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Mollusca',
      class: 'Cephalopoda',
      order: 'Octopoda',
      family: 'Octopodidae',
      genus: 'Octopus',
      species: 'Octopus vulgaris',
    },
    accentColor: '#6366F1',
    habitat: 'aquatic',
    nutrition: 'heterotroph',
    summary: {
      tr: '3 kalp, bakır bazlı mavi kan (hemosiyanin), ~500 milyon nöron ve saniyeler içinde renk-doku değiştirebilen kromatoforlara sahip zeki yumuşakça.',
      en: 'Intelligent cephalopod mollusk with three hearts, copper-based blue hemocyanin blood, ~500 million neurons, and rapid chromatophore camouflage.',
      fa: 'نرم‌تن باهوش با سه قلب، خون آبی هموسیانینی، ۵۰۰ میلیون نورون و استتار سریع کروماتوفوری.',
      ar: 'رخوي ذكي يمتلك ثلاثة قلوب ودماً أزرق ونحو 500 مليون عصبون وقدرة تمويه فائقة.',
    },
    evolutionaryHistory: {
      tr: 'Kafadanbacaklılar yumuşakça kabuğunu içselleştirip kaybederek yüksek hareketlilik ve sinir sistemi karmaşıklığına evrilmiştir.',
      en: 'Evolved from shelled molluscan ancestors by losing the external shell in favor of jet propulsion and high neural complexity.',
      fa: 'با از دست دادن صدف بیرونی از نیاکان نرم‌تن به سوی پیشران جتی و مغز پیشرفته تکامل یافت.',
      ar: 'تطور من أسلاف رخوية بفقدان الصدفة الخارجية لصالح الدفع النفاث وتعقيد الجهاز العصبي.',
    },
    origin: {
      tr: 'Akdeniz, Doğu Atlantik ve tropikal/ılıman kıyı suları.',
      en: 'Mediterranean Sea, Eastern Atlantic, and temperate coastal waters.',
      fa: 'دریای مدیترانه، شرق اقیانوس اطلس و آب‌های ساحلی معتدل.',
      ar: 'البحر المتوسط وشرق الأطلسي والمياه الساحلية المعتدلة.',
    },
    anatomy: {
      tr: 'Vantuzlu 8 kol, sert kitin gaga, 2 solungaç kalbi + 1 sistemik kalp ve omurgasızlar arasında benzersiz kamera tipi göz.',
      en: '8 sucker-lined arms, chitinous beak, 2 branchial + 1 systemic heart, and camera-type eyes (without blind spot).',
      fa: '۸ بازوی بادکش‌دار، منقار کیتینی، دو قلب آبششی + یک قلب سیستمیک و چشم دوربینی بدون نقطه کور.',
      ar: '8 أذرع مزودة بممصات ومنقار كيتيني و3 قلوب وعيون كاميرا بلا بقعة عمياء.',
    },
    physiology: {
      tr: 'Oksijen taşımak için demir (hemoglobin) yerine bakır içeren hemosiyanin kullanır; manto boşluğundan su püskürterek jet hareketi sağlar.',
      en: 'Uses copper-containing hemocyanin in closed vessels and mantle jet propulsion for rapid escape.',
      fa: 'استفاده از هموسیانین مس‌دار برای انتقال اکسیژن و حرکت جتی با تخلیه آب از جبه.',
      ar: 'يستخدم الهيموسيانين النحاسي لنقل الأكسجين والدفع النفاث بالماء.',
    },
    cellStructure: {
      tr: 'Nöronlarının yaklaşık üçte ikisi kollardaki otonom ganglionlarda dağılmıştır; kapsamlı RNA düzenleme (RNA editing) yapar.',
      en: 'Two-thirds of neurons reside in arm ganglia; exhibits extensive A-to-I RNA editing in neural transcripts.',
      fa: 'دو سوم نورون‌ها در گره‌های عصبی بازوها قرار دارند و ویرایش گسترده RNA را نشان می‌دهد.',
      ar: 'يتوزع ثلثا العصبونات في الأذرع وتتميز خلاياه بتحرير واسع للحمض النووي الريبي RNA.',
    },
    genetics: {
      chromosomeCount: '2n = 60',
      genomeSize: '~2.7 Gbp',
      notes: {
        tr: 'Omurgalılara paralel biçimde genişlemiş protokadherin gen ailelerine sahiptir.',
        en: 'Independently expanded protocadherin and C2H2 zinc-finger gene families supporting neural wiring.',
        fa: 'گسترش مستقل خانواده‌های ژنی پروتوکادهرین برای سیم‌کشی پیچیده عصبی.',
        ar: 'توسع مستقل لعائلات جينات البروتوكادهيرين الداعمة للتشابك العصبي.',
      },
    },
    reproduction: {
      tr: 'Semelpar (yaşamda tek üreme dönemi); dişi yumurtaları korur ve yavrular çıkana kadar beslenmez.',
      en: 'Semelparous; female guards egg festoons continuously until hatching.',
      fa: 'تک‌زادآوری؛ ماده از خوشه‌های تخم تا زمان خروج نوزادان نگهبانی می‌کند.',
      ar: 'يتكاثر مرة واحدة في حياته؛ تحرس الأنثى البيوض حتى الفقس.',
    },
    metabolism: {
      tr: 'Yüksek proteinli etçil metabolizma; yengeç, midye ve küçük balıklarla beslenir.',
      en: 'Active carnivorous metabolism feeding on crustaceans, bivalves, and small fish.',
      fa: 'متابولیسم گوشتخوار فعال با تغذیه از خرچنگ‌ها، صدف‌ها و ماهی‌های کوچک.',
      ar: 'أيض لاحم نشط يتغذى على القشريات والرخويات والأسماك الصغيرة.',
    },
    lifeCycle: {
      tr: 'Yumurta → planktonik paralarva → bentik yetişkin (ortalama 1–2 yıl ömür).',
      en: 'Egg → planktonic paralarva → benthic adult (~1–2 year lifespan).',
      fa: 'تخم ← پارالارو پلانکتونی ← بالغ کف‌زی (عمر ۱ تا ۲ سال).',
      ar: 'بيضة ← يرقة عائمة ← بالغ قاعي (عمر 1–2 سنة).',
    },
    ecologicalRole: {
      tr: 'Kıyısal kayalık resiflerin başlıca omurgasız avcılarından biridir.',
      en: 'Major mesopredator in coastal rocky reef food webs.',
      fa: 'شکارچی مهم میانی در شبکه‌های غذایی صخره‌های ساحلی.',
      ar: 'مفترس رئيسي في النظم البيئية للشعاب الصخرية الساحلية.',
    },
    behaviorAndAdaptations: {
      tr: 'Kromatofor, iridofor ve lökofor hücreleriyle aktif kamuflaj, problem çözme ve hindistancevizi kabuğu gibi araçları kullanma.',
      en: 'Instantaneous skin camouflage via chromatophores/papillae, observational learning, and shelter tool use.',
      fa: 'استتار آنی پوستی با کروماتوفورها، حل مسئله و استفاده از پناهگاه به‌عنوان ابزار.',
      ar: 'تمويه فوري عبر الخلايا الصبغية وقدرة على حل المشكلات واستخدام المخابئ.',
    },
    keyFacts: [
      { label: { tr: 'Kalp Sayısı', en: 'Hearts', fa: 'تعداد قلب', ar: 'عدد القلوب' }, value: '3 (2 Gill + 1 Systemic)' },
      { label: { tr: 'Kan Pigmenti', en: 'Blood Pigment', fa: 'رنگدانه خون', ar: 'صبغة الدم' }, value: 'Hemocyanin (Cu, Blue)' },
      { label: { tr: 'Nöron Sayısı', en: 'Neurons', fa: 'تعداد نورون', ar: 'عدد العصبونات' }, value: '~500 Million' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'lumbricus-terrestris',
    category: 'animal',
    scientificName: 'Lumbricus terrestris',
    commonName: { tr: 'Toprak Solucanı', en: 'Common Earthworm', fa: 'کرم خاکی', ar: 'دودة الأرض' },
    synonyms: ['Nightcrawler', 'Dew Worm'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Annelida',
      class: 'Clitellata',
      order: 'Crassiclitellata',
      family: 'Lumbricidae',
      genus: 'Lumbricus',
      species: 'Lumbricus terrestris',
    },
    accentColor: '#92400E',
    habitat: 'terrestrial',
    nutrition: 'saprotroph',
    summary: {
      tr: 'Metamerik segmentli vücut yapısı, hidrostatik iskeleti ve kapalı dolaşım sistemiyle toprak ekosistemlerinin temel mühendisi olan halkalı solucan.',
      en: 'Segmented annelid with a hydrostatic skeleton and closed circulation acting as a cornerstone ecosystem engineer of temperate soils.',
      fa: 'کرم حلقوی با بدن بندبند، اسکلت هیدروستاتیک و گردش خون بسته؛ مهندس اصلی اکوسیستم خاک.',
      ar: 'دودة حلقية ذات هيكل هيدروستاتيكي وجهاز دوري مغلق ومهندس رئيسي لخصوبة التربة.',
    },
    evolutionaryHistory: {
      tr: 'Sölomlu halkalı solucanların karasal nemli toprak habitatına adapte olmuş Clitellata soyundandır.',
      en: 'Terrestrial clitellate annelid lineage adapted to burrowing in moist humus-rich soils.',
      fa: 'از تبار کرم‌های حلقوی سازگارشده با حفاری در خاک‌های مرطوب غنی از هوموس.',
      ar: 'سلالة حلقية تكيفت للحفر في التربة الرطبة الغنية بالدبال.',
    },
    origin: {
      tr: 'Avrupa kökenli olup tarımla birlikte dünyanın ılıman bölgelerine yayılmıştır.',
      en: 'Native to Europe and widely naturalized across temperate soils globally.',
      fa: 'بومی اروپا و گسترش‌یافته در خاک‌های معتدل سراسر جهان.',
      ar: 'موطنها أوروبا وانتشرت في التربة المعتدلة عالمياً.',
    },
    anatomy: {
      tr: '100–160 segment, kitin kıllar (setae), üreme kuşağı (clitellum) ve iki katmanlı kas duvarı.',
      en: '100–160 metameres, chitinous chaetae/setae for traction, glandular clitellum, and circular/longitudinal muscles.',
      fa: '۱۰۰ تا ۱۶۰ بند، تارهای کیتینی برای حرکت، کلیتلوم و عضلات حلقوی-طولی.',
      ar: '100–160 حلقة مع أشواك كيتينية وسرج تناسلي وعضلات دائرية وطولية.',
    },
    physiology: {
      tr: 'Hemoglobinli kapalı kan dolaşımı (5 çift aortik yay) ve nemli kütikülden deri solunumu yapar.',
      en: 'Closed vascular system with dissolved hemoglobin pumped by 5 pairs of pseudohearts; cutaneous gas exchange.',
      fa: 'گردش خون بسته با هموگلوبین محلول و ۵ جفت کمان تپنده؛ تنفس پوستی از کوتیکول مرطوب.',
      ar: 'جهاز دوري مغلق بهيموغلوبين مذاب و5 أزواج من الأقواس النابضة وتنفس جلدي.',
    },
    cellStructure: {
      tr: 'Metanefridiyum boşaltım tübülleri ve kloragogen dokusu içeren sölomik epitel.',
      en: 'Coelomic epithelium with paired metanephridia per segment and glycogen-storing chloragogen tissue.',
      fa: 'اپیتلیوم سلومی دارای متانفریدی جفت در هر بند و بافت کلراگوژن.',
      ar: 'ظهارة جوفية تحوي نفريدات متتالية في كل حلقة.',
    },
    genetics: {
      chromosomeCount: '2n = 36',
      genomeSize: '~1.3 Gbp',
      notes: {
        tr: 'Hermafrodit bireylerdir ancak karşılıklı çapraz döllenme zorunludur.',
        en: 'Simultaneous hermaphrodite requiring cross-fertilization between two individuals.',
        fa: 'نرماده هم‌زمان نیازمند لقاح متقابل میان دو فرد.',
        ar: 'خنثى متزامن يتطلب إخصاباً متبادلاً بين فردين.',
      },
    },
    reproduction: {
      tr: 'Clitellum bölgesinden salgılanan kokon içine döllenmiş yumurtalar bırakılır.',
      en: 'Cross-fertilization followed by cocoon secretion from the clitellum.',
      fa: 'لقاح متقابل و تشکیل پیله تخم توسط کلیتلوم.',
      ar: 'إخصاب متبادل يتبعه إفراز شرنقة البيوض من السرج.',
    },
    metabolism: {
      tr: 'Detritivor: ölü bitki dokuları ve toprak mikroorganizmalarını sindirir.',
      en: 'Detritivore digesting decaying plant litter and associated soil microbes.',
      fa: 'لاشه-گیاه‌خوار؛ هضم بقایای گیاهی پوسیده و میکروب‌های خاک.',
      ar: 'كانس يتغذى على بقايا النباتات المتحللة وميكروبات التربة.',
    },
    lifeCycle: {
      tr: 'Kokon → genç solucan → clitellum gelişimli ergin.',
      en: 'Cocoon → juvenile → clitellate adult.',
      fa: 'پیله ← کرم جوان ← بالغ دارای کلیتلوم.',
      ar: 'شرنقة ← يافع ← بالغ.',
    },
    ecologicalRole: {
      tr: 'Toprağı havalandırır, su tutma kapasitesini artırır ve humus döngüsünü hızlandırır.',
      en: 'Dramatically enhances soil porosity, drainage, and mineral bioavailability.',
      fa: 'بهبود چشمگیر تخلخل، زهکشی و حاصلخیزی خاک.',
      ar: 'يحسن تهوية التربة وتصريف المياه وخصوبتها.',
    },
    behaviorAndAdaptations: {
      tr: 'Derin dikey tüneller açar; geceleri yüzeye çıkarak organik yaprak artıklarını yuvasına çeker.',
      en: 'Nocturnal surface foraging coupled with deep vertical burrows.',
      fa: 'تغذیه شبانه از سطح و حفر دالان‌های عمودی عمیق.',
      ar: 'حفر أنفاق عمودية عميقة والبحث عن الأوراق ليلاً.',
    },
    keyFacts: [
      { label: { tr: 'Dolaşım', en: 'Circulation', fa: 'گردش خون', ar: 'الدوران' }, value: 'Closed + 5 Aortic Arches' },
      { label: { tr: 'Solunum', en: 'Respiration', fa: 'تنفس', ar: 'التنفس' }, value: 'Cutaneous' },
      { label: { tr: 'Boşaltım', en: 'Excretion', fa: 'دفع', ar: 'الإخراج' }, value: 'Metanephridia' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'aurelia-aurita',
    category: 'animal',
    scientificName: 'Aurelia aurita',
    commonName: { tr: 'Ay Denizanası', en: 'Moon Jellyfish', fa: 'عروس دریایی ماه', ar: 'قنديل البحر القمري' },
    synonyms: ['Moon Jelly'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Cnidaria',
      class: 'Scyphozoa',
      order: 'Semaeostomeae',
      family: 'Ulmaridae',
      genus: 'Aurelia',
      species: 'Aurelia aurita',
    },
    accentColor: '#0EA5E9',
    habitat: 'aquatic',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Dört at nalı biçimli gonadıyla tanınan, dokusuz gerçek bir beyni olmadan yaygın sinir ağı (nerve net) ile yüzen yarı saydam deniz canlısı.',
      en: 'Translucent scyphozoan jellyfish recognizable by four horseshoe-shaped gonads, navigating via a decentralized nerve net and rhopalia.',
      fa: 'عروس دریایی نیمه‌شفاف با چهار غده جنسی نعل‌اسبی که بدون مغز متمرکز و با شبکه عصبی شنا می‌کند.',
      ar: 'قنديل بحر شبه شفاف يشتهر بأربع غدد تناسلية حدوية الشكل ويسبح بشبكة عصبية موزعة.',
    },
    evolutionaryHistory: {
      tr: '500 milyon yılı aşkın süredir okyanuslarda var olan diploblastik (iki embriyonik tabakalı) hayvan grubundandır.',
      en: 'Ancient diploblastic marine lineage dating back >500 million years.',
      fa: 'تبار باستانی دولایه‌ای (دیپلوبلاستیک) با پیشینه بیش از ۵۰۰ میلیون سال در اقیانوس‌ها.',
      ar: 'سلالة بحرية قديمة ثنائية الطبقات الجنينية تعود لأكثر من 500 مليون سنة.',
    },
    origin: {
      tr: 'Dünya genelindeki kıyısal ılıman ve subtropikal denizler.',
      en: 'Cosmopolitan across coastal temperate and subtropical oceans.',
      fa: 'سراسر آب‌های ساحلی معتدل و نیمه‌گرمسیری جهان.',
      ar: 'واسع الانتشار في البحار الساحلية المعتدلة وشبه الاستوائية.',
    },
    anatomy: {
      tr: 'Yüzde ~95’i su olan mezoglea tabakası, şemsiye (çan), kenar silleri ve merkezde 4 oral kol.',
      en: 'Gelatinous mesoglea (~95% water), bell margin with short tentacles, and four oral arms.',
      fa: 'لایه ژلاتینی مزوگلیا (~۹۵٪ آب)، چتر شنا و چهار بازوی دهانی.',
      ar: 'هلام متوسط يشكل الماء نحو 95% منه مع مظلة وأربع أذرع فموية.',
    },
    physiology: {
      tr: 'Gaz değişimi ve atık uzaklaştırma doğrudan hücreler arası difüzyonla gerçekleşir; özel dolaşım veya solunum organı yoktur.',
      en: 'Direct diffusion across thin epidermis and gastrodermis; lacks dedicated respiratory or circulatory organs.',
      fa: 'تبادل گازی و دفع مستقیماً با انتشار از سطح بدن انجام می‌شود.',
      ar: 'يتم تبادل الغازات والإخراج بالانتشار المباشر عبر طبقات الجسم الرقيقة.',
    },
    cellStructure: {
      tr: 'Knidositler içinde nematokist adı verilen basınçlı yakıcı kapsüller taşır.',
      en: 'Specialized cnidocyte cells housing pressurized stinging nematocysts.',
      fa: 'سلول‌های نیدوسیت حاوی کپسول‌های گزنده نماتوسیست.',
      ar: 'خلايا لاسعة تحوي كبسولات خيطية تحت ضغط عالٍ.',
    },
    genetics: {
      chromosomeCount: '2n = 44',
      genomeSize: '~710 Mbp',
      notes: {
        tr: 'Hox benzeri genler metagenez yaşam döngüsündeki polipli ve medüzlü vücut planlarını düzenler.',
        en: 'Developmental transcription factors coordinate radical metamorphosis from sessile polyp to pelagic medusa.',
        fa: 'فاکتورهای رونویسی دگرگونی از پولیپ چسبیده به مدوز شناور را کنترل می‌کنند.',
        ar: 'تنظم عوامل النسخ التحول من البوليب الثابت إلى الميدوزا السابحة.',
      },
    },
    reproduction: {
      tr: 'Metagenez (döl almaşı): eşeyli medüz evresi planula larvası oluşturur; larva zemine tutunarak polip olur ve strobilasyonla eşeysiz efira/medüz üretir.',
      en: 'Alternation of generations: sexual medusa → planula larva → benthic scyphistoma polyp → asexual strobilation into ephyrae.',
      fa: 'تناوب نسل: مدوز جنسی ← لارو پلانولا ← پولیپ ← استروبیلاسیون غیرجنسی به افیرا.',
      ar: 'تعاقب الأجيال: ميدوزا جنسية ← يرقة بلانيولا ← بوليب قاعي ← تبرعم لاجنسي.',
    },
    metabolism: {
      tr: 'Zooplankton, kopepod ve küçük balık larvalarıyla beslenen heterotrof.',
      en: 'Planktivorous predator trapping zooplankton in mucus along the bell.',
      fa: 'تغذیه از زئوپلانکتون‌ها و لاروهای کوچک دریایی با مخاط سطح چتر.',
      ar: 'مفترس للعوالق الحيوانية يصطادها بالمخاط على سطح المظلة.',
    },
    lifeCycle: {
      tr: 'Planula → Polip (scyphistoma) → Strobila → Efira → Medüz.',
      en: 'Planula → Polyp → Strobila → Ephyra → Adult Medusa.',
      fa: 'پلانولا ← پولیپ ← استروبیلا ← افیرا ← مدوز بالغ.',
      ar: 'بلانيولا ← بوليب ← ستروبيلا ← إفيرا ← ميدوزا.',
    },
    ecologicalRole: {
      tr: 'Kıyısal pelajik besin ağında hem plankton avcısı hem de deniz kaplumbağaları ve güneş balıkları için avdır.',
      en: 'Key pelagic consumer and prey for sea turtles and ocean sunfish.',
      fa: 'مصرف‌کننده پلانکتونی و طعمه لاک‌پشت‌های دریایی و ماهی‌خورشید.',
      ar: 'مستهلك بحري للعوالق وفريسة للسلاحف البحرية.',
    },
    behaviorAndAdaptations: {
      tr: 'Ropalia adı verilen duyu organları yerçekimini (statokist) ve ışığı (osellus) algılayarak çan kasılmalarını koordine eder.',
      en: 'Marginal rhopalia combine gravity-sensing statocysts and light-sensing ocelli to pace bell contractions.',
      fa: 'اندام‌های حسی روپالیا تعادل گرانشی و نور را برای هماهنگی انقباض چتر حس می‌کنند.',
      ar: 'أعضاء حسية هامشية تدمج استشعار الجاذبية والضوء لتنسيق انقباضات المظلة.',
    },
    keyFacts: [
      { label: { tr: 'Su Oranı', en: 'Water Content', fa: 'محتوای آب', ar: 'نسبة الماء' }, value: '~95%' },
      { label: { tr: 'Sinir Sistemi', en: 'Nervous System', fa: 'دستگاه عصبی', ar: 'الجهاز العصبي' }, value: 'Diffuse Nerve Net' },
      { label: { tr: 'Yaşam Döngüsü', en: 'Life Cycle', fa: 'چرخه زندگی', ar: 'دورة الحياة' }, value: 'Polyp + Medusa' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'asterias-rubens',
    category: 'animal',
    scientificName: 'Asterias rubens',
    commonName: { tr: 'Adi Denizyıldızı', en: 'Common Starfish', fa: 'ستاره دریایی معمولی', ar: 'نجم البحر الشائع' },
    synonyms: ['Common Sea Star'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Animalia',
      phylum: 'Echinodermata',
      class: 'Asteroidea',
      order: 'Forcipulatida',
      family: 'Asteriidae',
      genus: 'Asterias',
      species: 'Asterias rubens',
    },
    accentColor: '#EA580C',
    habitat: 'aquatic',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Su-damar sistemiyle çalışan yüzlerce tüp ayağa sahip, midyeleri açıp midesini dışarı çıkararak sindiren ikincil ağızlı (deuterostome) deniz omurgasızı.',
      en: 'Marine deuterostome powered by a hydraulic water vascular system and capable of everting its cardiac stomach to digest bivalves externally.',
      fa: 'بی‌مهره دریایی دهان‌دومی با سیستم گردش آب هیدرولیکی و توانایی برگرداندن معده به بیرون برای هضم دوکفه‌ای‌ها.',
      ar: 'لافقاري بحري ثانوي الفم يتحرك بالجهاز الوعائي المائي ويخرج معدته لهضم المحاريات.',
    },
    evolutionaryHistory: {
      tr: 'İkili simetrili (bilateral) larvadan yetişkinlikte beşli ışınsal simetriye geçen evrimsel açıdan kordalılarla aynı deuterostome dalındadır.',
      en: 'Deuterostome invertebrate closely allied with chordates at the phylum level; larvae are bilaterally symmetrical before pentaradial metamorphosis.',
      fa: 'دهان‌دومی نزدیک به طنابداران؛ لارو تقارن دوجانبه دارد و در بلوغ تقارن پنج‌شعاعی می‌یابد.',
      ar: 'ثانوي الفم يرتبط تطورياً بالحبليات؛ يرقته متناظرة جانبياً ثم تتحول لتناظر خماسي.',
    },
    origin: {
      tr: 'Kuzeydoğu Atlantik ve Kuzey Denizi’nin kayalık ve kumlu kıyıları.',
      en: 'Rocky and sandy shores of the Northeast Atlantic and North Sea.',
      fa: 'سواحل صخره‌ای و شنی شمال شرق اطلس و دریای شمال.',
      ar: 'السواحل الصخرية والرملية لشمال شرق الأطلسي وبحر الشمال.',
    },
    anatomy: {
      tr: 'Merkezi diskten çıkan 5 kol, kalker ossiküllerden oluşan iç iskelet ve üst yüzeyde madreporit elek plağı.',
      en: 'Central disc with 5 arms, calcareous endoskeletal ossicles, and dorsal madreporite plate.',
      fa: 'صفحه مرکزی با ۵ بازو، اسکلت درونی آهکی و صفحه مادروپوریت در پشت.',
      ar: 'قرص مركزي بخمس أذرع وهيكل داخلي كلسي وصفيحة مصفاة ظهرية.',
    },
    physiology: {
      tr: 'Madreporitten giren deniz suyu halka ve ışınsal kanallarla tüp ayaklara basınç ileterek hareket ve tutunma sağlar.',
      en: 'Seawater enters via the madreporite into ring and radial canals to hydrostatically extend tube feet.',
      fa: 'آب دریا از مادروپوریت وارد کانال‌های حلقوی و شعاعی شده و پاهای لوله‌ای را منبسط می‌کند.',
      ar: 'يدخل ماء البحر عبر المصفاة إلى القنوات الحلقية والشعاعية لتحريك الأقدام الأنبوبية هيدروليكياً.',
    },
    cellStructure: {
      tr: 'Dermal brankiyalar (deri solungaçları) ve kol içindeki sindirim bezleri (pyloric caeca).',
      en: 'Gas exchange through dermal branchiae (papulae) and regenerative coelomocytes.',
      fa: 'تبادل گاز از طریق آبشش‌های پوستی (پاپولا) و سلول‌های سلومی بازساز.',
      ar: 'تبادل الغازات عبر الخياشيم الجلدية وخلايا الجوف المجددة.',
    },
    genetics: {
      chromosomeCount: '2n = 44',
      genomeSize: '~418 Mbp',
      notes: {
        tr: 'Hox genleri beş kollu vücut ekseninin baş-benzeri genetik ekspresyonla nasıl kurulduğunu gösteren güncel çalışmalara konu olmuştur.',
        en: 'Modern genomic studies revealed head-like anterior gene expression along each of the five rays.',
        fa: 'پژوهش‌های ژنومی نشان داده بیان ژن‌های قدامی سر در هر پنج بازو تکرار می‌شود.',
        ar: 'كشفت الدراسات الجينومية أن التعبير الجيني للرأس يتكرر في الأذرع الخمس.',
      },
    },
    reproduction: {
      tr: 'Suya gamet bırakarak eşeyli üreme (dış döllenme) ve kol kopması sonrası eşeysiz yenilenme.',
      en: 'Broadcast spawning with external fertilization plus extraordinary regeneration from a severed arm + central disc fragment.',
      fa: 'تخم‌ریزی و لقاح بیرونی در آب همراه با بازسازی شگفت‌انگیز از بازوهای جداشده.',
      ar: 'إخصاب خارجي في الماء مع قدرة تجدد فائقة للأذرع المقطوعة.',
    },
    metabolism: {
      tr: 'Etçil bentik avcı; özellikle midye (Mytilus edulis) popülasyonlarını avlar.',
      en: 'Benthic carnivore preying primarily on blue mussels (Mytilus edulis).',
      fa: 'گوشتخوار کف‌زی با تغذیه اصلی از صدف‌های دوکفه‌ای.',
      ar: 'مفترس قاعي يتغذى أساساً على بلح البحر.',
    },
    lifeCycle: {
      tr: 'Bipinnaria larvası → Brachiolaria larvası → beşli simetrili genç denizyıldızı.',
      en: 'Bipinnaria larva → Brachiolaria larva → pentaradial juvenile.',
      fa: 'لارو بیپیناریا ← لارو براکیولاریا ← ستاره دریایی جوان.',
      ar: 'يرقة ثنائية التناظر ← تحول ← نجم بحر يافع.',
    },
    ecologicalRole: {
      tr: 'Midyelerin baskınlaşmasını önleyerek gelgit zonundaki biyoçeşitliliği koruyan kilit taşı tür.',
      en: 'Keystone predator preventing mussel monocultures in intertidal ecosystems.',
      fa: 'گونه کلیدی که از غالب شدن تک‌گونه‌ای صدف‌ها جلوگیری می‌کند.',
      ar: 'نوع مفتاحي يمنع هيمنة بلح البحر ويحافظ على تنوع منطقة المد والجزر.',
    },
    behaviorAndAdaptations: {
      tr: 'Her kolun ucunda ışığı algılayan basit bir göz noktası (osellus) bulunur.',
      en: 'Each arm tip carries a photoreceptor eyespot (ocellus) guiding navigation toward reef structures.',
      fa: 'در نوک هر بازو یک لکه چشمی نوری (اوسلوس) برای جهت‌یابی وجود دارد.',
      ar: 'تحمل قمة كل ذراع بقعة عينية بسيطة لاستشعار الضوء.',
    },
    keyFacts: [
      { label: { tr: 'Hareket Sistemi', en: 'Locomotion', fa: 'سامانه حرکتی', ar: 'جهاز الحركة' }, value: 'Water Vascular System' },
      { label: { tr: 'Simetri', en: 'Symmetry', fa: 'تقارن', ar: 'التناظر' }, value: 'Pentaradial (Adult)' },
      { label: { tr: 'Genom', en: 'Genome', fa: 'ژنوم', ar: 'الجينوم' }, value: '~418 Mbp' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'arabidopsis-thaliana',
    category: 'plant',
    scientificName: 'Arabidopsis thaliana',
    commonName: { tr: 'Fare Kulağı Teresi', en: 'Thale Cress', fa: 'رشادی گوش‌موشی', ar: 'رشاد أذن الفأر' },
    synonyms: ['Arabidopsis', 'Model Bitki'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Plantae',
      phylum: 'Streptophyta',
      class: 'Magnoliopsida',
      order: 'Brassicales',
      family: 'Brassicaceae',
      genus: 'Arabidopsis',
      species: 'Arabidopsis thaliana',
    },
    accentColor: '#16A34A',
    habitat: 'terrestrial',
    nutrition: 'autotroph',
    summary: {
      tr: 'Küçük genomu ve hızlı 6 haftalık yaşam döngüsü sayesinde bitki biyolojisi, çiçek gelişimi ve fotosentez araştırmalarının evrensel model bitkisi.',
      en: 'Small flowering brassica with a compact 135 Mbp genome and 6-week generation time, serving as the universal model organism for plant biology.',
      fa: 'گیاه گلدار کوچک با ژنوم فشرده ۱۳۵ مگابازی و چرخه زندگی ۶ هفته‌ای؛ ارگانیسم مدل جهانی زیست‌شناسی گیاهی.',
      ar: 'نبات مزهر صغير بجينوم مضغوط ودورة حياة 6 أسابيع؛ الكائن النموذجي العالمي لبيولوجيا النبات.',
    },
    evolutionaryHistory: {
      tr: 'Turpgiller (Brassicaceae) familyası içinde ~5–10 milyon yıl önce genom küçülmesi geçirmiştir.',
      en: 'Brassicaceae lineage that underwent chromosomal fusions and genome compaction over the last ~10 Ma.',
      fa: 'در خانواده شب‌بویان طی ۱۰ میلیون سال اخیر با کاهش اندازه ژنوم تکامل یافته است.',
      ar: 'تطور ضمن الفصيلة الصليبية مع انكماش حجم الجينوم.',
    },
    origin: {
      tr: 'Avrasya ve Kuzey Afrika yerlisi.',
      en: 'Native to Europe, Asia, and northwestern Africa.',
      fa: 'بومی اوراسیا و شمال آفریقا.',
      ar: 'موطنه الأصلي أوراسيا وشمال أفريقيا.',
    },
    anatomy: {
      tr: 'Taban rozeti yaprakları, ince çiçek sapı, 4 taç yapraklı küçük beyaz çiçekler ve silikva meyvesi.',
      en: 'Basal rosette leaves, slender inflorescence stem, 4-petaled white flowers, and elongated silique seed pods.',
      fa: 'برگ‌های روزت قاعده‌ای، ساقه گل‌دهنده باریک، گل‌های سفید چهارگلبرگی و غلاف بذر سیلیکوا.',
      ar: 'أوراق وردية قاعدية وساق مزهرة رفيعة وأزهار بيضاء رباعية البتلات.',
    },
    physiology: {
      tr: 'C3 fotosentez yolağı; ksilem ile su-mineral, floem ile sukroz taşır ve stoma açıklıklarını ABA hormonuyla düzenler.',
      en: 'C3 photosynthesis; vascular xylem/phloem transport and abscisic acid (ABA) regulated stomatal closure.',
      fa: 'فتوسنتز C3؛ انتقال آب در آوند چوبی، قند در آوند آبکش و تنظیم روزنه‌ها با هورمون ABA.',
      ar: 'بناء ضوئي C3 ونقل عبر الخشب واللحاء وتنظيم الثغور بهرمون ABA.',
    },
    cellStructure: {
      tr: 'Selüloz-pektin hücre duvarı, büyük merkezi koful, kloroplastlar ve plazmodesma bağlantıları içeren ökaryotik bitki hücresi.',
      en: 'Eukaryotic plant cell with cellulose wall, large central vacuole, chloroplasts, and plasmodesmata.',
      fa: 'سلول گیاهی یوکاریوتی با دیواره سلولزی، واکوئل مرکزی بزرگ، کلروپلاست و پلاسمودسماتا.',
      ar: 'خلية نباتية حقيقية النواة بجدار سليلوزي وفجوة مركزية وبلاستيدات خضراء.',
    },
    genetics: {
      chromosomeCount: '2n = 10 (5 çift kromozom)',
      genomeSize: '~135 Mbp (~27.600 protein kodlayan gen)',
      notes: {
        tr: '2000 yılında tam genom dizilimi tamamlanan ilk bitkidir (Arabidopsis Genome Initiative).',
        en: 'First plant genome completely sequenced (2000), underpinning the ABC model of flower development.',
        fa: 'نخستین گیاه با ژنوم کاملاً توالی‌یابی‌شده در سال ۲۰۰۰.',
        ar: 'أول نبات يُسلسل جينومه بالكامل عام 2000.',
      },
    },
    reproduction: {
      tr: 'Çift eşeyli çiçeklerde ağırlıklı olarak kendi kendine tozlaşma (autogamy) ile tohum üretir.',
      en: 'Predominantly self-pollinating hermaphroditic flowers producing thousands of seeds per plant.',
      fa: 'گل‌های دوجنسی عمدتاً خودگرده‌افشان با تولید هزاران بذر در هر گیاه.',
      ar: 'أزهار خنثى ذاتية التلقيح غالباً وتنتج آلاف البذور.',
    },
    metabolism: {
      tr: 'Ototrof; Calvin döngüsü ve RuBisCO enzimiyle CO₂ fikse ederek glikoz ve nişasta sentezler.',
      en: 'Photoautotroph fixing CO₂ via RuBisCO and the Calvin-Benson cycle.',
      fa: 'خودپرورد نوری با تثبیت CO₂ از طریق روبیسکو و چرخه کالوین.',
      ar: 'ذاتي التغذية الضوئية يثبت CO₂ عبر إنزيم روبيسكو ودورة كالفن.',
    },
    lifeCycle: {
      tr: 'Tek yıllık (annual): Çimlenme → rozet evresi → sapa kalkma → çiçeklenme → tohum olgunlaşması (~6–8 hafta).',
      en: 'Rapid annual cycle from germination to mature seeds in 6–8 weeks.',
      fa: 'گیاه یک‌ساله سریع از جوانه‌زنی تا بذر بالغ در ۶ تا ۸ هفته.',
      ar: 'نبات حولي سريع يكمل دورة حياته في 6–8 أسابيع.',
    },
    ecologicalRole: {
      tr: 'Öncü yıllık ot olarak bozulmuş toprakları kolonize eder.',
      en: 'Ruderal pioneer colonizing open sandy or disturbed soils.',
      fa: 'گیاه پیشگام در استقرار روی خاک‌های شنی و دست‌خورده.',
      ar: 'نبات رائد يستوطن التربة الرملية والمفتوحة.',
    },
    behaviorAndAdaptations: {
      tr: 'Fitokrom ve kriptokrom fotoreseptörleriyle gün uzunluğunu (fotoperiyodizm) ve vernalizasyonu (soğuklama ihtiyacını) ölçer.',
      en: 'Integrates photoperiod (via phytochromes/cryptochromes) and vernalization (FLC epigenetic silencing) to time flowering.',
      fa: 'سنجش طول روز با فیتوکروم‌ها و تنظیم اپی‌ژنتیکی زمان گلدهی پس از سرما.',
      ar: 'يستشعر طول النهار والبرودة لتحديد توقيت الإزهار عبر الفيتوكرومات والتنظيم فوق الجيني.',
    },
    keyFacts: [
      { label: { tr: 'Kromozom', en: 'Chromosomes', fa: 'کروموزوم', ar: 'الكروموسومات' }, value: '2n = 10' },
      { label: { tr: 'Genom Boyutu', en: 'Genome Size', fa: 'اندازه ژنوم', ar: 'حجم الجينوم' }, value: '135 Mbp' },
      { label: { tr: 'Yaşam Döngüsü', en: 'Generation Time', fa: 'دوره نسل', ar: 'زمن الجيل' }, value: '~6 Weeks' },
    ],
    animationType: 'photosynthesis',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'saccharomyces-cerevisiae',
    category: 'fungus',
    scientificName: 'Saccharomyces cerevisiae',
    commonName: { tr: 'Ekmek Mayası', en: 'Baker’s Yeast', fa: 'مخمر نانوایی', ar: 'خميرة الخبز' },
    synonyms: ['Brewer’s Yeast', 'Bira Mayası', 'Model Ökaryot'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'Fungi',
      phylum: 'Ascomycota',
      class: 'Saccharomycetes',
      order: 'Saccharomycetales',
      family: 'Saccharomycetaceae',
      genus: 'Saccharomyces',
      species: 'Saccharomyces cerevisiae',
    },
    accentColor: '#D97706',
    habitat: 'cosmopolitan',
    nutrition: 'saprotroph',
    summary: {
      tr: 'Hem haploid hem diploid evrede kararlı yaşayabilen, tomurcuklanarak bölünen ve ökaryotik hücre döngüsü ile mitoz/mayoz mekanizmalarının çözüldüğü model mantar.',
      en: 'Unicellular budding yeast capable of stable haploid and diploid life cycles, foundational to deciphering the eukaryotic cell cycle and autophagy.',
      fa: 'قارچ تک‌سلولی جوانه‌زننده با چرخه پایدار هاپلوئید و دیپلوئید؛ کلیدی در کشف چرخه سلولی یوکاریوتی.',
      ar: 'فطر وحيد الخلية يتكاثر بالتبرعم ومحوري في كشف أسرار دورة الخلية حقيقية النواة.',
    },
    evolutionaryHistory: {
      tr: 'Yaklaşık 100 milyon yıl önce gerçekleşen antik bir genom duplikasyonundan sonra fermantasyon verimliliği artmıştır (Crabtree etkisi).',
      en: 'Underwent an ancient whole-genome duplication (~100 Ma) enhancing aerobic fermentation capacity.',
      fa: 'حدود ۱۰۰ میلیون سال پیش دچار دو برابر شدن ژنوم شد که توانایی تخمیر را افزایش داد.',
      ar: 'شهد تضاعفاً جينومياً قديماً عزز قدرته على التخمر.',
    },
    origin: {
      tr: 'Olgun meyve yüzeyleri ve ağaç özsularında doğal olarak evrimleşmiş, binlerce yıldır ekmek ve fermantasyonda evcilleştirilmiştir.',
      en: 'Natural habitats include ripe fruit skins and oak bark; domesticated by humans for millennia.',
      fa: 'زیستگاه طبیعی روی پوست میوه‌های رسیده و پوست بلوط؛ هزاران سال است در نانوایی و تخمیر استفاده می‌شود.',
      ar: 'ينمو طبيعياً على قشور الفاكهة الناضجة وتم استئناسه منذ آلاف السنين في الخبز والتخمير.',
    },
    anatomy: {
      tr: '5–10 µm çapında küresel-oval tek hücre; tomurcuklanma sırasında ana hücrede kitin yapılı tomurcuk izi (bud scar) kalır.',
      en: 'Ovoid single cell (5–10 µm) leaving a chitinous bud scar on the mother cell after each division.',
      fa: 'سلول تک‌تخم‌مرغی ۵ تا ۱۰ میکرومتری که پس از هر جوانه‌زدن اثر کیتینی بر جا می‌گذارد.',
      ar: 'خلية بيضوية (5–10 ميكرومتر) تترك ندبة كيتينية بعد كل تبرعم.',
    },
    physiology: {
      tr: 'Oksijenli ortamda solunum yapabildiği gibi yüksek şeker varlığında oksijen olsa bile alkolik fermantasyona (etanol + CO₂) geçer.',
      en: 'Facultative anaerobe performing oxidative phosphorylation or alcoholic fermentation (producing ethanol and CO₂).',
      fa: 'بی‌هوازی اختیاری که هم تنفس هوازی و هم تخمیر الکلی (اتانول و CO₂) انجام می‌دهد.',
      ar: 'لاهوائية اختيارية تقوم بالتنفس الهوائي أو التخمر الكحولي (إيثانول + CO₂).',
    },
    cellStructure: {
      tr: 'Glukan-mannoprotein ve kitinden oluşan hücre duvarı, zarlı çekirdek, mitokondriler, koful ve 80S ribozomlar içerir.',
      en: 'Eukaryotic fungal cell bounded by a beta-glucan/mannan/chitin wall, containing nucleus, mitochondria, and 80S ribosomes.',
      fa: 'سلول قارچی یوکاریوتی با دیواره بتاگلوکان-کیتین، هسته، میتوکندری و ریبوزوم‌های 80S.',
      ar: 'خلية فطرية حقيقية النواة بجدار من البيتا جلوكان والكيتين وريبوسومات 80S.',
    },
    genetics: {
      chromosomeCount: 'n = 16 (haploid) / 2n = 32 (diploid)',
      genomeSize: '~12.1 Mbp (~6.000 gen)',
      notes: {
        tr: '1996’da tam genomu dizilenen ilk ökaryotik organizmadır.',
        en: 'First eukaryotic organism to have its entire genome sequenced (1996).',
        fa: 'نخستین یوکاریوتی که تمام ژنوم آن در سال ۱۹۹۶ توالی‌یابی شد.',
        ar: 'أول كائن حقيقي النواة يُسلسل جينومه بالكامل عام 1996.',
      },
    },
    reproduction: {
      tr: 'Uygun koşullarda mitozla tomurcuklanma; besin kıtlığında diploid hücre mayozla 4 haploid askospor oluşturur.',
      en: 'Mitotic budding in rich media; starvation triggers meiosis in diploids to yield 4 haploid ascospores inside an ascus.',
      fa: 'جوانه‌زدن میتوزی در محیط غنی؛ در کمبود غذا میوز انجام داده و ۴ آسکوسپور هاپلوئید می‌سازد.',
      ar: 'تبرعم ميتوزي في الظروف الغنية؛ وفي نقص الغذاء تنتج 4 أبواغ زقية بالانقسام الاختزالي.',
    },
    metabolism: {
      tr: 'Kemoorganoheterotrof; glikoz, fruktoz, maltoz ve sukrozu fermente eder.',
      en: 'Chemoorganoheterotroph fermenting hexoses and disaccharides.',
      fa: 'شیمیو‌ارگانوهتروتروف تخمیرکننده قندهای ساده و دوقندی‌ها.',
      ar: 'كيميائية التغذية العضوية تخمر السكريات الأحادية والثنائية.',
    },
    lifeCycle: {
      tr: 'Haploid (MATa ve MATα) eşleşme tipleri birleşerek diploid zigot oluşturabilir.',
      en: 'Alternates between MATa/MATα haploid vegetative cells and stable diploid cells.',
      fa: 'تناوب میان سلول‌های هاپلوئید MATa/MATα و سلول‌های دیپلوئید پایدار.',
      ar: 'تتعاقب بين خلايا أحادية الصيغة (MATa/MATα) وخلايا ثنائية الصيغة مستقرة.',
    },
    ecologicalRole: {
      tr: 'Doğada şekerce zengin bitkisel dokuların ayrışmasına katılır; endüstride biyoteknolojik üretim aracıdır.',
      en: 'Decomposes simple sugars in fruit ecosystems and serves as a workhorse for recombinant protein production.',
      fa: 'تجزیه قندهای میوه‌ها در طبیعت و بستر اصلی تولید پروتئین‌های نوترکیب در زیست‌فناوری.',
      ar: 'تفكك السكريات البسيطة وتُستخدم كمنصة لإنتاج البروتينات المؤتلفة.',
    },
    behaviorAndAdaptations: {
      tr: 'Stres altında şaperon proteinler (Hsp) ve trehaloz biriktirerek ısı ve ozmotik şoka direnir.',
      en: 'Accumulates trehalose and heat-shock chaperones to survive desiccation and thermal stress.',
      fa: 'ذخیره ترهالوز و پروتئین‌های شوک حرارتی برای بقا در برابر خشکی و گرما.',
      ar: 'تراكم سكر التريهالوز وبروتينات الصدمة الحرارية لمقاومة الجفاف والحرارة.',
    },
    keyFacts: [
      { label: { tr: 'Kromozom', en: 'Chromosomes', fa: 'کروموزوم', ar: 'الكروموسومات' }, value: 'n = 16 / 2n = 32' },
      { label: { tr: 'Genom', en: 'Genome Size', fa: 'اندازه ژنوم', ar: 'حجم الجينوم' }, value: '12.1 Mbp' },
      { label: { tr: 'Önem', en: 'Milestone', fa: 'نقطه عطف', ar: 'إنجاز علمي' }, value: '1st Sequenced Eukaryote (1996)' },
    ],
    animationType: 'mitosis',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'paramecium-caudatum',
    category: 'protist',
    scientificName: 'Paramecium caudatum',
    commonName: { tr: 'Terliksi Hayvan (Paramesyum)', en: 'Paramecium caudatum', fa: 'پارامسیوم کاداتوم', ar: 'البراميسيوم المذنب' },
    synonyms: ['Slipper Animalcule', 'Paramesyum'],
    taxonomy: {
      domain: 'Eukarya',
      kingdom: 'SAR (Alveolata)',
      phylum: 'Ciliophora',
      class: 'Oligohymenophorea',
      order: 'Peniculida',
      family: 'Parameciidae',
      genus: 'Paramecium',
      species: 'Paramecium caudatum',
    },
    accentColor: '#0EA5E9',
    habitat: 'aquatic',
    nutrition: 'heterotroph',
    summary: {
      tr: 'Binlerce silin ritmik hareketiyle yüzen, metabolik işlevler için makronükleus ve üreme için mikronükleus taşıyan tek hücreli ökaryot.',
      en: 'Freshwater ciliate protist featuring dual nuclei (polyploid macronucleus + diploid micronucleus) and star-shaped contractile vacuoles for osmoregulation.',
      fa: 'آغازی مژک‌دار آب شیرین دارای دو هسته (ماکرونوکلئوس و میکرونوکلئوس) و واکوئل‌های انقباضی ستاره‌ای.',
      ar: 'طلائعي هدبي في المياه العذبة يمتلك نواتين وفجوات منقبضة نجمية لتنظيم الماء.',
    },
    evolutionaryHistory: {
      tr: 'Alveolata süper grubuna aittir; pelikül altındaki alveol kesecikleri ve karmaşık çekirdek dimorfizmi ile özelleşmiştir.',
      en: 'Member of Alveolata exhibiting nuclear dimorphism and sub-pellicular alveoli.',
      fa: 'متعلق به ابرگروه Alveolata با دوریختی هسته‌ای.',
      ar: 'ينتمي لمجموعة الأسناخ ويتميز بثنائية النواة.',
    },
    origin: {
      tr: 'Dünya genelindeki tatlı su göletleri, akarsular ve organikçe zengin durgun sular.',
      en: 'Freshwater ponds, slow streams, and stagnant pools worldwide.',
      fa: 'برکه‌ها و آب‌های شیرین سراسر جهان.',
      ar: 'برك المياه العذبة والجداول البطيئة عالمياً.',
    },
    anatomy: {
      tr: '170–290 µm boyunda terlik biçimli esnek pelikül; ağız oluğu (oral groove), iki yıldızsı kontraktil koful ve savunma trikosistleri.',
      en: 'Slipper-shaped flexible pellicle (170–290 µm) covered in synchronized cilia, oral groove, and defensive trichocysts.',
      fa: 'سلول دمپایی‌شکل ۱۷۰ تا ۲۹۰ میکرومتری پوشیده از مژک، شیار دهانی و تریکوسیست‌های دفاعی.',
      ar: 'خلية تشبه النعل (170–290 ميكرومتر) مغطاة بالأهداب ومزودة بأخدود فمي.',
    },
    physiology: {
      tr: 'Tatlı sudan hücreye giren fazla suyu yıldız şeklindeki kontraktil kofullar ritmik olarak pompalayıp dışarı atar; aksi halde hücre patlar.',
      en: 'Twin contractile vacuoles actively expel excess osmotic water influx; cilia beat via metachronal waves.',
      fa: 'دو واکوئل انقباضی آب اضافی ناشی از اسمز را پیوسته به بیرون پمپ می‌کنند.',
      ar: 'تطرد الفجوات المنقبضة الماء الزائد الناتج عن الأسموزية بانتظام.',
    },
    cellStructure: {
      tr: 'Nükleer dimorfizm: Bir büyük makronükleus (günlük gen ekspresyonu) ve bir küçük mikronükleus (genetik aktarım).',
      en: 'Nuclear dimorphism: somatic macronucleus governing metabolism and germline micronucleus governing sexual recombination.',
      fa: 'دوریختی هسته‌ای: هسته بزرگ برای سوخت‌وساز روزانه و هسته کوچک برای بازترکیب جنسی.',
      ar: 'ثنائية النواة: نواة كبيرة للعمليات اليومية ونواة صغيرة للتكاثر الجنسي.',
    },
    genetics: {
      chromosomeCount: 'Mikronükleus diploid (~2n=150-300); makronükleus yüksek poliploid',
      genomeSize: '~30 Mbp (mikronükleer karmaşıklık farklıdır)',
      notes: {
        tr: 'Alternatif genetik kod kullanır: UAA ve UAG durdurma kodonları yerine glutamin kodlar.',
        en: 'Uses a non-standard genetic code where UAA and UAG encode glutamine rather than stop codons.',
        fa: 'از رمز ژنتیکی غیرمتعارف استفاده می‌کند: کدون‌های UAA و UAG به‌جای توقف، گلوتامین را کد می‌کنند.',
        ar: 'يستخدم شفرة وراثية غير قياسية حيث يشفر UAA وUAG للغلوتامين بدلاً من التوقف.',
      },
    },
    reproduction: {
      tr: 'Enine ikiye bölünme (eşeysiz) ve genetik çeşitlilik için iki bireyin ağız oluğundan birleştiği konjugasyon.',
      en: 'Asexual transverse binary fission and sexual conjugation exchanging haploid micronuclei.',
      fa: 'تقسیم دوتایی عرضی (غیرجنسی) و هم‌یوغی برای تبادل هسته‌های کوچک هاپلوئید.',
      ar: 'انشطار ثنائي مستعرض لاجنسي واقتران لتبادل الأنوية الصغيرة.',
    },
    metabolism: {
      tr: 'Fagositozla bakteri ve tek hücreli algleri besin kofuluna alır ve lizozomlarla sindirir.',
      en: 'Heterotrophic bacterivore forming food vacuoles at the cytopharynx and digesting via lysosomal fusion.',
      fa: 'باکتری‌خوار دگرپرورد با تشکیل واکوئل غذایی و هضم لیزوزومی.',
      ar: 'يتغذى على البكتيريا عبر البلعمة وتكوين فجوات غذائية.',
    },
    lifeCycle: {
      tr: 'Vejetatif bölünme döngüleri arasında periyodik konjugasyon veya otogami ile genetik yenilenme geçirir.',
      en: 'Serial binary fission interspersed with conjugation to reset clonal aging.',
      fa: 'تقسیمات پیاپی همراه با دوره‌های هم‌یوغی برای بازسازی ژنتیکی.',
      ar: 'انشطارات متتالية تتخللها دورات اقتران لتجديد الحيوية الوراثية.',
    },
    ecologicalRole: {
      tr: 'Tatlı su mikrobiyal besin ağında bakteri popülasyonlarını kontrol eder.',
      en: 'Controls bacterial biomass in freshwater microbial loops.',
      fa: 'کنترل جمعیت باکتری‌ها در شبکه غذایی میکروبی آب شیرین.',
      ar: 'ينظم أعداد البكتيريا في الشبكة الغذائية الميكروبية للمياه العذبة.',
    },
    behaviorAndAdaptations: {
      tr: 'Bir engele çarptığında kalsiyum iyonu akışıyla sil vurum yönünü tersine çevirerek "kaçınma reaksiyonu" gösterir.',
      en: 'Depolarization-triggered Ca²⁺ influx reverses ciliary beat direction (avoidance reaction) upon obstacle contact.',
      fa: 'در برخورد با مانع با ورود یون کلسیم جهت ضربان مژک‌ها را برعکس کرده و مسیر را تغییر می‌دهد.',
      ar: 'عند الاصطدام بعائق يغير اتجاه حركة الأهداب عبر تدفق أيونات الكالسيوم.',
    },
    keyFacts: [
      { label: { tr: 'Çekirdek Yapısı', en: 'Nuclei', fa: 'هسته‌ها', ar: 'الأنوية' }, value: 'Macro + Micronucleus' },
      { label: { tr: 'Osmoregülasyon', en: 'Osmoregulation', fa: 'تنظیم اسمزی', ar: 'التنظيم الأسموزي' }, value: '2 Contractile Vacuoles' },
      { label: { tr: 'Genetik Kod', en: 'Genetic Code', fa: 'رمز ژنتیکی', ar: 'الشفرة الوراثية' }, value: 'UAA/UAG → Gln' },
    ],
    animationType: 'mitosis',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
];

const FLAGSHIP_REGIONS: Record<string, { regions: string[]; size: string; iucn?: OrganismEntry['conservationStatus']; rank: number }> = {
  'homo-sapiens': { regions: ['Global'], size: '1.5–1.9 m', iucn: 'LC', rank: 1 },
  'escherichia-coli': { regions: ['Global'], size: '1–2 µm', iucn: 'LC', rank: 2 },
  'halobacterium-salinarum': { regions: ['Palearctic', 'Nearctic', 'Global'], size: '2–5 µm', iucn: 'LC', rank: 15 },
  'anabaena-cylindrica': { regions: ['Global'], size: '5–10 µm cells', iucn: 'LC', rank: 18 },
  'pan-troglodytes': { regions: ['Afrotropical'], size: '1.2–1.6 m', iucn: 'EN', rank: 4 },
  'aquila-chrysaetos': { regions: ['Palearctic', 'Nearctic'], size: '75–90 cm', iucn: 'LC', rank: 8 },
  'salmo-salar': { regions: ['Marine-Global', 'Palearctic', 'Nearctic'], size: '70–120 cm', iucn: 'LC', rank: 12 },
  'apis-mellifera': { regions: ['Global'], size: '12–15 mm', iucn: 'NE', rank: 5 },
  'crocodylus-niloticus': { regions: ['Afrotropical'], size: '3.5–5.0 m', iucn: 'LC', rank: 9 },
  'ambystoma-mexicanum': { regions: ['Neotropics'], size: '20–30 cm', iucn: 'CR', rank: 7 },
  'octopus-vulgaris': { regions: ['Marine-Global', 'Palearctic'], size: '60–120 cm', iucn: 'LC', rank: 6 },
  'lumbricus-terrestris': { regions: ['Palearctic', 'Global'], size: '15–30 cm', iucn: 'LC', rank: 20 },
  'aurelia-aurita': { regions: ['Marine-Global'], size: '15–40 cm', iucn: 'LC', rank: 16 },
  'asterias-rubens': { regions: ['Marine-Global'], size: '15–30 cm', iucn: 'LC', rank: 19 },
  'arabidopsis-thaliana': { regions: ['Palearctic', 'Global'], size: '15–35 cm', iucn: 'LC', rank: 3 },
  'saccharomyces-cerevisiae': { regions: ['Global'], size: '5–10 µm', iucn: 'LC', rank: 10 },
  'paramecium-caudatum': { regions: ['Global'], size: '170–300 µm', iucn: 'LC', rank: 14 },
};

const normalizedBase: OrganismEntry[] = BASE_ORGANISMS.map((org, idx) => {
  const meta = FLAGSHIP_REGIONS[org.id];
  return {
    ...org,
    image: resolveOrganismImage({
      id: org.id,
      scientificName: org.scientificName,
      category: org.category,
      accentColor: org.accentColor,
    }),
    geographicRegions: org.geographicRegions ?? meta?.regions ?? ['Global'],
    sizeRange: org.sizeRange ?? meta?.size ?? 'Variable',
    conservationStatus: org.conservationStatus ?? meta?.iucn ?? 'LC',
    popularityRank: org.popularityRank ?? meta?.rank ?? idx + 1,
    addedOrder: org.addedOrder ?? idx + 1,
  };
});

const rawMerged: OrganismEntry[] = [
  ...normalizedBase,
  ...BACTERIA_SPECIES,
  ...ARCHAEA_SPECIES,
  ...MAMMALS_SPECIES,
  ...BIRDS_SPECIES,
  ...REPTILES_AND_AMPHIBIANS_SPECIES,
  ...FISH_SPECIES,
  ...INVERTS_SPECIES,
  ...PLANTS_SPECIES,
  ...FUNGI_SPECIES,
  ...PROTISTS_SPECIES,
];

const seenIds = new Set<string>();
const seenBinomials = new Set<string>();

export const ORGANISMS: OrganismEntry[] = rawMerged.filter((entry) => {
  const normId = entry.id.trim().toLowerCase();
  const normName = entry.scientificName.trim().toLowerCase();
  if (seenIds.has(normId) || seenBinomials.has(normName)) {
    return false;
  }
  seenIds.add(normId);
  seenBinomials.add(normName);
  return true;
});

function collectNodeOrganismIds(nodes: TaxonomyNode[], target = new Set<string>()): Set<string> {
  for (const node of nodes) {
    if (node.organismId) target.add(node.organismId);
    if (node.children) collectNodeOrganismIds(node.children, target);
  }
  return target;
}

function getOrCreateChildNode(
  parent: TaxonomyNode,
  id: string,
  rank: TaxonomyNode['rank'],
  scientificName: string,
  trLabel: string,
  enLabel: string,
  summaryTr: string,
  summaryEn: string,
): TaxonomyNode {
  if (!parent.children) parent.children = [];
  const existing = parent.children.find(
    (c) => c.id === id || c.scientificName.toLowerCase() === scientificName.toLowerCase(),
  );
  if (existing) return existing;
  const created: TaxonomyNode = {
    id,
    rank,
    scientificName,
    name: { tr: trLabel, en: enLabel },
    summary: { tr: summaryTr, en: summaryEn },
    children: [],
  };
  parent.children.push(created);
  return created;
}

function slugTaxon(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function populateTaxonomyTree(tree: TaxonomyNode[], organisms: OrganismEntry[]): void {
  const attachedIds = collectNodeOrganismIds(tree);
  const bacteriaRoot = tree.find((n) => n.id === 'domain-bacteria');
  const archaeaRoot = tree.find((n) => n.id === 'domain-archaea');
  const eukaryaRoot = tree.find((n) => n.id === 'domain-eukarya');
  const animaliaNode = eukaryaRoot?.children?.find((n) => n.id === 'kingdom-animalia');
  const chordataNode = animaliaNode?.children?.find((n) => n.id === 'phylum-chordata');
  const plantaeNode = eukaryaRoot?.children?.find((n) => n.id === 'kingdom-plantae');
  const fungiNode = eukaryaRoot?.children?.find((n) => n.id === 'kingdom-fungi');
  const protistaNode = eukaryaRoot?.children?.find((n) => n.id === 'kingdom-protista');

  for (const org of organisms) {
    if (attachedIds.has(org.id)) continue;
    let targetContainer: TaxonomyNode | undefined;

    if (org.category === 'bacteria' && bacteriaRoot) {
      const phylum = org.taxonomy.phylum || 'Pseudomonadota';
      targetContainer = getOrCreateChildNode(
        bacteriaRoot,
        `phylum-bac-${slugTaxon(phylum)}`,
        'phylum',
        phylum,
        phylum,
        phylum,
        `${phylum} bakteri şubesi üyeleri.`,
        `Members of bacterial phylum ${phylum}.`,
      );
    } else if (org.category === 'archaea' && archaeaRoot) {
      const phylum = org.taxonomy.phylum || 'Methanobacteriota';
      targetContainer = getOrCreateChildNode(
        archaeaRoot,
        `phylum-arc-${slugTaxon(phylum)}`,
        'phylum',
        phylum,
        phylum,
        phylum,
        `${phylum} arke şubesi üyeleri.`,
        `Members of archaeal phylum ${phylum}.`,
      );
    } else if (org.category === 'animal' && animaliaNode) {
      const phylum = org.taxonomy.phylum || 'Chordata';
      if (phylum === 'Chordata' && chordataNode) {
        const cls = org.taxonomy.class || 'Actinopterygii';
        const classNode = getOrCreateChildNode(
          chordataNode,
          `class-${slugTaxon(cls)}`,
          'class',
          cls,
          cls,
          cls,
          `${cls} omurgalı sınıfı türleri.`,
          `Chordate vertebrates belonging to class ${cls}.`,
        );
        const ord = org.taxonomy.order || cls;
        targetContainer = getOrCreateChildNode(
          classNode,
          `order-${slugTaxon(cls)}-${slugTaxon(ord)}`,
          'order',
          ord,
          ord,
          ord,
          `${ord} takımı türleri.`,
          `Species in order ${ord}.`,
        );
      } else {
        const phylumNode = getOrCreateChildNode(
          animaliaNode,
          `phylum-${slugTaxon(phylum)}`,
          'phylum',
          phylum,
          phylum,
          phylum,
          `${phylum} hayvanlar alemi şubesi.`,
          `Animalia phylum ${phylum}.`,
        );
        const cls = org.taxonomy.class || phylum;
        targetContainer = getOrCreateChildNode(
          phylumNode,
          `class-${slugTaxon(phylum)}-${slugTaxon(cls)}`,
          'class',
          cls,
          cls,
          cls,
          `${cls} sınıfı omurgasız türleri.`,
          `Invertebrate species of class ${cls}.`,
        );
      }
    } else if (org.category === 'plant' && plantaeNode) {
      const cls = org.taxonomy.class || 'Magnoliopsida';
      targetContainer = getOrCreateChildNode(
        plantaeNode,
        `class-plant-${slugTaxon(cls)}`,
        'class',
        cls,
        cls,
        cls,
        `${cls} bitki sınıfı türleri.`,
        `Plantae species in class ${cls}.`,
      );
    } else if (org.category === 'fungus' && fungiNode) {
      const phylum = org.taxonomy.phylum || 'Ascomycota';
      targetContainer = getOrCreateChildNode(
        fungiNode,
        `phylum-fungi-${slugTaxon(phylum)}`,
        'phylum',
        phylum,
        phylum,
        phylum,
        `${phylum} mantar şubesi türleri.`,
        `Fungal phylum ${phylum}.`,
      );
    } else if (org.category === 'protist' && protistaNode) {
      const group = org.taxonomy.kingdom || org.taxonomy.phylum || 'SAR';
      targetContainer = getOrCreateChildNode(
        protistaNode,
        `group-protist-${slugTaxon(group)}`,
        'phylum',
        group,
        group,
        group,
        `${group} ökaryotik protist grubu.`,
        `Eukaryotic protist lineage ${group}.`,
      );
    }

    if (targetContainer) {
      if (!targetContainer.children) targetContainer.children = [];
      targetContainer.children.push({
        id: `species-${org.id}`,
        rank: 'species',
        scientificName: org.scientificName,
        name: org.commonName,
        summary: org.summary,
        organismId: org.id,
      });
      attachedIds.add(org.id);
    }
  }
}

populateTaxonomyTree(TAXONOMY_TREE, ORGANISMS);

