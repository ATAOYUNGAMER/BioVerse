import type { ScientistEntry } from './scientists';

/** Lesser-known but influential biologists (photosynthesis, embryology, microbiology, genetics, ethology). */
export const MORE_SCIENTISTS_FAMOUS_C: ScientistEntry[] = [
  {
    id: 'jan-ingenhousz',
    name: 'Jan Ingenhousz',
    years: '1730–1799',
    fieldGroup: 'botany',
    country: { tr: 'Hollanda · İngiltere', en: 'Netherlands · England' },
    field: { tr: 'Bitki fizyolojisi · Fotosentez', en: 'Plant physiology · Photosynthesis' },
    bio: {
      tr: 'Breda’da doğdu; Leiden’de tıp okudu, Viyana’da saray hekimi olarak çalıştı ve Londra’da bitkiler üzerine deneyler yaptı.',
      en: 'Born in Breda; studied medicine in Leiden, served as court physician in Vienna, and ran plant experiments in London.',
    },
    discoveries: [
      { tr: 'Bitkilerin güneş ışığında oksijen ürettiğinin gösterilmesi (1779).', en: 'Showing that plants produce oxygen in sunlight (1779).' },
      { tr: 'Bitkilerin ışıkta oksijen verip karanlıkta karbondioksit soluduğunun ayırt edilmesi.', en: 'Distinguishing oxygen release in light from carbon dioxide release in darkness.' },
      { tr: 'Yeşil bitki kısımlarının (yaprakların) gaz değişimindeki rolü.', en: 'The role of green plant parts (leaves) in gas exchange.' },
    ],
    contribution: {
      tr: 'Joseph Priestley’in bitkilerin havayı “tazelediği” gözlemini nicel deneylere taşıdı; ışığın zorunlu olduğunu gösterdi ve fotosentezin anlaşılmasına öncülük etti.',
      en: 'Turned Joseph Priestley’s observation that plants “refresh” air into quantitative experiments; he showed light is required and advanced the understanding of photosynthesis.',
    },
    legacy: {
      tr: 'Fotosentez araştırmalarının ve bitki fizyolojisinin kurucu isimlerinden biridir.',
      en: 'One of the founders of photosynthesis research and plant physiology.',
    },
  },
  {
    id: 'jan-swammerdam',
    name: 'Jan Swammerdam',
    years: '1637–1680',
    fieldGroup: 'physiology',
    country: { tr: 'Hollanda', en: 'Netherlands' },
    field: { tr: 'Anatomi · Böcek anatomisi · Mikroskopi', en: 'Anatomy · Insect anatomy · Microscopy' },
    bio: {
      tr: 'Amsterdam’da doğdu; Leiden’de tıp okudu ve kendi geliştirdiği mikroskop ve enjeksiyon yöntemleriyle küçük canlıları inceledi.',
      en: 'Born in Amsterdam; studied medicine in Leiden and examined small animals with his own microscopes and injection methods.',
    },
    discoveries: [
      { tr: 'Böceklerin yaşam döngülerinde tam başkalaşımın (metamorfoz) gösterilmesi.', en: 'Showing complete metamorphosis in insect life cycles.' },
      { tr: 'Alyuvarların (kırmızı kan hücreleri) ilk gözlemlerinden biri.', en: 'One of the first observations of red blood cells.' },
      { tr: 'Kas kasılmasının mekanik açıklaması.', en: 'A mechanical explanation of muscle contraction.' },
    ],
    contribution: {
      tr: '“Biblia Naturae” adlı eserinde böcek anatomisini ayrıntılı çizimlerle belgeledi; “sineğin içinde sinek yoktur” diyerek önceden var olduğu sanılan yapıları çürüttü.',
      en: 'Documented insect anatomy in detailed drawings in “Biblia Naturae”; by showing no fly pre-exists inside a fly, he disproved preformationist ideas.',
    },
    legacy: {
      tr: 'Modern entomolojinin ve mikroskobik anatominin öncülerinden sayılır.',
      en: 'Regarded as a pioneer of modern entomology and microscopic anatomy.',
    },
  },
  {
    id: 'marcello-malpighi',
    name: 'Marcello Malpighi',
    years: '1628–1694',
    fieldGroup: 'physiology',
    country: { tr: 'İtalya', en: 'Italy' },
    field: { tr: 'Mikroskobik anatomi · Histoloji', en: 'Microscopic anatomy · Histology' },
    bio: {
      tr: 'İtalya’da doğdu; Bologna ve Pisa’da tıp ve anatomi dersleri verdi, mikroskopla doku ve organları inceledi.',
      en: 'Born in Italy; taught medicine and anatomy in Bologna and Pisa and examined tissues and organs with the microscope.',
    },
    discoveries: [
      { tr: 'Kılcal damarların (kapiller) gösterilmesi (1661).', en: 'Demonstration of capillaries (1661).' },
      { tr: 'Böbreklerdeki Malpighi cisimcikleri ve deri katmanlarının tanımlanması.', en: 'Description of Malpighian corpuscles in the kidney and skin layers.' },
      { tr: 'Böceklerin trake ve solunum yapılarının incelenmesi.', en: 'Study of insect tracheae and respiratory structures.' },
    ],
    contribution: {
      tr: 'William Harvey’in kan dolaşımı kuramındaki eksik halkayı, atardamar ile toplardamarı birleştiren kılcal damarları görerek tamamladı; histolojinin temelini attı.',
      en: 'Completed the missing link in William Harvey’s circulation theory by seeing the capillaries that join arteries and veins; he laid the base of histology.',
    },
    legacy: {
      tr: 'Doku bilimi (histoloji) ve mikroskobik patolojinin kurucusu sayılır.',
      en: 'Regarded as the founder of histology and microscopic pathology.',
    },
  },
  {
    id: 'joseph-priestley',
    name: 'Joseph Priestley',
    years: '1733–1804',
    fieldGroup: 'botany',
    country: { tr: 'İngiltere · ABD', en: 'England · United States' },
    field: { tr: 'Doğa felsefesi · Gazlar · Bitki fizyolojisi', en: 'Natural philosophy · Gases · Plant physiology' },
    bio: {
      tr: 'İngiltere’de doğdu; din adamı ve doğa filozofu olarak gazlar üzerine deneyler yaptı, sonra ABD’ye göç etti.',
      en: 'Born in England; a clergyman and natural philosopher who experimented with gases before moving to the US.',
    },
    discoveries: [
      { tr: 'Nane bitkisiyle hava restorasyonu: bitkilerin “bozulmuş havayı” yenilediğinin gösterilmesi (1771–1772).', en: 'Restoring air with mint plants: showing plants renew “spoiled air” (1771–1772).' },
      { tr: 'Oksijen gazının (o dönemde “depflogistike hava”) ilk kez izole edilmesi.', en: 'First isolation of oxygen gas (then called “dephlogisticated air”).' },
    ],
    contribution: {
      tr: 'Bitkilerin yanma ve solunum sonrası havayı yeniden kullanılabilir hâle getirdiğini gösterdi; Ingenhousz bu gözlemi fotosentezin ışık bağımlılığını kanıtlamak için kullandı.',
      en: 'Showed plants make air usable again after burning or breathing; Ingenhousz used this observation to prove photosynthesis depends on light.',
    },
    legacy: {
      tr: 'Fotosentezin ve oksijen kimyasının keşif sürecinde önemli bir basamaktır.',
      en: 'A key step in the discovery of photosynthesis and oxygen chemistry.',
    },
  },
  {
    id: 'lazzaro-spallanzani',
    name: 'Lazzaro Spallanzani',
    years: '1729–1799',
    fieldGroup: 'physiology',
    country: { tr: 'İtalya', en: 'Italy' },
    field: { tr: 'Fizyoloji · Deneysel biyoloji', en: 'Physiology · Experimental biology' },
    bio: {
      tr: 'İtalya’da doğdu; Modena ve Pavia’da çalıştı, sindirim, üreme ve mikroorganizmalar üzerine deneyler yaptı.',
      en: 'Born in Italy; worked in Modena and Pavia and experimented on digestion, reproduction, and microorganisms.',
    },
    discoveries: [
      { tr: 'Kapalı ve kaynatılmış kaplarda mikroorganizma ürememesiyle kendiliğinden oluşun çürütülmesi (1765).', en: 'Disproving spontaneous generation by showing no growth in sealed, boiled flasks (1765).' },
      { tr: 'Mide sıvısının besinleri kimyasal olarak parçaladığının gösterilmesi.', en: 'Showing gastric juice chemically breaks down food.' },
      { tr: 'Yarasalarda ekokonumla yön bulma üzerine ilk deneyler.', en: 'Early experiments on bat orientation and echolocation.' },
    ],
    contribution: {
      tr: 'Pasteur’den yaklaşık bir yüzyıl önce mikroorganizmaların ancak dışarıdan gelerek çoğaldığını gösterdi; sindirim fizyolojisinin deneysel temelini kurdu.',
      en: 'Almost a century before Pasteur he showed microorganisms arise only from outside sources; he built the experimental base of digestive physiology.',
    },
    legacy: {
      tr: 'Mikrobiyolojinin öncülerindendir; “Spallanzani” adı birçok tür ve kavramda yaşar.',
      en: 'A pioneer of microbiology; his name lives on in many species and concepts.',
    },
  },
  {
    id: 'abraham-trembley',
    name: 'Abraham Trembley',
    years: '1710–1784',
    fieldGroup: 'cell',
    country: { tr: 'İsviçre · Hollanda', en: 'Switzerland · Netherlands' },
    field: { tr: 'Gelişim biyolojisi · Hayvan doğası', en: 'Developmental biology · Animal nature' },
    bio: {
      tr: 'Cenevre’de doğdu; Hollanda’da özel öğretmenlik yaparken tatlı su canlılarını mikroskopla inceledi.',
      en: 'Born in Geneva; while tutoring in the Netherlands he studied freshwater organisms under the microscope.',
    },
    discoveries: [
      { tr: 'Tatlı su polipi (Hydra) üzerinde rejenerasyonun gösterilmesi (1744).', en: 'Showing regeneration in the freshwater polyp Hydra (1744).' },
      { tr: 'Bir hayvanın parçalarından yeni bireylerin gelişebildiğinin kanıtlanması.', en: 'Proving new individuals can grow from parts of an animal.' },
    ],
    contribution: {
      tr: 'Hydra’nın bitki mi hayvan mı olduğu tartışmasını deneysel gözlemle çözdü; rejenerasyon ve gelişim araştırmalarının öncüsü oldu.',
      en: 'Resolved the debate on whether Hydra was plant or animal through observation and pioneered the study of regeneration and development.',
    },
    legacy: {
      tr: 'Kökte hücre, rejenerasyon ve gelişim biyolojisinin erken bir simgesidir.',
      en: 'An early icon of stem cell, regeneration, and developmental biology.',
    },
  },
  {
    id: 'francesco-redi',
    name: 'Francesco Redi',
    years: '1626–1697',
    fieldGroup: 'microbiology',
    country: { tr: 'İtalya', en: 'Italy' },
    field: { tr: 'Tıp · Parazitoloji · Deneysel biyoloji', en: 'Medicine · Parasitology · Experimental biology' },
    bio: {
      tr: 'Arezzo’da doğdu; Pisa’da tıp okudu ve Floransa’da saray hekimi olarak çalıştı.',
      en: 'Born in Arezzo; studied medicine in Pisa and served as court physician in Florence.',
    },
    discoveries: [
      { tr: 'Et kavanozları deneyiyle böcek kurtlarının kendiliğinden değil, sinek yumurtalarından oluştuğunun gösterilmesi (1668).', en: 'Meat-jar experiment showing maggots come from fly eggs, not spontaneously (1668).' },
      { tr: 'Parazitlerin ve bitki gallerinin böcek kökenli olduğunun tanımlanması.', en: 'Describing parasites and showing plant galls come from insects.' },
    ],
    contribution: {
      tr: '“Esperienze intorno alla generazione degl’insetti” adlı eseriyle çürüyen canlıdan canlı çıkmayacağını deneysel olarak gösterdi; kontrollü deney geleneğinin öncüsü oldu.',
      en: 'In “Esperienze intorno alla generazione degl’insetti” he showed experimentally that life does not arise from decaying matter, pioneering controlled experiments.',
    },
    legacy: {
      tr: 'Biyogenez fikrinin ve deneysel mikrobiyolojinin temel taşlarındandır.',
      en: 'A cornerstone of biogenesis and experimental microbiology.',
    },
  },
  {
    id: 'friedrich-miescher',
    name: 'Friedrich Miescher',
    years: '1844–1895',
    fieldGroup: 'genetics',
    country: { tr: 'İsviçre', en: 'Switzerland' },
    field: { tr: 'Biyokimya · Nükleik asitler', en: 'Biochemistry · Nucleic acids' },
    bio: {
      tr: 'Basel’de doğdu; Tübingen’de Felix Hoppe-Seyler’in laboratuvarında hücre çekirdeği kimyası üzerine çalıştı.',
      en: 'Born in Basel; studied cell nucleus chemistry in Felix Hoppe-Seyler’s laboratory in Tübingen.',
    },
    discoveries: [
      { tr: 'Akyuvarların çekirdeğinden “nüklein” adlı maddenin izole edilmesi (1869).', en: 'Isolation of “nuclein” from white blood cell nuclei (1869).' },
      { tr: 'DNA’nın yapı taşlarının (nükleotitlerin) tanımlanmasına öncülük.', en: 'Early characterization of the building blocks (nucleotides) of DNA.' },
    ],
    contribution: {
      tr: 'DNA’yı ilk kez izole eden kişi oldu; ancak maddenin kalıtımdaki rolü ancak Avery, MacLeod ve McCarty’nin 1944 çalışmasıyla anlaşıldı.',
      en: 'First isolated DNA, though its role in heredity became clear only with Avery, MacLeod, and McCarty in 1944.',
    },
    legacy: {
      tr: 'Nükleik asit araştırmalarının ve moleküler genetiğin başlangıcıdır.',
      en: 'The starting point of nucleic acid research and molecular genetics.',
    },
  },
  {
    id: 'nikolai-vavilov',
    name: 'Nikolai Vavilov',
    years: '1887–1943',
    fieldGroup: 'botany',
    country: { tr: 'Rusya · SSCB', en: 'Russia · USSR' },
    field: { tr: 'Genetik · Bitki ıslahı · Fitocoğrafya', en: 'Genetics · Plant breeding · Phytogeography' },
    bio: {
      tr: 'Moskova’da doğdu; bitki genetik kaynaklarını toplamak için dünyanın birçok bölgesine bilimsel geziler yaptı.',
      en: 'Born in Moscow; made scientific expeditions across the world to collect plant genetic resources.',
    },
    discoveries: [
      { tr: 'Kültür bitkilerinin köken merkezleri (Vavilov merkezleri) kuramı.', en: 'Theory of centers of origin of cultivated plants (Vavilov centers).' },
      { tr: '“Benzerlik yasası”: akraba türlerde benzer varyasyonların görülmesi.', en: 'The law of homologous series: related species show parallel variation.' },
      { tr: 'On binlerce bitki örneğinden oluşan tohum koleksiyonu.', en: 'A seed collection of tens of thousands of plant samples.' },
    ],
    contribution: {
      tr: 'Lysenko’nun politik baskısına karşı genetik bilimini savundu; Leningrad’daki tohum koleksiyonu kuşatma sırasında çalışanları tarafından korundu.',
      en: 'Defended genetics against Lysenko’s political pressure; the seed collection in Leningrad was protected by staff during the siege.',
    },
    legacy: {
      tr: 'Modern ıslah programları ve tohum bankaları onun topladığı çeşitliliğe dayanır.',
      en: 'Modern breeding programs and seed banks rely on the diversity he collected.',
    },
  },
  {
    id: 'hans-spemann',
    name: 'Hans Spemann',
    years: '1869–1941',
    fieldGroup: 'cell',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Gelişim biyolojisi · Embriyoloji', en: 'Developmental biology · Embryology' },
    bio: {
      tr: 'Stuttgart’ta doğdu; Heidelberg ve Freiburg’da embriyoloji üzerine çalıştı.',
      en: 'Born in Stuttgart; studied embryology in Heidelberg and Freiburg.',
    },
    discoveries: [
      { tr: 'Embriyonik “organizatör” bölgesinin keşfi (1924, Hilde Mangold ile).', en: 'Discovery of the embryonic “organizer” region (1924, with Hilde Mangold).' },
      { tr: 'Embriyonun gelişiminde hücreler arası indüksiyonun gösterilmesi.', en: 'Showing cell-to-cell induction in embryonic development.' },
      { tr: 'Embriyo kesme ve nakil gibi mikrocerrahi yöntemlerin geliştirilmesi.', en: 'Developing microsurgical methods such as embryo cutting and grafting.' },
    ],
    contribution: {
      tr: '1935 Nobel Fizyoloji veya Tıp Ödülü’nü aldı; organizatör bölgenin dokunun kaderini belirlediğini gösterdi.',
      en: 'Received the 1935 Nobel Prize in Physiology or Medicine; showed the organizer region directs tissue fate.',
    },
    legacy: {
      tr: 'Kök hücre ve gelişim biyolojisi araştırmalarının önemli bir temelidir.',
      en: 'An important foundation of stem cell and developmental biology.',
    },
  },
  {
    id: 'william-bateson',
    name: 'William Bateson',
    years: '1861–1926',
    fieldGroup: 'genetics',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Genetik · Varyasyon', en: 'Genetics · Variation' },
    bio: {
      tr: 'Whitby’de doğdu; Cambridge ve Londra’da biyoloji çalıştı, Mendel yasalarını İngiltere’ye tanıttı.',
      en: 'Born in Whitby; studied biology in Cambridge and London and introduced Mendel’s laws to Britain.',
    },
    discoveries: [
      { tr: '“Genetik” teriminin bilime kazandırılması (1905).', en: 'Coining the term “genetics” (1905).' },
      { tr: 'Kalıtımın parçacıklı (kesikli) yapıda olduğunun savunulması.', en: 'Defending particulate (discrete) inheritance.' },
      { tr: 'Tavuklarda ibik şekli kalıtımı gibi özelliklerin incelenmesi.', en: 'Studying traits such as comb shape inheritance in chickens.' },
    ],
    contribution: {
      tr: 'Mendel’in çalışmalarını İngilizceye çevirerek yeniden gündeme taşıdı ve genetiğin bağımsız bir bilim dalı olması için çalıştı.',
      en: 'Translated Mendel’s work into English, revived it, and worked to make genetics an independent science.',
    },
    legacy: {
      tr: 'Genetik disiplininin adını ve kurumsal kimliğini ona borçluyuz.',
      en: 'The name and institutional identity of genetics come from him.',
    },
  },
  {
    id: 'wilhelm-johannsen',
    name: 'Wilhelm Johannsen',
    years: '1857–1927',
    fieldGroup: 'genetics',
    country: { tr: 'Danimarka', en: 'Denmark' },
    field: { tr: 'Genetik · Bitki fizyolojisi', en: 'Genetics · Plant physiology' },
    bio: {
      tr: 'Kopenhag’da doğdu; botanik ve bitki fizyolojisi profesörü olarak arpa ve fasulye üzerinde deneyler yaptı.',
      en: 'Born in Copenhagen; as professor of botany and plant physiology he experimented on barley and beans.',
    },
    discoveries: [
      { tr: '“Gen” teriminin tanıtılması (1909).', en: 'Introducing the term “gene” (1909).' },
      { tr: '“Genotip” ve “fenotip” ayrımı.', en: 'Distinction between “genotype” and “phenotype”.' },
      { tr: 'Saf hat (pure line) kavramıyla kalıtım ve çevre etkisinin ayrılması.', en: 'The pure-line concept separating heredity from environmental effects.' },
    ],
    contribution: {
      tr: '“Gen” kavramını tanımlayarak kalıtım araştırmalarına bugünkü terimleri kazandırdı.',
      en: 'By defining the concept of the gene he gave heredity research its modern terminology.',
    },
    legacy: {
      tr: 'Genetik terminolojisinin temel kavramları onun çalışmalarından gelir.',
      en: 'Core concepts of genetic terminology come from his work.',
    },
  },
  {
    id: 'hugo-von-mohl',
    name: 'Hugo von Mohl',
    years: '1805–1872',
    fieldGroup: 'cell',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Botanik · Hücre biyolojisi', en: 'Botany · Cell biology' },
    bio: {
      tr: 'Stuttgart’ta doğdu; Tübingen’de botanik profesörü olarak bitki hücrelerini mikroskopla inceledi.',
      en: 'Born in Stuttgart; as professor of botany in Tübingen he examined plant cells under the microscope.',
    },
    discoveries: [
      { tr: '“Protoplazma” teriminin tanıtılması ve canlı hücre içeriğinin tanımlanması (1846).', en: 'Introducing the term “protoplasm” and describing living cell contents (1846).' },
      { tr: 'Hücre duvarı, hücre bölünmesi ve bitki dokularının ayrıntılı tanımı.', en: 'Detailed description of the cell wall, cell division, and plant tissues.' },
    ],
    contribution: {
      tr: 'Hücreyi çeper ve içeriğiyle birlikte tanımlayarak hücre teorisinin gelişmesine katkı verdi.',
      en: 'By describing the cell with its wall and contents he contributed to the development of cell theory.',
    },
    legacy: {
      tr: 'Protoplazma kavramı modern hücre biyolojisinin temel terimlerinden biridir.',
      en: 'The protoplasm concept is a basic term of modern cell biology.',
    },
  },
  {
    id: 'niko-tinbergen',
    name: 'Niko Tinbergen',
    years: '1907–1988',
    fieldGroup: 'neuroscience',
    country: { tr: 'Hollanda · İngiltere', en: 'Netherlands · England' },
    field: { tr: 'Etoloji · Hayvan davranışı', en: 'Ethology · Animal behavior' },
    bio: {
      tr: 'Lahey’de doğdu; Leiden’de biyoloji okudu ve Oxford’da hayvan davranışı üzerine çalıştı.',
      en: 'Born in The Hague; studied biology in Leiden and researched animal behavior at Oxford.',
    },
    discoveries: [
      { tr: 'Hayvan davranışının dört Nedensel sorusu: mekanizma, gelişim, işlev ve evrim.', en: 'Four questions of animal behavior: mechanism, development, function, and evolution.' },
      { tr: 'Martı yavrularında “işaret uyaran” (sign stimulus) ve doğuştan davranış kalıpları.', en: 'Sign stimuli and innate behavior patterns in gull chicks.' },
      { tr: 'Arıların duruş dansıyla yön öğrenmesi (kayıp balmumu).', en: 'Bees’ orientation dance and landmark learning (missing comb).' },
    ],
    contribution: {
      tr: '1973 Nobel Fizyoloji veya Tıp Ödülü’nü Karl von Frisch ve Konrad Lorenz ile paylaştı; etolojiyi deneysel bir bilime dönüştürdü.',
      en: 'Shared the 1973 Nobel Prize in Physiology or Medicine with Karl von Frisch and Konrad Lorenz; made ethology an experimental science.',
    },
    legacy: {
      tr: 'Hayvan davranışı ve davranış ekolojisi alanlarının kurucularındandır.',
      en: 'A founder of animal behavior and behavioral ecology.',
    },
  },
];
