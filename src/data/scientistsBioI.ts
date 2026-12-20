import type { ScientistEntry } from './scientists';

/** Biology profiles (ecology, botany, evolution, neuroscience) added to the Scientists center. */
export const MORE_SCIENTISTS_I: ScientistEntry[] = [
  {
    id: 'john-muir',
    name: 'John Muir',
    years: '1838–1914',
    fieldGroup: 'ecology',
    country: { tr: 'İskoçya · ABD', en: 'Scotland · United States' },
    field: { tr: 'Doğa bilimi · Koruma', en: 'Natural history · Conservation' },
    bio: {
      tr: 'İskoçya’da doğdu, ABD’ye göç etti; Yosemite ve Sierra Nevada dağlarında bitki ve buzul gözlemleri yaptı.',
      en: 'Born in Scotland and emigrated to the US; observed plants and glaciers in Yosemite and the Sierra Nevada.',
    },
    discoveries: [
      { tr: 'Yosemite’nin buzul kökenli oluşumuna dair gözlemler.', en: 'Observations on the glacial origin of Yosemite.' },
      { tr: 'Ormanların ekosistem ve insan yaşamı için değerinin savunulması.', en: 'Defending the value of forests for ecosystems and human life.' },
    ],
    contribution: {
      tr: '1872’de Yosemite Milli Parkı’nın ilan edilmesi için kampanya yürüttü; Sierra Club’ı kurdu.',
      en: 'Campaigning helped create Yosemite National Park in 1872; he founded the Sierra Club.',
    },
    legacy: {
      tr: 'Modern doğa koruma hareketinin ve milli park fikrinin öncüsüdür.',
      en: 'A pioneer of the modern conservation movement and national parks.',
    },
  },
  {
    id: 'aldous-leopold',
    name: 'Aldo Leopold',
    years: '1887–1948',
    fieldGroup: 'ecology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Yaban hayatı ekolojisi · Koruma', en: 'Wildlife ecology · Conservation' },
    bio: {
      tr: 'Iowa’da doğdu; orman bilimi eğitimi aldı ve ABD Orman Servisi’nde çalıştı.',
      en: 'Born in Iowa; trained in forestry and worked for the US Forest Service.',
    },
    discoveries: [
      { tr: 'Yaban hayatı yönetimi biliminin kurulması.', en: 'Founding the science of wildlife management.' },
      { tr: '“Toprak etiği” kavramı ve ekosistem düşüncesi.', en: 'The “land ethic” and ecosystem thinking.' },
    ],
    contribution: {
      tr: '“A Sand County Almanac” (1949) ile doğanın bir topluluk olarak korunması gerektiğini savundu.',
      en: '“A Sand County Almanac” (1949) argued that nature should be protected as a community.',
    },
    legacy: {
      tr: 'Ekosistem koruma ve çevre etiği alanlarının temel metnidir.',
      en: 'A founding text of ecosystem conservation and environmental ethics.',
    },
  },
  {
    id: 'stephen-hales',
    name: 'Stephen Hales',
    years: '1677–1761',
    fieldGroup: 'botany',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Bitki fizyolojisi · Fizyoloji', en: 'Plant physiology · Animal physiology' },
    bio: {
      tr: 'İngiltere’de din adamı olarak çalıştı; bitki ve hayvan fizyolojisi üzerinde deneysel ölçümler yaptı.',
      en: 'Worked as a clergyman in England; made experimental measurements in plant and animal physiology.',
    },
    discoveries: [
      { tr: 'Bitkilerde suyun yükselmesi ve terlemenin ölçülmesi (1727).', en: 'Measuring water ascent and transpiration in plants (1727).' },
      { tr: 'Kan basıncının ilk ölçümü.', en: 'The first measurement of blood pressure.' },
    ],
    contribution: {
      tr: '“Vegetable Staticks” ile bitkilerde su ve gaz hareketini nicel olarak inceledi; bitki fizyolojisinin öncüsü oldu.',
      en: '“Vegetable Staticks” quantitatively studied water and gas movement in plants and founded plant physiology.',
    },
    legacy: {
      tr: 'Terleme ve su taşınması araştırmaları onun deneyleriyle başladı.',
      en: 'Transpiration and water transport research began with his experiments.',
    },
  },
  {
    id: 'richard-dawkins',
    name: 'Richard Dawkins',
    years: '1941–',
    fieldGroup: 'evolution',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Evrim biyolojisi · Davranış', en: 'Evolutionary biology · Behavior' },
    bio: {
      tr: 'Nairobi’de doğdu; Oxford’da zooloji okudu ve ders verdi, sonra Oxford’da evrim bölümünde çalıştı.',
      en: 'Born in Nairobi; studied and taught zoology at Oxford and later worked in its evolution department.',
    },
    discoveries: [
      { tr: '“Gen merkezli” evrim görüşü (1976).', en: 'The “gene-centered” view of evolution (1976).' },
      { tr: 'Kendi kendini kopyalayan moleküller ve kültür aktarımı üzerine modeller.', en: 'Models of self-replicating molecules and cultural transmission.' },
    ],
    contribution: {
      tr: '“The Selfish Gene” kitabıyla evrimi gen perspektifinden anlattı ve “meme” kavramını tanıttı.',
      en: 'His book “The Selfish Gene” explained evolution from the gene’s view and introduced the “meme”.',
    },
    legacy: {
      tr: 'Evrim biyolojisinin ve bilim okuryazarlığının en bilinen savunucularındandır.',
      en: 'One of the best-known advocates of evolutionary biology and science literacy.',
    },
  },
  {
    id: 'stephen-jay-gould',
    name: 'Stephen Jay Gould',
    years: '1941–2002',
    fieldGroup: 'evolution',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Paleontoloji · Evrim biyolojisi', en: 'Paleontology · Evolutionary biology' },
    bio: {
      tr: 'New York’ta doğdu; Harvard’da paleontoloji ve jeoloji profesörü olarak çalıştı.',
      en: 'Born in New York; worked as a professor of paleontology and geology at Harvard.',
    },
    discoveries: [
      { tr: 'Sıçramalı denge (punctuated equilibrium) modeli (1972, Eldredge ile).', en: 'Punctuated equilibrium model (1972, with Eldredge).' },
      { tr: 'Burgess Shale fosillerinin evrimsel yorumu.', en: 'Evolutionary interpretation of the Burgess Shale fossils.' },
      { tr: 'Evrimsel biyolojide “spandrel” ve tesadüf kavramları.', en: 'Concepts of spandrels and contingency in evolution.' },
    ],
    contribution: {
      tr: 'Evrimin her zaman yavaş ve düzenli olmadığını gösterdi; bilim yazılarıyla evrim görüşünü genişletti.',
      en: 'Showed evolution is not always slow and steady and broadened views of evolution through essays.',
    },
    legacy: {
      tr: 'Makroevrim ve evrim teorisinin yorumu tartışmalarında belirleyici isimdir.',
      en: 'A key figure in debates on macroevolution and interpretation of evolutionary theory.',
    },
  },
  {
    id: 'charles-sherrington',
    name: 'Charles Sherrington',
    years: '1857–1952',
    fieldGroup: 'neuroscience',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Nörofizyoloji · Refleksler', en: 'Neurophysiology · Reflexes' },
    bio: {
      tr: 'Londra’da doğdu; Oxford, Liverpool ve Cambridge’de fizyoloji dersleri verdi.',
      en: 'Born in London; taught physiology in Oxford, Liverpool, and Cambridge.',
    },
    discoveries: [
      { tr: 'Sinaps kavramı ve nöronlar arası iletişim (1897).', en: 'The synapse concept and neuron-to-neuron communication (1897).' },
      { tr: 'Refleks yayının ve agonist-antagonist kas kontrolünün açıklanması.', en: 'Explaining reflexes and reciprocal muscle control.' },
      { tr: 'Beynin bütünleşik işleyişi üzerine çalışmalar.', en: 'Studies on the integrative action of the brain.' },
    ],
    contribution: {
      tr: '1932 Nobel Fizyoloji veya Tıp Ödülü’nü Adrian ile paylaştı; nöronların bağımsız birimler olduğunu savundu.',
      en: 'Shared the 1932 Nobel Prize in Physiology or Medicine with Adrian and argued neurons act as independent units.',
    },
    legacy: {
      tr: '“Sinaps” terimi ve refleks fizyolojisi onun çalışmalarından gelir.',
      en: 'The term “synapse” and reflex physiology come from his work.',
    },
  },
  {
    id: 'alan-hodgkin',
    name: 'Alan Hodgkin',
    years: '1914–1998',
    fieldGroup: 'neuroscience',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Biyofizik · Sinir impulsu', en: 'Biophysics · Nerve impulses' },
    bio: {
      tr: 'Oxford’da doğdu; Cambridge’de fizyoloji çalıştı ve kalamar dev aksonlarında deneyler yaptı.',
      en: 'Born in Oxford; studied physiology at Cambridge and experimented with squid giant axons.',
    },
    discoveries: [
      { tr: 'Sinir impulsunun iyon akışlarıyla açıklanması (Hodgkin-Huxley modeli, 1952).', en: 'Explaining nerve impulses by ion currents (Hodgkin-Huxley model, 1952).' },
      { tr: 'Aksiyon potansiyelinin sodyum ve potasyum geçişleri.', en: 'Sodium and potassium movements in action potentials.' },
    ],
    contribution: {
      tr: '1963 Nobel Fizyoloji veya Tıp Ödülü’nü Huxley ve Eccles ile paylaştı; sinir sinyallerinin matematiksel modelini kurdu.',
      en: 'Shared the 1963 Nobel Prize in Physiology or Medicine with Huxley and Eccles and built a mathematical model of nerve signals.',
    },
    legacy: {
      tr: 'Hodgkin-Huxley modeli nörobilim ve hesaplamalı sinir biliminin temelidir.',
      en: 'The Hodgkin-Huxley model is basic to neuroscience and computational modeling.',
    },
  },
];
