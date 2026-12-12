import type { LocalizedString } from '../types/bioverse';

export interface PlantCareGuide {
  id: string;
  name: LocalizedString;
  scientificName: string;
  light: LocalizedString;
  water: LocalizedString;
  soil: LocalizedString;
  temperature: LocalizedString;
  harvest: LocalizedString;
  commonMistakes: LocalizedString[];
  tip: LocalizedString;
}

export interface CarePrinciple {
  id: string;
  title: LocalizedString;
  body: LocalizedString;
}

export interface CareSource {
  name: string;
  url: string;
}

/** Practical indoor/balcony plant care, aimed at beginners. */
export const PLANT_CARE_GUIDES: PlantCareGuide[] = [
  {
    id: 'basil',
    name: { tr: 'Fesleğen', en: 'Basil' },
    scientificName: 'Ocimum basilicum',
    light: {
      tr: 'Günde 6–8 saat doğrudan güneş; pencere önü en iyi yeridir.',
      en: '6–8 hours of direct sun; a sunny windowsill works best.',
    },
    water: {
      tr: 'Toprağın üst 1–2 cm’i kurudukça sulayın; yaprak ıslatmaktan kaçının.',
      en: 'Water when the top 1–2 cm of soil dries; avoid wetting the leaves.',
    },
    soil: {
      tr: 'İyi drene olan, hafif killi ve organik maddece zengin toprak; saksıda delik şart.',
      en: 'Well-drained, loamy soil rich in organic matter; drainage holes are essential in pots.',
    },
    temperature: { tr: '18–27 °C; soğukta yapraklar siyahlaşır.', en: '18–27 °C; leaves blacken below ~10 °C.' },
    harvest: {
      tr: 'Çiçeklenmeden önce üst yaprakları toplayın; tepe tomurcuğunu budamak dallanmayı artırır.',
      en: 'Harvest the upper leaves before flowering; pinching the growing tip increases branching.',
    },
    commonMistakes: [
      { tr: 'Aşırı sulama → kök çürüklüğü ve zayıf, sararan yapraklar.', en: 'Overwatering → root rot and weak, yellowing leaves.' },
      { tr: 'Yapraklara akşam su püskürtmek → mantar hastalıkları.', en: 'Misting leaves at night → fungal disease.' },
    ],
    tip: {
      tr: 'Fesleğen bol güneş ve düzenli budama ister; çiçek açarsa yaprak tadı sertleşir.',
      en: 'Basil needs full sun and regular pruning; once it flowers, leaf flavor turns bitter.',
    },
  },
  {
    id: 'mint',
    name: { tr: 'Nane', en: 'Mint' },
    scientificName: 'Mentha spicata',
    light: { tr: 'Yarı gölge ile güneş arası; öğle güneşinden korunmalı.', en: 'Part shade to full sun; protect from midday heat.' },
    water: {
      tr: 'Toprak hafif nemli kalmalı; kurumaya toleransı düşüktür.',
      en: 'Keep soil lightly moist; it tolerates little drought.',
    },
    soil: {
      tr: 'Nem tutan, besinli toprak; saksıda ayrı yetiştirmek yayılmasını sınırlar.',
      en: 'Moist, fertile soil; grow in pots to limit spreading.',
    },
    temperature: { tr: '15–25 °C.', en: '15–25 °C.' },
    harvest: {
      tr: 'Yaprakları düzenli toplayın; rizomlarıyla hızla yayıldığı için saksıyı zamanla bölün.',
      en: 'Harvest leaves often; divide the pot regularly because rhizomes spread quickly.',
    },
    commonMistakes: [
      { tr: 'Bahçe toprağına kontrolsüz dikmek → bütün alanı kaplar.', en: 'Planting freely in the garden → it takes over the bed.' },
      { tr: 'Tam kuruma → yapraklar kuruyup dökülür.', en: 'Letting it dry out completely → leaves shrivel and drop.' },
    ],
    tip: { tr: 'Nane serindir ve hızlı büyür; diğer bitkilerle aynı saksıya koymayın.', en: 'Mint grows fast; keep it out of shared pots with slower plants.' },
  },
  {
    id: 'thyme',
    name: { tr: 'Kekik', en: 'Thyme' },
    scientificName: 'Thymus vulgaris',
    light: { tr: 'Tam güneş; kuraklığa dayanıklı Akdeniz bitkisidir.', en: 'Full sun; a drought-tolerant Mediterranean plant.' },
    water: { tr: 'Toprak tamamen kuruduktan sonra sulayın; az sulama fazlaya tercih edilir.', en: 'Water only when the soil is fully dry; less is better than more.' },
    soil: { tr: 'Kumlu, taşlı ve çok iyi drene olan fakir toprak.', en: 'Sandy, gritty, sharply drained poor soil.' },
    temperature: { tr: '-10 °C ile 30 °C arası dayanıklıdır.', en: 'Hardy from -10 °C to 30 °C.' },
    harvest: { tr: 'Çiçek açmadan gövde üst kısmını toplayın; odunsu kısmı kesmeyin.', en: 'Harvest the upper stems before flowering; avoid cutting into old wood.' },
    commonMistakes: [
      { tr: 'Sık sulama → kök çürüklüğü.', en: 'Frequent watering → root rot.' },
      { tr: 'Gölgeye koymak → etkisiz, seyrek büyüme.', en: 'Placing in shade → leggy, weak growth with poor aroma.' },
    ],
    tip: { tr: 'Kekik “az sulama, çok güneş” bitkisidir; nemli ağır toprakta yaşamaz.', en: 'Thyme is “little water, lots of sun”; it cannot survive heavy wet soil.' },
  },
  {
    id: 'rosemary',
    name: { tr: 'Biberiye', en: 'Rosemary' },
    scientificName: 'Rosmarinus officinalis',
    light: { tr: 'Tam güneş; gün boyu ışık ister.', en: 'Full sun; wants light all day.' },
    water: { tr: 'Kurudukça sulayın; kışın çok azaltın.', en: 'Water when dry; cut back sharply in winter.' },
    soil: { tr: 'İri taneli, kumlu ve drene olan toprak; saksıda seramik veya terracotta iyi olur.', en: 'Coarse, sandy, well-drained soil; terracotta pots help moisture escape.' },
    temperature: { tr: '-5 °C ile 30 °C; kışın korunaklı yer.', en: '-5 °C to 30 °C; shelter in winter.' },
    harvest: { tr: 'Yumuşak yeşil sürgünleri kesin; sert dallar yeniden sürmez.', en: 'Cut soft green shoots; hard woody branches do not resprout.' },
    commonMistakes: [
      { tr: 'Kök boğulması (aşırı su) en sık ölüm nedenidir.', en: 'Root drowning from overwatering is the most common killer.' },
      { tr: 'Kapalı, havasız odada tutmak → örümcek akarı.', en: 'Keeping it in stale indoor air → spider mites.' },
    ],
    tip: { tr: 'Biberiye için en iyi koruma: büyük delikli saksı ve hafif sulama.', en: 'Best protection: a pot with big drainage holes and light watering.' },
  },
  {
    id: 'parsley',
    name: { tr: 'Maydanoz', en: 'Parsley' },
    scientificName: 'Petroselinum crispum',
    light: { tr: 'Güneşli ila yarı gölge.', en: 'Sun to part shade.' },
    water: { tr: 'Toprak nemli tutulmalı ama göllenmemeli.', en: 'Keep soil moist without puddling.' },
    soil: { tr: 'Derin, besinli ve yumuşak toprak; kök gelişimi için geniş saksı.', en: 'Deep, fertile, loose soil; a deep pot supports its taproot.' },
    temperature: { tr: '10–24 °C; serin havayı sever.', en: '10–24 °C; prefers cool weather.' },
    harvest: { tr: 'Dış yaprakları saplarıyla toplayın; iç yapraklar büyümeye devam etsin.', en: 'Harvest outer stems so inner leaves keep growing.' },
    commonMistakes: [
      { tr: 'Çok küçük saksı → kök sıkışması ve zayıf gelişim.', en: 'Too small a pot → root restriction and weak growth.' },
      { tr: 'Kuruma → yapraklar sararır ve sertleşir.', en: 'Drying out → leaves yellow and turn tough.' },
    ],
    tip: { tr: 'Maydanoz iki yıllıktır; ikinci yıl çiçeklenip tohum verir, yaprak verimi düşer.', en: 'Parsley is biennial; in year two it bolts and leaf yield drops.' },
  },
  {
    id: 'tomato',
    name: { tr: 'Domates', en: 'Tomato' },
    scientificName: 'Solanum lycopersicum',
    light: { tr: 'Günde 6–8 saat tam güneş.', en: '6–8 hours of full sun.' },
    water: { tr: 'Düzenli ve derinden sulayın; meyve döneminde düzensiz sulama çatlamaya yol açar.', en: 'Water deeply and consistently; irregular watering cracks fruit.' },
    soil: { tr: 'Kompostça zengin, iyi drene olan toprak; destek çubuğu gerekir.', en: 'Compost-rich, well-drained soil; needs a support stake.' },
    temperature: { tr: '18–29 °C; don tehlikesinden sonra dikilir.', en: '18–29 °C; plant after frost danger.' },
    harvest: { tr: 'Meyve tam renk alınca toplanır; alt yaprakları havalandırma için temizleyin.', en: 'Pick when fully colored; remove lower leaves to improve airflow.' },
    commonMistakes: [
      { tr: 'Yapraklara su sıçratmak → yaprak lekesi hastalıkları.', en: 'Splashing water on leaves → foliar blight.' },
      { tr: 'Aşırı azotlu gübre → yaprak çok, meyve az.', en: 'Excess nitrogen fertilizer → many leaves, few fruits.' },
    ],
    tip: { tr: 'Domates çok su ister ama kökleri sürekli ıslak kalmaktan çürür; sulama aralıklı ve derin olmalı.', en: 'Tomatoes need plenty of water but rot in permanently wet soil; water deeply and let the surface dry.' },
  },
  {
    id: 'aloe-vera',
    name: { tr: 'Aloe Vera', en: 'Aloe Vera' },
    scientificName: 'Aloe vera',
    light: { tr: 'Aydınlık yer; doğrudan öğle güneşi bazı iklimlerde yaprak yakar.', en: 'Bright spot; harsh midday sun can scorch leaves in some climates.' },
    water: { tr: 'Toprak tamamen kuruyunca sulayın; kışın ayda bir yeterlidir.', en: 'Water only when fully dry; once a month is enough in winter.' },
    soil: { tr: 'Kaktüs-sukulent karışımı, kumlu ve çok drene olan toprak.', en: 'Cactus/succulent mix: sandy and fast-draining.' },
    temperature: { tr: '15–30 °C; 5 °C altında zarar görür.', en: '15–30 °C; damaged below 5 °C.' },
    harvest: { tr: 'En dış yapraklardan birini tabana yakın kesin; jeli taze kullanın.', en: 'Cut an outer leaf near the base; use the gel fresh.' },
    commonMistakes: [
      { tr: 'En yaygın hata aşırı sulama; yapraklar yumuşayıp sararır.', en: 'Overwatering is the classic mistake: leaves soften and yellow.' },
      { tr: 'Doğrudan güçlü güneşte yaprak yanması.', en: 'Leaf scorch from sudden intense sun.' },
    ],
    tip: { tr: 'Aloe bir sukulenttir; az sulama ve bol ışıkla yaşar.', en: 'Aloe is a succulent: it thrives on little water and plenty of light.' },
  },
  {
    id: 'lavender',
    name: { tr: 'Lavanta', en: 'Lavender' },
    scientificName: 'Lavandula angustifolia',
    light: { tr: 'Tam güneş; Akdeniz koşullarını sever.', en: 'Full sun; loves Mediterranean conditions.' },
    water: { tr: 'Kurudukça sulayın; nemli toprakta kök çürür.', en: 'Water when dry; roots rot in damp soil.' },
    soil: { tr: 'Kireçli, taşlı ve çok iyi drene olan toprak.', en: 'Calcareous, gritty, sharply drained soil.' },
    temperature: { tr: '-15 °C ile 35 °C arası (soğuğa dayanıklı çeşitler).', en: '-15 °C to 35 °C for hardy cultivars.' },
    harvest: { tr: 'Çiçek tomurcukları açmadan saplarıyla kesin; demet olarak kurutun.', en: 'Cut stems before buds open; dry in bunches.' },
    commonMistakes: [
      { tr: 'Saksıda ağır, nemli toprak → ani ölüm.', en: 'Heavy, wet potting soil → sudden collapse.' },
      { tr: 'Erken sert budama → yeniden sürmeme.', en: 'Hard pruning into old wood → no regrowth.' },
    ],
    tip: { tr: 'Lavanta için iyi drenaj ışıktan bile önemli olabilir.', en: 'For lavender, drainage can matter even more than light.' },
  },
];

