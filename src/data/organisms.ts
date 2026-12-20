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
    name: { tr: 'Bakteriler (Bacteria)', en: 'Bacteria'},
    summary: {
      tr: 'Peptidoglikan hücre duvarına sahip, çekirdeksiz prokaryotik tek hücreli canlılar.',
      en: 'Prokaryotic unicellular microorganisms typically possessing a peptidoglycan cell wall.',
    },
    children: [
      {
        id: 'phylum-pseudomonadota',
        rank: 'phylum',
        scientificName: 'Pseudomonadota',
        name: { tr: 'Proteobakteriler', en: 'Pseudomonadota'},
        summary: {
          tr: 'Gram-negatif dış zara sahip geniş bakteri şubesi.',
          en: 'Major phylum of Gram-negative bacteria with an outer lipopolysaccharide membrane.',
        },
        children: [
          {
            id: 'species-ecoli',
            rank: 'species',
            scientificName: 'Escherichia coli',
            name: { tr: 'Escherichia coli (Koli Basili)', en: 'Escherichia coli'},
            summary: {
              tr: 'Moleküler biyolojinin temel model organizması olan fakültatif anaerobik çubuk bakteri.',
              en: 'Facultative anaerobic rod-shaped bacterium and foundational model organism in molecular biology.',
            },
            organismId: 'escherichia-coli',
          },
        ],
      },
      {
        id: 'phylum-cyanobacteria',
        rank: 'phylum',
        scientificName: 'Cyanobacteriota',
        name: { tr: 'Siyanobakteriler', en: 'Cyanobacteria'},
        summary: {
          tr: 'Oksijenli fotosentez yaparak Dünya atmosferini dönüştüren prokaryotlar.',
          en: 'Oxygenic photosynthetic prokaryotes that oxygenated Earth’s early atmosphere.',
        },
        children: [
          {
            id: 'species-anabaena',
            rank: 'species',
            scientificName: 'Anabaena cylindrica',
            name: { tr: 'Anabaena (Azot Bağlayıcı İpliksi Siyanobakteri)', en: 'Anabaena cylindrica'},
            summary: {
              tr: 'Heterosist hücreleriyle atmosferik azotu bağlayabilen fotosentetik bakteri.',
              en: 'Filamentous cyanobacterium capable of both oxygenic photosynthesis and nitrogen fixation.',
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
    name: { tr: 'Arkeler (Archaea)', en: 'Archaea'},
    summary: {
      tr: 'Eter bağlı zar lipitlerine sahip, ekstrem koşullarda da yaşayabilen benzersiz prokaryotlar.',
      en: 'Distinct domain of prokaryotes featuring ether-linked membrane lipids and unique RNA polymerases.',
    },
    children: [
      {
        id: 'phylum-euryarchaeota',
        rank: 'phylum',
        scientificName: 'Methanobacteriota',
        name: { tr: 'Halofil ve Metanojen Arkeler', en: 'Euryarchaeota / Methanobacteriota'},
        summary: {
          tr: 'Aşırı tuzcul ve metan üreten arkeleri barındıran şube.',
          en: 'Phylum encompassing extreme halophiles and methane-producing archaea.',
        },
        children: [
          {
            id: 'species-halobacterium',
            rank: 'species',
            scientificName: 'Halobacterium salinarum',
            name: { tr: 'Halobacterium salinarum', en: 'Halobacterium salinarum'},
            summary: {
              tr: 'Doymuş tuz göllerinde yaşayan ve bakteriorodopsin ile ışık enerjisi kullanan arke.',
              en: 'Extreme halophilic archaeon using bacteriorhodopsin proton pumps in hypersaline brines.',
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
    name: { tr: 'Ökaryotlar (Eukarya)', en: 'Eukarya'},
    summary: {
      tr: 'Zarlı çekirdek ve mitokondri gibi organellere sahip tüm çok hücreli ve karmaşık tek hücreli canlılar.',
      en: 'Organisms whose cells possess a membrane-bound nucleus and specialized organelles.',
    },
    children: [
      {
        id: 'kingdom-animalia',
        rank: 'kingdom',
        scientificName: 'Animalia',
        name: { tr: 'Hayvanlar (Animalia)', en: 'Animals (Animalia)'},
        summary: {
          tr: 'Hücre duvarsız, heterotrofik, genellikle hareketli çok hücreli ökaryotlar.',
          en: 'Multicellular heterotrophic eukaryotes lacking cell walls and exhibiting specialized tissues.',
        },
        children: [
          {
            id: 'phylum-chordata',
            rank: 'phylum',
            scientificName: 'Chordata',
            name: { tr: 'Kordalılar / Omurgalılar', en: 'Chordata (Vertebrates)'},
            summary: {
              tr: 'Notokord, sırt sinir şeridi ve solungaç yarıkları taşıyan hayvan şubesi.',
              en: 'Phylum defined by a notochord, dorsal hollow nerve cord, and pharyngeal slits.',
            },
            children: [
              {
                id: 'class-mammalia',
                rank: 'class',
                scientificName: 'Mammalia',
                name: { tr: 'Memeliler (Mammalia)', en: 'Mammals'},
                summary: {
                  tr: 'Süt bezleri, kıl örtüsü ve üç orta kulak kemiği ile tanımlanan sıcakkanlı omurgalılar.',
                  en: 'Endothermic vertebrates defined by mammary glands, hair, and neocortex.',
                },
                children: [
                  {
                    id: 'order-primates',
                    rank: 'order',
                    scientificName: 'Primates',
                    name: { tr: 'Primatlar', en: 'Primates'},
                    summary: {
                      tr: 'Gelişmiş beyin hacmi, binoküler görme ve kavrayıcı ellere sahip memeli takımı.',
                      en: 'Order characterized by large brains, stereoscopic vision, and grasping digits.',
                    },
                    children: [
                      {
                        id: 'species-homo-sapiens',
                        rank: 'species',
                        scientificName: 'Homo sapiens',
                        name: { tr: 'İnsan (Homo sapiens)', en: 'Human (Homo sapiens)'},
                        summary: {
                          tr: 'İki ayaklı duruş, karmaşık dil yeteneği ve gelişmiş prefrontal kortekse sahip primat.',
                          en: 'Bipedal primate with advanced prefrontal cortex, symbolic language, and tool culture.',
                        },
                        organismId: 'homo-sapiens',
                      },
                      {
                        id: 'species-pan-troglodytes',
                        rank: 'species',
                        scientificName: 'Pan troglodytes',
                        name: { tr: 'Şempanze (Pan troglodytes)', en: 'Chimpanzee'},
                        summary: {
                          tr: 'İnsanla yaklaşık %98.8 DNA dizisi paylaşan en yakın yaşayan akrabalarımızdan biri.',
                          en: 'Closest living hominid relative to humans, sharing ~98.8% genomic sequence similarity.',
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
                name: { tr: 'Kuşlar (Aves)', en: 'Birds'},
                summary: {
                  tr: 'Tüylü, dişsiz gagalı ve tek yönlü hava keseli akciğerlere sahip sıcakkanlı omurgalılar.',
                  en: 'Feathered, endothermic theropod dinosaurs with unidirectional air-sac lungs.',
                },
                children: [
                  {
                    id: 'species-aquila',
                    rank: 'species',
                    scientificName: 'Aquila chrysaetos',
                    name: { tr: 'Kaya Kartalı', en: 'Golden Eagle'},
                    summary: {
                      tr: 'Yüksek irtifa uçuşuna uyumlu keskin görme ve hava keseli solunum sistemine sahip yırtıcı kuş.',
                      en: 'Apex avian raptor featuring unidirectional pulmonary airflow and high-acuity vision.',
                    },
                    organismId: 'aquila-chrysaetos',
                  },
                ],
              },
              {
                id: 'class-reptilia',
                rank: 'class',
                scientificName: 'Reptilia',
                name: { tr: 'Sürüngenler (Reptilia)', en: 'Reptiles'},
                summary: {
                  tr: 'Keratin pullu deriye ve amniyotik yumurtaya sahip ektotermik omurgalılar.',
                  en: 'Ectothermic amniotes with keratinized scales and cleidoic eggs.',
                },
                children: [
                  {
                    id: 'species-crocodylus',
                    rank: 'species',
                    scientificName: 'Crocodylus niloticus',
                    name: { tr: 'Nil Timsahı', en: 'Nile Crocodile'},
                    summary: {
                      tr: 'Dört odacıklı kalbe ve dalış sırasında kanı yönlendiren Panizza deliğine sahip sürüngen.',
                      en: 'Large semi-aquatic archosaur reptile with a four-chambered heart and foramen of Panizza.',
                    },
                    organismId: 'crocodylus-niloticus',
                  },
                ],
              },
              {
                id: 'class-amphibia',
                rank: 'class',
                scientificName: 'Amphibia',
                name: { tr: 'İki Yaşamlılar (Amphibia)', en: 'Amphibians'},
                summary: {
                  tr: 'Nemli deri solunumu yapabilen, suda ve karada yaşam evreleri geçiren omurgalılar.',
                  en: 'Vertebrates undergoing metamorphosis with permeable skin for cutaneous respiration.',
                },
                children: [
                  {
                    id: 'species-axolotl',
                    rank: 'species',
                    scientificName: 'Ambystoma mexicanum',
                    name: { tr: 'Aksolotl (Meksika Semenderi)', en: 'Axolotl'},
                    summary: {
                      tr: 'Neoteni gösteren ve uzuv, kalp dokusu ile omuriliği yenileyebilen model semender.',
                      en: 'Neotenic salamander renowned for complete limb, spinal cord, and cardiac regeneration.',
                    },
                    organismId: 'ambystoma-mexicanum',
                  },
                ],
              },
              {
                id: 'class-actinopterygii',
                rank: 'class',
                scientificName: 'Actinopterygii',
                name: { tr: 'Balıklar (Işınsal Yüzgeçliler)', en: 'Ray-finned Fishes'},
                summary: {
                  tr: 'Ters akımlı solungaç değişimi ile suda çözünmüş oksijeni alan sucul omurgalılar.',
                  en: 'Aquatic vertebrates extracting dissolved oxygen via counter-current gill exchange.',
                },
                children: [
                  {
                    id: 'species-salmo',
                    rank: 'species',
                    scientificName: 'Salmo salar',
                    name: { tr: 'Atlantik Somonu', en: 'Atlantic Salmon'},
                    summary: {
                      tr: 'Tatlı su ve tuzlu su arasında osmoregülasyon değiştirebilen göçmen kemikli balık.',
                      en: 'Anadromous teleost fish adapting osmoregulation between freshwater and marine habitats.',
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
            name: { tr: 'Eklembacaklılar', en: 'Arthropods'},
            summary: {
              tr: 'Kitin dış iskelet, eklemli uzantılar ve trake veya kitap akciğeri solunumuna sahip en kalabalık şube.',
              en: 'Largest animal phylum featuring chitinous exoskeletons and segmented appendages.',
            },
            children: [
              {
                id: 'species-apis',
                rank: 'species',
                scientificName: 'Apis mellifera',
                name: { tr: 'Bal Arısı', en: 'Western Honey Bee'},
                summary: {
                  tr: 'Trake borucuklarıyla solunum yapan ve ekosistemlerde kritik tozlaşma rolü üstlenen sosyal böcek.',
                  en: 'Eusocial pollinator insect breathing through a branching tracheal network.',
                },
                organismId: 'apis-mellifera',
              },
            ],
          },
          {
            id: 'phylum-mollusca',
            rank: 'phylum',
            scientificName: 'Mollusca',
            name: { tr: 'Yumuşakçalar', en: 'Mollusks'},
            summary: {
              tr: 'Manto, radula ve kaslı ayak yapısıyla tanımlanan çeşitliliği yüksek şube.',
              en: 'Diverse invertebrate phylum defined by a mantle, radula, and muscular foot.',
            },
            children: [
              {
                id: 'species-octopus',
                rank: 'species',
                scientificName: 'Octopus vulgaris',
                name: { tr: 'Adi Ahtapot', en: 'Common Octopus'},
                summary: {
                  tr: 'Üç kalp, hemosiyaninli mavi kan ve gelişmiş sinir sistemine sahip kafadanbacaklı.',
                  en: 'Cephalopod mollusk with three hearts, copper-based hemocyanin blood, and high neural plasticity.',
                },
                organismId: 'octopus-vulgaris',
              },
            ],
          },
          {
            id: 'phylum-annelida',
            rank: 'phylum',
            scientificName: 'Annelida',
            name: { tr: 'Halkalı Solucanlar', en: 'Annelids'},
            summary: {
              tr: 'Metamerik segmentasyon ve kapalı dolaşım sistemine sahip sölomlu solucanlar.',
              en: 'Coelomate segmented worms with closed circulatory systems and metanephridia.',
            },
            children: [
              {
                id: 'species-lumbricus',
                rank: 'species',
                scientificName: 'Lumbricus terrestris',
                name: { tr: 'Toprak Solucanı', en: 'Common Earthworm'},
                summary: {
                  tr: 'Toprak havalandırması ve organik madde dönüşümünde temel rol oynayan halkalı solucan.',
                  en: 'Keystone soil decomposer driving nutrient cycling and aeration.',
                },
                organismId: 'lumbricus-terrestris',
              },
            ],
          },
          {
            id: 'phylum-cnidaria',
            rank: 'phylum',
            scientificName: 'Cnidaria',
            name: { tr: 'Sölenterler (Knidliler)', en: 'Cnidarians'},
            summary: {
              tr: 'Işınsal simetrili ve av yakalamak için knidosit yakıcı hücrelerine sahip sucul hayvanlar.',
              en: 'Radially symmetrical aquatic animals armed with specialized stinging cnidocytes.',
            },
            children: [
              {
                id: 'species-aurelia',
                rank: 'species',
                scientificName: 'Aurelia aurita',
                name: { tr: 'Ay Denizanası', en: 'Moon Jellyfish'},
                summary: {
                  tr: 'Polip ve medüz evrelerini kapsayan metagenez yaşam döngüsüne sahip deniz canlısı.',
                  en: 'Scyphozoan jellyfish alternating between benthic polyp and pelagic medusa stages.',
                },
                organismId: 'aurelia-aurita',
              },
            ],
          },
          {
            id: 'phylum-echinodermata',
            rank: 'phylum',
            scientificName: 'Echinodermata',
            name: { tr: 'Derisidikenliler', en: 'Echinoderms'},
            summary: {
              tr: 'Yetişkinlerde beşli ışınsal simetri ve su-damar sistemi taşıyan denizel ikincil ağızlılar.',
              en: 'Marine deuterostomes featuring pentaradial symmetry and a hydraulic water vascular system.',
            },
            children: [
              {
                id: 'species-asterias',
                rank: 'species',
                scientificName: 'Asterias rubens',
                name: { tr: 'Adi Denizyıldızı', en: 'Common Starfish'},
                summary: {
                  tr: 'Tüp ayaklarla hareket eden ve yüksek kol rejenerasyonu kapasitesine sahip denizyıldızı.',
                  en: 'Asteroidean using hydraulic tube feet and capable of remarkable arm regeneration.',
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
        name: { tr: 'Bitkiler (Plantae)', en: 'Plants (Plantae)'},
        summary: {
          tr: 'Selüloz hücre duvarı ve kloroplastlar aracılığıyla oksijenli fotosentez yapan ototrof ökaryotlar.',
          en: 'Autotrophic eukaryotes with cellulose cell walls performing photosynthesis in chloroplasts.',
        },
        children: [
          {
            id: 'species-arabidopsis',
            rank: 'species',
            scientificName: 'Arabidopsis thaliana',
            name: { tr: 'Fare Kulağı Teresi (Model Bitki)', en: 'Thale Cress'},
            summary: {
              tr: 'Genomu ilk dizilenen çiçekli bitki; bitki genetiği ve fotosentez araştırmalarının temel modeli.',
              en: 'First flowering plant to have its genome sequenced; foundational model in plant genetics.',
            },
            organismId: 'arabidopsis-thaliana',
          },
        ],
      },
      {
        id: 'kingdom-fungi',
        rank: 'kingdom',
        scientificName: 'Fungi',
        name: { tr: 'Mantarlar (Fungi)', en: 'Fungi'},
        summary: {
          tr: 'Kitin hücre duvarına sahip, hücre dışı enzimlerle sindirim yapan absorptif heterotroflar.',
          en: 'Chitin-walled absorptive heterotrophs digesting organic matter via extracellular enzymes.',
        },
        children: [
          {
            id: 'species-yeast',
            rank: 'species',
            scientificName: 'Saccharomyces cerevisiae',
            name: { tr: 'Ekmek Mayası', en: 'Baker’s Yeast'},
            summary: {
              tr: 'Tomurcuklanarak bölünen, ökaryotik hücre döngüsü ve mayoz araştırmalarının kilit tek hücreli mantarı.',
              en: 'Budding unicellular fungus pivotal to cell-cycle genetics and fermentation biochemistry.',
            },
            organismId: 'saccharomyces-cerevisiae',
          },
        ],
      },
      {
        id: 'kingdom-protista',
        rank: 'kingdom',
        scientificName: 'Protista (SAR / Excavata)',
        name: { tr: 'Protistler ve Diğer Ökaryotlar', en: 'Protists & Microbial Eukaryotes'},
        summary: {
          tr: 'Hayvan, bitki veya mantar âlemleri dışındaki çok çeşitli ökaryotik mikroorganizma grupları.',
          en: 'Paraphyletic assemblage of diverse unicellular and colonial eukaryotic lineages.',
        },
        children: [
          {
            id: 'species-paramecium',
            rank: 'species',
            scientificName: 'Paramecium caudatum',
            name: { tr: 'Terliksi Hayvan (Paramesyum)', en: 'Paramecium caudatum'},
            summary: {
              tr: 'Sillerle hareket eden, kontraktil koful ile osmoz dengesini sağlayan iki çekirdekli sillidir.',
              en: 'Ciliated protist featuring dual nuclei (macronucleus & micronucleus) and contractile vacuoles.',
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
    commonName: { tr: 'Modern İnsan', en: 'Modern Human'},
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
    },
    evolutionaryHistory: {
      tr: 'Yaklaşık 6–7 milyon yıl önce Afrika’da şempanze soyundan ayrılan hominin dalından evrimleşmiştir. Homo sapiens fosil kayıtları yaklaşık 300.000 yıl öncesine (Jebel Irhoud, Fas) uzanır.',
      en: 'Diverged from the Pan lineage ~6–7 million years ago in Africa; anatomically modern Homo sapiens fossils date back ~300,000 years (Jebel Irhoud).',
    },
    origin: {
      tr: 'Doğu ve Kuzey Afrika kökenli olup yaklaşık 60.000–70.000 yıl önce Afrika dışına yayılarak tüm kıtalara yerleşmiştir.',
      en: 'Originated in Africa and dispersed globally across all continents beginning ~60,000–70,000 years ago.',
    },
    anatomy: {
      tr: '206 kemikten oluşan iç iskelet, S-kıvrımlı omurga, kavrayıcı başparmaklı eller, 4 odacıklı kalp ve 12 entegre organ sistemine sahiptir.',
      en: 'Endoskeleton of 206 bones, S-curved vertebral column for bipedal balance, opposable thumbs, four-chambered heart, and 12 integrated organ systems.',
    },
    physiology: {
      tr: 'Homeostatik sıcaklık düzenlemesi (36.5–37.5 °C), kapalı çift kan dolaşımı, alveolar gaz değişimi ve gelişmiş adaptif bağışıklık yanıtı gösterir.',
      en: 'Endothermic thermoregulation (~37 °C), closed double circulation, alveolar gas exchange, and adaptive immunity.',
    },
    cellStructure: {
      tr: 'Yaklaşık 30–37 trilyon ökaryotik hücreden oluşur; hücrelerde mitokondri, zarlı çekirdek, endoplazmik retikulum ve 200’den fazla özelleşmiş hücre tipi bulunur.',
      en: 'Composed of ~30–37 trillion eukaryotic cells organized into >200 specialized cell types with mitochondria and membrane-bound nuclei.',
    },
    genetics: {
      chromosomeCount: '46 (2n = 46; 22 otozom çifti + XX/XY)',
      genomeSize: '~3.1 milyar baz çifti (~20.000 protein kodlayan gen)',
      notes: {
        tr: 'Nükleer genoma ek olarak anneden aktarılan 16.569 baz çiftlik dairesel mitokondriyal DNA (mtDNA) içerir.',
        en: 'Includes nuclear diploid genome plus maternally inherited 16,569 bp circular mitochondrial DNA (mtDNA).',
      },
    },
    reproduction: {
      tr: 'Eşeyli üreme; mayoz bölünme ile oluşan haploid gametlerin (n=23) iç döllenmesi ve yaklaşık 40 haftalık plasental gebelik.',
      en: 'Sexual reproduction with internal fertilization of haploid gametes (n=23) and ~40-week placental gestation.',
    },
    metabolism: {
      tr: 'Oksijenli hücresel solunum (glikoliz, Krebs döngüsü, oksidatif fosforilasyon) ile ATP sentezleyen omnivor heterotrof metabolizma.',
      en: 'Omnivorous heterotroph generating ATP predominantly via aerobic cellular respiration (glycolysis, TCA cycle, oxidative phosphorylation).',
    },
    lifeCycle: {
      tr: 'Zigot → embriyo → fetüs → bebeklik → çocukluk → ergenlik → yetişkinlik ve yaşlanma evrelerinden oluşur.',
      en: 'Zygote → embryo → fetus → infancy → childhood → adolescence → adulthood and senescence.',
    },
    ecologicalRole: {
      tr: 'Biyojeokimyasal döngüleri, arazi kullanımını ve küresel biyoçeşitliliği doğrudan şekillendiren baskın ekosistem mühendisi tür.',
      en: 'Global ecosystem engineer profoundly influencing biogeochemical cycles, habitats, and biodiversity.',
    },
    behaviorAndAdaptations: {
      tr: 'Ter bezleriyle soğutma, karmaşık araç yapımı, kültürel bilgi aktarımı, iş birliği ve yüksek bilişsel esneklik.',
      en: 'Eccrine thermoregulatory sweating, cumulative cultural transmission, tool innovation, and cooperative social networks.',
    },
    keyFacts: [
      { label: { tr: 'Kromozom Sayısı', en: 'Chromosomes'}, value: '2n = 46' },
      { label: { tr: 'Nöron Sayısı', en: 'Brain Neurons'}, value: '~86 × 10⁹' },
      { label: { tr: 'Vücut Sıcaklığı', en: 'Core Temp'}, value: '37.0 °C' },
      { label: { tr: 'Genom Boyutu', en: 'Genome Size'}, value: '3.1 Gbp' },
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
    commonName: { tr: 'Escherichia coli (Koli Basili)', en: 'Escherichia coli'},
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
    },
    evolutionaryHistory: {
      tr: 'Yaklaşık 100 milyon yıl önce Salmonella soyundan ayrılmış, memeli ve kuş bağırsak ekosistemleriyle birlikte evrimleşmiştir.',
      en: 'Diverged from Salmonella ~100 million years ago, co-evolving with vertebrate intestinal ecosystems.',
    },
    origin: {
      tr: '1885 yılında Alman pediatrist Theodor Escherich tarafından keşfedilmiştir.',
      en: 'First described in 1885 by German-Austrian pediatrician Theodor Escherich.',
    },
    anatomy: {
      tr: '1–2 µm uzunluğunda basil (çubuk) şekilli hücre; hareket için peritrikoz kamçılar (flagella) ve tutunma için fimbrialar taşır.',
      en: 'Rod-shaped cell (~1–2 µm long, 0.5 µm wide) with peritrichous flagella for chemotaxis and fimbriae for adhesion.',
    },
    physiology: {
      tr: 'Hem oksijenli solunum hem de oksijensiz ortamda fermantasyon yapabilen fakültatif anaerobdur.',
      en: 'Facultative anaerobe capable of switching between aerobic respiration, anaerobic respiration, and mixed-acid fermentation.',
    },
    cellStructure: {
      tr: 'Çekirdek zarı yoktur; nükleoid bölgesinde dairesel kromozom, ince peptidoglikan tabakası, dış lipopolisakkarit zarı ve 70S ribozomlar içerir.',
      en: 'Lacks a membrane-bound nucleus; features a nucleoid region, thin peptidoglycan cell wall, outer LPS membrane, and 70S ribosomes.',
    },
    genetics: {
      chromosomeCount: '1 dairesel kromozom (+ konjugasyon plazmitleri)',
      genomeSize: '~4.64 milyon baz çifti (~4.400 gen, K-12 suşu)',
      notes: {
        tr: 'Lac operon gibi gen düzenleme mekanizmaları ve rekombinant DNA teknolojisi ilk kez bu türde aydınlatılmıştır.',
        en: 'Operon gene regulation (lac operon) and recombinant plasmid expression were pioneered in E. coli.',
      },
    },
    reproduction: {
      tr: 'Eşeysiz ikili bölünme (binary fission) ile ideal koşullarda 20 dakikada bir çoğalır; konjugasyon ile plazmit aktarabilir.',
      en: 'Reproduces asexually by binary fission (~20 min generation time at 37 °C) and exchanges plasmids via conjugation.',
    },
    metabolism: {
      tr: 'Kemoorganoheterotrof; glikoz ve laktoz gibi şekerleri enerji ve karbon kaynağı olarak kullanır.',
      en: 'Chemoorganoheterotroph metabolizing glucose, lactose, and organic acids.',
    },
    lifeCycle: {
      tr: 'Lag fazı → logaritmik (üssel) büyüme fazı → durgunluk fazı → ölüm fazı büyüme eğrisi izler.',
      en: 'Exhibits classic bacterial growth kinetics: lag, exponential (log), stationary, and death phases.',
    },
    ecologicalRole: {
      tr: 'Kommensal suşlar konak bağırsağında K2 vitamini üretir ve patojen kolonizasyonunu engeller.',
      en: 'Commensal strains synthesize vitamin K2 in the host gut and competitively exclude pathogens.',
    },
    behaviorAndAdaptations: {
      tr: 'Kemotaksi reseptörleriyle besin gradyanlarına doğru yüzer; biyofilm oluşturarak antibiyotik stresine direnç geliştirebilir.',
      en: 'Chemotactic swimming toward nutrient gradients and biofilm formation under environmental stress.',
    },
    keyFacts: [
      { label: { tr: 'Bölünme Süresi', en: 'Doubling Time'}, value: '~20 min' },
      { label: { tr: 'Genom Boyutu', en: 'Genome (K-12)'}, value: '4.64 Mbp' },
      { label: { tr: 'Ribozom', en: 'Ribosomes'}, value: '70S' },
      { label: { tr: 'Gram Boyama', en: 'Gram Stain'}, value: 'Gram (-)' },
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
    commonName: { tr: 'Halobacterium salinarum (Aşırı Tuzcul Arke)', en: 'Halobacterium salinarum'},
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
    },
    evolutionaryHistory: {
      tr: 'Arkeler üst âlemine aittir; zar lipitleri ve transkripsiyon mekanizmaları bakterilerden ziyade ökaryotlara yakınlık gösterir.',
      en: 'Belongs to domain Archaea; shares RNA polymerase homology and chromatin-associated proteins closer to Eukarya than Bacteria.',
    },
    origin: {
      tr: 'İlk kez 1922’de tuzlanmış morina balığı örneklerinden izole edilmiştir.',
      en: 'Originally isolated from salted codfish and solar salterns in the early 20th century.',
    },
    anatomy: {
      tr: 'Çubuk biçimli hücre (~3–5 µm); ışığa ve oksijen gradyanına göre yüzmeyi sağlayan arkellum (arke kamçısı) ve gaz kesecikleri (gas vesicles) taşır.',
      en: 'Rod-shaped cell containing buoyant gas vesicles to float toward sunlight and archaella for motility.',
    },
    physiology: {
      tr: 'Dış ortamdaki aşırı NaCl basıncını dengelemek için sitoplazmasında yüksek potasyum klorür (KCl) biriktirir ("salt-in" stratejisi).',
      en: 'Maintains osmotic balance in saturated brines by accumulating molar concentrations of intracellular KCl ("salt-in" strategy).',
    },
    cellStructure: {
      tr: 'Peptidoglikan içermez; glikoprotein S-tabakası ve dallı izoprenoid eter-bağlı fosfolipit zar yapısına sahiptir.',
      en: 'Lacks peptidoglycan; enclosed by an S-layer glycoprotein coat and ether-linked phytanyl membrane lipids.',
    },
    genetics: {
      chromosomeCount: '1 ana dairesel kromozom + 2 büyük megaplazmit (pNRC100, pNRC200)',
      genomeSize: '~2.57 Mbp',
      notes: {
        tr: 'Genomunda çok sayıda tekrarlı insersiyon dizisi (IS elementleri) ve yüksek G+C oranı (%66) bulunur.',
        en: 'High GC content (~66%) organized into one main chromosome and two AT-richer megaplasmids.',
      },
    },
    reproduction: {
      tr: 'İkili bölünme (binary fission) ile eşeysiz çoğalır.',
      en: 'Asexual reproduction via binary fission.',
    },
    metabolism: {
      tr: 'Klorofil yerine retinal bazlı bakteriorodopsin kullanarak proton gradyanı oluşturur ve ATP sentezler; oksijenli ortamda kemoorganotrof olarak da büyür.',
      en: 'Facultative phototroph using retinal-based bacteriorhodopsin (not chlorophyll) to drive ATP synthase under low oxygen.',
    },
    lifeCycle: {
      tr: 'Yüksek tuzlulukta ve güneşli yüzey katmanlarında yoğunlaşarak tuz göllerine karakteristik pembe-mor rengi verir.',
      en: 'Blooms in hypersaline evaporation ponds, imparting a characteristic pink-purple hue due to carotenoid bacterioruberin.',
    },
    ecologicalRole: {
      tr: 'Ekstrem tuzcul ekosistemlerin birincil ve ikincil üreticisi olup tuzcul göl besin ağının temelini oluşturur.',
      en: 'Primary haloalkaliphilic/halophilic producer in hypersaline food webs.',
    },
    behaviorAndAdaptations: {
      tr: 'Optogenetik bilimine ilham veren ışıkla tetiklenen iyon pompaları (bakteriorodopsin, halorodopsin) ve yüksek UV radyasyonu onarım sistemleri taşır.',
      en: 'Source of microbial rhodopsins foundational to optogenetics, plus robust DNA repair against intense solar UV radiation.',
    },
    keyFacts: [
      { label: { tr: 'Optimum Tuzluluk', en: 'Optimal Salinity'}, value: '4.0–4.5 M NaCl' },
      { label: { tr: 'Işık Pompası', en: 'Light Pump'}, value: 'Bacteriorhodopsin' },
      { label: { tr: 'Genom GC Oranı', en: 'GC Content'}, value: '65.9%' },
      { label: { tr: 'Hücre Duvarı', en: 'Cell Wall'}, value: 'S-layer (No peptidoglycan)' },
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
    commonName: { tr: 'Anabaena (İpliksi Siyanobakteri)', en: 'Anabaena cylindrica'},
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
    },
    evolutionaryHistory: {
      tr: 'Kloroplastların endosimbiyotik ataları olan eski siyanobakteri soyunun modern bir temsilcisidir.',
      en: 'Modern representative of the ancient cyanobacterial lineage that gave rise to plant chloroplasts via endosymbiosis.',
    },
    origin: {
      tr: 'Dünya’daki tatlı su gölleri ve nemli toprak biyomlarında yaygın olarak evrimleşmiştir.',
      en: 'Evolved across freshwater and moist terrestrial ecosystems worldwide.',
    },
    anatomy: {
      tr: 'Vejetatif fotosentetik hücreler, kalın duvarlı azot bağlayıcı heterosistler ve dinlenme sporları (akinetler) içeren zincir yapı.',
      en: 'Beaded filament comprising vegetative cells, thick-walled heterocysts, and resistant akinetes.',
    },
    physiology: {
      tr: 'Oksijene duyarlı azotaz enzimini korumak için heterosistlerde Fotosistem II’yi kapatır ve anaerobik mikroortam sağlar.',
      en: 'Heterocysts shut down O2-evolving Photosystem II to protect oxygen-sensitive nitrogenase.',
    },
    cellStructure: {
      tr: 'Tilakoid zar sistemine sahip Gram-negatif prokaryotik hücre; klorofil-a ve fikobilizom pigmentleri taşır.',
      en: 'Gram-negative prokaryotic cell containing photosynthetic thylakoid membranes, chlorophyll a, and phycobilisomes.',
    },
    genetics: {
      chromosomeCount: '1 dairesel kromozom',
      genomeSize: '~6.4–7.2 Mbp',
      notes: {
        tr: 'Azot kıtlığında nif gen kümesinin kromozomal yeniden düzenlenmesiyle heterosist farklılaşması başlar.',
        en: 'Heterocyst differentiation involves developmentally regulated DNA excision in nitrogen-fixation (nif) operons.',
      },
    },
    reproduction: {
      tr: 'İpliklerin parçalanması (hormogonya) ve ikili bölünme ile eşeysiz çoğalır.',
      en: 'Asexual reproduction via filament fragmentation (hormogonia) and binary fission.',
    },
    metabolism: {
      tr: 'Fotoautotrof ve diazotrof: CO₂’yi organik karbona, N₂’yi amonyağa (NH₃) dönüştürür.',
      en: 'Photoautotrophic and diazotrophic: fixes both atmospheric CO₂ and N₂.',
    },
    lifeCycle: {
      tr: 'Kış veya kuraklık koşullarında kalın çeperli akinetlere dönüşerek hayatta kalır.',
      en: 'Forms dormant akinetes under cold or nutrient-depleted conditions.',
    },
    ecologicalRole: {
      tr: 'Sucul ekosistemlerin azot ve oksijen bütçesinde temel birincil üreticidir; Azolla su eğreltisi ile simbiyoz kurar.',
      en: 'Primary producer supplying bioavailable nitrogen and oxygen; forms symbiosis with water fern Azolla.',
    },
    behaviorAndAdaptations: {
      tr: 'Gaz kofulları yardımıyla su sütununda ışık seviyesine göre dikey konum değiştirir.',
      en: 'Regulates buoyancy via proteinaceous gas vesicles to optimize light exposure.',
    },
    keyFacts: [
      { label: { tr: 'Fotosentez Tipi', en: 'Photosynthesis'}, value: 'Oxygenic (Chl-a)' },
      { label: { tr: 'Azot Fiksasyonu', en: 'N2 Fixation'}, value: 'Heterocysts' },
      { label: { tr: 'Hücre Tipi', en: 'Cell Type'}, value: 'Prokaryotic' },
    ],
    animationType: 'photosynthesis',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'pan-troglodytes',
    category: 'animal',
    scientificName: 'Pan troglodytes',
    commonName: { tr: 'Şempanze', en: 'Chimpanzee'},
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
    },
    evolutionaryHistory: {
      tr: 'İnsan soyundan yaklaşık 6–7 milyon yıl önce ayrılmış; bonobo (Pan paniscus) ile ise ~1.5–2 milyon yıl önce ayrışmıştır.',
      en: 'Diverged from Homo ~6–7 Ma and from bonobos (Pan paniscus) ~1.5–2 Ma.',
    },
    origin: {
      tr: 'Ekvatoral Afrika yağmur ormanları ve savan-orman mozaikleri.',
      en: 'Equatorial African rainforests and woodland-savanna mosaics.',
    },
    anatomy: {
      tr: 'Uzun ön kollar, parmak eklemi üzerinde yürüyüşe (knuckle-walking) uyumlu bilekler ve ağaç tırmanışına elverişli kavrayıcı ayak başparmağı.',
      en: 'Long forelimbs adapted for knuckle-walking and suspensory climbing, with opposable hallux.',
    },
    physiology: {
      tr: 'Endotermik memeli fizyolojisi; kalp hızı, kan grupları ve bağışıklık sistemi insanla büyük benzerlik taşır.',
      en: 'Endothermic mammalian physiology closely paralleling human cardiovascular and immune systems.',
    },
    cellStructure: {
      tr: 'Tipik ökaryotik memeli hücre yapısı.',
      en: 'Standard eukaryotic mammalian cellular architecture.',
    },
    genetics: {
      chromosomeCount: '48 (2n = 48; 24 çift)',
      genomeSize: '~3.2 Gbp',
      notes: {
        tr: 'İnsan 2. kromozomu, şempanzedeki iki ayrı ata kromozomun (2A ve 2B) uç uca birleşmesiyle oluşmuştur.',
        en: 'Human chromosome 2 corresponds to the evolutionary fusion of chimpanzee chromosomes 2A and 2B.',
      },
    },
    reproduction: {
      tr: 'Eşeyli üreme; ~230 günlük gebelik süresi ve uzun süreli anne bakımı.',
      en: 'Sexual reproduction; ~230-day gestation followed by prolonged maternal care.',
    },
    metabolism: {
      tr: 'Meyve ağırlıklı omnivor metabolizma; yaprak, tohum, böcek ve küçük memelilerle beslenir.',
      en: 'Frugivorous-omnivorous metabolism consuming fruit, leaves, insects, and occasional vertebrate prey.',
    },
    lifeCycle: {
      tr: 'Bebeklik (0–5 yıl) → gençlik → ergenlik → yetişkinlik; doğada ortalama 40–50 yıl yaşam süresi.',
      en: 'Infancy (0–5 y) → juvenile → adolescence → adulthood; lifespan ~40–50 years in the wild.',
    },
    ecologicalRole: {
      tr: 'Büyük meyve tohumlarının orman içinde dağıtılmasında kritik tohum yayıcı rolü üstlenir.',
      en: 'Vital seed disperser maintaining tropical forest tree diversity.',
    },
    behaviorAndAdaptations: {
      tr: 'Termit avlamak için dal soyma, fındık kırmak için taş çekiç kullanma ve işaret/ses iletişimi.',
      en: 'Modifies sticks for termite fishing, uses stone hammers for nut-cracking, and exhibits cultural traditions.',
    },
    keyFacts: [
      { label: { tr: 'Kromozom Sayısı', en: 'Chromosomes'}, value: '2n = 48' },
      { label: { tr: 'İnsanla DNA Benzerliği', en: 'DNA Similarity'}, value: '~98.8%' },
      { label: { tr: 'Gebelik Süresi', en: 'Gestation'}, value: '~230 days' },
    ],
    animationType: 'circulation',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'aquila-chrysaetos',
    category: 'animal',
    scientificName: 'Aquila chrysaetos',
    commonName: { tr: 'Kaya Kartalı', en: 'Golden Eagle'},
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
    },
    evolutionaryHistory: {
      tr: 'Teropod dinozor soyundan gelen kuşlar sınıfı içinde Miyosen döneminden bu yana yırtıcı nişe adapte olmuştur.',
      en: 'Avian theropod lineage specialized for soaring predation since the Miocene.',
    },
    origin: {
      tr: 'Kuzey Yarımküre’nin dağlık ve açık stepleri (Avrasya, Kuzey Amerika, Kuzey Afrika).',
      en: 'Montane and open steppe regions across Eurasia, North America, and North Africa.',
    },
    anatomy: {
      tr: 'Hafif pnömatik (hava boşluklu) kemikler, güçlü pektoral uçuş kasları ve yüksek çözünürlüklü çift fovealı gözler.',
      en: 'Hollow pneumatic bones, enlarged keeled sternum, and bifoveate retinas providing ~4–8× human visual acuity.',
    },
    physiology: {
      tr: '9 hava kesesi ile akciğerlerden yalnızca tek yönlü hava akışı geçer; böylece 4.000 m üzeri irtifalarda dahi yüksek O₂ alımı korunur.',
      en: 'Unidirectional airflow through parabronchi driven by 9 air sacs enables effortless oxygen uptake at high altitudes.',
    },
    cellStructure: {
      tr: 'Kuşlara özgü çekirdekli kırmızı kan hücreleri (eritrositler) ve yüksek mitokondri yoğunluklu uçuş kası lifleri.',
      en: 'Nucleated erythrocytes (typical of birds) and mitochondria-rich pectoral muscle fibers.',
    },
    genetics: {
      chromosomeCount: '2n ≈ 66–80 (makro ve mikrokromozomlar)',
      genomeSize: '~1.2 Gbp',
      notes: {
        tr: 'ZW cinsiyet belirleme sistemine sahiptir (dişiler ZW, erkekler ZZ).',
        en: 'Uses the avian ZW sex-determination system (females ZW, males ZZ).',
      },
    },
    reproduction: {
      tr: 'Ovipar (yumurtlayarak üreme); yüksek kayalıklarda kurulan yuvalarda 1–3 yumurta ve ~43 günlük kuluçka.',
      en: 'Oviparous; typically lays 1–3 eggs on cliff eyries with ~43 days of incubation.',
    },
    metabolism: {
      tr: 'Yüksek bazal metabolizma hızı (~40–41 °C vücut sıcaklığı) ve zorunlu etçil beslenme.',
      en: 'High-metabolic obligate carnivore maintaining ~40–41 °C body temperature.',
    },
    lifeCycle: {
      tr: 'Yumurta → civciv → tüylenmiş yavru → erişkin (4–5 yaşından itibaren altın ense tüyleri belirginleşir).',
      en: 'Egg → nestling → fledgling → subadult → breeding adult (~4–5 years to full plumage).',
    },
    ecologicalRole: {
      tr: 'Dağ ve bozkır ekosistemlerinin tepe yırtıcısı olarak kemirgen ve tavşan popülasyonlarını dengeler.',
      en: 'Apex predator regulating lagomorph and medium mammal populations.',
    },
    behaviorAndAdaptations: {
      tr: 'Dalış hızı 240–320 km/saate ulaşabilir; termal hava akımlarını kullanarak enerji harcamadan süzülür.',
      en: 'Capable of stoops exceeding 240 km/h and energy-saving thermal soaring.',
    },
    keyFacts: [
      { label: { tr: 'Kanat Açıklığı', en: 'Wingspan'}, value: '1.8 – 2.3 m' },
      { label: { tr: 'Solunum Tipi', en: 'Respiration'}, value: 'Unidirectional Air-Sac' },
      { label: { tr: 'Dalış Hızı', en: 'Stoop Speed'}, value: '240+ km/h' },
    ],
    animationType: 'bird-respiration',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'salmo-salar',
    category: 'animal',
    scientificName: 'Salmo salar',
    commonName: { tr: 'Atlantik Somonu', en: 'Atlantic Salmon'},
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
    },
    evolutionaryHistory: {
      tr: 'Salmonidae familyası, yaklaşık 80–100 milyon yıl önce gerçekleşen tüm genom duplikasyonu (WGD) olayıyla yüksek adaptasyon esnekliği kazanmıştır.',
      en: 'Salmonids underwent an ancestral whole-genome duplication (~80–100 Ma), fueling adaptive osmoregulation.',
    },
    origin: {
      tr: 'Kuzey Atlantik havzası nehirleri ve açık okyanus suları.',
      en: 'North Atlantic rivers and temperate marine waters.',
    },
    anatomy: {
      tr: 'Hidrodinamik mekik gövde, operkulum (solungaç kapağı) altında 4 çift solungaç yayı ve ikincil lameller.',
      en: 'Streamlined fusiform body with 4 pairs of gill arches protected by opercula and richly vascularized secondary lamellae.',
    },
    physiology: {
      tr: 'Ters akımlı (counter-current) değişim sayesinde su ve kan zıt yönlerde akar; bu sayede suda çözünmüş oksijenin %80’inden fazlası tutulur.',
      en: 'Counter-current exchange flows water opposite to blood across gill lamellae, extracting >80% of dissolved O₂.',
    },
    cellStructure: {
      tr: 'Solungaç epitelinde tuzlu/tatlı su geçişinde iyon pompalarını tersine çeviren klorür hücreleri (iyonositler) bulunur.',
      en: 'Gill epithelium houses specialized ionocytes (chloride cells) that reverse Na⁺/Cl⁻ transport during smoltification.',
    },
    genetics: {
      chromosomeCount: '2n = 54–58 (popülasyona bağlı Robertsonian polimorfizmi)',
      genomeSize: '~2.97 Gbp',
      notes: {
        tr: 'Atasal tetraploidi kalıntıları taşır.',
        en: 'Retains rediploidized remnants of the salmonid-specific 4th whole-genome duplication.',
      },
    },
    reproduction: {
      tr: 'Dış döllenme; çakıllı akarsu yataklarında açılan yuvalara (redd) yumurta bırakma.',
      en: 'External fertilization in oxygenated gravel riverbeds (redds).',
    },
    metabolism: {
      tr: 'Ektotermik etçil; böcek larvaları, kabuklular ve küçük balıklarla beslenir.',
      en: 'Ectothermic carnivore feeding on aquatic invertebrates in rivers and crustaceans/fish at sea.',
    },
    lifeCycle: {
      tr: 'Yumurta → Alevin → Fry → Parr → Smolt (deniz göçüne hazırlık) → Yetişkin → Yumurtlama göçü.',
      en: 'Egg → Alevin → Fry → Parr → Smolt (seawater adaptation) → Marine Adult → Spawning migration.',
    },
    ecologicalRole: {
      tr: 'Okyanus kaynaklı besin maddelerini (azot ve fosfor) tatlı su ve kıyı ormanı ekosistemlerine taşır.',
      en: 'Transfers marine-derived nutrients upstream into freshwater and riparian forest ecosystems.',
    },
    behaviorAndAdaptations: {
      tr: 'Koku alma hafızası ve manyetik alan algılamasıyla binlerce kilometre öteden doğduğu nehri bulur.',
      en: 'Combines geomagnetic navigation at sea with olfactory imprinting to home back to natal streams.',
    },
    keyFacts: [
      { label: { tr: 'Solunum', en: 'Gas Exchange'}, value: 'Counter-Current Gills' },
      { label: { tr: 'Kalp Yapısı', en: 'Heart Chambers'}, value: '2 Chambers (Single Loop)' },
      { label: { tr: 'Göç Tipi', en: 'Migration'}, value: 'Anadromous' },
    ],
    animationType: 'fish-gills',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'apis-mellifera',
    category: 'animal',
    scientificName: 'Apis mellifera',
    commonName: { tr: 'Bal Arısı', en: 'Western Honey Bee'},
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
    },
    evolutionaryHistory: {
      tr: 'Çiçekli bitkilerin (angiospermler) Kretase dönemindeki çeşitlenmesiyle eş-evrimleşmiştir.',
      en: 'Co-evolved with angiosperm radiation during the Cretaceous period.',
    },
    origin: {
      tr: 'Afrika, Avrupa ve Batı Asya kökenli olup günümüzde Antarktika dışındaki tüm kıtalara yayılmıştır.',
      en: 'Native to Europe, Africa, and Western Asia; now established across every continent except Antarctica.',
    },
    anatomy: {
      tr: 'Kitin dış iskelet, baş-göğüs-karın segmentasyonu, 5 göz (2 bileşik + 3 osellus), polen sepetçikleri ve abdomen yanlarında solunum delikleri (stigma/spiracle).',
      en: 'Chitinous exoskeleton divided into head, thorax, and abdomen with lateral spiracles opening into branching tracheae.',
    },
    physiology: {
      tr: 'Açık dolaşım sistemi (hemolenf) solunum gazı taşımaz; oksijen stigma deliklerinden trake ve trakeollerle doğrudan hücrelere ulaşır.',
      en: 'Open hemolymph circulation transports nutrients while the tracheal system delivers O₂ directly to tissues without hemoglobin.',
    },
    cellStructure: {
      tr: 'Asenkron uçuş kası lifleri saniyede ~200+ kanat çırpışını destekleyen yoğun mitokondri ve trakeol ağıyla sarılıdır.',
      en: 'Asynchronous flight muscle cells densely packed with mitochondria and terminal tracheoles.',
    },
    genetics: {
      chromosomeCount: 'Dişiler diploid (2n=32), erkek arılar (dronlar) haploid (n=16)',
      genomeSize: '~236 Mbp',
      notes: {
        tr: 'Haplodiploid cinsiyet belirleme sistemi (döllenmemiş yumurtalardan erkek arılar gelişir).',
        en: 'Exhibits haplodiploidy: fertilized eggs yield diploid females, unfertilized eggs yield haploid males.',
      },
    },
    reproduction: {
      tr: 'Kraliçe arı kolonideki başlıca üreyen dişidir; işçi arılar kısır dişilerdir.',
      en: 'Reproductive division of labor led by a single fertile queen and sterile female workers.',
    },
    metabolism: {
      tr: 'Nektar (karbonhidrat) ve polen (protein/lipit) odaklı aerobik metabolizma.',
      en: 'High-rate aerobic metabolism fueled by floral nectar sugars and pollen proteins.',
    },
    lifeCycle: {
      tr: 'Tam başkalaşım (holometabolizm): Yumurta → Larva → Pupa → Ergin.',
      en: 'Holometabolous metamorphosis: Egg → Larva → Pupa → Adult.',
    },
    ecologicalRole: {
      tr: 'Çiçekli bitkilerin %70’inden fazlasının üremesine katkı sağlayan kilit tozlayıcı tür.',
      en: 'Keystone pollinator supporting wild flora and global agricultural ecosystems.',
    },
    behaviorAndAdaptations: {
      tr: 'Güneşe göre açı ve mesafeyi kodlayan waggle dansı, balmumu petek mimarisi ve koloni içi termoregülasyon.',
      en: 'Symbolic waggle dance encoding floral distance and solar azimuth, hexagonal wax engineering, and hive thermoregulation.',
    },
    keyFacts: [
      { label: { tr: 'Solunum Sistemi', en: 'Respiratory System'}, value: 'Tracheal Tubes + Spiracles' },
      { label: { tr: 'Cinsiyet Genetigi', en: 'Ploidy'}, value: 'Haplodiploid (n=16 / 2n=32)' },
      { label: { tr: 'Kanat Frekansı', en: 'Wingbeat'}, value: '~230 Hz' },
    ],
    animationType: 'insect-trachea',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'crocodylus-niloticus',
    category: 'animal',
    scientificName: 'Crocodylus niloticus',
    commonName: { tr: 'Nil Timsahı', en: 'Nile Crocodile'},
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
    },
    evolutionaryHistory: {
      tr: 'Kuşların en yakın yaşayan akrabaları olan arkozorlar grubundandır; vücut planı 80 milyon yılı aşkın süredir büyük ölçüde korunmuştur.',
      en: 'Member of Archosauria (closest living reptilian relatives of birds) with a conserved semi-aquatic body plan.',
    },
    origin: {
      tr: 'Sahra Altı Afrika nehirleri, gölleri ve Nil havzası.',
      en: 'Freshwater rivers, lakes, and wetlands of Sub-Saharan Africa and the Nile Basin.',
    },
    anatomy: {
      tr: 'Osteoderm (kemik plakalı) zırhlı sırt derisi, ikincil damak ve hayvanlar âlemindeki en yüksek ısırma kuvvetlerinden biri.',
      en: 'Armored osteoderm scutes, secondary bony palate enabling breathing while submerged, and extreme bite force.',
    },
    physiology: {
      tr: 'Ektotermiktir; güneşlenerek ısınır ve su içinde serinler. Kalbindeki Panizza deliği dalış sırasında kanı akciğerlerden sistemik dolaşıma yönlendirir.',
      en: 'Ectothermic thermoregulator; uses the Foramen of Panizza to divert blood from lungs during dives and boost gastric acid secretion.',
    },
    cellStructure: {
      tr: 'Çekirdekli oval eritrositler ve bikarbonata duyarlı özelleşmiş hemoglobin içerir.',
      en: 'Nucleated erythrocytes containing hemoglobin uniquely regulated by bicarbonate ions for sustained hypoxia tolerance.',
    },
    genetics: {
      chromosomeCount: '2n = 32',
      genomeSize: '~2.1 Gbp',
      notes: {
        tr: 'Cinsiyet kromozomu taşımaz; cinsiyet kuluçka yuvasının sıcaklığına göre belirlenir (TSD).',
        en: 'Exhibits temperature-dependent sex determination (TSD) rather than heteromorphic sex chromosomes.',
      },
    },
    reproduction: {
      tr: 'Ovipar; dişi 40–60 yumurtayı kum çukurlara gömer ve yavruları ağız içinde suya taşır.',
      en: 'Oviparous with rare reptilian maternal care—guarding nests and gently carrying hatchlings to water.',
    },
    metabolism: {
      tr: 'Düşük bazal metabolizma sayesinde tek büyük öğünle aylarca hayatta kalabilir.',
      en: 'Low resting metabolic rate permitting survival for months after a large meal.',
    },
    lifeCycle: {
      tr: 'Yumurta (80–90 gün) → yavru → genç → yetişkin (ömrü 60–70 yılı aşabilir).',
      en: 'Egg (~85 days) → hatchling → juvenile → adult (lifespan >60 years).',
    },
    ecologicalRole: {
      tr: 'Tatlı su ekosistemlerinde tepe yırtıcı ve leş temizleyici olarak nehir sağlığını korur.',
      en: 'Apex aquatic predator and scavenger maintaining riverine trophic balance.',
    },
    behaviorAndAdaptations: {
      tr: 'Çene çevresindeki basınç reseptörleri (ISO) sudaki en küçük titreşimleri algılar.',
      en: 'Integumentary sensory organs (ISOs) along the jaws detect minute water surface ripples.',
    },
    keyFacts: [
      { label: { tr: 'Kalp Yapısı', en: 'Heart'}, value: '4 Chambers + Panizza' },
      { label: { tr: 'Cinsiyet Belirleme', en: 'Sex Determination'}, value: 'Temperature (TSD)' },
      { label: { tr: 'Kromozom', en: 'Chromosomes'}, value: '2n = 32' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'ambystoma-mexicanum',
    category: 'animal',
    scientificName: 'Ambystoma mexicanum',
    commonName: { tr: 'Aksolotl (Meksika Semenderi)', en: 'Axolotl'},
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
    },
    evolutionaryHistory: {
      tr: 'Kaplan semenderi kompleksinden ayrılmış olup Xochimilco Gölü’nün serin sucul habitatında neotenik yaşam biçimi seçilmiştir.',
      en: 'Evolved from the tiger salamander complex, retaining aquatic neoteny in Lake Xochimilco.',
    },
    origin: {
      tr: 'Meksika Vadisi’ndeki Xochimilco ve Chalco göl sistemleri.',
      en: 'Endemic to the Lake Xochimilco canal system near Mexico City.',
    },
    anatomy: {
      tr: 'Başın iki yanında üçer çift tüylü dış solungaç, yüzgeç kenarlı kuyruk ve ince geçirgen deri.',
      en: 'Three pairs of feathery external gill stalks, finned tail, and permeable skin.',
    },
    physiology: {
      tr: 'Dış solungaçlara ek olarak deri solunumu ve ilkel akciğer solunumu yapabilir; tiroksin hormonu eksikliği nedeniyle doğal olarak suda kalır.',
      en: 'Respires via external gills, cutaneous diffusion, and rudimentary lungs; low thyroid hormone signaling preserves aquatic larval traits.',
    },
    cellStructure: {
      tr: 'Yüksek rejeneratif blastema oluşturma kapasitesine sahip büyük çekirdekli amfibi hücreleri.',
      en: 'Large amphibian cells capable of dedifferentiating into regenerative blastema tissue upon injury.',
    },
    genetics: {
      chromosomeCount: '2n = 28',
      genomeSize: '~32 Gbp (İnsan genomunun ~10 katı)',
      notes: {
        tr: 'Bilinen en büyük dizilenmiş hayvan genomlarından birine sahiptir (~32 milyar baz çifti).',
        en: 'Possesses one of the largest sequenced animal genomes (~32 Gbp, ~10× the size of the human genome).',
      },
    },
    reproduction: {
      tr: 'İç döllenme (spermatofor aktarımı) sonrası suya bırakılan yüzlerce jelatinimsi yumurta.',
      en: 'Internal fertilization via spermatophore followed by aquatic deposition of 100–600 eggs.',
    },
    metabolism: {
      tr: 'Ektotermik etçil; solucan, böcek larvası ve küçük kabukluları vakumlayarak avlar.',
      en: 'Ectothermic suction-feeding carnivore preying on worms, insect larvae, and small crustaceans.',
    },
    lifeCycle: {
      tr: 'Yumurta → larva → neotenik cinsel olgun yetişkin.',
      en: 'Egg → aquatic larva → sexually mature neotenic adult.',
    },
    ecologicalRole: {
      tr: 'Doğal göl ekosistemlerinde bentik omurgasız avcısıdır; günümüzde IUCN’ye göre Kritik Tehlikede (CR) türdür.',
      en: 'Benthic predator in native canals; critically endangered (CR) in the wild while abundant in research labs.',
    },
    behaviorAndAdaptations: {
      tr: 'Kayıp bir bacağı, kuyruğu, göz merceğini ve hatta ön beyin dokusunu makroskobik ve fonksiyonel olarak yeniden üretebilir.',
      en: 'Regenerates entire limbs, tail, retina, and forebrain regions without fibrotic scarring.',
    },
    keyFacts: [
      { label: { tr: 'Genom Boyutu', en: 'Genome Size'}, value: '~32 Gbp' },
      { label: { tr: 'Kromozom', en: 'Chromosomes'}, value: '2n = 28' },
      { label: { tr: 'Özellik', en: 'Key Trait'}, value: 'Neoteny + Regeneration' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'octopus-vulgaris',
    category: 'animal',
    scientificName: 'Octopus vulgaris',
    commonName: { tr: 'Adi Ahtapot', en: 'Common Octopus'},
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
    },
    evolutionaryHistory: {
      tr: 'Kafadanbacaklılar yumuşakça kabuğunu içselleştirip kaybederek yüksek hareketlilik ve sinir sistemi karmaşıklığına evrilmiştir.',
      en: 'Evolved from shelled molluscan ancestors by losing the external shell in favor of jet propulsion and high neural complexity.',
    },
    origin: {
      tr: 'Akdeniz, Doğu Atlantik ve tropikal/ılıman kıyı suları.',
      en: 'Mediterranean Sea, Eastern Atlantic, and temperate coastal waters.',
    },
    anatomy: {
      tr: 'Vantuzlu 8 kol, sert kitin gaga, 2 solungaç kalbi + 1 sistemik kalp ve omurgasızlar arasında benzersiz kamera tipi göz.',
      en: '8 sucker-lined arms, chitinous beak, 2 branchial + 1 systemic heart, and camera-type eyes (without blind spot).',
    },
    physiology: {
      tr: 'Oksijen taşımak için demir (hemoglobin) yerine bakır içeren hemosiyanin kullanır; manto boşluğundan su püskürterek jet hareketi sağlar.',
      en: 'Uses copper-containing hemocyanin in closed vessels and mantle jet propulsion for rapid escape.',
    },
    cellStructure: {
      tr: 'Nöronlarının yaklaşık üçte ikisi kollardaki otonom ganglionlarda dağılmıştır; kapsamlı RNA düzenleme (RNA editing) yapar.',
      en: 'Two-thirds of neurons reside in arm ganglia; exhibits extensive A-to-I RNA editing in neural transcripts.',
    },
    genetics: {
      chromosomeCount: '2n = 60',
      genomeSize: '~2.7 Gbp',
      notes: {
        tr: 'Omurgalılara paralel biçimde genişlemiş protokadherin gen ailelerine sahiptir.',
        en: 'Independently expanded protocadherin and C2H2 zinc-finger gene families supporting neural wiring.',
      },
    },
    reproduction: {
      tr: 'Semelpar (yaşamda tek üreme dönemi); dişi yumurtaları korur ve yavrular çıkana kadar beslenmez.',
      en: 'Semelparous; female guards egg festoons continuously until hatching.',
    },
    metabolism: {
      tr: 'Yüksek proteinli etçil metabolizma; yengeç, midye ve küçük balıklarla beslenir.',
      en: 'Active carnivorous metabolism feeding on crustaceans, bivalves, and small fish.',
    },
    lifeCycle: {
      tr: 'Yumurta → planktonik paralarva → bentik yetişkin (ortalama 1–2 yıl ömür).',
      en: 'Egg → planktonic paralarva → benthic adult (~1–2 year lifespan).',
    },
    ecologicalRole: {
      tr: 'Kıyısal kayalık resiflerin başlıca omurgasız avcılarından biridir.',
      en: 'Major mesopredator in coastal rocky reef food webs.',
    },
    behaviorAndAdaptations: {
      tr: 'Kromatofor, iridofor ve lökofor hücreleriyle aktif kamuflaj, problem çözme ve hindistancevizi kabuğu gibi araçları kullanma.',
      en: 'Instantaneous skin camouflage via chromatophores/papillae, observational learning, and shelter tool use.',
    },
    keyFacts: [
      { label: { tr: 'Kalp Sayısı', en: 'Hearts'}, value: '3 (2 Gill + 1 Systemic)' },
      { label: { tr: 'Kan Pigmenti', en: 'Blood Pigment'}, value: 'Hemocyanin (Cu, Blue)' },
      { label: { tr: 'Nöron Sayısı', en: 'Neurons'}, value: '~500 Million' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'lumbricus-terrestris',
    category: 'animal',
    scientificName: 'Lumbricus terrestris',
    commonName: { tr: 'Toprak Solucanı', en: 'Common Earthworm'},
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
    },
    evolutionaryHistory: {
      tr: 'Sölomlu halkalı solucanların karasal nemli toprak habitatına adapte olmuş Clitellata soyundandır.',
      en: 'Terrestrial clitellate annelid lineage adapted to burrowing in moist humus-rich soils.',
    },
    origin: {
      tr: 'Avrupa kökenli olup tarımla birlikte dünyanın ılıman bölgelerine yayılmıştır.',
      en: 'Native to Europe and widely naturalized across temperate soils globally.',
    },
    anatomy: {
      tr: '100–160 segment, kitin kıllar (setae), üreme kuşağı (clitellum) ve iki katmanlı kas duvarı.',
      en: '100–160 metameres, chitinous chaetae/setae for traction, glandular clitellum, and circular/longitudinal muscles.',
    },
    physiology: {
      tr: 'Hemoglobinli kapalı kan dolaşımı (5 çift aortik yay) ve nemli kütikülden deri solunumu yapar.',
      en: 'Closed vascular system with dissolved hemoglobin pumped by 5 pairs of pseudohearts; cutaneous gas exchange.',
    },
    cellStructure: {
      tr: 'Metanefridiyum boşaltım tübülleri ve kloragogen dokusu içeren sölomik epitel.',
      en: 'Coelomic epithelium with paired metanephridia per segment and glycogen-storing chloragogen tissue.',
    },
    genetics: {
      chromosomeCount: '2n = 36',
      genomeSize: '~1.3 Gbp',
      notes: {
        tr: 'Hermafrodit bireylerdir ancak karşılıklı çapraz döllenme zorunludur.',
        en: 'Simultaneous hermaphrodite requiring cross-fertilization between two individuals.',
      },
    },
    reproduction: {
      tr: 'Clitellum bölgesinden salgılanan kokon içine döllenmiş yumurtalar bırakılır.',
      en: 'Cross-fertilization followed by cocoon secretion from the clitellum.',
    },
    metabolism: {
      tr: 'Detritivor: ölü bitki dokuları ve toprak mikroorganizmalarını sindirir.',
      en: 'Detritivore digesting decaying plant litter and associated soil microbes.',
    },
    lifeCycle: {
      tr: 'Kokon → genç solucan → clitellum gelişimli ergin.',
      en: 'Cocoon → juvenile → clitellate adult.',
    },
    ecologicalRole: {
      tr: 'Toprağı havalandırır, su tutma kapasitesini artırır ve humus döngüsünü hızlandırır.',
      en: 'Dramatically enhances soil porosity, drainage, and mineral bioavailability.',
    },
    behaviorAndAdaptations: {
      tr: 'Derin dikey tüneller açar; geceleri yüzeye çıkarak organik yaprak artıklarını yuvasına çeker.',
      en: 'Nocturnal surface foraging coupled with deep vertical burrows.',
    },
    keyFacts: [
      { label: { tr: 'Dolaşım', en: 'Circulation'}, value: 'Closed + 5 Aortic Arches' },
      { label: { tr: 'Solunum', en: 'Respiration'}, value: 'Cutaneous' },
      { label: { tr: 'Boşaltım', en: 'Excretion'}, value: 'Metanephridia' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'aurelia-aurita',
    category: 'animal',
    scientificName: 'Aurelia aurita',
    commonName: { tr: 'Ay Denizanası', en: 'Moon Jellyfish'},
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
    },
    evolutionaryHistory: {
      tr: '500 milyon yılı aşkın süredir okyanuslarda var olan diploblastik (iki embriyonik tabakalı) hayvan grubundandır.',
      en: 'Ancient diploblastic marine lineage dating back >500 million years.',
    },
    origin: {
      tr: 'Dünya genelindeki kıyısal ılıman ve subtropikal denizler.',
      en: 'Cosmopolitan across coastal temperate and subtropical oceans.',
    },
    anatomy: {
      tr: 'Yüzde ~95’i su olan mezoglea tabakası, şemsiye (çan), kenar silleri ve merkezde 4 oral kol.',
      en: 'Gelatinous mesoglea (~95% water), bell margin with short tentacles, and four oral arms.',
    },
    physiology: {
      tr: 'Gaz değişimi ve atık uzaklaştırma doğrudan hücreler arası difüzyonla gerçekleşir; özel dolaşım veya solunum organı yoktur.',
      en: 'Direct diffusion across thin epidermis and gastrodermis; lacks dedicated respiratory or circulatory organs.',
    },
    cellStructure: {
      tr: 'Knidositler içinde nematokist adı verilen basınçlı yakıcı kapsüller taşır.',
      en: 'Specialized cnidocyte cells housing pressurized stinging nematocysts.',
    },
    genetics: {
      chromosomeCount: '2n = 44',
      genomeSize: '~710 Mbp',
      notes: {
        tr: 'Hox benzeri genler metagenez yaşam döngüsündeki polipli ve medüzlü vücut planlarını düzenler.',
        en: 'Developmental transcription factors coordinate radical metamorphosis from sessile polyp to pelagic medusa.',
      },
    },
    reproduction: {
      tr: 'Metagenez (döl almaşı): eşeyli medüz evresi planula larvası oluşturur; larva zemine tutunarak polip olur ve strobilasyonla eşeysiz efira/medüz üretir.',
      en: 'Alternation of generations: sexual medusa → planula larva → benthic scyphistoma polyp → asexual strobilation into ephyrae.',
    },
    metabolism: {
      tr: 'Zooplankton, kopepod ve küçük balık larvalarıyla beslenen heterotrof.',
      en: 'Planktivorous predator trapping zooplankton in mucus along the bell.',
    },
    lifeCycle: {
      tr: 'Planula → Polip (scyphistoma) → Strobila → Efira → Medüz.',
      en: 'Planula → Polyp → Strobila → Ephyra → Adult Medusa.',
    },
    ecologicalRole: {
      tr: 'Kıyısal pelajik besin ağında hem plankton avcısı hem de deniz kaplumbağaları ve güneş balıkları için avdır.',
      en: 'Key pelagic consumer and prey for sea turtles and ocean sunfish.',
    },
    behaviorAndAdaptations: {
      tr: 'Ropalia adı verilen duyu organları yerçekimini (statokist) ve ışığı (osellus) algılayarak çan kasılmalarını koordine eder.',
      en: 'Marginal rhopalia combine gravity-sensing statocysts and light-sensing ocelli to pace bell contractions.',
    },
    keyFacts: [
      { label: { tr: 'Su Oranı', en: 'Water Content'}, value: '~95%' },
      { label: { tr: 'Sinir Sistemi', en: 'Nervous System'}, value: 'Diffuse Nerve Net' },
      { label: { tr: 'Yaşam Döngüsü', en: 'Life Cycle'}, value: 'Polyp + Medusa' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'asterias-rubens',
    category: 'animal',
    scientificName: 'Asterias rubens',
    commonName: { tr: 'Adi Denizyıldızı', en: 'Common Starfish'},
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
    },
    evolutionaryHistory: {
      tr: 'İkili simetrili (bilateral) larvadan yetişkinlikte beşli ışınsal simetriye geçen evrimsel açıdan kordalılarla aynı deuterostome dalındadır.',
      en: 'Deuterostome invertebrate closely allied with chordates at the phylum level; larvae are bilaterally symmetrical before pentaradial metamorphosis.',
    },
    origin: {
      tr: 'Kuzeydoğu Atlantik ve Kuzey Denizi’nin kayalık ve kumlu kıyıları.',
      en: 'Rocky and sandy shores of the Northeast Atlantic and North Sea.',
    },
    anatomy: {
      tr: 'Merkezi diskten çıkan 5 kol, kalker ossiküllerden oluşan iç iskelet ve üst yüzeyde madreporit elek plağı.',
      en: 'Central disc with 5 arms, calcareous endoskeletal ossicles, and dorsal madreporite plate.',
    },
    physiology: {
      tr: 'Madreporitten giren deniz suyu halka ve ışınsal kanallarla tüp ayaklara basınç ileterek hareket ve tutunma sağlar.',
      en: 'Seawater enters via the madreporite into ring and radial canals to hydrostatically extend tube feet.',
    },
    cellStructure: {
      tr: 'Dermal brankiyalar (deri solungaçları) ve kol içindeki sindirim bezleri (pyloric caeca).',
      en: 'Gas exchange through dermal branchiae (papulae) and regenerative coelomocytes.',
    },
    genetics: {
      chromosomeCount: '2n = 44',
      genomeSize: '~418 Mbp',
      notes: {
        tr: 'Hox genleri beş kollu vücut ekseninin baş-benzeri genetik ekspresyonla nasıl kurulduğunu gösteren güncel çalışmalara konu olmuştur.',
        en: 'Modern genomic studies revealed head-like anterior gene expression along each of the five rays.',
      },
    },
    reproduction: {
      tr: 'Suya gamet bırakarak eşeyli üreme (dış döllenme) ve kol kopması sonrası eşeysiz yenilenme.',
      en: 'Broadcast spawning with external fertilization plus extraordinary regeneration from a severed arm + central disc fragment.',
    },
    metabolism: {
      tr: 'Etçil bentik avcı; özellikle midye (Mytilus edulis) popülasyonlarını avlar.',
      en: 'Benthic carnivore preying primarily on blue mussels (Mytilus edulis).',
    },
    lifeCycle: {
      tr: 'Bipinnaria larvası → Brachiolaria larvası → beşli simetrili genç denizyıldızı.',
      en: 'Bipinnaria larva → Brachiolaria larva → pentaradial juvenile.',
    },
    ecologicalRole: {
      tr: 'Midyelerin baskınlaşmasını önleyerek gelgit zonundaki biyoçeşitliliği koruyan kilit taşı tür.',
      en: 'Keystone predator preventing mussel monocultures in intertidal ecosystems.',
    },
    behaviorAndAdaptations: {
      tr: 'Her kolun ucunda ışığı algılayan basit bir göz noktası (osellus) bulunur.',
      en: 'Each arm tip carries a photoreceptor eyespot (ocellus) guiding navigation toward reef structures.',
    },
    keyFacts: [
      { label: { tr: 'Hareket Sistemi', en: 'Locomotion'}, value: 'Water Vascular System' },
      { label: { tr: 'Simetri', en: 'Symmetry'}, value: 'Pentaradial (Adult)' },
      { label: { tr: 'Genom', en: 'Genome'}, value: '~418 Mbp' },
    ],
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'arabidopsis-thaliana',
    category: 'plant',
    scientificName: 'Arabidopsis thaliana',
    commonName: { tr: 'Fare Kulağı Teresi', en: 'Thale Cress'},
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
    },
    evolutionaryHistory: {
      tr: 'Turpgiller (Brassicaceae) familyası içinde ~5–10 milyon yıl önce genom küçülmesi geçirmiştir.',
      en: 'Brassicaceae lineage that underwent chromosomal fusions and genome compaction over the last ~10 Ma.',
    },
    origin: {
      tr: 'Avrasya ve Kuzey Afrika yerlisi.',
      en: 'Native to Europe, Asia, and northwestern Africa.',
    },
    anatomy: {
      tr: 'Taban rozeti yaprakları, ince çiçek sapı, 4 taç yapraklı küçük beyaz çiçekler ve silikva meyvesi.',
      en: 'Basal rosette leaves, slender inflorescence stem, 4-petaled white flowers, and elongated silique seed pods.',
    },
    physiology: {
      tr: 'C3 fotosentez yolağı; ksilem ile su-mineral, floem ile sukroz taşır ve stoma açıklıklarını ABA hormonuyla düzenler.',
      en: 'C3 photosynthesis; vascular xylem/phloem transport and abscisic acid (ABA) regulated stomatal closure.',
    },
    cellStructure: {
      tr: 'Selüloz-pektin hücre duvarı, büyük merkezi koful, kloroplastlar ve plazmodesma bağlantıları içeren ökaryotik bitki hücresi.',
      en: 'Eukaryotic plant cell with cellulose wall, large central vacuole, chloroplasts, and plasmodesmata.',
    },
    genetics: {
      chromosomeCount: '2n = 10 (5 çift kromozom)',
      genomeSize: '~135 Mbp (~27.600 protein kodlayan gen)',
      notes: {
        tr: '2000 yılında tam genom dizilimi tamamlanan ilk bitkidir (Arabidopsis Genome Initiative).',
        en: 'First plant genome completely sequenced (2000), underpinning the ABC model of flower development.',
      },
    },
    reproduction: {
      tr: 'Çift eşeyli çiçeklerde ağırlıklı olarak kendi kendine tozlaşma (autogamy) ile tohum üretir.',
      en: 'Predominantly self-pollinating hermaphroditic flowers producing thousands of seeds per plant.',
    },
    metabolism: {
      tr: 'Ototrof; Calvin döngüsü ve RuBisCO enzimiyle CO₂ fikse ederek glikoz ve nişasta sentezler.',
      en: 'Photoautotroph fixing CO₂ via RuBisCO and the Calvin-Benson cycle.',
    },
    lifeCycle: {
      tr: 'Tek yıllık (annual): Çimlenme → rozet evresi → sapa kalkma → çiçeklenme → tohum olgunlaşması (~6–8 hafta).',
      en: 'Rapid annual cycle from germination to mature seeds in 6–8 weeks.',
    },
    ecologicalRole: {
      tr: 'Öncü yıllık ot olarak bozulmuş toprakları kolonize eder.',
      en: 'Ruderal pioneer colonizing open sandy or disturbed soils.',
    },
    behaviorAndAdaptations: {
      tr: 'Fitokrom ve kriptokrom fotoreseptörleriyle gün uzunluğunu (fotoperiyodizm) ve vernalizasyonu (soğuklama ihtiyacını) ölçer.',
      en: 'Integrates photoperiod (via phytochromes/cryptochromes) and vernalization (FLC epigenetic silencing) to time flowering.',
    },
    keyFacts: [
      { label: { tr: 'Kromozom', en: 'Chromosomes'}, value: '2n = 10' },
      { label: { tr: 'Genom Boyutu', en: 'Genome Size'}, value: '135 Mbp' },
      { label: { tr: 'Yaşam Döngüsü', en: 'Generation Time'}, value: '~6 Weeks' },
    ],
    animationType: 'photosynthesis',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'saccharomyces-cerevisiae',
    category: 'fungus',
    scientificName: 'Saccharomyces cerevisiae',
    commonName: { tr: 'Ekmek Mayası', en: 'Baker’s Yeast'},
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
    },
    evolutionaryHistory: {
      tr: 'Yaklaşık 100 milyon yıl önce gerçekleşen antik bir genom duplikasyonundan sonra fermantasyon verimliliği artmıştır (Crabtree etkisi).',
      en: 'Underwent an ancient whole-genome duplication (~100 Ma) enhancing aerobic fermentation capacity.',
    },
    origin: {
      tr: 'Olgun meyve yüzeyleri ve ağaç özsularında doğal olarak evrimleşmiş, binlerce yıldır ekmek ve fermantasyonda evcilleştirilmiştir.',
      en: 'Natural habitats include ripe fruit skins and oak bark; domesticated by humans for millennia.',
    },
    anatomy: {
      tr: '5–10 µm çapında küresel-oval tek hücre; tomurcuklanma sırasında ana hücrede kitin yapılı tomurcuk izi (bud scar) kalır.',
      en: 'Ovoid single cell (5–10 µm) leaving a chitinous bud scar on the mother cell after each division.',
    },
    physiology: {
      tr: 'Oksijenli ortamda solunum yapabildiği gibi yüksek şeker varlığında oksijen olsa bile alkolik fermantasyona (etanol + CO₂) geçer.',
      en: 'Facultative anaerobe performing oxidative phosphorylation or alcoholic fermentation (producing ethanol and CO₂).',
    },
    cellStructure: {
      tr: 'Glukan-mannoprotein ve kitinden oluşan hücre duvarı, zarlı çekirdek, mitokondriler, koful ve 80S ribozomlar içerir.',
      en: 'Eukaryotic fungal cell bounded by a beta-glucan/mannan/chitin wall, containing nucleus, mitochondria, and 80S ribosomes.',
    },
    genetics: {
      chromosomeCount: 'n = 16 (haploid) / 2n = 32 (diploid)',
      genomeSize: '~12.1 Mbp (~6.000 gen)',
      notes: {
        tr: '1996’da tam genomu dizilenen ilk ökaryotik organizmadır.',
        en: 'First eukaryotic organism to have its entire genome sequenced (1996).',
      },
    },
    reproduction: {
      tr: 'Uygun koşullarda mitozla tomurcuklanma; besin kıtlığında diploid hücre mayozla 4 haploid askospor oluşturur.',
      en: 'Mitotic budding in rich media; starvation triggers meiosis in diploids to yield 4 haploid ascospores inside an ascus.',
    },
    metabolism: {
      tr: 'Kemoorganoheterotrof; glikoz, fruktoz, maltoz ve sukrozu fermente eder.',
      en: 'Chemoorganoheterotroph fermenting hexoses and disaccharides.',
    },
    lifeCycle: {
      tr: 'Haploid (MATa ve MATα) eşleşme tipleri birleşerek diploid zigot oluşturabilir.',
      en: 'Alternates between MATa/MATα haploid vegetative cells and stable diploid cells.',
    },
    ecologicalRole: {
      tr: 'Doğada şekerce zengin bitkisel dokuların ayrışmasına katılır; endüstride biyoteknolojik üretim aracıdır.',
      en: 'Decomposes simple sugars in fruit ecosystems and serves as a workhorse for recombinant protein production.',
    },
    behaviorAndAdaptations: {
      tr: 'Stres altında şaperon proteinler (Hsp) ve trehaloz biriktirerek ısı ve ozmotik şoka direnir.',
      en: 'Accumulates trehalose and heat-shock chaperones to survive desiccation and thermal stress.',
    },
    keyFacts: [
      { label: { tr: 'Kromozom', en: 'Chromosomes'}, value: 'n = 16 / 2n = 32' },
      { label: { tr: 'Genom', en: 'Genome Size'}, value: '12.1 Mbp' },
      { label: { tr: 'Önem', en: 'Milestone'}, value: '1st Sequenced Eukaryote (1996)' },
    ],
    animationType: 'mitosis',
    sources: [NCBI_SOURCE, COL_SOURCE],
  },
  {
    id: 'paramecium-caudatum',
    category: 'protist',
    scientificName: 'Paramecium caudatum',
    commonName: { tr: 'Terliksi Hayvan (Paramesyum)', en: 'Paramecium caudatum'},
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
    },
    evolutionaryHistory: {
      tr: 'Alveolata süper grubuna aittir; pelikül altındaki alveol kesecikleri ve karmaşık çekirdek dimorfizmi ile özelleşmiştir.',
      en: 'Member of Alveolata exhibiting nuclear dimorphism and sub-pellicular alveoli.',
    },
    origin: {
      tr: 'Dünya genelindeki tatlı su göletleri, akarsular ve organikçe zengin durgun sular.',
      en: 'Freshwater ponds, slow streams, and stagnant pools worldwide.',
    },
    anatomy: {
      tr: '170–290 µm boyunda terlik biçimli esnek pelikül; ağız oluğu (oral groove), iki yıldızsı kontraktil koful ve savunma trikosistleri.',
      en: 'Slipper-shaped flexible pellicle (170–290 µm) covered in synchronized cilia, oral groove, and defensive trichocysts.',
    },
    physiology: {
      tr: 'Tatlı sudan hücreye giren fazla suyu yıldız şeklindeki kontraktil kofullar ritmik olarak pompalayıp dışarı atar; aksi halde hücre patlar.',
      en: 'Twin contractile vacuoles actively expel excess osmotic water influx; cilia beat via metachronal waves.',
    },
    cellStructure: {
      tr: 'Nükleer dimorfizm: Bir büyük makronükleus (günlük gen ekspresyonu) ve bir küçük mikronükleus (genetik aktarım).',
      en: 'Nuclear dimorphism: somatic macronucleus governing metabolism and germline micronucleus governing sexual recombination.',
    },
    genetics: {
      chromosomeCount: 'Mikronükleus diploid (~2n=150-300); makronükleus yüksek poliploid',
      genomeSize: '~30 Mbp (mikronükleer karmaşıklık farklıdır)',
      notes: {
        tr: 'Alternatif genetik kod kullanır: UAA ve UAG durdurma kodonları yerine glutamin kodlar.',
        en: 'Uses a non-standard genetic code where UAA and UAG encode glutamine rather than stop codons.',
      },
    },
    reproduction: {
      tr: 'Enine ikiye bölünme (eşeysiz) ve genetik çeşitlilik için iki bireyin ağız oluğundan birleştiği konjugasyon.',
      en: 'Asexual transverse binary fission and sexual conjugation exchanging haploid micronuclei.',
    },
    metabolism: {
      tr: 'Fagositozla bakteri ve tek hücreli algleri besin kofuluna alır ve lizozomlarla sindirir.',
      en: 'Heterotrophic bacterivore forming food vacuoles at the cytopharynx and digesting via lysosomal fusion.',
    },
    lifeCycle: {
      tr: 'Vejetatif bölünme döngüleri arasında periyodik konjugasyon veya otogami ile genetik yenilenme geçirir.',
      en: 'Serial binary fission interspersed with conjugation to reset clonal aging.',
    },
    ecologicalRole: {
      tr: 'Tatlı su mikrobiyal besin ağında bakteri popülasyonlarını kontrol eder.',
      en: 'Controls bacterial biomass in freshwater microbial loops.',
    },
    behaviorAndAdaptations: {
      tr: 'Bir engele çarptığında kalsiyum iyonu akışıyla sil vurum yönünü tersine çevirerek "kaçınma reaksiyonu" gösterir.',
      en: 'Depolarization-triggered Ca²⁺ influx reverses ciliary beat direction (avoidance reaction) upon obstacle contact.',
    },
    keyFacts: [
      { label: { tr: 'Çekirdek Yapısı', en: 'Nuclei'}, value: 'Macro + Micronucleus' },
      { label: { tr: 'Osmoregülasyon', en: 'Osmoregulation'}, value: '2 Contractile Vacuoles' },
      { label: { tr: 'Genetik Kod', en: 'Genetic Code'}, value: 'UAA/UAG → Gln' },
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

// Bazı canlı adları GBIF veya NCBI'da farklı bir bilimsel adla kayıtlıdır (eş anlamlı adlar veya cins kaydı).
// Bu canlılar için doğrulama sorgusunda kullanılacak adları burada tanımla.
const VERIFICATION_QUERY_OVERRIDES: Record<string, { gbifQuery?: string; ncbiQuery?: string }> = {
  'Methanobacterium thermoautotrophicum': { ncbiQuery: 'Methanothermobacter thermautotrophicus' },
  'Prometheoarchaeum syntrophicum': { ncbiQuery: 'Candidatus Lokiarchaeum ossiferum' },
  'Borrelia burgdorferi': { ncbiQuery: 'Borreliella burgdorferi' },
  'Rhodobacter sphaeroides': { ncbiQuery: 'Cereibacter sphaeroides' },
  'Mycoplasma pneumoniae': { ncbiQuery: 'Mycoplasmoides pneumoniae' },
  'Prevotella copri': { ncbiQuery: 'Segatella copri' },
  'Pelagibacter ubique': { gbifQuery: 'Candidatus Pelagibacter ubique', ncbiQuery: 'Pelagibacter' },
  'Ashbya gossypii': { ncbiQuery: 'Eremothecium gossypii' },
  'Nummulites gizehensis': { ncbiQuery: 'Nummulites' },
  'Spirogyra porticalis': { ncbiQuery: 'Spirogyra' },
  'Aspidoscelis neomexicana': { ncbiQuery: 'Aspidoscelis neomexicanus' },
  'Anammox Candidatus Brocadia': { gbifQuery: 'Candidatus Brocadia', ncbiQuery: 'Candidatus Brocadia' },
  'Coxiella-like Symbiont Rickettsiella': { gbifQuery: 'Rickettsiella', ncbiQuery: 'Rickettsiella' },
  'Acantharea Acanthometra': { gbifQuery: 'Acanthometra', ncbiQuery: 'Acanthometra' },
  'Magnetospirillum magneticum': { gbifQuery: 'Paramagnetospirillum magneticum' },
};

const seenIds = new Set<string>();
const seenBinomials = new Set<string>();

export const ORGANISMS: OrganismEntry[] = rawMerged
  .filter((entry) => {
    const normId = entry.id.trim().toLowerCase();
    const normName = entry.scientificName.trim().toLowerCase();
    if (seenIds.has(normId) || seenBinomials.has(normName)) {
      return false;
    }
    seenIds.add(normId);
    seenBinomials.add(normName);
    return true;
  })
  .map((entry) => {
    const override = VERIFICATION_QUERY_OVERRIDES[entry.scientificName];
    return override ? { ...entry, ...override } : entry;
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

