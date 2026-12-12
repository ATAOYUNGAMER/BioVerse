import type { LocalizedString } from '../types/bioverse';

export interface EvolutionEvent {
  id: string;
  when: LocalizedString;
  title: LocalizedString;
  description: LocalizedString;
}

export interface EvolutionConcept {
  id: string;
  title: LocalizedString;
  definition: LocalizedString;
  example: LocalizedString;
}

/**
 * Deep-time timeline. Dates are scientific estimates with uncertainty ranges;
 * the text avoids presenting them as exact moments.
 */
export const EVOLUTION_TIMELINE: EvolutionEvent[] = [
  {
    id: 'earth-formation',
    when: { tr: '~4,6 milyar yıl önce', en: '~4.6 billion years ago' },
    title: { tr: 'Dünya’nın Oluşumu', en: 'Formation of Earth' },
    description: {
      tr: 'Güneş sistemi gaz ve toz diskinden oluştu; Dünya erken dönemde çarpışmalarla ısındı. Okyanuslar soğuma sonrasında oluştu.',
      en: 'The Solar System formed from a gas-and-dust disk; early Earth was heated by impacts. Oceans condensed as it cooled.',
    },
  },
  {
    id: 'first-life',
    when: { tr: '~3,8–3,5 milyar yıl önce', en: '~3.8–3.5 billion years ago' },
    title: { tr: 'İlk Yaşam İzleri', en: 'Earliest Evidence of Life' },
    description: {
      tr: 'Stromatolitler ve kimyasal izler, hücresel yaşamın en az 3,5 milyar yıl önce var olduğunu düşündürür. Kesin köken hâlâ araştırılan bir konudur.',
      en: 'Stromatolites and chemical traces suggest cellular life by at least 3.5 billion years ago; its exact origin remains researched.',
    },
  },
  {
    id: 'oxygenic-photosynthesis',
    when: { tr: '~2,7–2,4 milyar yıl önce', en: '~2.7–2.4 billion years ago' },
    title: { tr: 'Oksijenli Fotosentez', en: 'Oxygenic Photosynthesis' },
    description: {
      tr: 'Siyanobakteriler suyu parçalayıp oksijen üretti; atmosferdeki “Büyük Oksijenlenme Olayı” birçok anaerob canlı için dönüşüm yarattı.',
      en: 'Cyanobacteria split water and released oxygen; the Great Oxidation Event transformed the atmosphere and many anaerobic lineages.',
    },
  },
  {
    id: 'eukaryotes',
    when: { tr: '~2,0–1,6 milyar yıl önce', en: '~2.0–1.6 billion years ago' },
    title: { tr: 'Ökaryotlar ve Endosimbiyoz', en: 'Eukaryotes and Endosymbiosis' },
    description: {
      tr: 'Mitokondri ve kloroplastın bakteri kökenli endosimbiyotlardan türediği fikri, organellerin kendi DNA’ları ve çift zarlarıyla desteklenir.',
      en: 'Evidence from organellar DNA and double membranes supports mitochondrial and chloroplast origins from bacterial endosymbionts.',
    },
  },
  {
    id: 'multicellularity',
    when: { tr: '~1,0–0,6 milyar yıl önce', en: '~1.0–0.6 billion years ago' },
    title: { tr: 'Çok Hücrelilik', en: 'Multicellularity' },
    description: {
      tr: 'Hücreler iş bölümü yaparak dokular oluşturdu; bu geçiş birçok soyda bağımsız olarak gerçekleşti.',
      en: 'Cells specialized into tissues; this transition occurred independently in many lineages.',
    },
  },
  {
    id: 'cambrian',
    when: { tr: '~540–485 milyon yıl önce', en: '~540–485 million years ago' },
    title: { tr: 'Kambriyen Patlaması', en: 'Cambrian Explosion' },
    description: {
      tr: 'Fosil kayıtında çok çeşitli hayvan vücut planları belirdi; iskelet yapıları ve gözler gibi yenilikler fosilleşmeyi kolaylaştırdı. “Patlama” milyonlarca yıl sürdü.',
      en: 'Diverse animal body plans appeared in the fossil record; skeletons and eyes improved fossilization. The “explosion” spanned millions of years.',
    },
  },
  {
    id: 'land-plants',
    when: { tr: '~470–400 milyon yıl önce', en: '~470–400 million years ago' },
    title: { tr: 'Karaya Çıkış', en: 'Life Moves onto Land' },
    description: {
      tr: 'Yeşil alglardan türeyen bitkiler kütikula, ksilem ve spor üretimi gibi kara uyumları geliştirdi. Böcekler ve omurgalılar da karaya yayıldı.',
      en: 'Green-alga-derived plants evolved cuticles, vascular tissue, and spores. Arthropods and vertebrates also colonized land.',
    },
  },
  {
    id: 'dinosaurs',
    when: { tr: '~230–66 milyon yıl önce', en: '~230–66 million years ago' },
    title: { tr: 'Dinozorlar Çağı', en: 'Age of Dinosaurs' },
    description: {
      tr: 'Kuş kalçalı ve kertenkele kalçalı dinozorlar milyonlarca yıl sürdü. 66 milyon yıl önce Chicxulub çarpışması Kretase sonu yok oluşunu tetikledi; kuşlar hayatta kalan soy oldu.',
      en: 'Dinosaurs dominated for millions of years. The Chicxulub impact 66 million years ago triggered the end-Cretaceous extinction; birds survived as the remaining lineage.',
    },
  },
  {
    id: 'mammals',
    when: { tr: '~66–0 milyon yıl önce', en: '~66 million years ago – present' },
    title: { tr: 'Memelilerin Yayılışı', en: 'Mammal Radiation' },
    description: {
      tr: 'Dinozorların boşalttığı ekolojik alanlarda memeliler hızla çeşitlendi; plasentalı, keseli ve tek delikli gruplar farklı yollar izledi.',
      en: 'Mammals diversified into niches freed after dinosaurs vanished; placental, marsupial, and monotreme lineages diverged.',
    },
  },
  {
    id: 'hominins',
    when: { tr: '~7–0,3 milyon yıl önce', en: '~7–0.3 million years ago' },
    title: { tr: 'İnsan Soyu', en: 'Hominin Lineage' },
    description: {
      tr: 'Afrika’daki hominin fosilleri iki ayaklılık, alet kullanımı ve artan beyin hacmini gösterir. Homo sapiens ~300.000 yıl önceye uzanır ve tek modern insan soyudur.',
      en: 'African hominin fossils show bipedalism, tool use, and expanding brains. Homo sapiens extends ~300,000 years and is the only surviving human species.',
    },
  },
];

