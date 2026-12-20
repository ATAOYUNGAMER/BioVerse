import type { LocalizedString } from '../types/bioverse';
import { EXTRA_SCIENTISTS } from './scientistsExtra';
import { MORE_SCIENTISTS_E } from './scientistsMoreE';
import { MORE_SCIENTISTS_F } from './scientistsMoreF';
import { MORE_SCIENTISTS_G } from './scientistsBioG';
import { MORE_SCIENTISTS_H } from './scientistsBioH';
import { MORE_SCIENTISTS_I } from './scientistsBioI';
import { MORE_SCIENTISTS_FAMOUS_A } from './scientistsFamousA';
import { MORE_SCIENTISTS_FAMOUS_B } from './scientistsFamousB';
import { MORE_SCIENTISTS_FAMOUS_C } from './scientistsFamousC';
import { MORE_SCIENTISTS_FAMOUS_D } from './scientistsFamousD';
import { MORE_SCIENTISTS_FAMOUS_E } from './scientistsFamousE';

export type ScientistFieldId =
  | 'evolution'
  | 'genetics'
  | 'microbiology'
  | 'cell'
  | 'physiology'
  | 'biochemistry'
  | 'ecology'
  | 'botany'
  | 'neuroscience';

export interface ScientistField {
  id: ScientistFieldId;
  label: LocalizedString;
}

export const SCIENTIST_FIELDS: ScientistField[] = [
  { id: 'evolution', label: { tr: 'Evrim ve Doğa Tarihi', en: 'Evolution & Natural History' } },
  { id: 'genetics', label: { tr: 'Genetik ve Moleküler Biyoloji', en: 'Genetics & Molecular Biology' } },
  { id: 'microbiology', label: { tr: 'Mikrobiyoloji ve İmmünoloji', en: 'Microbiology & Immunology' } },
  { id: 'cell', label: { tr: 'Hücre Biyolojisi ve Mikroskopi', en: 'Cell Biology & Microscopy' } },
  { id: 'physiology', label: { tr: 'Anatomi, Fizyoloji ve Tıp', en: 'Anatomy, Physiology & Medicine' } },
  { id: 'biochemistry', label: { tr: 'Biyokimya ve Biyofizik', en: 'Biochemistry & Biophysics' } },
  { id: 'ecology', label: { tr: 'Ekoloji ve Çevre Bilimi', en: 'Ecology & Environmental Science' } },
  { id: 'botany', label: { tr: 'Botanik, Mikoloji ve Taksonomi', en: 'Botany, Mycology & Taxonomy' } },
  { id: 'neuroscience', label: { tr: 'Nörobilim ve Davranış', en: 'Neuroscience & Behavior' } },
];

export interface ScientistEntry {
  id: string;
  name: string;
  years: string;
  country: LocalizedString;
  fieldGroup: ScientistFieldId;
  field: LocalizedString;
  bio: LocalizedString;
  discoveries: LocalizedString[];
  contribution: LocalizedString;
  legacy: LocalizedString;
}

/**
 * Scientist profiles used by the Scientists center.
 * Contributions are described with collaborators in mind; no discovery is
 * attributed to a single person when the historical record shows teamwork.
 */