export const PLANT_CARE_PRINCIPLES: CarePrinciple[] = [
  {
    id: 'light',
    title: { tr: 'Işık: Bitkinin Yönünü Oku', en: 'Light: Read the Plant’s Direction' },
    body: {
      tr: 'Çoğu mutfak bitkisi günde 6+ saat ışık ister. Yapraklar soluk ve uzun ince sürgünler varsa ışık yetersizdir; yapraklar yanık ve kuruysa doğrudan güneş fazladır. Saksıyı haftada bir çeyrek tur çevirmek dengeli büyüme sağlar.',
      en: 'Most culinary herbs need 6+ hours of light. Pale leaves and leggy stems mean too little; scorched, crispy edges mean too much direct sun. Rotate pots a quarter turn weekly for even growth.',
    },
  },
  {
    id: 'watering',
    title: { tr: 'Sulama: Az ve Derin', en: 'Watering: Less, but Deep' },
    body: {
      tr: 'En sık hata sık sık az sulamaktır. Parmağınızı 2 cm toprağa sokun; kuruysa bolca sulayıp fazla suyun süzülmesini bekleyin. Dibinde biriken suyu boşaltın. Yapraklara değil toprağa su verin.',
      en: 'The most common mistake is frequent shallow watering. Push a finger 2 cm into the soil; if dry, water thoroughly and let it drain. Empty the saucer. Water the soil, not the leaves.',
    },
  },
  {
    id: 'soil',
    title: { tr: 'Toprak ve Saksı', en: 'Soil and Pots' },
    body: {
      tr: 'Saksının altında delik yoksa kök boğulur. Hafif, taneli ve organik maddeli toprak kullanın; her 1–2 yılda bir saksıyı büyütüp toprağı tazeleyin. Kaktüs/sukulent ve klasik bitki toprağını karıştırmayın.',
      en: 'No drainage hole means drowning roots. Use light, granular, organic-rich soil; repot every 1–2 years. Never use cactus/succulent mix for thirsty herbs or vice versa.',
    },
  },
  {
    id: 'airflow',
    title: { tr: 'Havalandırma ve Nem', en: 'Airflow and Humidity' },
    body: {
      tr: 'Kapalı, havasız köşeler mantar hastalığını artırır. Bitkiler arasında boşluk bırakın; akşam saatlerinde yaprakları ıslatmayın. Nem isteyen türlere (ör. fesleğen) su dolu tabak değil, grup hâlinde tutmak yardımcı olur.',
      en: 'Stuffy corners favor fungal disease. Space plants apart and avoid wetting leaves in the evening. Humidity-loving species benefit from being grouped rather than from sitting in a water tray.',
    },
  },
  {
    id: 'diagnosis',
    title: { tr: 'Belirtilerden Teşhis', en: 'Diagnose from Symptoms' },
    body: {
      tr: 'Alt yapraklarda sararma → aşırı su; yaprak uçlarında kuruma → az su veya düşük nem; soluk yeşil → ışık/besin eksikliği; örümcek ağımsı ince iplik → örümcek akarı; beyaz toz → külleme. Önce en olası çevresel nedeni düzeltin, hemen ilaç eklemeyin.',
      en: 'Lower-leaf yellowing → overwatering; crispy tips → underwatering or low humidity; pale green → light/nutrient shortage; fine webbing → spider mites; white powder → powdery mildew. Fix the likely environmental cause before adding treatments.',
    },
  },
];

export const PLANT_CARE_SOURCES: CareSource[] = [
  { name: 'Royal Horticultural Society (RHS) - Growing Guides', url: 'https://www.rhs.org.uk/plants' },
  { name: 'Missouri Botanical Garden - Plant Finder', url: 'https://www.missouribotanicalgarden.org/plantfinder' },
  { name: 'Cornell Cooperative Extension - Gardening Resources', url: 'https://cce.cornell.edu/gardening' },
  { name: 'USDA National Agricultural Library', url: 'https://www.nal.usda.gov/' },
];