export const EVOLUTION_CONCEPTS: EvolutionConcept[] = [
  {
    id: 'variation',
    title: { tr: 'Varyasyon', en: 'Variation' },
    definition: { tr: 'Popülasyondaki bireyler arasında kalıtsal farklılıklar bulunması.', en: 'Heritable differences among individuals in a population.' },
    example: { tr: 'Aynı türde farklı kanat desenleri.', en: 'Different wing patterns within one species.' },
  },
  {
    id: 'heritability',
    title: { tr: 'Kalıtılabilirlik', en: 'Heritability' },
    definition: { tr: 'Bir özelliğin yavrulara aktarılabilmesi.', en: 'The degree to which a trait passes to offspring.' },
    example: { tr: 'Kan grubu gibi kalıtsal özellikler.', en: 'Inherited traits such as blood group.' },
  },
  {
    id: 'natural-selection',
    title: { tr: 'Doğal Seçilim', en: 'Natural Selection' },
    definition: { tr: 'Ortama daha uygun bireylerin daha çok döl bırakmasıyla özellik frekanslarının değişmesi.', en: 'Differential reproduction changes trait frequencies toward better-adapted variants.' },
    example: { tr: 'Antibiyotiğe dirençli bakterilerin seçilmesi.', en: 'Selection of antibiotic-resistant bacteria.' },
  },
  {
    id: 'adaptation',
    title: { tr: 'Adaptasyon', en: 'Adaptation' },
    definition: { tr: 'Bir popülasyonun ortamına uyumunu artıran kalıtsal özellik.', en: 'A heritable trait improving fitness in an environment.' },
    example: { tr: 'Kaktüslerde dikenleşmiş yapraklar.', en: 'Spines derived from leaves in cacti.' },
  },
  {
    id: 'speciation',
    title: { tr: 'Türleşme', en: 'Speciation' },
    definition: { tr: 'Bir popülasyonun üreme açısından ayrı yeni türlere ayrılması.', en: 'A population splitting into reproductively isolated species.' },
    example: { tr: 'Coğrafi ayrılma sonrası farklılaşan gruplar.', en: 'Groups diverging after geographic separation.' },
  },
  {
    id: 'common-ancestry',
    title: { tr: 'Ortak Ata', en: 'Common Ancestry' },
    definition: { tr: 'Tüm yaşamın soy çizgileriyle daha eski ortak atalara bağlanması.', en: 'All life connecting through older shared ancestors.' },
    example: { tr: 'Evrensel ribozom ve genetik kod.', en: 'Universal ribosomes and genetic code.' },
  },
];