const SCIENTISTS_BASE: ScientistEntry[] = [
  {
    id: 'charles-darwin',
    name: 'Charles Darwin',
    years: '1809–1882',
    fieldGroup: 'evolution',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Evrim biyolojisi · Doğa tarihi', en: 'Evolutionary biology · Natural history' },
    bio: {
      tr: 'Beagle gemisiyle yaptığı beş yıllık dünya turunda fosil ve tür çeşitliliğini gözlemledi; Galápagos adalarındaki ispinozlar üzerine düşüncelerini sistematik hâle getirdi.',
      en: 'During his five-year voyage on HMS Beagle he recorded fossils and species variation, later systematizing his ideas with the Galápagos finches.',
    },
    discoveries: [
      { tr: 'Doğal seçilim yoluyla evrim kuramı.', en: 'Theory of evolution by natural selection.' },
      { tr: 'Mercan resiflerinin oluşum modeli.', en: 'A model of coral reef formation.' },
      { tr: 'Sürüngen ve kuş fosillerinde morfolojik ilişkiler.', en: 'Morphological links among reptile and bird fossils.' },
    ],
    contribution: {
      tr: '1859’da yayımlanan “Türlerin Kökeni”, biyolojik çeşitliliği ortak ata ve seçilimle açıklayan çerçeveyi kurdu. Alfred Russel Wallace aynı fikri bağımsız olarak geliştirdi ve 1858’de Linnean Society’de birlikte sunuldu.',
      en: '“On the Origin of Species” (1859) established common ancestry and selection as the framework for explaining biodiversity. Alfred Russel Wallace independently reached the same idea, jointly presented at the Linnean Society in 1858.',
    },
    legacy: {
      tr: 'Evrim kuramı modern biyolojinin birleştirici çerçevesidir; genetik, ekoloji ve koruma biyolojisi onu kullanır.',
      en: 'Evolution is the unifying framework of modern biology, shaping genetics, ecology, and conservation.',
    },
  },
  {
    id: 'gregor-mendel',
    name: 'Gregor Mendel',
    years: '1822–1884',
    fieldGroup: 'genetics',
    country: { tr: 'Avusturya-Macaristan (Brno)', en: 'Austria-Hungary (Brno)' },
    field: { tr: 'Kalıtım genetiği · Botanik', en: 'Heredity · Botany' },
    bio: {
      tr: 'Brno’daki manastır bahçesinde bezelye bitkileriyle binlerce kontrollü çaprazlama yapan Augustinian rahibi.',
      en: 'An Augustinian friar who carried out thousands of controlled pea crosses in the Brno monastery garden.',
    },
    discoveries: [
      { tr: 'Kalıtımın ayrılma (segregasyon) yasası.', en: 'Law of segregation.' },
      { tr: 'Bağımsız dağılım yasası.', en: 'Law of independent assortment.' },
      { tr: 'Baskın ve çekinik özellik kavramı.', en: 'Dominant and recessive traits.' },
    ],
    contribution: {
      tr: 'Kalıtımı matematiksel oranlarla (3:1, 9:3:3:1) açıklayan ilk kişi oldu. Çalışmaları 1900’de Correns, de Vries ve Tschermak tarafından yeniden keşfedildi.',
      en: 'He first explained inheritance with mathematical ratios (3:1, 9:3:3:1). His work was rediscovered in 1900 by Correns, de Vries, and Tschermak.',
    },
    legacy: {
      tr: 'Genetik disiplininin temelini attı; modern ıslah ve tıbbi genetik onun ayrılma ilkesine dayanır.',
      en: 'Founded genetics; modern breeding and medical genetics rest on his segregation principle.',
    },
  },
  {
    id: 'louis-pasteur',
    name: 'Louis Pasteur',
    years: '1822–1895',
    fieldGroup: 'microbiology',
    country: { tr: 'Fransa', en: 'France' },
    field: { tr: 'Mikrobiyoloji · Kimya', en: 'Microbiology · Chemistry' },
    bio: {
      tr: 'Strasbourg ve Paris’te kimya profesörü olarak kristal simetrisiyle başlayıp fermentasyon ve hastalık üzerine yoğunlaştı.',
      en: 'A chemistry professor in Strasbourg and Paris who moved from crystal symmetry to fermentation and disease.',
    },
    discoveries: [
      { tr: 'Kuğu boyun deneyiyle kendiliğinden oluşun çürütülmesi.', en: 'Disproof of spontaneous generation with the swan-neck flask.' },
      { tr: 'Pastörizasyon yöntemi.', en: 'Pasteurization.' },
      { tr: 'Kuduz ve şarbon aşıları.', en: 'Rabies and anthrax vaccines.' },
    ],
    contribution: {
      tr: 'Mikroorganizmaların fermentasyon ve hastalıkla ilişkisini gösterdi; germ teorisinin gelişmesine ve aşı üretimine öncülük etti.',
      en: 'He linked microorganisms to fermentation and disease, advancing germ theory and vaccine development.',
    },
    legacy: {
      tr: 'Gıda güvenliği, sterilizasyon ve aşı araştırmaları onun yöntemlerinden türedi.',
      en: 'Food safety, sterilization, and vaccine research grew from his methods.',
    },
  },
  {
    id: 'rosalind-franklin',
    name: 'Rosalind Franklin',
    years: '1920–1958',
    fieldGroup: 'genetics',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'X-ışını kırınımı · Moleküler biyoloji', en: 'X-ray crystallography · Molecular biology' },
    bio: {
      tr: 'Paris’te X-ışını kristalografi tekniklerini öğrendikten sonra Londra King’s College’da DNA lifleri üzerinde çalıştı.',
      en: 'After mastering X-ray crystallography in Paris, she worked on DNA fibers at King’s College London.',
    },
    discoveries: [
      { tr: 'DNA’nın B formuna ait 51 numaralı X-ışını fotoğrafı.', en: 'Photo 51 of the DNA B-form.' },
      { tr: 'Tütün mozaik virüsü ve kömür üzerine yapısal çalışmalar.', en: 'Structural work on tobacco mosaic virus and coal.' },
    ],
    contribution: {
      tr: 'Fotoğraf 51 sarmalın ölçülerini ortaya koydu; Watson ve Crick modeli kurarken bu veriden yararlandı. Franklin ayrıca DNA’nın iki formunu (A ve B) ayırt etti.',
      en: 'Photo 51 revealed the helix dimensions used by Watson and Crick. Franklin also distinguished the A and B forms of DNA.',
    },
    legacy: {
      tr: 'Kadın bilim insanlarının görünürlüğü ve veri paylaşımı etiği tartışmalarında merkezi bir figürdür.',
      en: 'A central figure in discussions of credit, data sharing, and women in science.',
    },
  },
  {
    id: 'james-watson',
    name: 'James Watson',
    years: '1928–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler biyoloji', en: 'Molecular biology' },
    bio: {
      tr: 'Chicago ve Indiana’da eğitim aldıktan sonra Cambridge’de Francis Crick ile DNA modeli üzerinde çalıştı.',
      en: 'Trained in Chicago and Indiana, he worked on the DNA model with Francis Crick at Cambridge.',
    },
    discoveries: [
      { tr: 'DNA çift sarmal modeli (1953).', en: 'DNA double-helix model (1953).' },
    ],
    contribution: {
      tr: 'Crick ile birlikte baz eşleşmesine dayalı çift sarmal modeli önerdi. Model, Franklin ve Wilkins’in X-ışını verilerini ve Chargaff’ın baz oranlarını kullandı.',
      en: 'With Crick he proposed the base-paired double helix, drawing on X-ray data from Franklin and Wilkins and Chargaff’s base ratios.',
    },
    legacy: {
      tr: 'Sonraki moleküler biyoloji çağını başlattı; ancak Franklin’e verilen pay tartışmaları da sürmektedir.',
      en: 'Opened the molecular biology era, though debate over credit to Franklin continues.',
    },
  },
  {
    id: 'francis-crick',
    name: 'Francis Crick',
    years: '1916–2004',
    fieldGroup: 'genetics',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Moleküler biyoloji · Nörobilim', en: 'Molecular biology · Neuroscience' },
    bio: {
      tr: 'Fizik eğitiminden sonra biyolojiye geçti; Cambridge’de X-ışını verileriyle DNA yapısını modelledi.',
      en: 'Moved from physics to biology and modelled DNA structure from X-ray data at Cambridge.',
    },
    discoveries: [
      { tr: 'DNA çift sarmal modeli.', en: 'DNA double helix.' },
      { tr: 'Genetik kodun üçlü (triplet) düzende olduğunun önerilmesi.', en: 'Proposal of the triplet genetic code.' },
      { tr: 'Santral dogma kavramı.', en: 'Central dogma concept.' },
    ],
    contribution: {
      tr: '1953 modelinin yanı sıra 1958’de DNA → RNA → protein bilgi akışını formüle etti; Nirenberg ve Matthaei’nin kod çözümü çalışmalarıyla birlikte genetik kod anlaşıldı.',
      en: 'Beyond the 1953 model, he formulated the DNA → RNA → protein flow in 1958; the code was deciphered with Nirenberg and Matthaei.',
    },
    legacy: {
      tr: 'Moleküler biyolojinin bilgi akışı paradigmasını kurdu.',
      en: 'Established the information-flow paradigm of molecular biology.',
    },
  },
  {
    id: 'barbara-mcclintock',
    name: 'Barbara McClintock',
    years: '1902–1992',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Sitogenetik · Genetik', en: 'Cytogenetics · Genetics' },
    bio: {
      tr: 'Cornell’de mısır kromozomlarını mikroskopla izleyerek genetiğin erken döneminde çalıştı.',
      en: 'Worked early in genetics by tracking maize chromosomes under the microscope at Cornell.',
    },
    discoveries: [
      { tr: 'Kromozomlarda “sıçrayan genler” (transpozonlar).', en: 'Transposable elements (“jumping genes”).' },
      { tr: 'Mısırda kromozom kırılma ve halka oluşumları.', en: 'Chromosome breakage and ring formation in maize.' },
    ],
    contribution: {
      tr: 'Genomun sabit olmadığını, genlerin yer değiştirebildiğini gösterdi. Bulguları yıllarca yeterince kabul görmedi; 1983’te Nobel ödülü aldı.',
      en: 'Showed the genome is dynamic and genes can move. Her findings were long underappreciated; she received the Nobel Prize in 1983.',
    },
    legacy: {
      tr: 'Transpozonlar bugün genom evrimi ve hastalık araştırmalarının merkezindedir.',
      en: 'Transposons are now central to genome evolution and disease research.',
    },
  },
  {
    id: 'alexander-fleming',
    name: 'Alexander Fleming',
    years: '1881–1955',
    fieldGroup: 'microbiology',
    country: { tr: 'İskoçya', en: 'Scotland' },
    field: { tr: 'Mikrobiyoloji · Bakteriyoloji', en: 'Microbiology · Bacteriology' },
    bio: {
      tr: 'Londra’da St Mary’s Hastanesi’nde stafilokok kültürleriyle çalışan bakteriyolog.',
      en: 'A bacteriologist working with staphylococcus cultures at St Mary’s Hospital, London.',
    },
    discoveries: [
      { tr: 'Penisilinin antibakteriyel etkisi (1928).', en: 'Antibacterial action of penicillin (1928).' },
      { tr: 'Lizozim enzimi.', en: 'Lysozyme enzyme.' },
    ],
    contribution: {
      tr: 'Küfün bakterileri engellediğini gözlemledi. Penisilinin ilaç olarak üretilmesinde Florey ve Chain’in ekibi kritik rol oynadı; üçü 1945 Nobel ödülünü paylaştı.',
      en: 'Observed mould inhibiting bacteria. Florey and Chain’s team was critical to turning it into a drug; the three shared the 1945 Nobel Prize.',
    },
    legacy: {
      tr: 'Antibiyotik çağını başlattı; antibiyotik direnci bugünkü en büyük halk sağlığı sorunlarından biridir.',
      en: 'Launched the antibiotic era; resistance is now a major public-health challenge.',
    },
  },
  {
    id: 'carl-linnaeus',
    name: 'Carl Linnaeus',
    years: '1707–1778',
    fieldGroup: 'botany',
    country: { tr: 'İsveç', en: 'Sweden' },
    field: { tr: 'Taksonomi · Botanik', en: 'Taxonomy · Botany' },
    bio: {
      tr: 'Uppsala’da tıp ve botanik eğitimi aldı; Avrupa’yı gezerek binlerce örnek topladı.',
      en: 'Studied medicine and botany in Uppsala, travelling Europe to collect thousands of specimens.',
    },
    discoveries: [
      { tr: 'İkili adlandırma sistemi (cins + tür).', en: 'Binomial nomenclature (genus + species).' },
      { tr: 'Hiyerarşik sınıflandırma basamakları.', en: 'Hierarchical classification ranks.' },
    ],
    contribution: {
      tr: '“Systema Naturae” ile canlıları düzenli bir hiyerarşiye yerleştirdi. Bugünkü kodlar onun ikili adlandırmasını sürdürür (hayvanlar için ICZN, bitkiler için ICN).',
      en: '“Systema Naturae” arranged organisms in a hierarchical system. Modern codes (ICZN, ICN) continue his binomial format.',
    },
    legacy: {
      tr: 'Biyolojik iletişimi evrensel kılan adlandırma standardını kurdu.',
      en: 'Created the naming standard that made biological communication universal.',
    },
  },
  {
    id: 'antonie-van-leeuwenhoek',
    name: 'Antonie van Leeuwenhoek',
    years: '1632–1723',
    fieldGroup: 'cell',
    country: { tr: 'Hollanda', en: 'Netherlands' },
    field: { tr: 'Mikroskopi · Doğa gözlemi', en: 'Microscopy · Natural observation' },
    bio: {
      tr: 'Delft’te kumaş tüccarıydı; kendi cilaladığı tek mercekli mikroskoplarla gözlemler yaptı ve sonuçlarını Royal Society’ye yazdı.',
      en: 'A Delft cloth merchant who built his own single-lens microscopes and reported observations to the Royal Society.',
    },
    discoveries: [
      { tr: 'Tek hücreli canlıları (“animalcules”) ilk tanımlayan gözlemler.', en: 'First descriptions of single-celled “animalcules”.' },
      { tr: 'Bakteri, protist ve alyuvarların gözlenmesi.', en: 'Observation of bacteria, protists, and red blood cells.' },
    ],
    contribution: {
      tr: 'Hücre içi dünyanın varlığını gösterdi; mercek ustalığı döneminin büyütme sınırlarını aştı. Robert Hooke’un hücre gözlemiyle birlikte hücre teorisinin önünü açtı.',
      en: 'Revealed the microscopic world; his lens craftsmanship exceeded the era’s limits. Together with Hooke’s cell observation, this prepared the way for cell theory.',
    },
    legacy: {
      tr: 'Mikrobiyolojinin ilk gözlem temelini attı.',
      en: 'Laid the observational foundation of microbiology.',
    },
  },
  {
    id: 'robert-hooke',
    name: 'Robert Hooke',
    years: '1635–1703',
    fieldGroup: 'cell',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Biyoloji · Fizik · Mimarlık', en: 'Biology · Physics · Architecture' },
    bio: {
      tr: 'Oxford ve Londra’da çalışan çok yönlü bir doğa filozofu; Royal Society’nin deneysel görevlerinden birini yürüttü.',
      en: 'A polymath natural philosopher in Oxford and London who curated Royal Society experiments.',
    },
    discoveries: [
      { tr: 'Mantar kesitinde “cella” (hücre) adını verdiği odacıkların ilk tanımı (1665).', en: 'First description of “cell” compartments in cork (1665).' },
      { tr: 'Yaylar ve esneklik yasası (Hooke yasası).', en: 'Hooke’s law of elasticity.' },
    ],
    contribution: {
      tr: '“Micrographia” adlı eserinde mikroskobik gözlemlerini çizimlerle belgeledi. Gördüğü aslında ölü mantar hücre duvarlarıydı; ancak “hücre” terimi ondan kaldı.',
      en: 'Documented microscopic observations in “Micrographia”. What he saw were dead cork cell walls, but the term “cell” endured.',
    },
    legacy: {
      tr: 'Hücre kavramının adını ve ilk görsel kayıtlarını sağladı.',
      en: 'Provided the name and earliest visual records for the cell concept.',
    },
  },
  {
    id: 'rachel-carson',
    name: 'Rachel Carson',
    years: '1907–1964',
    fieldGroup: 'ecology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Deniz biyolojisi · Çevre koruma', en: 'Marine biology · Environmental science' },
    bio: {
      tr: 'Deniz biyoloğu ve yazar; ABD Balık ve Yaban Hayatı Servisi’nde çalıştı ve deniz üzerine popüler kitaplar yazdı.',
      en: 'A marine biologist and writer who worked for the US Fish and Wildlife Service and wrote popular books on the sea.',
    },
    discoveries: [
      { tr: 'Pestisitlerin besin zincirinde birikmesine dair belgelenmiş bilimsel derleme.', en: 'Documented synthesis of pesticide bioaccumulation in food chains.' },
      { tr: 'DDT’nin kuş üreme başarısına etkisine dair uyarılar.', en: 'Warnings on DDT effects on bird reproduction.' },
    ],
    contribution: {
      tr: '1962’de yayımlanan “Sessiz Bahar”, kimyasalların ekosistemlere yayılan zararını halka aktardı ve ABD’de DDT’nin yasaklanma sürecini hızlandırdı.',
      en: '“Silent Spring” (1962) brought evidence of chemical damage to the public and helped accelerate the DDT ban in the US.',
    },
    legacy: {
      tr: 'Modern çevre hareketinin ve biyoakümülasyon kavramının öncülerindendir.',
      en: 'A pioneer of the modern environmental movement and the concept of bioaccumulation.',
    },
  },
];

export const SCIENTISTS: ScientistEntry[] = [
  ...SCIENTISTS_BASE,
  ...EXTRA_SCIENTISTS,
  ...MORE_SCIENTISTS_E,
  ...MORE_SCIENTISTS_F,
  ...MORE_SCIENTISTS_G,
  ...MORE_SCIENTISTS_H,
  ...MORE_SCIENTISTS_I,
  ...MORE_SCIENTISTS_FAMOUS_A,
  ...MORE_SCIENTISTS_FAMOUS_B,
  ...MORE_SCIENTISTS_FAMOUS_C,
  ...MORE_SCIENTISTS_FAMOUS_D,
  ...MORE_SCIENTISTS_FAMOUS_E,
];
