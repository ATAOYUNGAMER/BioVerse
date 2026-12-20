import type { ScientistEntry } from './scientists';

/**
 * Additional scientist profiles, grouped by field.
 * Kept separate from the core list to keep the catalog file easy to extend.
 */
export const EXTRA_SCIENTISTS: ScientistEntry[] = [
  // ---------- Evrim ve Doğa Tarihi ----------
  {
    id: 'alfred-russel-wallace',
    name: 'Alfred Russel Wallace',
    years: '1823–1913',
    fieldGroup: 'evolution',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Evrim biyolojisi · Biyocoğrafya', en: 'Evolutionary biology · Biogeography' },
    bio: {
      tr: 'Amazon ve Malay takımadalarında yıllarca örnek topladı; türlerin coğrafi dağılışını karşılaştırdı.',
      en: 'Spent years collecting specimens in the Amazon and Malay Archipelago and compared the geographic distribution of species.',
    },
    discoveries: [
      { tr: 'Doğal seçilimi Darwin’den bağımsız olarak geliştirmesi.', en: 'Natural selection developed independently of Darwin.' },
      { tr: 'Asya ve Avustralya faunasını ayıran “Wallace çizgisi”.', en: 'The “Wallace line” separating Asian and Australian faunas.' },
    ],
    contribution: {
      tr: '1858’de Darwin’le aynı oturumda Linnean Society’ye sunuldu. Darwin’i “Türlerin Kökeni”ni yayımlamaya teşvik etti.',
      en: 'His ideas were presented jointly with Darwin at the Linnean Society in 1858. He encouraged Darwin to publish “On the Origin of Species”.',
    },
    legacy: {
      tr: 'Biyocoğrafyanın kurucularından; doğal seçilimin eş bağımsız kaşifi sayılır.',
      en: 'A founder of biogeography and co-discoverer of natural selection.',
    },
  },
  {
    id: 'jean-baptiste-lamarck',
    name: 'Jean-Baptiste Lamarck',
    years: '1744–1829',
    fieldGroup: 'evolution',
    country: { tr: 'Fransa', en: 'France' },
    field: { tr: 'Evrim · Omurgasız zoolojisi', en: 'Evolution · Invertebrate zoology' },
    bio: {
      tr: 'Fransız Devrimi döneminde doğa tarihi müzesinde omurgasızları sınıflandırdı.',
      en: 'Classified invertebrates at the natural history museum during the French Revolutionary era.',
    },
    discoveries: [
      { tr: 'Organizmaların çevreye uyum sağlayarak değiştiğine dair erken evrim görüşü.', en: 'Early evolutionary view that organisms change as they adapt to their environment.' },
      { tr: 'Kullanılan organların geliştiği fikri.', en: 'The idea that organs in use become stronger.' },
    ],
    contribution: {
      tr: 'Türlerin sabit olmadığını savunan ilk sistematik kuramlardan birini kurdu. Kazanılmış özelliklerin kalıtımı sonradan reddedildi.',
      en: 'Built one of the first systematic theories arguing that species are not fixed. Inheritance of acquired traits was later rejected.',
    },
    legacy: {
      tr: 'Evrim düşüncesinin öncüsü; epigenetik tartışmalarında tarihsel referans olarak anılır.',
      en: 'A pioneer of evolutionary thought, cited in historical debates on epigenetics.',
    },
  },
  {
    id: 'ernst-mayr',
    name: 'Ernst Mayr',
    years: '1904–2005',
    fieldGroup: 'evolution',
    country: { tr: 'Almanya / ABD', en: 'Germany / United States' },
    field: { tr: 'Evrim · Sistematik', en: 'Evolution · Systematics' },
    bio: {
      tr: 'Berlin’de tıp ve doğa bilimleri okudu; Yeni Gine ve Pasifik’te kuş araştırmaları yaptı, Harvard’da çalıştı.',
      en: 'Studied medicine and natural sciences in Berlin, researched birds in New Guinea and the Pacific, and worked at Harvard.',
    },
    discoveries: [
      { tr: 'Biyolojik tür kavramı.', en: 'The biological species concept.' },
      { tr: 'Coğrafi engellerle türleşme (allopatrik türleşme) modeli.', en: 'Allopatric speciation model by geographic isolation.' },
    ],
    contribution: {
      tr: 'Modern sentezin mimarlarından biri; “Türlerin Kökeni”ni tarihsel ve felsefi bağlamıyla yeniden yorumladı.',
      en: 'An architect of the modern synthesis; reinterpreted “On the Origin of Species” in historical and philosophical context.',
    },
    legacy: {
      tr: 'Evrimsel biyoloji ve biyoloji felsefesini şekillendirdi.',
      en: 'Shaped evolutionary biology and the philosophy of biology.',
    },
  },
  {
    id: 'theodosius-dobzhansky',
    name: 'Theodosius Dobzhansky',
    years: '1900–1975',
    fieldGroup: 'evolution',
    country: { tr: 'Ukrayna / ABD', en: 'Ukraine / United States' },
    field: { tr: 'Evrim genetiği', en: 'Evolutionary genetics' },
    bio: {
      tr: 'Kiev’de başlayan eğitimini ABD’de sürdürdü; meyve sineği popülasyonlarında genetik çalışmalar yaptı.',
      en: 'Continued his Kiev education in the US and studied genetics in fruit fly populations.',
    },
    discoveries: [
      { tr: '“Genetics and the Origin of Species” (1937) ile popülasyon genetiğini evrimle birleştirmesi.', en: '“Genetics and the Origin of Species” (1937) merged population genetics with evolution.' },
      { tr: 'Tür popülasyonlarının gen havuzlarındaki çeşitliliğin ölçülmesi.', en: 'Measured variation in the gene pools of species populations.' },
    ],
    contribution: {
      tr: 'Modern sentezin temel taşlarından; doğal seçilimi laboratuvar genetiğiyle uyumlu hale getirdi.',
      en: 'A cornerstone of the modern synthesis; made natural selection compatible with laboratory genetics.',
    },
    legacy: {
      tr: '“Biyolojide evrimin ışığı olmadan hiçbir şey anlam kazanmaz” sözünün sahibi.',
      en: 'Author of the line “Nothing in biology makes sense except in the light of evolution”.',
    },
  },
  {
    id: 'lynn-margulis',
    name: 'Lynn Margulis',
    years: '1938–2011',
    fieldGroup: 'evolution',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Hücre evrimi · Endosimbiyoz', en: 'Cell evolution · Endosymbiosis' },
    bio: {
      tr: 'Massachusetts Üniversitesi’nde hücre biyolojisi dersleri verdi; mikrobiyal dünyanın evrimiyle ilgilendi.',
      en: 'Taught cell biology at the University of Massachusetts and studied the evolution of the microbial world.',
    },
    discoveries: [
      { tr: 'Mitokondri ve kloroplastların endosimbiyoz kökenli olduğu kuramı (1967).', en: 'Endosymbiotic origin of mitochondria and chloroplasts (1967).' },
      { tr: 'Hücre birleşmelerinin evrimde yaratıcı bir güç olduğu fikri.', en: 'The idea that cell mergers are a creative force in evolution.' },
    ],
    contribution: {
      tr: 'Başta reddedilen fikri, moleküler kanıtlarla modern biyolojinin kabul ettiği bir çerçeveye dönüştü.',
      en: 'Her initially rejected idea became an accepted framework once molecular evidence arrived.',
    },
    legacy: {
      tr: 'Hücre evrimi ve mikrobiyal ekolojiyi birleştiren öncü.',
      en: 'A pioneer linking cell evolution and microbial ecology.',
    },
  },

  // ---------- Genetik ve Moleküler Biyoloji ----------
  {
    id: 'thomas-hunt-morgan',
    name: 'Thomas Hunt Morgan',
    years: '1866–1945',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Genetik · Sitoloji', en: 'Genetics · Cytology' },
    bio: {
      tr: 'Columbia Üniversitesi’nde meyve sineği (Drosophila) ile kalıtım araştırmaları yaptı.',
      en: 'Researched inheritance in fruit flies (Drosophila) at Columbia University.',
    },
    discoveries: [
      { tr: 'Genlerin kromozomlar üzerinde doğrusal dizildiğini gösteren bağlantı haritaları.', en: 'Linkage maps showing genes arranged linearly on chromosomes.' },
      { tr: 'Meyve sineğinde beyaz göz mutasyonunun cinsiyete bağlı kalıtımı.', en: 'Sex-linked inheritance of the white-eye mutation in fruit flies.' },
    ],
    contribution: {
      tr: 'Kromozom kalıtım kuramını deneysel olarak kanıtladı; 1933’te Nobel Ödülü aldı.',
      en: 'Provided experimental proof of the chromosome theory of inheritance; won the Nobel Prize in 1933.',
    },
    legacy: {
      tr: 'Drosophila genetiği geleneğini ve gen haritalama yöntemini kurdu.',
      en: 'Established Drosophila genetics and gene mapping methods.',
    },
  },
  {
    id: 'oswald-avery',
    name: 'Oswald Avery',
    years: '1877–1955',
    fieldGroup: 'genetics',
    country: { tr: 'Kanada / ABD', en: 'Canada / United States' },
    field: { tr: 'Moleküler genetik · Bakteriyoloji', en: 'Molecular genetics · Bacteriology' },
    bio: {
      tr: 'Rockefeller Enstitüsü’nde pnömokok bakterilerinin kalıtımını inceledi.',
      en: 'Studied inheritance in pneumococcus bacteria at the Rockefeller Institute.',
    },
    discoveries: [
      { tr: 'DNA’nın kalıtımı taşıyan “dönüştürücü ilke” olduğunu göstermesi (1944, MacLeod ve McCarty ile).', en: 'Showed DNA is the “transforming principle” of heredity (1944, with MacLeod and McCarty).' },
    ],
    contribution: {
      tr: 'Proteinlerin değil DNA’nın genetik madde olduğuna dair ilk güçlü kanıtı sundu.',
      en: 'Provided the first strong evidence that DNA, not protein, is the genetic material.',
    },
    legacy: {
      tr: 'DNA çağının kapılarını açan deney olarak anılır.',
      en: 'Remembered as the experiment that opened the DNA era.',
    },
  },
  {
    id: 'erwin-chargaff',
    name: 'Erwin Chargaff',
    years: '1905–2002',
    fieldGroup: 'genetics',
    country: { tr: 'Avusturya / ABD', en: 'Austria / United States' },
    field: { tr: 'Biyokimya · Moleküler biyoloji', en: 'Biochemistry · Molecular biology' },
    bio: {
      tr: 'Columbia Üniversitesi’nde DNA’nın kimyasal bileşimini ölçtü.',
      en: 'Measured the chemical composition of DNA at Columbia University.',
    },
    discoveries: [
      { tr: 'Chargaff kuralları: adenin timinle, guanin sitozinle eşit oranda bulunur.', en: 'Chargaff’s rules: adenine equals thymine and guanine equals cytosine.' },
    ],
    contribution: {
      tr: 'DNA’nın çift sarmal modeli için temel kimyasal ipucunu verdi; baz eşleşmesinin öngörüsünü sağladı.',
      en: 'Provided a key chemical clue for the double helix and anticipated base pairing.',
    },
    legacy: {
      tr: 'Baz eşleşmesinin keşfini mümkün kılan ölçümdür.',
      en: 'His measurements made base pairing discoverable.',
    },
  },
  {
    id: 'frederick-sanger',
    name: 'Frederick Sanger',
    years: '1918–2013',
    fieldGroup: 'genetics',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Biyokimya · Dizi analizi', en: 'Biochemistry · Sequencing' },
    bio: {
      tr: 'Cambridge’de protein kimyası ve nükleik asit dizileme yöntemleri üzerine çalıştı.',
      en: 'Worked on protein chemistry and nucleic acid sequencing methods at Cambridge.',
    },
    discoveries: [
      { tr: 'İnsülinin amino asit dizisini çözmesi.', en: 'Determined the amino acid sequence of insulin.' },
      { tr: 'DNA dizi analizi yöntemi (dideoksi zincir sonlandırma).', en: 'DNA sequencing method (dideoxy chain termination).' },
    ],
    contribution: {
      tr: 'Protein ve DNA’nın okunmasını mümkün kıldı; iki Nobel Ödülü kazandı (1958 ve 1980).',
      en: 'Made it possible to read proteins and DNA; won two Nobel Prizes (1958 and 1980).',
    },
    legacy: {
      tr: 'Genom projelerinin teknik temelini kurdu.',
      en: 'Laid the technical foundation for genome projects.',
    },
  },
  {
    id: 'marshall-nirenberg',
    name: 'Marshall Nirenberg',
    years: '1927–2010',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler genetik', en: 'Molecular genetics' },
    bio: {
      tr: 'Ulusal Sağlık Enstitüleri’nde (NIH) genetik kod üzerine çalıştı.',
      en: 'Worked on the genetic code at the National Institutes of Health (NIH).',
    },
    discoveries: [
      { tr: 'Genetik kodun ilk kodonlarının çözülmesi (1961, Matthaei ile).', en: 'Deciphered the first codons of the genetic code (1961, with Matthaei).' },
      { tr: 'Üçlü (triplet) kod yapısının deneysel gösterimi.', en: 'Experimental demonstration of the triplet code.' },
    ],
    contribution: {
      tr: 'DNA’daki bilginin amino asitlere çevrilmesini sağlayan kodu çözdü; 1968’de Nobel Ödülü aldı.',
      en: 'Cracked the code that converts DNA information into amino acids; won the Nobel Prize in 1968.',
    },
    legacy: {
      tr: 'Moleküler biyolojinin merkezini tamamlayan çalışma.',
      en: 'Completed the central framework of molecular biology.',
    },
  },
  {
    id: 'matthew-meselson',
    name: 'Matthew Meselson',
    years: '1930–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler genetik', en: 'Molecular genetics' },
    bio: {
      tr: 'Caltech ve Harvard’da moleküler yapıları izlemek için santrifüj yöntemleri geliştirdi.',
      en: 'Developed centrifugation methods to track molecular structures at Caltech and Harvard.',
    },
    discoveries: [
      { tr: 'DNA’nın yarı korunumlu replikasyonu (1958, Franklin Stahl ile).', en: 'Semiconservative replication of DNA (1958, with Franklin Stahl).' },
    ],
    contribution: {
      tr: 'Meselson–Stahl deneyiyle DNA’nın her yeni molekülünün bir eski ve bir yeni iplik içerdiğini kanıtladı.',
      en: 'The Meselson–Stahl experiment proved each new DNA molecule keeps one old and one new strand.',
    },
    legacy: {
      tr: 'Replikasyon mekanizmasının ders kitaplarındaki klasik kanıtı.',
      en: 'The textbook proof of how DNA replicates.',
    },
  },
  {
    id: 'kary-mullis',
    name: 'Kary Mullis',
    years: '1944–2019',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Biyoteknoloji · Moleküler genetik', en: 'Biotechnology · Molecular genetics' },
    bio: {
      tr: 'Biyokimya ve biyoteknoloji alanında çalıştı; DNA çoğaltma yöntemleri üzerine düşündü.',
      en: 'Worked in biochemistry and biotechnology and developed methods for copying DNA.',
    },
    discoveries: [
      { tr: 'Polimeraz zincir reaksiyonu (PCR, 1983).', en: 'Polymerase chain reaction (PCR, 1983).' },
    ],
    contribution: {
      tr: 'DNA’yı laboratuvarda milyonlarca kez çoğaltan yöntemi buldu; 1993’te Nobel Kimya Ödülü aldı.',
      en: 'Invented the method that copies DNA millions of times in the lab; won the 1993 Nobel Prize in Chemistry.',
    },
    legacy: {
      tr: 'Tanı, adli tıp ve moleküler klonlamayı dönüştürdü.',
      en: 'Transformed diagnostics, forensics, and molecular cloning.',
    },
  },
  {
    id: 'jennifer-doudna',
    name: 'Jennifer Doudna',
    years: '1964–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'CRISPR · Moleküler biyoloji', en: 'CRISPR · Molecular biology' },
    bio: {
      tr: 'Berkeley’de RNA yapısı ve işlevi üzerine çalıştı.',
      en: 'Studied RNA structure and function at Berkeley.',
    },
    discoveries: [
      { tr: 'CRISPR-Cas9 gen düzenlemesi (2012, Charpentier ile).', en: 'CRISPR-Cas9 gene editing (2012, with Charpentier).' },
    ],
    contribution: {
      tr: 'Programlanabilir gen düzenleme aracını geliştirdi; 2020’de Nobel Kimya Ödülü aldı.',
      en: 'Developed a programmable gene editing tool; won the 2020 Nobel Prize in Chemistry.',
    },
    legacy: {
      tr: 'Tıp, tarım ve temel araştırmada gen düzenlemeyi standart hale getirdi.',
      en: 'Made gene editing a standard tool in medicine, agriculture, and basic research.',
    },
  },
  {
    id: 'emmanuelle-charpentier',
    name: 'Emmanuelle Charpentier',
    years: '1968–',
    fieldGroup: 'genetics',
    country: { tr: 'Fransa', en: 'France' },
    field: { tr: 'CRISPR · Mikrobiyoloji', en: 'CRISPR · Microbiology' },
    bio: {
      tr: 'Umeå ve Viyana’da patojen bakterilerin bağışıklık sistemini inceledi.',
      en: 'Studied the immune systems of pathogenic bacteria in Umeå and Vienna.',
    },
    discoveries: [
      { tr: 'Cas9 enziminin RNA güdümlü DNA kesimi.', en: 'RNA-guided DNA cleavage by the Cas9 enzyme.' },
      { tr: 'CRISPR-Cas9’un gen düzenleme aracı olarak gösterilmesi.', en: 'CRISPR-Cas9 shown to work as a gene editing tool.' },
    ],
    contribution: {
      tr: 'Doudna ile birlikte CRISPR-Cas9’u laboratuvarda gösterdi; 2020’de Nobel Kimya Ödülü aldı.',
      en: 'Demonstrated CRISPR-Cas9 in the lab with Doudna; won the 2020 Nobel Prize in Chemistry.',
    },
    legacy: {
      tr: 'Bakteri bağışıklığından doğan gen düzenleme devrimi.',
      en: 'The gene editing revolution that grew out of bacterial immunity.',
    },
  },
  {
    id: 'jacques-monod',
    name: 'Jacques Monod',
    years: '1910–1976',
    fieldGroup: 'genetics',
    country: { tr: 'Fransa', en: 'France' },
    field: { tr: 'Moleküler genetik · Enzimoloji', en: 'Molecular genetics · Enzymology' },
    bio: {
      tr: 'Pasteur Enstitüsü’nde bakteriyel enzimlerin nasıl düzenlendiğini inceledi.',
      en: 'Studied how bacterial enzymes are regulated at the Pasteur Institute.',
    },
    discoveries: [
      { tr: 'Lak operonunun düzenlenmesi (François Jacob ile).', en: 'Regulation of the lac operon (with François Jacob).' },
    ],
    contribution: {
      tr: 'Operon modeliyle genlerin çevreye göre açılıp kapandığını gösterdi; 1965’te Nobel Ödülü aldı.',
      en: 'The operon model showed genes switch on and off with the environment; won the Nobel Prize in 1965.',
    },
    legacy: {
      tr: 'Gen ifadesinin denetimi ve hücre davranışının moleküler temeli.',
      en: 'Gene regulation and the molecular basis of cell behavior.',
    },
  },
  {
    id: 'sydney-brenner',
    name: 'Sydney Brenner',
    years: '1927–2019',
    fieldGroup: 'genetics',
    country: { tr: 'Güney Afrika / İngiltere', en: 'South Africa / England' },
    field: { tr: 'Moleküler genetik · Gelişim biyolojisi', en: 'Molecular genetics · Developmental biology' },
    bio: {
      tr: 'Oxford ve Cambridge’de çalıştı; Caenorhabditis elegans nematodunu model organizma olarak seçti.',
      en: 'Worked in Oxford and Cambridge and chose the nematode Caenorhabditis elegans as a model organism.',
    },
    discoveries: [
      { tr: 'Mesajcı RNA’nın varlığına dair kanıt.', en: 'Evidence for the existence of messenger RNA.' },
      { tr: 'C. elegans’ın hücre ve sinir gelişim haritası.', en: 'Cell and neural development map of C. elegans.' },
    ],
    contribution: {
      tr: 'Programlı hücre ölümü ve organ gelişiminin genetik analizini başlattı; 2002’de Nobel Ödülü aldı.',
      en: 'Launched the genetic analysis of programmed cell death and organ development; won the Nobel Prize in 2002.',
    },
    legacy: {
      tr: 'Gelişim ve sinir sisteminin genetik analizini kurdu.',
      en: 'Founded the genetic analysis of development and the nervous system.',
    },
  },

  // ---------- Mikrobiyoloji ve İmmünoloji ----------
  {
    id: 'robert-koch',
    name: 'Robert Koch',
    years: '1843–1910',
    fieldGroup: 'microbiology',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Mikrobiyoloji · Bakteriyoloji', en: 'Microbiology · Bacteriology' },
    bio: {
      tr: 'Berlin’de hekim ve araştırmacı olarak şarbon, verem ve kolera bakterilerini inceledi.',
      en: 'As a physician and researcher in Berlin, he studied anthrax, tuberculosis, and cholera bacteria.',
    },
    discoveries: [
      { tr: 'Hastalık etkenini kanıtlamak için Koch postülatları.', en: 'Koch’s postulates for proving the cause of a disease.' },
      { tr: 'Tüberküloz basilinin keşfi (1882).', en: 'Discovery of the tuberculosis bacterium (1882).' },
    ],
    contribution: {
      tr: 'Mikroorganizmaların hastalık etkeni olduğunu laboratuvar yöntemleriyle sağlamlaştırdı; 1905’te Nobel Ödülü aldı.',
      en: 'Strengthened germ theory with laboratory methods; won the Nobel Prize in 1905.',
    },
    legacy: {
      tr: 'Tıbbi mikrobiyolojinin standart yöntemlerini kurdu.',
      en: 'Established standard methods in medical microbiology.',
    },
  },
  {
    id: 'edward-jenner',
    name: 'Edward Jenner',
    years: '1749–1823',
    fieldGroup: 'microbiology',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Aşı · Tıp', en: 'Vaccinology · Medicine' },
    bio: {
      tr: 'Gloucestershire’da kırsal hekim olarak çalıştı; inek çiçeği ve çiçek hastalığı arasındaki ilişkiyi gözledi.',
      en: 'Worked as a country doctor in Gloucestershire and observed the link between cowpox and smallpox.',
    },
    discoveries: [
      { tr: 'İnek çiçeği aşısıyla çiçek hastalığına bağışıklık sağlanması (1796).', en: 'Smallpox immunity produced by cowpox inoculation (1796).' },
    ],
    contribution: {
      tr: 'Aşı kavramını deneysel olarak kurdu; çiçek hastalığı 1980’de dünyadan silindi.',
      en: 'Established vaccination experimentally; smallpox was eradicated worldwide in 1980.',
    },
    legacy: {
      tr: 'Aşılamanın kurucusu.',
      en: 'The founder of vaccination.',
    },
  },
  {
    id: 'ilya-mechnikov',
    name: 'Ilya Mechnikov',
    years: '1845–1916',
    fieldGroup: 'microbiology',
    country: { tr: 'Rus İmparatorluğu / Fransa', en: 'Russian Empire / France' },
    field: { tr: 'İmmünoloji · Mikrobiyoloji', en: 'Immunology · Microbiology' },
    bio: {
      tr: 'Odessa’da çalıştıktan sonra Pasteur Enstitüsü’ne geçti; bağışıklık hücrelerini inceledi.',
      en: 'After working in Odessa he moved to the Pasteur Institute and studied immune cells.',
    },
    discoveries: [
      { tr: 'Fagositozun bağışıklıktaki rolü (1882 denizyıldızı gözlemi).', en: 'The role of phagocytosis in immunity (1882 starfish observation).' },
    ],
    contribution: {
      tr: 'Doğuştan gelen bağışıklığın hücresel temelini tanımladı; 1908’de Nobel Ödülü’nü Ehrlich ile paylaştı.',
      en: 'Defined the cellular basis of innate immunity; shared the 1908 Nobel Prize with Ehrlich.',
    },
    legacy: {
      tr: 'Hücresel immünoloji kavramının öncüsü.',
      en: 'A pioneer of cellular immunology.',
    },
  },
  {
    id: 'paul-ehrlich',
    name: 'Paul Ehrlich',
    years: '1854–1915',
    fieldGroup: 'microbiology',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'İmmünoloji · Kemoterapi', en: 'Immunology · Chemotherapy' },
    bio: {
      tr: 'Berlin ve Frankfurt’ta bakteriyoloji ve kimyasal ilaç araştırmaları yaptı.',
      en: 'Researched bacteriology and chemical drugs in Berlin and Frankfurt.',
    },
    discoveries: [
      { tr: 'Yan zincir kuramıyla antikor oluşumunun açıklanması.', en: 'Side-chain theory explaining antibody formation.' },
      { tr: 'Salvarsan ile frengi tedavisi (1909).', en: 'Treatment of syphilis with Salvarsan (1909).' },
    ],
    contribution: {
      tr: 'Bağışıklık ve kemoterapiyi kimyasal ilkelerle birleştirdi; 1908’de Nobel Ödülü aldı.',
      en: 'United immunology and chemotherapy through chemical principles; won the Nobel Prize in 1908.',
    },
    legacy: {
      tr: 'Modern ilaç araştırmalarının öncüsü.',
      en: 'A pioneer of modern drug research.',
    },
  },
  {
    id: 'selman-waksman',
    name: 'Selman Waksman',
    years: '1888–1973',
    fieldGroup: 'microbiology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Mikrobiyoloji · Antibiyotik', en: 'Microbiology · Antibiotics' },
    bio: {
      tr: 'Rutgers Üniversitesi’nde toprak bakterilerinin kimyasal ürünlerini inceledi.',
      en: 'Studied the chemical products of soil bacteria at Rutgers University.',
    },
    discoveries: [
      { tr: 'Streptomisin antibiyotiğinin keşfi (1943, öğrencisi Albert Schatz ile).', en: 'Discovery of the antibiotic streptomycin (1943, with student Albert Schatz).' },
    ],
    contribution: {
      tr: 'Tüberküloz tedavisinde ilk etkili antibiyotiği kazandırdı; 1952’de Nobel Ödülü aldı.',
      en: 'Brought the first effective antibiotic for tuberculosis; won the Nobel Prize in 1952.',
    },
    legacy: {
      tr: 'Toprak mikroorganizmalarının ilaç kaynağı olduğunu gösterdi.',
      en: 'Showed that soil microbes are a source of medicines.',
    },
  },
  {
    id: 'joshua-lederberg',
    name: 'Joshua Lederberg',
    years: '1925–2008',
    fieldGroup: 'microbiology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Mikrobiyal genetik', en: 'Microbial genetics' },
    bio: {
      tr: 'Wisconsin ve Stanford’da bakteriyel genetik konusunda çalıştı.',
      en: 'Worked on bacterial genetics at Wisconsin and Stanford.',
    },
    discoveries: [
      { tr: 'Bakterilerin konjugasyonla gen aktarımı (1946, Edward Tatum ile).', en: 'Gene transfer between bacteria by conjugation (1946, with Edward Tatum).' },
      { tr: 'Bakteriyofaj aracılığıyla gen aktarımı (transdüksiyon).', en: 'Gene transfer by bacteriophage (transduction).' },
    ],
    contribution: {
      tr: 'Bakteriyel rekombinasyonu keşfetti; 1958’de Nobel Ödülü aldı.',
      en: 'Discovered bacterial recombination; won the Nobel Prize in 1958.',
    },
    legacy: {
      tr: 'Modern mikrobiyal genetik ve biyoteknolojinin temeli.',
      en: 'Laid the base for modern microbial genetics and biotechnology.',
    },
  },
  {
    id: 'carl-woese',
    name: 'Carl Woese',
    years: '1928–2012',
    fieldGroup: 'microbiology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Mikrobiyal evrim · Taksonomi', en: 'Microbial evolution · Taxonomy' },
    bio: {
      tr: 'Illinois Üniversitesi’nde ribozomal RNA dizilerini karşılaştırarak yaşam ağacını inceledi.',
      en: 'Compared ribosomal RNA sequences at the University of Illinois to study the tree of life.',
    },
    discoveries: [
      { tr: 'Üç âlem sınıflandırması: Bacteria, Archaea, Eukarya (1977’de Arkea’nın keşfi).', en: 'Three-domain classification: Bacteria, Archaea, Eukarya (Archaea identified in 1977).' },
      { tr: '16S rRNA’nın filogenetik belirteç olarak kullanılması.', en: 'Use of 16S rRNA as a phylogenetic marker.' },
    ],
    contribution: {
      tr: 'Mikroorganizmaların çeşitliliğini ve yaşam ağacındaki yerini yeniden çizdi.',
      en: 'Redrew microbial diversity and its place in the tree of life.',
    },
    legacy: {
      tr: 'Mikrobiyal ekoloji ve evrimsel biyolojide çığır açtı.',
      en: 'Opened new paths in microbial ecology and evolutionary biology.',
    },
  },
  {
    id: 'dmitri-ivanovsky',
    name: 'Dmitri Ivanovsky',
    years: '1864–1920',
    fieldGroup: 'microbiology',
    country: { tr: 'Rusya', en: 'Russia' },
    field: { tr: 'Viroloji · Bitki patolojisi', en: 'Virology · Plant pathology' },
    bio: {
      tr: 'St. Petersburg’da tütün mozaik hastalığını inceledi.',
      en: 'Studied tobacco mosaic disease in St. Petersburg.',
    },
    discoveries: [
      { tr: 'Hastalığın bakterileri tutan süzgeçten geçen bir etkenle bulaştığını göstermesi (1892).', en: 'Showed the disease passes through a bacteria-proof filter (1892).' },
    ],
    contribution: {
      tr: 'Virüslerin varlığına dair ilk deneysel kanıtı sundu.',
      en: 'Provided the first experimental evidence for viruses.',
    },
    legacy: {
      tr: 'Virolojinin başlangıcı.',
      en: 'The beginning of virology.',
    },
  },
  {
    id: 'martinus-beijerinck',
    name: 'Martinus Beijerinck',
    years: '1851–1931',
    fieldGroup: 'microbiology',
    country: { tr: 'Hollanda', en: 'Netherlands' },
    field: { tr: 'Viroloji · Mikrobiyoloji', en: 'Virology · Microbiology' },
    bio: {
      tr: 'Delft’te tütün mozaik virüsüyle çalıştı ve bakteriyel kültür yöntemleri geliştirdi.',
      en: 'Worked on tobacco mosaic virus in Delft and developed bacterial culture methods.',
    },
    discoveries: [
      { tr: '“Contagium vivum fluidum” kavramı (1898): viral etkenlerin canlıdan farklı olduğu fikri.', en: 'The “contagium vivum fluidum” concept (1898): viral agents differ from living cells.' },
      { tr: 'Azot bağlayan bakterilerin keşfi.', en: 'Discovery of nitrogen-fixing bacteria.' },
    ],
    contribution: {
      tr: 'Virüs kavramını ilk kez açık biçimde tanımladı; mikrobiyal beslenme döngülerine katkı verdi.',
      en: 'First defined the concept of a virus clearly and contributed to microbial nutrient cycles.',
    },
    legacy: {
      tr: 'Virüs kavramının kurucusu.',
      en: 'The founder of the virus concept.',
    },
  },
  {
    id: 'katalin-kariko',
    name: 'Katalin Karikó',
    years: '1955–',
    fieldGroup: 'microbiology',
    country: { tr: 'Macaristan / ABD', en: 'Hungary / United States' },
    field: { tr: 'Biyokimya · mRNA aşıları', en: 'Biochemistry · mRNA vaccines' },
    bio: {
      tr: 'Pennsylvania Üniversitesi’nde mRNA’nın bağışıklık sistemiyle etkileşimini inceledi.',
      en: 'Studied how mRNA interacts with the immune system at the University of Pennsylvania.',
    },
    discoveries: [
      { tr: 'Nükleozid modifikasyonuyla mRNA’nın doğuştan gelen bağışıklık tepkisini azaltma (2005, Drew Weissman ile).', en: 'Reducing innate immune response to mRNA by nucleoside modification (2005, with Drew Weissman).' },
    ],
    contribution: {
      tr: 'mRNA aşılarının önünü açtı; 2023’te Nobel Tıp Ödülü aldı.',
      en: 'Enabled mRNA vaccines; won the 2023 Nobel Prize in Medicine.',
    },
    legacy: {
      tr: 'COVID-19 aşılarının temel teknolojisi.',
      en: 'The core technology behind COVID-19 vaccines.',
    },
  },
  {
    id: 'thomas-brock',
    name: 'Thomas Brock',
    years: '1925–2021',
    fieldGroup: 'microbiology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Mikrobiyal ekoloji', en: 'Microbial ecology' },
    bio: {
      tr: 'Yellowstone kaplıcalarında yüksek sıcaklıkta yaşayan bakterileri inceledi.',
      en: 'Studied bacteria living at high temperatures in Yellowstone hot springs.',
    },
    discoveries: [
      { tr: 'Thermus aquaticus bakterisinin keşfi (1969).', en: 'Discovery of the bacterium Thermus aquaticus (1969).' },
    ],
    contribution: {
      tr: 'Bu bakteriden elde edilen Taq DNA polimeraz, PCR’ın pratik hale gelmesini sağladı.',
      en: 'Taq DNA polymerase from this bacterium made PCR practical.',
    },
    legacy: {
      tr: 'Ekstremofiller ve biyoteknoloji arasındaki köprü.',
      en: 'The bridge between extremophiles and biotechnology.',
    },
  },

  // ---------- Hücre Biyolojisi ve Mikroskopi ----------
  {
    id: 'matthias-schleiden',
    name: 'Matthias Schleiden',
    years: '1804–1881',
    fieldGroup: 'cell',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Botanik · Hücre teorisi', en: 'Botany · Cell theory' },
    bio: {
      tr: 'Jena’da botanik profesörü olarak bitkilerin mikroskobik yapısını inceledi.',
      en: 'As a botany professor in Jena, he studied the microscopic structure of plants.',
    },
    discoveries: [
      { tr: 'Bitkilerin hücrelerden oluştuğu ve çekirdeğin hücre için temel olduğu görüşü (1838).', en: 'The view that plants are made of cells and the nucleus is central to the cell (1838).' },
    ],
    contribution: {
      tr: 'Schwann ile hücre teorisinin bitki ayağını kurdu; hücre bölünmesi fikrinin doğuşuna katkı verdi.',
      en: 'Built the botanical side of cell theory with Schwann and helped start the idea of cell division.',
    },
    legacy: {
      tr: 'Hücre biyolojisinin temel ilkesinin kurucularından.',
      en: 'A founder of the basic principle of cell biology.',
    },
  },
  {
    id: 'theodor-schwann',
    name: 'Theodor Schwann',
    years: '1810–1882',
    fieldGroup: 'cell',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Anatomi · Hücre teorisi', en: 'Anatomy · Cell theory' },
    bio: {
      tr: 'Berlin’de fizyoloji çalıştı ve hayvan dokularını mikroskopla inceledi.',
      en: 'Studied physiology in Berlin and examined animal tissues with a microscope.',
    },
    discoveries: [
      { tr: 'Hayvan dokularının da hücrelerden oluştuğunun gösterilmesi (1839).', en: 'Showed that animal tissues are also made of cells (1839).' },
      { tr: 'Pepsin enziminin keşfi.', en: 'Discovery of the enzyme pepsin.' },
    ],
    contribution: {
      tr: 'Hücre teorisini tüm canlılara yaydı; canlıların hücrelerden ve hücre ürünlerinden oluştuğunu savundu.',
      en: 'Extended cell theory to all living things: organisms are made of cells and cell products.',
    },
    legacy: {
      tr: 'Mikroskobik anatomi ve hücre teorisinin mimarı.',
      en: 'An architect of microscopic anatomy and cell theory.',
    },
  },
  {
    id: 'rudolf-virchow',
    name: 'Rudolf Virchow',
    years: '1821–1902',
    fieldGroup: 'cell',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Patoloji · Tıp', en: 'Pathology · Medicine' },
    bio: {
      tr: 'Berlin’de patolojik anatomi ve halk sağlığı üzerine çalıştı.',
      en: 'Worked on pathological anatomy and public health in Berlin.',
    },
    discoveries: [
      { tr: '“Omnis cellula e cellula” — her hücre bir hücreden doğar (1855).', en: '“Omnis cellula e cellula” — every cell comes from a cell (1855).' },
      { tr: 'Hücresel patoloji: hastalıkların hücre düzeyinde açıklanması.', en: 'Cellular pathology: explaining disease at the cell level.' },
    ],
    contribution: {
      tr: 'Hücre bölünmesini ve hastalığın hücresel temelini tanımladı.',
      en: 'Described cell division and the cellular basis of disease.',
    },
    legacy: {
      tr: 'Modern patoloji ve hücre teorisinin tamamlanması.',
      en: 'Modern pathology and the completion of cell theory.',
    },
  },
  {
    id: 'camillo-golgi',
    name: 'Camillo Golgi',
    years: '1843–1926',
    fieldGroup: 'cell',
    country: { tr: 'İtalya', en: 'Italy' },
    field: { tr: 'Sitoloji · Nöroanatomi', en: 'Cytology · Neuroanatomy' },
    bio: {
      tr: 'Pavia Üniversitesi’nde sinir dokusunu boyamak için gümüş yöntemleri geliştirdi.',
      en: 'Developed silver staining methods for nerve tissue at the University of Pavia.',
    },
    discoveries: [
      { tr: 'Golgi cisimciğinin keşfi (1898).', en: 'Discovery of the Golgi apparatus (1898).' },
      { tr: 'Sinir hücrelerinin gümüş boyamayla görüntülenmesi.', en: 'Visualizing nerve cells with silver staining.' },
    ],
    contribution: {
      tr: 'Hücre içi zar sisteminin ilk tanımını yaptı; 1906’da Nobel Ödülü’nü Cajal ile paylaştı.',
      en: 'Gave the first description of the internal membrane system; shared the 1906 Nobel Prize with Cajal.',
    },
    legacy: {
      tr: 'Hücre organellerinin keşiflerinin öncüsü.',
      en: 'A pioneer in discovering cell organelles.',
    },
  },
  {
    id: 'george-palade',
    name: 'George Palade',
    years: '1912–2008',
    fieldGroup: 'cell',
    country: { tr: 'Romanya / ABD', en: 'Romania / United States' },
    field: { tr: 'Hücre biyolojisi · Elektron mikroskobu', en: 'Cell biology · Electron microscopy' },
    bio: {
      tr: 'Rockefeller Üniversitesi’nde hücre kesitleme ile elektron mikroskobunu birleştirdi.',
      en: 'Combined cell fractionation with electron microscopy at Rockefeller University.',
    },
    discoveries: [
      { tr: 'Ribozomların tanımlanması.', en: 'Identification of ribosomes.' },
      { tr: 'Salgı proteinlerinin hücre içindeki yolunun izlenmesi.', en: 'Tracing the path of secretory proteins inside the cell.' },
    ],
    contribution: {
      tr: 'Hücre biyolojisini moleküler düzeye taşıdı; 1974’te Nobel Ödülü aldı.',
      en: 'Brought cell biology to the molecular level; won the Nobel Prize in 1974.',
    },
    legacy: {
      tr: 'Organel işlevlerinin haritalanması.',
      en: 'Mapping the functions of organelles.',
    },
  },

  // ---------- Anatomi, Fizyoloji ve Tıp ----------
  {
    id: 'william-harvey',
    name: 'William Harvey',
    years: '1578–1657',
    fieldGroup: 'physiology',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Anatomi · Fizyoloji', en: 'Anatomy · Physiology' },
    bio: {
      tr: 'Padova’da eğitim gördü; İngiltere’de kraliyet hekimi olarak çalıştı.',
      en: 'Trained in Padua and served as royal physician in England.',
    },
    discoveries: [
      { tr: 'Kan dolaşımının kapalı devre olduğu ve kalbin pompa işlevi (1628, “De Motu Cordis”).', en: 'Blood circulation as a closed loop and the heart as a pump (1628, “De Motu Cordis”).' },
    ],
    contribution: {
      tr: 'Deneysel fizyolojiyi başlattı ve Galen’in bin yıllık görüşlerini çürüttü.',
      en: 'Started experimental physiology and overturned a thousand years of Galenic views.',
    },
    legacy: {
      tr: 'Modern fizyoloji ve kardiyolojinin kurucusu.',
      en: 'The founder of modern physiology and cardiology.',
    },
  },
  {
    id: 'andreas-vesalius',
    name: 'Andreas Vesalius',
    years: '1514–1564',
    fieldGroup: 'physiology',
    country: { tr: 'Flandre', en: 'Flanders' },
    field: { tr: 'Anatomi', en: 'Anatomy' },
    bio: {
      tr: 'Padova’da anatomi profesörü olarak insan kadavralarını doğrudan inceledi.',
      en: 'As a professor of anatomy in Padua, he examined human cadavers directly.',
    },
    discoveries: [
      { tr: '“De humani corporis fabrica” (1543) ile modern insan anatomisinin ilk eksiksiz atlası.', en: '“De humani corporis fabrica” (1543), the first complete atlas of modern human anatomy.' },
    ],
    contribution: {
      tr: 'Galen’in hayvan anatomisine dayanan hatalarını düzelterek gözleme dayalı anatomi geleneğini kurdu.',
      en: 'Corrected errors from Galen’s animal anatomy and established observation-based anatomy.',
    },
    legacy: {
      tr: 'Tıp eğitiminde doğrudan gözlemin öncüsü.',
      en: 'A pioneer of direct observation in medical education.',
    },
  },
  {
    id: 'ignaz-semmelweis',
    name: 'Ignaz Semmelweis',
    years: '1818–1865',
    fieldGroup: 'physiology',
    country: { tr: 'Macaristan / Avusturya', en: 'Hungary / Austria' },
    field: { tr: 'Obstetrik · Hijyen', en: 'Obstetrics · Hygiene' },
    bio: {
      tr: 'Viyana doğum kliniğinde hekim olarak lohusa ateşi oranlarını izledi.',
      en: 'Tracked childbed fever rates as a physician in a Vienna maternity clinic.',
    },
    discoveries: [
      { tr: 'El yıkama ile lohusa ateşinin önlenmesi (1847).', en: 'Preventing childbed fever by handwashing (1847).' },
    ],
    contribution: {
      tr: 'Hastane enfeksiyonlarının bulaş yoluyla yayıldığını gösteren ilk kanıtı verdi.',
      en: 'Provided the first evidence that hospital infections spread by contact.',
    },
    legacy: {
      tr: 'Modern hastane hijyeni ve asepsi ilkelerinin öncüsü.',
      en: 'A pioneer of modern hospital hygiene and asepsis.',
    },
  },
  {
    id: 'claude-bernard',
    name: 'Claude Bernard',
    years: '1813–1878',
    fieldGroup: 'physiology',
    country: { tr: 'Fransa', en: 'France' },
    field: { tr: 'Deneysel fizyoloji', en: 'Experimental physiology' },
    bio: {
      tr: 'Sorbonne ve Collège de France’ta fizyoloji profesörü olarak çalıştı.',
      en: 'Worked as a professor of physiology at the Sorbonne and the Collège de France.',
    },
    discoveries: [
      { tr: 'İç ortamın sabitliği kavramı (milieu intérieur).', en: 'The constancy of the internal environment (milieu intérieur).' },
      { tr: 'Pankreasın sindirim işlevi ve karaciğerin glukoz depolaması.', en: 'Digestive role of the pancreas and glucose storage in the liver.' },
    ],
    contribution: {
      tr: 'Homeostaz kavramının öncüsü oldu; deneysel tıbbın kurucularından sayılır.',
      en: 'Anticipated the concept of homeostasis and is counted among the founders of experimental medicine.',
    },
    legacy: {
      tr: 'Modern fizyolojinin metodolojik temeli.',
      en: 'The methodological base of modern physiology.',
    },
  },
  {
    id: 'karl-landsteiner',
    name: 'Karl Landsteiner',
    years: '1868–1943',
    fieldGroup: 'physiology',
    country: { tr: 'Avusturya / ABD', en: 'Austria / United States' },
    field: { tr: 'İmmünoloji · Hematoloji', en: 'Immunology · Hematology' },
    bio: {
      tr: 'Viyana’da patoloji çalıştı, sonra Rockefeller Enstitüsü’ne geçti.',
      en: 'Studied pathology in Vienna and later moved to the Rockefeller Institute.',
    },
    discoveries: [
      { tr: 'ABO kan gruplarının keşfi (1901).', en: 'Discovery of the ABO blood groups (1901).' },
      { tr: 'Rh faktörünün tanımlanması (Wiener ile).', en: 'Identification of the Rh factor (with Wiener).' },
    ],
    contribution: {
      tr: 'Güvenli kan naklini mümkün kıldı; 1930’da Nobel Ödülü aldı.',
      en: 'Made safe blood transfusion possible; won the Nobel Prize in 1930.',
    },
    legacy: {
      tr: 'Transfüzyon tıbbı ve immünogenetiğin kurucusu.',
      en: 'The founder of transfusion medicine and immunogenetics.',
    },
  },
  {
    id: 'frederick-banting',
    name: 'Frederick Banting',
    years: '1891–1941',
    fieldGroup: 'physiology',
    country: { tr: 'Kanada', en: 'Canada' },
    field: { tr: 'Endokrinoloji · Fizyoloji', en: 'Endocrinology · Physiology' },
    bio: {
      tr: 'Toronto Üniversitesi’nde cerrahi dersleri verdi; pankreas üzerine araştırma yaptı.',
      en: 'Lectured in surgery at the University of Toronto and researched the pancreas.',
    },
    discoveries: [
      { tr: 'İnsülinin çıkarılıp köpeklerde şekeri düşürdüğünün gösterilmesi (1921, Charles Best ile).', en: 'Isolation of insulin and its glucose-lowering effect in dogs (1921, with Charles Best).' },
    ],
    contribution: {
      tr: '1922’de ilk insülin tedavisinin uygulanmasına öncülük etti; 1923’te Nobel Ödülü’nü Macleod ile paylaştı.',
      en: 'Led the first insulin treatment in 1922; shared the 1923 Nobel Prize with Macleod.',
    },
    legacy: {
      tr: 'Diyabetin ölümcül bir hastalık olmaktan çıkmasını sağladı.',
      en: 'Turned diabetes from a fatal disease into a treatable one.',
    },
  },
  {
    id: 'jonas-salk',
    name: 'Jonas Salk',
    years: '1914–1995',
    fieldGroup: 'physiology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Viroloji · Aşı', en: 'Virology · Vaccines' },
    bio: {
      tr: 'Pittsburgh Üniversitesi’nde çocuk felci virüsü üzerine araştırma yaptı.',
      en: 'Researched poliovirus at the University of Pittsburgh.',
    },
    discoveries: [
      { tr: 'İnaktif çocuk felci aşısı (1955).', en: 'Inactivated polio vaccine (1955).' },
    ],
    contribution: {
      tr: 'Aşıyı geliştirip ücretsiz dağıtımını savundu; çocuk felci vakalarını büyük ölçüde azalttı.',
      en: 'Developed the vaccine and argued for free distribution; greatly reduced polio cases.',
    },
    legacy: {
      tr: 'Halk sağlığı odaklı aşı araştırmalarının simgesi.',
      en: 'A symbol of public-health-driven vaccine research.',
    },
  },
  {
    id: 'tu-youyou',
    name: 'Tu Youyou',
    years: '1930–',
    fieldGroup: 'physiology',
    country: { tr: 'Çin', en: 'China' },
    field: { tr: 'Farmakoloji · Doğal ürünler', en: 'Pharmacology · Natural products' },
    bio: {
      tr: 'Pekin’de geleneksel Çin tıbbı bilgilerini modern kimya yöntemleriyle taradı.',
      en: 'Screened traditional Chinese medicine knowledge with modern chemistry methods in Beijing.',
    },
    discoveries: [
      { tr: 'Tatlı pelin bitkisinden artemisinin sıtma ilacının geliştirilmesi (1970’ler).', en: 'Development of the antimalarial artemisinin from sweet wormwood (1970s).' },
    ],
    contribution: {
      tr: 'Sıtma ölümlerini azaltan tedaviyi kazandırdı; 2015’te Nobel Tıp Ödülü aldı.',
      en: 'Brought a treatment that cut malaria deaths; won the 2015 Nobel Prize in Medicine.',
    },
    legacy: {
      tr: 'Doğal ürünlerden ilaç keşfinin gücünü gösterdi.',
      en: 'Showed the power of drug discovery from natural products.',
    },
  },

  // ---------- Biyokimya ve Biyofizik ----------
  {
    id: 'friedrich-wohler',
    name: 'Friedrich Wöhler',
    years: '1800–1882',
    fieldGroup: 'biochemistry',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Kimya · Organik kimya', en: 'Chemistry · Organic chemistry' },
    bio: {
      tr: 'Berlin ve Göttingen’de kimya profesörü olarak çalıştı.',
      en: 'Worked as a professor of chemistry in Berlin and Göttingen.',
    },
    discoveries: [
      { tr: 'Amonyum siyanattan üre sentezi (1828).', en: 'Synthesis of urea from ammonium cyanate (1828).' },
    ],
    contribution: {
      tr: 'Organik bileşiklerin canlı bir “yaşam kuvveti” olmadan da sentezlenebileceğini gösterdi.',
      en: 'Showed organic compounds can be synthesized without a vital force.',
    },
    legacy: {
      tr: 'Biyokimyanın doğuşuna öncülük etti.',
      en: 'Helped give birth to biochemistry.',
    },
  },
  {
    id: 'hans-krebs',
    name: 'Hans Krebs',
    years: '1900–1981',
    fieldGroup: 'biochemistry',
    country: { tr: 'Almanya / İngiltere', en: 'Germany / England' },
    field: { tr: 'Biyokimya · Metabolizma', en: 'Biochemistry · Metabolism' },
    bio: {
      tr: 'Freiburg ve Sheffield’da çalıştı; Oxford’da biyokimya profesörü oldu.',
      en: 'Worked in Freiburg and Sheffield and became professor of biochemistry at Oxford.',
    },
    discoveries: [
      { tr: 'Üre döngüsü (1932).', en: 'The urea cycle (1932).' },
      { tr: 'Sitrik asit (Krebs) döngüsü (1937).', en: 'The citric acid (Krebs) cycle (1937).' },
    ],
    contribution: {
      tr: 'Hücresel solunumun merkezi yolunu çözdü; 1953’te Nobel Ödülü aldı.',
      en: 'Solved the central pathway of cellular respiration; won the Nobel Prize in 1953.',
    },
    legacy: {
      tr: 'Metabolizmanın temel haritasını bıraktı.',
      en: 'Left the basic map of metabolism.',
    },
  },
  {
    id: 'peter-mitchell',
    name: 'Peter Mitchell',
    years: '1920–1992',
    fieldGroup: 'biochemistry',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Biyokimya · Biyoenerjetik', en: 'Biochemistry · Bioenergetics' },
    bio: {
      tr: 'Glynn Araştırma Enstitüsü’nü kurdu; mitokondri zarındaki enerji dönüşümünü inceledi.',
      en: 'Founded the Glynn Research Institute and studied energy conversion in mitochondrial membranes.',
    },
    discoveries: [
      { tr: 'Kemiozmotik hipotez (1961): ATP sentezini proton gradyanıyla açıklama.', en: 'Chemiosmotic hypothesis (1961): ATP synthesis driven by a proton gradient.' },
    ],
    contribution: {
      tr: 'Oksidatif fosforilasyonun mekanizmasını açıkladı; 1978’de Nobel Ödülü aldı.',
      en: 'Explained oxidative phosphorylation; won the Nobel Prize in 1978.',
    },
    legacy: {
      tr: 'Hücresel enerji dönüşümünün temel ilkesi.',
      en: 'A basic principle of cellular energy conversion.',
    },
  },
  {
    id: 'melvin-calvin',
    name: 'Melvin Calvin',
    years: '1911–1997',
    fieldGroup: 'biochemistry',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Biyokimya · Fotosentez', en: 'Biochemistry · Photosynthesis' },
    bio: {
      tr: 'Berkeley’de karbon izotoplarıyla fotosentezin kimyasını izledi.',
      en: 'Traced the chemistry of photosynthesis with carbon isotopes at Berkeley.',
    },
    discoveries: [
      { tr: 'Fotosentezin karanlık reaksiyonları (Calvin döngüsü, 1950’ler).', en: 'The dark reactions of photosynthesis (Calvin cycle, 1950s).' },
    ],
    contribution: {
      tr: 'Karbonun bitkilerde şekere dönüşüm yolunu çözdü; 1961’de Nobel Ödülü aldı.',
      en: 'Mapped how plants turn carbon into sugar; won the Nobel Prize in 1961.',
    },
    legacy: {
      tr: 'Fotosentez ve bitki biyokimyasının temeli.',
      en: 'The foundation of photosynthesis and plant biochemistry.',
    },
  },
  {
    id: 'linus-pauling',
    name: 'Linus Pauling',
    years: '1901–1994',
    fieldGroup: 'biochemistry',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Kimya · Yapı biyolojisi', en: 'Chemistry · Structural biology' },
    bio: {
      tr: 'Caltech’te kimyasal bağ ve moleküler yapı üzerine çalıştı.',
      en: 'Worked on chemical bonding and molecular structure at Caltech.',
    },
    discoveries: [
      { tr: 'Kimyasal bağın doğası (1939).', en: 'The nature of the chemical bond (1939).' },
      { tr: 'Proteinlerde alfa-heliks yapısı.', en: 'The alpha-helix structure in proteins.' },
      { tr: 'Orak hücreli aneminin hemoglobin kaynaklı moleküler bir hastalık olduğunun gösterilmesi.', en: 'Showing sickle cell anemia is a molecular disease of hemoglobin.' },
    ],
    contribution: {
      tr: 'Moleküler tıbbın öncülerinden; 1954’te Nobel Kimya, 1962’de Nobel Barış Ödülü aldı.',
      en: 'A pioneer of molecular medicine; won the 1954 Nobel Prize in Chemistry and the 1962 Nobel Peace Prize.',
    },
    legacy: {
      tr: 'Yapısal biyoloji ve moleküler hastalık kavramı.',
      en: 'Structural biology and the concept of molecular disease.',
    },
  },
  {
    id: 'dorothy-hodgkin',
    name: 'Dorothy Hodgkin',
    years: '1910–1994',
    fieldGroup: 'biochemistry',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Kristalografi · Yapı biyolojisi', en: 'Crystallography · Structural biology' },
    bio: {
      tr: 'Oxford’da X-ışını kristalografisi grubunu yönetti.',
      en: 'Led the X-ray crystallography group at Oxford.',
    },
    discoveries: [
      { tr: 'Penisilinin, B12 vitamininin ve insülinin üç boyutlu yapılarının çözülmesi.', en: 'Solution of the three-dimensional structures of penicillin, vitamin B12, and insulin.' },
    ],
    contribution: {
      tr: 'X-ışını kırınımıyla büyük moleküllerin yapısını çözdü; 1964’te Nobel Kimya Ödülü aldı.',
      en: 'Solved large molecule structures by X-ray diffraction; won the 1964 Nobel Prize in Chemistry.',
    },
    legacy: {
      tr: 'Yapı biyolojisinin ve kadın kristalografların öncüsü.',
      en: 'A pioneer of structural biology and of women in crystallography.',
    },
  },

  // ---------- Botanik, Mikoloji ve Taksonomi ----------
  {
    id: 'theophrastus',
    name: 'Theophrastus',
    years: 'MÖ y. 371–287',
    fieldGroup: 'botany',
    country: { tr: 'Antik Yunan', en: 'Ancient Greece' },
    field: { tr: 'Botanik · Doğa felsefesi', en: 'Botany · Natural philosophy' },
    bio: {
      tr: 'Aristoteles’in öğrencisi oldu; Atina’da Lykeion okulunu yönetti.',
      en: 'A student of Aristotle who led the Lyceum school in Athens.',
    },
    discoveries: [
      { tr: '“Historia Plantarum” ve “De Causis Plantarum” ile bitkilerin sınıflandırılması ve fizyolojisi.', en: '“Historia Plantarum” and “De Causis Plantarum”: plant classification and physiology.' },
    ],
    contribution: {
      tr: 'Bitki bilimini bağımsız bir alan olarak ilk kez ele aldı.',
      en: 'Treated plant science as an independent field for the first time.',
    },
    legacy: {
      tr: '“Botaniğin babası” olarak anılır.',
      en: 'Known as “the father of botany”.',
    },
  },
  {
    id: 'robert-brown',
    name: 'Robert Brown',
    years: '1773–1858',
    fieldGroup: 'botany',
    country: { tr: 'İskoçya', en: 'Scotland' },
    field: { tr: 'Botanik · Mikroskopi', en: 'Botany · Microscopy' },
    bio: {
      tr: 'Avustralya’yı keşif gezisinde dolaştı; British Museum’da botanik küratörü olarak çalıştı.',
      en: 'Travelled Australia on an exploration voyage and served as botany keeper at the British Museum.',
    },
    discoveries: [
      { tr: 'Hücre çekirdeğinin keşfi (1831).', en: 'Discovery of the cell nucleus (1831).' },
      { tr: 'Brown hareketinin tanımlanması.', en: 'Description of Brownian motion.' },
    ],
    contribution: {
      tr: 'Hücre çekirdeğini tanımlayan ilk kişi oldu; bitki sistematiğine geniş katkı verdi.',
      en: 'First described the cell nucleus and contributed widely to plant systematics.',
    },
    legacy: {
      tr: 'Hücre biyolojisi ve botanikte temel gözlemlerin sahibi.',
      en: 'Author of fundamental observations in cell biology and botany.',
    },
  },
  {
    id: 'hugo-de-vries',
    name: 'Hugo de Vries',
    years: '1848–1935',
    fieldGroup: 'botany',
    country: { tr: 'Hollanda', en: 'Netherlands' },
    field: { tr: 'Botanik · Genetik', en: 'Botany · Genetics' },
    bio: {
      tr: 'Amsterdam’da botanik profesörü olarak akşamsefası bitkisi üzerinde çalıştı.',
      en: 'Worked on the evening primrose as a professor of botany in Amsterdam.',
    },
    discoveries: [
      { tr: 'Mendel yasalarının yeniden keşfi (1900).', en: 'Rediscovery of Mendel’s laws (1900).' },
      { tr: 'Mutasyon kuramı.', en: 'Mutation theory.' },
    ],
    contribution: {
      tr: 'Kalıtımın parçacıklı yapısını savundu ve gen kavramının gelişimine katkı verdi.',
      en: 'Argued for discrete inheritance and helped develop the concept of the gene.',
    },
    legacy: {
      tr: 'Modern genetiğin yeniden doğuşunu başlattı.',
      en: 'Helped start the rebirth of modern genetics.',
    },
  },

  // ---------- Ekoloji ve Çevre Bilimi ----------
  {
    id: 'alexander-von-humboldt',
    name: 'Alexander von Humboldt',
    years: '1769–1859',
    fieldGroup: 'ecology',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Doğa tarihi · Biyocoğrafya', en: 'Natural history · Biogeography' },
    bio: {
      tr: 'Güney Amerika ve Sibirya gezilerinde iklim, yükseklik ve bitki örtüsü verileri topladı.',
      en: 'Collected climate, altitude, and vegetation data on journeys through South America and Siberia.',
    },
    discoveries: [
      { tr: 'Bitki örtüsünün iklim kuşaklarına göre dağılımı.', en: 'Distribution of vegetation by climate zones.' },
      { tr: 'Doğanın birbirine bağlı bir bütün olduğu görüşü.', en: 'The view of nature as one interconnected whole.' },
    ],
    contribution: {
      tr: 'Biyocoğrafya ve ekosistem kavramının öncüsü oldu; bilimsel seyahat geleneğini kurdu.',
      en: 'Pioneered biogeography and the ecosystem idea and established the scientific expedition tradition.',
    },
    legacy: {
      tr: 'Modern çevre bilimlerinin ilham kaynağı.',
      en: 'An inspiration for modern environmental science.',
    },
  },
  {
    id: 'ernst-haeckel',
    name: 'Ernst Haeckel',
    years: '1834–1919',
    fieldGroup: 'ecology',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Zooloji · Ekoloji', en: 'Zoology · Ecology' },
    bio: {
      tr: 'Jena’da karşılaştırmalı anatomi ve evrim üzerine çalıştı.',
      en: 'Worked on comparative anatomy and evolution in Jena.',
    },
    discoveries: [
      { tr: '“Ekoloji” terimini türetmesi (1866).', en: 'Coined the term “ecology” (1866).' },
      { tr: 'Soyağacı (filogeni) ağaçları ve biyogenetik yasa.', en: 'Phylogenetic trees and the biogenetic law.' },
    ],
    contribution: {
      tr: 'Organizma–çevre ilişkilerini bağımsız bir bilim dalı olarak adlandırdı.',
      en: 'Named organism–environment relations as an independent science.',
    },
    legacy: {
      tr: 'Ekoloji disiplininin adlandırıcısı.',
      en: 'The one who gave ecology its name.',
    },
  },
  {
    id: 'charles-elton',
    name: 'Charles Elton',
    years: '1900–1991',
    fieldGroup: 'ecology',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Hayvan ekolojisi', en: 'Animal ecology' },
    bio: {
      tr: 'Oxford’da hayvan popülasyonları ve sayı dalgalanmaları üzerine çalıştı.',
      en: 'Studied animal populations and population cycles at Oxford.',
    },
    discoveries: [
      { tr: 'Besin zinciri ve besin ağı kavramları (1927).', en: 'Food chain and food web concepts (1927).' },
      { tr: 'Ekolojik niş kavramının geliştirilmesi.', en: 'Development of the ecological niche concept.' },
    ],
    contribution: {
      tr: 'Popülasyon ekolojisinin kurucularından; istilacı türler ve koruma konusunda erken uyarıda bulundu.',
      en: 'A founder of population ecology who warned early about invasive species and conservation.',
    },
    legacy: {
      tr: 'Modern ekoloji ve koruma biyolojisinin temel taşı.',
      en: 'A cornerstone of modern ecology and conservation biology.',
    },
  },
  {
    id: 'eugene-odum',
    name: 'Eugene Odum',
    years: '1915–2002',
    fieldGroup: 'ecology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Ekosistem ekolojisi', en: 'Ecosystem ecology' },
    bio: {
      tr: 'Georgia Üniversitesi’nde ekoloji profesörü olarak çalıştı.',
      en: 'Worked as a professor of ecology at the University of Georgia.',
    },
    discoveries: [
      { tr: 'Ekosistem ekolojisi yaklaşımı.', en: 'The ecosystem ecology approach.' },
      { tr: '“Fundamentals of Ecology” ders kitabı (1953).', en: 'The “Fundamentals of Ecology” textbook (1953).' },
    ],
    contribution: {
      tr: 'Ekosistemlerin enerji akışı ve madde döngüsüyle incelenmesini sistemleştirdi.',
      en: 'Systematized the study of ecosystems through energy flow and nutrient cycles.',
    },
    legacy: {
      tr: 'Çevre bilimi eğitiminin standardını belirledi.',
      en: 'Set the standard for environmental science education.',
    },
  },
  {
    id: 'eo-wilson',
    name: 'E. O. Wilson',
    years: '1929–2021',
    fieldGroup: 'ecology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Entomoloji · Biyoçeşitlilik', en: 'Entomology · Biodiversity' },
    bio: {
      tr: 'Harvard’da karıncalar üzerine çalıştı; karınca sistematiğinde uzmanlaştı.',
      en: 'Studied ants at Harvard and specialized in ant systematics.',
    },
    discoveries: [
      { tr: 'Ada biyocoğrafyası kuramı (1967, MacArthur ile).', en: 'Island biogeography theory (1967, with MacArthur).' },
      { tr: 'Biyoçeşitlilik ve sosyobiyoloji kavramlarının geliştirilmesi.', en: 'Development of the biodiversity and sociobiology concepts.' },
    ],
    contribution: {
      tr: 'Türlerin yok oluş hızına dikkat çekti; “biyoçeşitlilik” teriminin yaygınlaşmasına öncülük etti.',
      en: 'Raised alarm about extinction rates and popularized the term “biodiversity”.',
    },
    legacy: {
      tr: 'Koruma biyolojisinin en etkili sesi.',
      en: 'One of the most influential voices in conservation biology.',
    },
  },
  {
    id: 'jane-goodall',
    name: 'Jane Goodall',
    years: '1934–',
    fieldGroup: 'ecology',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Primatoloji · Davranış ekolojisi', en: 'Primatology · Behavioral ecology' },
    bio: {
      tr: 'Tanzanya’daki Gombe Milli Parkı’nda şempanzeleri onlarca yıl izledi.',
      en: 'Observed chimpanzees for decades in Gombe National Park, Tanzania.',
    },
    discoveries: [
      { tr: 'Şempanzelerin alet kullanımı ve avlanması.', en: 'Tool use and hunting in chimpanzees.' },
      { tr: 'Karmaşık sosyal hiyerarşi ve işbirliği davranışları.', en: 'Complex social hierarchies and cooperative behavior.' },
    ],
    contribution: {
      tr: 'İnsan dışı primatların davranış ve duygularına dair anlayışı dönüştürdü.',
      en: 'Transformed understanding of the behavior and emotions of non-human primates.',
    },
    legacy: {
      tr: 'Alan primatolojisi ve doğa koruma savunuculuğunun simgesi.',
      en: 'A symbol of field primatology and conservation advocacy.',
    },
  },
  {
    id: 'wangari-maathai',
    name: 'Wangari Maathai',
    years: '1940–2011',
    fieldGroup: 'ecology',
    country: { tr: 'Kenya', en: 'Kenya' },
    field: { tr: 'Çevre koruma · Sürdürülebilirlik', en: 'Environmental protection · Sustainability' },
    bio: {
      tr: 'Nairobi’de çevre ve toplum kalkınması alanında çalıştı.',
      en: 'Worked on environment and community development in Nairobi.',
    },
    discoveries: [
      { tr: 'Yeşil Kuşak Hareketi ile ağaçlandırma ve kadın istihdamı.', en: 'Tree planting and women’s employment through the Green Belt Movement.' },
    ],
    contribution: {
      tr: '2004’te Nobel Barış Ödülü’nü aldı; çevre korumayı demokrasi ve kalkınmayla birleştirdi.',
      en: 'Won the 2004 Nobel Peace Prize and linked environmental protection with democracy and development.',
    },
    legacy: {
      tr: 'Afrika’da taban çevre hareketinin öncüsü.',
      en: 'A pioneer of grassroots environmental movements in Africa.',
    },
  },

  // ---------- Nörobilim ve Davranış ----------
  {
    id: 'santiago-ramon-y-cajal',
    name: 'Santiago Ramón y Cajal',
    years: '1852–1934',
    fieldGroup: 'neuroscience',
    country: { tr: 'İspanya', en: 'Spain' },
    field: { tr: 'Nöroanatomi', en: 'Neuroanatomy' },
    bio: {
      tr: 'Madrid’de anatomi profesörü olarak Golgi boyamasını geliştirip sinir dokusunu inceledi.',
      en: 'As a professor of anatomy in Madrid, he improved Golgi staining and examined nerve tissue.',
    },
    discoveries: [
      { tr: 'Nöron doktrini: sinir hücrelerinin ayrı birimler olduğu.', en: 'Neuron doctrine: nerve cells are separate units.' },
      { tr: 'Sinir sinyallerinin devrelerde tek yönlü aktığı fikri.', en: 'The idea that nerve signals flow one way through circuits.' },
    ],
    contribution: {
      tr: 'Sinir sisteminin hücresel yapısını tanımladı; 1906’da Nobel Ödülü’nü Golgi ile paylaştı.',
      en: 'Described the cellular structure of the nervous system; shared the 1906 Nobel Prize with Golgi.',
    },
    legacy: {
      tr: 'Modern nörobilimin temel ilkesinin kurucusu.',
      en: 'Established a basic principle of modern neuroscience.',
    },
  },
  {
    id: 'luigi-galvani',
    name: 'Luigi Galvani',
    years: '1737–1798',
    fieldGroup: 'neuroscience',
    country: { tr: 'İtalya', en: 'Italy' },
    field: { tr: 'Biyoelektrik · Fizyoloji', en: 'Bioelectricity · Physiology' },
    bio: {
      tr: 'Bologna Üniversitesi’nde anatomi profesörü olarak elektrik ve kas hareketini inceledi.',
      en: 'As a professor of anatomy in Bologna, he studied electricity and muscle movement.',
    },
    discoveries: [
      { tr: 'Kurbağa bacağı deneyleriyle “hayvansal elektrik” (biyoelektrik) kavramı.', en: 'The concept of “animal electricity” (bioelectricity) from frog leg experiments.' },
    ],
    contribution: {
      tr: 'Sinir ve kasların elektriksel uyarılabilirliğini gösterdi.',
      en: 'Showed that nerves and muscles are electrically excitable.',
    },
    legacy: {
      tr: 'Elektrofizyolojinin öncüsü.',
      en: 'A pioneer of electrophysiology.',
    },
  },
  {
    id: 'ivan-pavlov',
    name: 'Ivan Pavlov',
    years: '1849–1936',
    fieldGroup: 'neuroscience',
    country: { tr: 'Rusya', en: 'Russia' },
    field: { tr: 'Fizyoloji · Davranış', en: 'Physiology · Behavior' },
    bio: {
      tr: 'St. Petersburg’da sindirim fizyolojisi ve koşullanma üzerine çalıştı.',
      en: 'Worked on digestive physiology and conditioning in St. Petersburg.',
    },
    discoveries: [
      { tr: 'Koşullu (şartlı) refleks.', en: 'The conditioned reflex.' },
      { tr: 'Sindirim bezlerinin sinirsel denetimi.', en: 'Nervous control of digestive glands.' },
    ],
    contribution: {
      tr: 'Öğrenme ve davranışın deneysel olarak incelenmesini başlattı; 1904’te Nobel Ödülü aldı.',
      en: 'Started the experimental study of learning and behavior; won the Nobel Prize in 1904.',
    },
    legacy: {
      tr: 'Davranışçılık ve öğrenme psikolojisinin temel referansı.',
      en: 'A key reference for behaviorism and learning psychology.',
    },
  },
  {
    id: 'rita-levi-montalcini',
    name: 'Rita Levi-Montalcini',
    years: '1909–2012',
    fieldGroup: 'neuroscience',
    country: { tr: 'İtalya / ABD', en: 'Italy / United States' },
    field: { tr: 'Nörobiyoloji', en: 'Neurobiology' },
    bio: {
      tr: 'Washington Üniversitesi’nde Viktor Hamburger ile sinir büyüme faktörleri üzerine çalıştı.',
      en: 'Studied nerve growth factors with Viktor Hamburger at Washington University.',
    },
    discoveries: [
      { tr: 'Sinir büyüme faktörünün (NGF) keşfi (1950’ler, Stanley Cohen ile).', en: 'Discovery of nerve growth factor (NGF) in the 1950s with Stanley Cohen.' },
    ],
    contribution: {
      tr: 'Hücre büyüme ve farklılaşmasının kimyasal sinyallerle yönetildiğini gösterdi; 1986’da Nobel Ödülü aldı.',
      en: 'Showed cell growth and differentiation are controlled by chemical signals; won the Nobel Prize in 1986.',
    },
    legacy: {
      tr: 'Nörotrofik faktörler ve gelişim biyolojisinin öncüsü.',
      en: 'A pioneer of neurotrophic factors and developmental biology.',
    },
  },
];
