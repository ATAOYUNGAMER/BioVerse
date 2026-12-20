import type { ScientistEntry } from './scientists';

/** Lesser-known biologists: zoology, DNA replication, bacterial cell cycle, cancer cell biology, enzyme kinetics. */
export const MORE_SCIENTISTS_FAMOUS_E: ScientistEntry[] = [
  {
    id: 'roger-arliner-young',
    name: 'Roger Arliner Young',
    years: '1899–1964',
    fieldGroup: 'cell',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Zooloji · Hücre biyolojisi', en: 'Zoology · Cell biology' },
    bio: {
      tr: 'ABD’de doğdu; Pennsylvania Üniversitesi’nde zooloji alanında doktora yapan ilk siyah kadın oldu (1940) ve Woods Hole Deniz Biyolojisi Laboratuvarı’nda deniz kestanesi yumurtaları üzerine çalıştı.',
      en: 'Born in the US; the first Black woman to earn a doctorate in zoology at the University of Pennsylvania (1940), she worked on sea urchin eggs at the Woods Hole Marine Biological Laboratory.',
    },
    discoveries: [
      { tr: 'Paramecium’un boşaltım organı üzerine ilk bilimsel makalesi (Science, 1924).', en: 'Her first scientific paper on the excretory apparatus of Paramecium (Science, 1924).' },
      { tr: 'Mor ötesi ve X-ışını radyasyonunun deniz kestanesi yumurtalarına etkisinin incelenmesi.', en: 'Studies of ultraviolet and X-ray radiation effects on sea urchin eggs.' },
      { tr: 'Canlı hücrelerde yapı ve işlev ilişkisi üzerine sitolojik çalışmalar.', en: 'Cytological work on the relation between structure and function in living cells.' },
    ],
    contribution: {
      tr: 'E. B. Wilson ve Frank Lillie gibi dönemin önemli embriyologlarıyla çalıştı; radyasyonun hücre bölünmesini nasıl etkilediğini gösteren ilk çalışmalardan birini yaptı. Kariyeri boyunca ırk ve cinsiyet ayrımcılığıyla karşılaştı.',
      en: 'Worked with leading embryologists such as E. B. Wilson and Frank Lillie and carried out some of the first studies on how radiation affects cell division. She faced racial and gender discrimination throughout her career.',
    },
    legacy: {
      tr: 'Zooloji doktorası yapan ilk siyah kadın olarak, bilimde kadınların ve siyah araştırmacıların önünü açtı; hücre üzerine çalışmaları sitoloji ve radyobiyolojiye katkı verdi.',
      en: 'As the first Black woman to earn a zoology doctorate, she opened the way for women and Black researchers in science; her cell studies contributed to cytology and radiobiology.',
    },
  },
  {
    id: 'tsuneko-okazaki',
    name: 'Tsuneko Okazaki',
    years: '1933–2024',
    fieldGroup: 'genetics',
    country: { tr: 'Japonya', en: 'Japan' },
    field: { tr: 'Moleküler biyoloji · DNA replikasyonu', en: 'Molecular biology · DNA replication' },
    bio: {
      tr: 'Japonya’da doğdu; Nagoya Üniversitesi’nde moleküler biyoloji okudu ve eşi Reiji Okazaki ile birlikte DNA replikasyonu üzerine çalıştı.',
      en: 'Born in Japan; she studied molecular biology at Nagoya University and worked on DNA replication together with her husband Reiji Okazaki.',
    },
    discoveries: [
      { tr: 'DNA replikasyonunda kısa parçaların (Okazaki parçaları) keşfi (1968, Reiji Okazaki ve ekip arkadaşlarıyla).', en: 'Discovery of short DNA pieces (Okazaki fragments) in DNA replication (1968, with Reiji Okazaki and colleagues).' },
      { tr: 'DNA’nın iki ipliğinin farklı yönlerde ve kesintili olarak kopyalandığının gösterilmesi.', en: 'Showing that the two DNA strands are copied in opposite directions and discontinuously.' },
      { tr: 'Gecikmeli ipliğin (lagging strand) sentez mekanizmasının açıklanması.', en: 'Elucidation of lagging-strand synthesis.' },
    ],
    contribution: {
      tr: 'Reiji Okazaki’nin 1975’te ölümünden sonra araştırmayı sürdürdü ve Nagoya Üniversitesi Fen Fakültesi’nin ilk kadın profesörü oldu; Okazaki parçaları DNA replikasyonu ders kitaplarının temel kavramlarından biridir.',
      en: 'After Reiji Okazaki’s death in 1975 she continued the research and became the first woman professor at Nagoya University’s School of Science; Okazaki fragments are a core concept in DNA replication textbooks.',
    },
    legacy: {
      tr: 'Okazaki parçaları, DNA replikasyonunun yarı kesintili (semi-discontinuous) doğasını açıklayan temel buluştur.',
      en: 'Okazaki fragments are the key finding that explains the semi-discontinuous nature of DNA replication.',
    },
  },
  {
    id: 'justine-collier',
    name: 'Justine Collier',
    years: '20. yy – 21. yy',
    fieldGroup: 'microbiology',
    country: { tr: 'İsviçre', en: 'Switzerland' },
    field: { tr: 'Mikrobiyal genetik · Bakteri hücre döngüsü', en: 'Microbial genetics · Bacterial cell cycle' },
    bio: {
      tr: 'Lozan Üniversitesi Temel Mikrobiyoloji Bölümü’nde profesör olarak çalışan, hücre döngüsü ve bakteri farklılaşması üzerine araştırmalar yapan mikrobiyolog.',
      en: 'A microbiologist and professor in the Department of Fundamental Microbiology at the University of Lausanne who studies the cell cycle and bacterial differentiation.',
    },
    discoveries: [
      { tr: 'Hilal boynuzlu bakteri Caulobacter crescentus’ta hücre döngüsünün düzenlenmesi ve asimetrik bölünmenin incelenmesi.', en: 'Studies of cell cycle regulation and asymmetric division in the crescent-shedding bacterium Caulobacter crescentus.' },
      { tr: 'CtrA gibi hücre döngüsü düzenleyicilerinin fosforilasyon ve proteoliz ile denetiminin açıklanması.', en: 'Elucidation of how cell cycle regulators such as CtrA are controlled by phosphorylation and proteolysis.' },
      { tr: 'Bakterilerin stres koşullarında çoğalmayı durdurma ve bölünme planlarını değiştirme mekanizmaları.', en: 'Mechanisms by which bacteria pause growth and alter their division plans under stress.' },
    ],
    contribution: {
      tr: 'Caulobacter crescentus’u tek hücreli model sistem olarak kullanarak bakterilerin bölünmeyi nasıl zamanladığını ve farklı kaderlere sahip iki farklı yavru hücreyi nasıl ürettiğini aydınlattı; bu bilgi antibiyotik direnci ve bakteri üremesini anlamada kullanılır.',
      en: 'Using Caulobacter crescentus as a single-cell model, she illuminated how bacteria time division and produce two daughter cells with different fates; this knowledge helps understand bacterial growth and antibiotic resistance.',
    },
    legacy: {
      tr: 'Bakteri hücre döngüsü alanının önde gelen araştırmacılarındandır; çalışmaları hücre bölünmesinin nasıl tek bir hücrede programlandığını gösterir.',
      en: 'A leading researcher in the bacterial cell cycle field; her work shows how cell division is programmed within a single cell.',
    },
  },
  {
    id: 'jewel-plummer-cobb',
    name: 'Jewel Plummer Cobb',
    years: '1924–2017',
    fieldGroup: 'cell',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Hücre biyolojisi · Kanser araştırmaları', en: 'Cell biology · Cancer research' },
    bio: {
      tr: 'ABD’de doğdu; NYU’da hücre biyolojisi doktorası yaptı, doktorların melanin pigmenti ve kanser hücreleri üzerine çalıştı ve Rutgers, Connecticut College ile California State University Fullerton’da yöneticilik yaptı.',
      en: 'Born in the US; she earned a doctorate in cell biology from NYU, studied melanin pigment and cancer cells, and held leadership roles at Rutgers, Connecticut College, and California State University Fullerton.',
    },
    discoveries: [
      { tr: 'Melanin pigmenti ve melanom (deri kanseri) hücreleri arasındaki ilişkinin incelenmesi.', en: 'Investigation of the relationship between melanin pigment and melanoma cells.' },
      { tr: 'Kemoterapi ilaçlarının (metotreksat gibi) kanser hücrelerinin bölünmesini engelleme biçiminin test edilmesi.', en: 'Testing how chemotherapy drugs (such as methotrexate) stop cancer cell division.' },
      { tr: 'Kanserli hücrelerin ilaca duyarlılığını ölçen hücre kültürü yöntemlerinin geliştirilmesi.', en: 'Development of cell-culture methods to measure drug sensitivity in cancer cells.' },
    ],
    contribution: {
      tr: 'Kanser hücrelerinin ilaçlara nasıl yanıt verdiğini hücre düzeyinde inceledi; melaninin ilaç etkisini nasıl değiştirebileceğini gösterdi. Bilim insanı yetiştirmeye ve az temsil edilen öğrencilere destek vermeye önem verdi.',
      en: 'She studied how cancer cells respond to drugs at the cell level and showed how melanin can change drug effects. She also worked to train scientists and support underrepresented students.',
    },
    legacy: {
      tr: 'Hücre biyolojisi ile onkolojideki katkılarının yanı sıra bilim eğitimi alanındaki liderliğiyle hatırlanır.',
      en: 'Remembered for her contributions to cell biology and oncology as well as her leadership in science education.',
    },
  },
  {
    id: 'maud-menten',
    name: 'Maud Menten',
    years: '1879–1960',
    fieldGroup: 'biochemistry',
    country: { tr: 'Kanada', en: 'Canada' },
    field: { tr: 'Biyokimya · Enzim kinetiği · Patoloji', en: 'Biochemistry · Enzyme kinetics · Pathology' },
    bio: {
      tr: 'Kanada’da doğdu; Toronto Üniversitesi’nde tıp okudu, Almanya’da Leonor Michaelis ile çalıştı ve ABD’de Pittsburgh Üniversitesi’nde patoloji profesörü oldu.',
      en: 'Born in Canada; she studied medicine in Toronto, worked with Leonor Michaelis in Germany, and became professor of pathology at the University of Pittsburgh.',
    },
    discoveries: [
      { tr: 'Michaelis–Menten denklemi: enzimlerin etki hızını substrat derişimine bağlayan kinetik bağıntı (1913).', en: 'The Michaelis–Menten equation: the kinetic relation that links enzyme rate to substrate concentration (1913).' },
      { tr: 'Kan şekeri ölçümü için hızlı ve güvenilir bir yöntem.', en: 'A rapid, reliable method for measuring blood sugar.' },
      { tr: 'Böbrek ve karaciğer dokularında enzim dağılımı ve elektroforez tekniğinin erken kullanımı.', en: 'Early use of electrophoresis and studies of enzyme distribution in kidney and liver tissue.' },
    ],
    contribution: {
      tr: 'Leonor Michaelis ile birlikte enzim kinetiğinin temel denklemini türetti; bu denklem bugün de enzimlerin çalışma hızını tanımlamak için kullanılır. Ayrıca histokimya ve biyokimya laboratuvar yöntemlerine katkı verdi.',
      en: 'With Leonor Michaelis she derived the fundamental equation of enzyme kinetics, still used today to describe how fast enzymes work. She also contributed to histochemistry and biochemistry laboratory methods.',
    },
    legacy: {
      tr: 'Michaelis–Menten denklemi, enzim biyokimyasının temel araçlarından biridir; Menten, Kanada’da tıp eğitimi alan ilk kadınlardan biridir.',
      en: 'The Michaelis–Menten equation is a core tool of enzyme biochemistry; Menten was one of the first women to earn a medical degree in Canada.',
    },
  },
];
