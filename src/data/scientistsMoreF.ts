import type { ScientistEntry } from './scientists';

/** More biology, neuroscience, and ecology profiles added to the Scientists center. */
export const MORE_SCIENTISTS_F: ScientistEntry[] = [
  {
    id: 'walther-flemming',
    name: 'Walther Flemming',
    years: '1843–1905',
    fieldGroup: 'cell',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Sitoloji · Hücre bölünmesi', en: 'Cytology · Cell division' },
    bio: {
      tr: 'Almanya’da doğdu; Kiel’de hücre çekirdeği ve kromozomları boyayarak inceleyen sitolog oldu.',
      en: 'Born in Germany; as a cytologist in Kiel he stained and studied cell nuclei and chromosomes.',
    },
    discoveries: [
      { tr: 'Mitozun evrelerinin tanımlanması (1882).', en: 'Describing the stages of mitosis (1882).' },
      { tr: 'Kromatin ve kromozom terimlerinin kullanılması.', en: 'Introducing chromatin and chromosome concepts.' },
    ],
    contribution: {
      tr: '“Zellsubstanz, Kern und Zelltheilung” ile mitoz sürecini ilk kez ayrıntılı biçimde belgeledi.',
      en: 'His “Zellsubstanz, Kern und Zelltheilung” documented mitosis in detail for the first time.',
    },
    legacy: {
      tr: 'Modern hücre biyolojisi ve kromozom araştırmalarının temelini attı.',
      en: 'Laid the basis of modern cell biology and chromosome research.',
    },
  },
  {
    id: 'theodor-boveri',
    name: 'Theodor Boveri',
    years: '1862–1915',
    fieldGroup: 'cell',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Sitoloji · Genetik', en: 'Cytology · Genetics' },
    bio: {
      tr: 'Bamberg’de doğdu; Würzburg’da deniz kestanesi yumurtalarıyla kromozom deneyleri yaptı.',
      en: 'Born in Bamberg; ran chromosome experiments with sea urchin eggs in Würzburg.',
    },
    discoveries: [
      { tr: 'Kromozomların kalıtımdaki rolünün gösterilmesi.', en: 'Showing chromosomes carry heredity.' },
      { tr: 'Kromozom sayısının türe özgü olduğunun bulunması.', en: 'Finding chromosome number is species-specific.' },
    ],
    contribution: {
      tr: 'Kromozom kalıtım kuramının temellerini attı ve kanserin hücre bölünme hatalarından kaynaklanabileceğini öne sürdü.',
      en: 'Founded chromosome inheritance theory and proposed cancer may arise from cell division errors.',
    },
    legacy: {
      tr: 'Kromozom kuramı ve onkogen fikri onun çalışmalarına dayanır.',
      en: 'Chromosome theory and the cancer gene idea trace back to his work.',
    },
  },
  {
    id: 'nettie-stevens',
    name: 'Nettie Stevens',
    years: '1861–1912',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Genetik · Sitoloji', en: 'Genetics · Cytology' },
    bio: {
      tr: 'ABD’de doğdu; öğretmenlikten sonra doktora yaptı ve Bryn Mawr’da böcek kromozomlarını inceledi.',
      en: 'Born in the US; after teaching she earned a PhD and studied insect chromosomes at Bryn Mawr.',
    },
    discoveries: [
      { tr: 'X ve Y kromozomlarının cinsiyeti belirlediği keşfi (1905).', en: 'Discovery that X and Y chromosomes determine sex (1905).' },
      { tr: 'Kromozomların kalıtımı taşıdığının kanıtlanması.', en: 'Evidence that chromosomes carry inheritance.' },
    ],
    contribution: {
      tr: 'Cinsiyet kalıtımının kromozomal temelini gösterdi; aynı fikri bağımsız olarak Edmund Wilson da geliştirdi.',
      en: 'Showed the chromosomal basis of sex inheritance, independently reached by Edmund Wilson.',
    },
    legacy: {
      tr: 'Cinsiyet genetiği ve kromozomal kalıtım araştırmalarının öncüsüdür.',
      en: 'A pioneer of sex genetics and chromosomal inheritance research.',
    },
  },
  {
    id: 'alfred-hershey',
    name: 'Alfred Hershey',
    years: '1908–1997',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler genetik · Viroloji', en: 'Molecular genetics · Virology' },
    bio: {
      tr: 'Michigan’da doğdu; Washington Üniversitesi ve Cold Spring Harbor’da bakteriyofajlarla çalıştı.',
      en: 'Born in Michigan; worked with bacteriophages at Washington University and Cold Spring Harbor.',
    },
    discoveries: [
      { tr: 'Hershey-Chase deneyi: DNA’nın kalıtım maddesi olduğunun kanıtı (1952).', en: 'The Hershey-Chase experiment proving DNA is the genetic material (1952).' },
      { tr: 'Faj genetiği çalışmaları.', en: 'Pioneering phage genetics.' },
    ],
    contribution: {
      tr: 'Martha Chase ile yaptığı deney, proteinlerin değil DNA’nın fajların genetik bilgisini taşıdığını gösterdi; 1969 Nobel Tıp Ödülü’nü paylaştı.',
      en: 'With Martha Chase he showed DNA, not protein, carries phage genetic information; shared the 1969 Nobel Prize in Medicine.',
    },
    legacy: {
      tr: 'Moleküler biyolojinin doğuşunda dönüm noktası olan deneyiyle anılır.',
      en: 'Remembered for the experiment that marked the birth of molecular biology.',
    },
  },
  {
    id: 'donald-hebb',
    name: 'Donald Hebb',
    years: '1904–1985',
    fieldGroup: 'neuroscience',
    country: { tr: 'Kanada', en: 'Canada' },
    field: { tr: 'Nöropsikoloji · Öğrenme', en: 'Neuropsychology · Learning' },
    bio: {
      tr: 'Kanada’da doğdu; McGill Üniversitesi’nde psikoloji profesörü olarak beyin ve öğrenmeyi inceledi.',
      en: 'Born in Canada; as a psychology professor at McGill he studied the brain and learning.',
    },
    discoveries: [
      { tr: 'Hebb kuralı: birlikte ateşlenen nöronlar güçlenir.', en: 'Hebb’s rule: neurons that fire together wire together.' },
      { tr: 'Hücre topluluğu ve öğrenme kuramı.', en: 'Cell assembly theory of learning.' },
    ],
    contribution: {
      tr: '“The Organization of Behavior” (1949) ile öğrenmenin sinaps güçlenmesine dayandığını öne sürdü.',
      en: '“The Organization of Behavior” (1949) proposed that learning relies on synaptic strengthening.',
    },
    legacy: {
      tr: 'Sinirbilimde sinaptik plastisite ve yapay sinir ağlarının temelidir.',
      en: 'Basic to synaptic plasticity in neuroscience and to artificial neural networks.',
    },
  },
  {
    id: 'eric-kandel',
    name: 'Eric Kandel',
    years: '1929–',
    fieldGroup: 'neuroscience',
    country: { tr: 'Avusturya · ABD', en: 'Austria · United States' },
    field: { tr: 'Nörobiyoloji · Bellek', en: 'Neurobiology · Memory' },
    bio: {
      tr: 'Viyana’da doğdu, ABD’ye göç etti; Columbia Üniversitesi’nde nörobiyoloji çalıştı.',
      en: 'Born in Vienna and emigrated to the US; worked in neurobiology at Columbia University.',
    },
    discoveries: [
      { tr: 'Deniz salyangozunda bellek moleküler mekanizmaları.', en: 'Molecular mechanisms of memory in sea slugs.' },
      { tr: 'Kısa ve uzun süreli belleğin sinaps düzeyinde ayrılması.', en: 'Separating short- and long-term memory at the synapse.' },
    ],
    contribution: {
      tr: '2000 Nobel Tıp Ödülü’nü aldı; öğrenme ve belleğin hücresel temelini ilk kez ayrıntılı gösterdi.',
      en: 'Received the 2000 Nobel Prize in Medicine; first detailed the cellular basis of learning and memory.',
    },
    legacy: {
      tr: 'Bellek araştırmaları ve nöropsikiyatri onun çalışmalarından yararlanır.',
      en: 'Memory research and neuropsychiatry draw on his work.',
    },
  },
  {
    id: 'karl-von-frisch',
    name: 'Karl von Frisch',
    years: '1886–1982',
    fieldGroup: 'neuroscience',
    country: { tr: 'Avusturya', en: 'Austria' },
    field: { tr: 'Hayvan davranışı · Duyu fizyolojisi', en: 'Animal behavior · Sensory physiology' },
    bio: {
      tr: 'Viyana’da doğdu; Münih ve Graz’da zooloji profesörü olarak arı davranışlarını inceledi.',
      en: 'Born in Vienna; studied bee behavior as a zoology professor in Munich and Graz.',
    },
    discoveries: [
      { tr: 'Arıların dansla haberleşmesinin çözülmesi.', en: 'Decoding the dance language of bees.' },
      { tr: 'Arıların renk ve koku duyuları.', en: 'Color vision and smell in bees.' },
      { tr: 'Bal arılarının yön bulma yetenekleri.', en: 'Navigation abilities of honeybees.' },
    ],
    contribution: {
      tr: '1973 Nobel Fizyoloji veya Tıp Ödülü’nü Lorenz ve Tinbergen ile paylaştı; hayvan davranışının bilimsel incelenmesine öncülük etti.',
      en: 'Shared the 1973 Nobel Prize in Physiology or Medicine with Lorenz and Tinbergen and pioneered the scientific study of animal behavior.',
    },
    legacy: {
      tr: 'Etoloji ve arı nörobilimi onun araştırmalarına dayanır.',
      en: 'Ethology and honeybee neuroscience rest on his research.',
    },
  },
  {
    id: 'konrad-lorenz',
    name: 'Konrad Lorenz',
    years: '1903–1989',
    fieldGroup: 'evolution',
    country: { tr: 'Avusturya', en: 'Austria' },
    field: { tr: 'Etoloji · Hayvan davranışı', en: 'Ethology · Animal behavior' },
    bio: {
      tr: 'Viyana’da doğdu; tıp ve zooloji okudu, Altenberg’de hayvan davranışlarını gözlemledi.',
      en: 'Born in Vienna; studied medicine and zoology and observed animal behavior at Altenberg.',
    },
    discoveries: [
      { tr: 'İçgüdüsel davranış kalıpları ve “baskın damgalama” (imprinting).', en: 'Innate behavior patterns and imprinting.' },
      { tr: 'Hayvan iletişimi ve saldırganlık üzerine çalışmalar.', en: 'Studies of animal communication and aggression.' },
    ],
    contribution: {
      tr: '1973 Nobel Ödülü’nü paylaştı; hayvan davranışını evrimsel ve fizyolojik bir temele oturttu.',
      en: 'Shared the 1973 Nobel Prize; placed animal behavior on an evolutionary and physiological basis.',
    },
    legacy: {
      tr: 'Modern etolojinin kurucularından sayılır.',
      en: 'Regarded as a founder of modern ethology.',
    },
  },
  {
    id: 'dian-fossey',
    name: 'Dian Fossey',
    years: '1932–1985',
    fieldGroup: 'ecology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Primatoloji · Koruma biyolojisi', en: 'Primatology · Conservation' },
    bio: {
      tr: 'San Francisco’da doğdu; Ruanda’daki Virunga dağlarında dağ gorillerini yıllarca izledi.',
      en: 'Born in San Francisco; observed mountain gorillas for years in Rwanda’s Virunga mountains.',
    },
    discoveries: [
      { tr: 'Dağ gorillerinin aile yapısı ve sosyal davranışının belgelenmesi.', en: 'Documenting mountain gorilla family structure and social behavior.' },
      { tr: 'Koruma çalışmalarıyla goril popülasyonunun desteklenmesi.', en: 'Conservation work that helped gorilla populations.' },
    ],
    contribution: {
      tr: '“Gorillerin Sisin İçinde” (1983) kitabı primatolojiyi geniş kitlelere tanıttı; 1985’te öldürüldü.',
      en: 'Her book “Gorillas in the Mist” (1983) brought primatology to the public; she was killed in 1985.',
    },
    legacy: {
      tr: 'Koruma biyolojisinde ve doğa koruma mücadelesinde simge isimdir.',
      en: 'An icon of conservation biology and wildlife protection.',
    },
  },
  {
    id: 'sylvia-earle',
    name: 'Sylvia Earle',
    years: '1935–',
    fieldGroup: 'ecology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Deniz biyolojisi · Oşinografi', en: 'Marine biology · Oceanography' },
    bio: {
      tr: 'New Jersey’de doğdu; deniz yosunları üzerine doktora yaptı ve 100’den fazla dalış seferine katıldı.',
      en: 'Born in New Jersey; earned a PhD on marine algae and joined over 100 diving expeditions.',
    },
    discoveries: [
      { tr: 'Derin deniz yosunlarının ekosistemdeki rolüne dair çalışmalar.', en: 'Studies of deep-sea algae roles in ecosystems.' },
      { tr: 'Okyanus koruma alanları (“Hope Spots”) girişimi.', en: 'The “Hope Spots” ocean protection initiative.' },
    ],
    contribution: {
      tr: '“Okyanusların kraliçesi” olarak anılır; NOAA’nın ilk kadın baş bilim insanı oldu ve deniz koruma kampanyaları yürüttü.',
      en: 'Called “Her Deepness”; was NOAA’s first female chief scientist and leads ocean conservation campaigns.',
    },
    legacy: {
      tr: 'Okyanus koruma bilincinin dünya çapında yayılmasına öncülük etti.',
      en: 'Pioneered worldwide awareness of ocean conservation.',
    },
  },
  {
    id: 'david-attenborough',
    name: 'David Attenborough',
    years: '1926–',
    fieldGroup: 'ecology',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Doğa belgeseli · Ekoloji', en: 'Natural history film · Ecology' },
    bio: {
      tr: 'Londra’da doğdu; Cambridge’de doğa bilimleri okudu ve BBC’de doğa belgeselleri hazırladı.',
      en: 'Born in London; studied natural sciences at Cambridge and produced nature documentaries for the BBC.',
    },
    discoveries: [
      { tr: '“Life” ve “Planet Earth” gibi kapsamlı doğa serileri.', en: 'Landmark series such as “Life” and “Planet Earth”.' },
      { tr: 'Biyoçeşitlilik ve iklim krizi konusunda küresel farkındalık.', en: 'Global awareness of biodiversity and the climate crisis.' },
    ],
    contribution: {
      tr: 'Yetmiş yıldan fazla belgeselciliğiyle canlıların çeşitliliğini milyonlarca izleyiciye tanıttı.',
      en: 'Over seventy years of filmmaking introduced biological diversity to millions of viewers.',
    },
    legacy: {
      tr: 'Doğa koruma iletişiminin en etkili isimlerinden biridir.',
      en: 'One of the most influential voices in nature conservation communication.',
    },
  },
  {
    id: 'george-washington-carver',
    name: 'George Washington Carver',
    years: '1864–1943',
    fieldGroup: 'botany',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Botanik · Tarım bilimi', en: 'Botany · Agricultural science' },
    bio: {
      tr: 'Kölelikten doğdu; Iowa’da botanik eğitimi aldı ve Tuskegee Enstitüsü’nde ders verdi.',
      en: 'Born into slavery; studied botany in Iowa and taught at Tuskegee Institute.',
    },
    discoveries: [
      { tr: 'Yer fıstığı ve tatlı patatesin 300’den fazla kullanımının geliştirilmesi.', en: 'Over 300 uses developed for peanuts and sweet potatoes.' },
      { tr: 'Toprak verimliliğini artıran ürün rotasyonu yöntemleri.', en: 'Crop rotation methods to restore soil fertility.' },
    ],
    contribution: {
      tr: 'Güney ABD çiftçilerine pamuk yerine baklagil ekimini öğreterek toprağı ve geçim kaynaklarını canlandırdı.',
      en: 'Taught Southern farmers to rotate cotton with legumes, restoring soil and livelihoods.',
    },
    legacy: {
      tr: 'Tarımsal yenilik ve eğitimde öncü bir figürdür.',
      en: 'A pioneering figure in agricultural innovation and education.',
    },
  },
  {
    id: 'norman-borlaug',
    name: 'Norman Borlaug',
    years: '1914–2009',
    fieldGroup: 'botany',
    country: { tr: 'ABD · Meksika', en: 'United States · Mexico' },
    field: { tr: 'Bitki ıslahı · Yeşil Devrim', en: 'Plant breeding · Green Revolution' },
    bio: {
      tr: 'Iowa’da çiftlikte büyüdü; Minnesota’da patoloji okudu ve Meksika’da buğday ıslahı üzerine çalıştı.',
      en: 'Grew up on an Iowa farm; studied plant pathology in Minnesota and worked on wheat breeding in Mexico.',
    },
    discoveries: [
      { tr: 'Yüksek verimli, hastalığa dayanıklı buğday çeşitleri.', en: 'High-yielding, disease-resistant wheat varieties.' },
      { tr: 'Kısa boylu buğdayla verim artışı (Yeşil Devrim).', en: 'Semi-dwarf wheat that raised yields (Green Revolution).' },
    ],
    contribution: {
      tr: '1970 Nobel Barış Ödülü’nü aldı; geliştirdiği çeşitler Hindistan ve Pakistan’da kıtlığı önledi.',
      en: 'Received the 1970 Nobel Peace Prize; his varieties helped prevent famine in India and Pakistan.',
    },
    legacy: {
      tr: 'Yeşil Devrim’in milyarlarca insanın gıda güvenliğine katkısı olduğu kabul edilir.',
      en: 'The Green Revolution is credited with feeding billions.',
    },
  },
];
