import type { ScientistEntry } from './scientists';

/** More famous biologists (microbiology, immunology, medicine, evolution) added to the Scientists center. */
export const MORE_SCIENTISTS_FAMOUS_B: ScientistEntry[] = [
  {
    id: 'ernst-chain',
    name: 'Ernst Chain',
    years: '1906–1979',
    fieldGroup: 'microbiology',
    country: { tr: 'Almanya · İngiltere', en: 'Germany · England' },
    field: { tr: 'Biyokimya · Antibiyotikler', en: 'Biochemistry · Antibiotics' },
    bio: {
      tr: 'Berlin’de doğdu; Nazilerden kaçarak İngiltere’ye gitti ve Oxford’da Howard Florey ile çalıştı.',
      en: 'Born in Berlin; fled the Nazis to England and worked at Oxford with Howard Florey.',
    },
    discoveries: [
      { tr: 'Penisilinin saflaştırılması ve etkin dozunun belirlenmesi.', en: 'Purifying penicillin and determining its effective dose.' },
      { tr: 'Penisilini parçalayan enzim (penisilinaz) üzerine çalışmalar.', en: 'Work on penicillin-destroying enzymes (penicillinase).' },
    ],
    contribution: {
      tr: '1945 Nobel Fizyoloji veya Tıp Ödülü’nü Fleming ve Florey ile paylaştı; penisilini klinik bir ilaca dönüştürdü.',
      en: 'Shared the 1945 Nobel Prize in Physiology or Medicine with Fleming and Florey and made penicillin a clinical drug.',
    },
    legacy: {
      tr: 'Antibiyotik direnci araştırmaları onun enzim çalışmalarıyla başladı.',
      en: 'Antibiotic resistance research began with his enzyme work.',
    },
  },
  {
    id: 'sergei-winogradsky',
    name: 'Sergei Winogradsky',
    years: '1856–1953',
    fieldGroup: 'microbiology',
    country: { tr: 'Rusya · Fransa', en: 'Russia · France' },
    field: { tr: 'Mikrobiyoloji · Toprak bakterileri', en: 'Microbiology · Soil bacteria' },
    bio: {
      tr: 'Kiev’de doğdu; St. Petersburg ve Paris’te çalıştı, toprak mikrobiyolojisini inceledi.',
      en: 'Born in Kiev; worked in St. Petersburg and Paris and studied soil microbiology.',
    },
    discoveries: [
      { tr: 'Bakterilerin kükürt, demir ve azot döngülerindeki rolü.', en: 'Bacteria’s role in sulfur, iron, and nitrogen cycles.' },
      { tr: 'Nitrifikasyon bakterilerinin ve kemosentezin keşfi.', en: 'Discovery of nitrifying bacteria and chemosynthesis.' },
      { tr: '“Winogradsky sütunu” adlı mini ekosistem yöntemi.', en: 'The “Winogradsky column” mini-ecosystem method.' },
    ],
    contribution: {
      tr: 'Mikroorganizmaların doğadaki element döngülerini yönettiğini gösterdi; mikrobiyal ekolojiyi başlattı.',
      en: 'Showed microorganisms drive natural element cycles and founded microbial ecology.',
    },
    legacy: {
      tr: 'Azot döngüsü ve çevre mikrobiyolojisi onun çalışmalarına dayanır.',
      en: 'The nitrogen cycle and environmental microbiology rest on his work.',
    },
  },
  {
    id: 'francoise-barre-sinoussi',
    name: 'Françoise Barré-Sinoussi',
    years: '1947–',
    fieldGroup: 'microbiology',
    country: { tr: 'Fransa', en: 'France' },
    field: { tr: 'Viroloji · Retrovirüsler', en: 'Virology · Retroviruses' },
    bio: {
      tr: 'Paris’te doğdu; Pasteur Enstitüsü’nde retrovirüs ve HIV araştırmaları yaptı.',
      en: 'Born in Paris; researched retroviruses and HIV at the Pasteur Institute.',
    },
    discoveries: [
      { tr: 'HIV-1 virüsünün izole edilmesi (1983).', en: 'Isolation of HIV-1 (1983).' },
      { tr: 'AIDS’in viral etkeninin belirlenmesi.', en: 'Identifying the viral cause of AIDS.' },
    ],
    contribution: {
      tr: '2008 Nobel Fizyoloji veya Tıp Ödülü’nü Montagnier ve zur Hausen ile paylaştı; HIV’in keşfi kan testi ve tedavilerin önünü açtı.',
      en: 'Shared the 2008 Nobel Prize in Physiology or Medicine with Montagnier and zur Hausen; HIV discovery enabled blood tests and treatments.',
    },
    legacy: {
      tr: 'HIV/AIDS araştırmaları ve antiviral tedaviler onun çalışmalarıyla başladı.',
      en: 'HIV/AIDS research and antiviral treatment began with her work.',
    },
  },
  {
    id: 'luc-montagnier',
    name: 'Luc Montagnier',
    years: '1932–2022',
    fieldGroup: 'microbiology',
    country: { tr: 'Fransa', en: 'France' },
    field: { tr: 'Viroloji · HIV', en: 'Virology · HIV' },
    bio: {
      tr: 'Fransa’da doğdu; Pasteur Enstitüsü’nde viroloji bölümünü yönetti.',
      en: 'Born in France; directed the virology department at the Pasteur Institute.',
    },
    discoveries: [
      { tr: 'AIDS hastalarında retrovirüsün (HIV) bulunması (1983).', en: 'Finding the retrovirus (HIV) in AIDS patients (1983).' },
      { tr: 'HIV’in gen yapısının çözülmesi.', en: 'Elucidating the HIV genome.' },
    ],
    contribution: {
      tr: '2008 Nobel Fizyoloji veya Tıp Ödülü’nü Barré-Sinoussi ve zur Hausen ile paylaştı.',
      en: 'Shared the 2008 Nobel Prize in Physiology or Medicine with Barré-Sinoussi and zur Hausen.',
    },
    legacy: {
      tr: 'HIV’in keşfi modern antiviral tedavilerin temelini attı.',
      en: 'The discovery of HIV laid the base of modern antiviral therapy.',
    },
  },
  {
    id: 'harald-zur-hausen',
    name: 'Harald zur Hausen',
    years: '1936–2023',
    fieldGroup: 'microbiology',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Viroloji · Kanser virüsleri', en: 'Virology · Cancer viruses' },
    bio: {
      tr: 'Almanya’da doğdu; Düsseldorf, Erlangen ve Heidelberg’de viroloji çalıştı.',
      en: 'Born in Germany; studied virology in Düsseldorf, Erlangen, and Heidelberg.',
    },
    discoveries: [
      { tr: 'HPV (insan papilloma virüsü) ile rahim ağzı kanseri arasındaki bağ.', en: 'Link between HPV and cervical cancer.' },
      { tr: 'Kanser virüslerinin hücre döngüsünü bozma mekanizmaları.', en: 'How cancer viruses disrupt the cell cycle.' },
    ],
    contribution: {
      tr: '2008 Nobel Fizyoloji veya Tıp Ödülü’nü paylaştı; HPV aşılarının geliştirilmesine zemin hazırladı.',
      en: 'Shared the 2008 Nobel Prize in Physiology or Medicine and prepared the ground for HPV vaccines.',
    },
    legacy: {
      tr: 'HPV aşısı sayesinde rahim ağzı kanseri önlenebilir bir hastalık oldu.',
      en: 'Thanks to HPV vaccines, cervical cancer is now preventable.',
    },
  },
  {
    id: 'barry-marshall',
    name: 'Barry Marshall',
    years: '1951–',
    fieldGroup: 'microbiology',
    country: { tr: 'Avustralya', en: 'Australia' },
    field: { tr: 'Mikrobiyoloji · Tıp', en: 'Microbiology · Medicine' },
    bio: {
      tr: 'Avustralya’da doğdu; Perth’te klinik mikrobiyoloji ve tıp çalıştı.',
      en: 'Born in Australia; worked in clinical microbiology and medicine in Perth.',
    },
    discoveries: [
      { tr: 'Helicobacter pylori’nin mide ülserinin nedeni olduğunun gösterilmesi (1982).', en: 'Showing Helicobacter pylori causes stomach ulcers (1982).' },
      { tr: 'Kendi üzerinde bakteri içme deneyiyle kanıt sağlaması.', en: 'Providing proof by drinking the bacteria himself.' },
    ],
    contribution: {
      tr: '2005 Nobel Fizyoloji veya Tıp Ödülü’nü Robin Warren ile paylaştı; ülserin antibiyotikle tedavi edilebileceğini gösterdi.',
      en: 'Shared the 2005 Nobel Prize in Physiology or Medicine with Robin Warren and showed ulcers can be treated with antibiotics.',
    },
    legacy: {
      tr: 'Mide ülseri ve mide kanseri tedavisi onun keşfiyle değişti.',
      en: 'Treatment of stomach ulcers and stomach cancer changed with his discovery.',
    },
  },
  {
    id: 'robin-warren',
    name: 'Robin Warren',
    years: '1937–2024',
    fieldGroup: 'physiology',
    country: { tr: 'Avustralya', en: 'Australia' },
    field: { tr: 'Patoloji · Gastrointestinal mikrobiyoloji', en: 'Pathology · Gastrointestinal microbiology' },
    bio: {
      tr: 'Adelaide’de doğdu; Perth’te patolog olarak mide biyopsilerini inceledi.',
      en: 'Born in Adelaide; as a Perth pathologist he examined stomach biopsies.',
    },
    discoveries: [
      { tr: 'Mide dokusunda spiral bakterilerin (H. pylori) gözlenmesi.', en: 'Observing spiral bacteria (H. pylori) in stomach tissue.' },
      { tr: 'Bakteri ile gastrit arasındaki ilişkinin gösterilmesi.', en: 'Showing the link between the bacteria and gastritis.' },
    ],
    contribution: {
      tr: '2005 Nobel Fizyoloji veya Tıp Ödülü’nü Marshall ile paylaştı; H. pylori’nin ülserdeki rolünü keşfetti.',
      en: 'Shared the 2005 Nobel Prize in Physiology or Medicine with Marshall and discovered H. pylori’s role in ulcers.',
    },
    legacy: {
      tr: 'Mide hastalıklarının bakteriyel kökeni anlayışı onun gözlemiyle başladı.',
      en: 'Understanding of the bacterial origin of stomach disease began with his observation.',
    },
  },
  {
    id: 'ralph-steinman',
    name: 'Ralph Steinman',
    years: '1943–2011',
    fieldGroup: 'microbiology',
    country: { tr: 'Kanada · ABD', en: 'Canada · United States' },
    field: { tr: 'İmmünoloji · Dendritik hücreler', en: 'Immunology · Dendritic cells' },
    bio: {
      tr: 'Montreal’da doğdu; Harvard ve Rockefeller Üniversitesi’nde immünoloji çalıştı.',
      en: 'Born in Montreal; studied immunology at Harvard and Rockefeller University.',
    },
    discoveries: [
      { tr: 'Dendritik hücrelerin keşfi (1973).', en: 'Discovery of dendritic cells (1973).' },
      { tr: 'Bağışıklık yanıtının başlatılmasında dendritik hücrelerin rolü.', en: 'Role of dendritic cells in starting immune responses.' },
    ],
    contribution: {
      tr: '2011 Nobel Fizyoloji veya Tıp Ödülü’nü aldı; bağışıklık sisteminin “bekçi hücrelerini” buldu (ödülü açıklandıktan üç gün sonra hayatını kaybetti).',
      en: 'Received the 2011 Nobel Prize in Physiology or Medicine for finding the immune system’s sentinel cells (he died three days after the announcement).',
    },
    legacy: {
      tr: 'Dendritik hücreler aşı tasarımı ve kanser immünoterapisinin temelidir.',
      en: 'Dendritic cells are basic to vaccine design and cancer immunotherapy.',
    },
  },
  {
    id: 'peter-medawar',
    name: 'Peter Medawar',
    years: '1915–1987',
    fieldGroup: 'physiology',
    country: { tr: 'Brezilya · İngiltere', en: 'Brazil · England' },
    field: { tr: 'İmmünoloji · Doku uyumu', en: 'Immunology · Tissue compatibility' },
    bio: {
      tr: 'Rio de Janeiro’da doğdu, İngiltere’de büyüdü; Oxford ve Birmingham’da zooloji ve cerrahi araştırmaları yaptı.',
      en: 'Born in Rio de Janeiro and raised in England; researched zoology and surgery in Oxford and Birmingham.',
    },
    discoveries: [
      { tr: 'Organ naklinde “kazanılmış immünolojik tolerans” (1950’ler).', en: 'Acquired immunological tolerance in transplantation (1950s).' },
      { tr: 'Vücudun yabancı dokuyu reddetme mekanizması.', en: 'How the body rejects foreign tissue.' },
    ],
    contribution: {
      tr: '1960 Nobel Fizyoloji veya Tıp Ödülü’nü Burnet ile paylaştı; bağışıklık toleransının öğrenilebilir olduğunu gösterdi.',
      en: 'Shared the 1960 Nobel Prize in Physiology or Medicine with Burnet and showed immune tolerance can be learned.',
    },
    legacy: {
      tr: 'Organ nakli başarısı ve immünoloji araştırmaları onun keşiflerine dayanır.',
      en: 'Transplant success and immunology research rest on his discoveries.',
    },
  },
  {
    id: 'frank-macfarlane-burnet',
    name: 'Frank Macfarlane Burnet',
    years: '1899–1985',
    fieldGroup: 'microbiology',
    country: { tr: 'Avustralya', en: 'Australia' },
    field: { tr: 'Viroloji · İmmünoloji', en: 'Virology · Immunology' },
    bio: {
      tr: 'Avustralya’da doğdu; Melbourne’de Walter ve Eliza Hall Enstitüsü’nü yönetti.',
      en: 'Born in Australia; directed the Walter and Eliza Hall Institute in Melbourne.',
    },
    discoveries: [
      { tr: 'Klonal seçim kuramı: her antikor bir lenfositten gelir.', en: 'Clonal selection theory: each antibody comes from one lymphocyte.' },
      { tr: '“Ben ve öteki” ayrımının bağışıklıktaki rolü.', en: 'The self/non-self distinction in immunity.' },
      { tr: 'Grip virüslerinin ilk kültür çalışmaları.', en: 'Early culture studies of influenza viruses.' },
    ],
    contribution: {
      tr: '1960 Nobel Fizyoloji veya Tıp Ödülü’nü Medawar ile paylaştı; bağışıklık sisteminin çalışmasını açıkladı.',
      en: 'Shared the 1960 Nobel Prize in Physiology or Medicine with Medawar and explained how the immune system works.',
    },
    legacy: {
      tr: 'Klonal seçim kuramı modern immünolojinin temelidir.',
      en: 'Clonal selection theory is the basis of modern immunology.',
    },
  },
  {
    id: 'robert-edwards',
    name: 'Robert Edwards',
    years: '1925–2013',
    fieldGroup: 'physiology',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Üreme biyolojisi · Tüp bebek', en: 'Reproductive biology · IVF' },
    bio: {
      tr: 'İngiltere’de doğdu; Cambridge ve Glasgow’da üreme biyolojisi çalıştı.',
      en: 'Born in England; studied reproductive biology in Cambridge and Glasgow.',
    },
    discoveries: [
      { tr: 'İn vitro fertilizasyon (tüp bebek) yönteminin geliştirilmesi.', en: 'Development of in vitro fertilization (IVF).' },
      { tr: 'İlk tüp bebek Louise Brown’ın doğumu (1978).', en: 'Birth of Louise Brown, the first IVF baby (1978).' },
    ],
    contribution: {
      tr: '2010 Nobel Fizyoloji veya Tıp Ödülü’nü aldı; Patrick Steptoe ile birlikte kısırlık tedavisinde çığır açtı.',
      en: 'Received the 2010 Nobel Prize in Physiology or Medicine; with Patrick Steptoe he revolutionized infertility treatment.',
    },
    legacy: {
      tr: 'Tüp bebek dünyada milyonlarca aileye yardımcı oldu.',
      en: 'IVF has helped millions of families worldwide.',
    },
  },
  {
    id: 'ian-wilmut',
    name: 'Ian Wilmut',
    years: '1944–2023',
    fieldGroup: 'genetics',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Gelişim biyolojisi · Klonlama', en: 'Developmental biology · Cloning' },
    bio: {
      tr: 'İngiltere’de doğdu; Edinburgh’da Roslin Enstitüsü’nde memeli hücrelerinin yeniden programlanmasını araştırdı.',
      en: 'Born in England; researched mammalian cell reprogramming at the Roslin Institute in Edinburgh.',
    },
    discoveries: [
      { tr: 'Klon koyun Dolly’nin doğumu (1996).', en: 'Birth of Dolly the cloned sheep (1996).' },
      { tr: 'Yetişkin somatik hücreden memeli klonlama.', en: 'Cloning a mammal from an adult somatic cell.' },
    ],
    contribution: {
      tr: 'Dolly, bir yetişkin hücrenin genetik olarak yeniden programlanabileceğini gösteren ilk memeli oldu.',
      en: 'Dolly was the first mammal to prove an adult cell can be reprogrammed genetically.',
    },
    legacy: {
      tr: 'Kökte hücre ve yeniden programlama araştırmalarının yolunu açtı.',
      en: 'Opened the way to stem cell and reprogramming research.',
    },
  },
  {
    id: 'james-allison',
    name: 'James Allison',
    years: '1948–',
    fieldGroup: 'microbiology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'İmmünoloji · Kanser immünoterapisi', en: 'Immunology · Cancer immunotherapy' },
    bio: {
      tr: 'Texas’ta doğdu; Austin ve Berkeley’de immünoloji çalıştı, MD Anderson ve Sloan Kettering’de araştırma yaptı.',
      en: 'Born in Texas; studied immunology in Austin and Berkeley and researched at MD Anderson and Sloan Kettering.',
    },
    discoveries: [
      { tr: 'CTLA-4 kontrol noktasının bağışıklık freni olduğunun gösterilmesi.', en: 'Showing CTLA-4 acts as an immune brake.' },
      { tr: 'Kontrol noktası blokajıyla kanser tedavisi (2011).', en: 'Cancer therapy by immune checkpoint blockade (2011).' },
    ],
    contribution: {
      tr: '2018 Nobel Fizyoloji veya Tıp Ödülü’nü Tasuku Honjo ile paylaştı; bağışıklık sisteminin kansere saldırmasını sağlayan yöntemi geliştirdi.',
      en: 'Shared the 2018 Nobel Prize in Physiology or Medicine with Tasuku Honjo and developed a way to let the immune system attack cancer.',
    },
    legacy: {
      tr: 'Kontrol noktası immünoterapisi birçok kanser türünde standart tedavi oldu.',
      en: 'Checkpoint immunotherapy became standard for several cancers.',
    },
  },
  {
    id: 'tasuku-honjo',
    name: 'Tasuku Honjo',
    years: '1942–',
    fieldGroup: 'microbiology',
    country: { tr: 'Japonya', en: 'Japan' },
    field: { tr: 'İmmünoloji · PD-1', en: 'Immunology · PD-1' },
    bio: {
      tr: 'Kyoto’da doğdu; Kyoto Üniversitesi’nde immünoloji ve moleküler biyoloji çalıştı.',
      en: 'Born in Kyoto; studied immunology and molecular biology at Kyoto University.',
    },
    discoveries: [
      { tr: 'PD-1 proteininin keşfi (1992).', en: 'Discovery of the PD-1 protein (1992).' },
      { tr: 'PD-1’in bağışıklık yanıtını baskıladığının gösterilmesi.', en: 'Showing PD-1 suppresses immune responses.' },
    ],
    contribution: {
      tr: '2018 Nobel Fizyoloji veya Tıp Ödülü’nü Allison ile paylaştı; PD-1 blokajına dayalı kanser ilaçlarının temelini attı.',
      en: 'Shared the 2018 Nobel Prize in Physiology or Medicine with Allison and laid the base for PD-1 blocking cancer drugs.',
    },
    legacy: {
      tr: 'PD-1 inhibitörleri akciğer ve cilt kanseri gibi türlerde kullanılır.',
      en: 'PD-1 inhibitors are used in cancers such as lung and skin cancer.',
    },
  },
  {
    id: 'anton-de-bary',
    name: 'Anton de Bary',
    years: '1831–1888',
    fieldGroup: 'botany',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Botanik · Mikoloji · Bitki patolojisi', en: 'Botany · Mycology · Plant pathology' },
    bio: {
      tr: 'Frankfurt’ta doğdu; Freiburg ve Halle’de botanik profesörü olarak çalıştı.',
      en: 'Born in Frankfurt; worked as a botany professor in Freiburg and Halle.',
    },
    discoveries: [
      { tr: 'Mantarların bitki hastalıklarına neden olduğunun gösterilmesi.', en: 'Showing fungi cause plant diseases.' },
      { tr: '“Saprofit” ve “simbiyoz” kavramlarının tanıtılması.', en: 'Introducing the concepts of “saprophyte” and “symbiosis”.' },
      { tr: 'Mantar ve alg ortaklığı (liken) üzerine çalışmalar.', en: 'Work on fungal-algal partnerships (lichens).' },
    ],
    contribution: {
      tr: 'Bitki patolojisinin ve modern mikolojinin kurucularından sayılır; simbiyoz terimini bilime kazandırdı.',
      en: 'Regarded as a founder of plant pathology and modern mycology; he gave science the term symbiosis.',
    },
    legacy: {
      tr: 'Mantar hastalıkları ve simbiyoz araştırmaları onun çalışmalarıyla başladı.',
      en: 'Fungal disease and symbiosis research began with his work.',
    },
  },
  {
    id: 'louis-leakey',
    name: 'Louis Leakey',
    years: '1903–1972',
    fieldGroup: 'evolution',
    country: { tr: 'Kenya · İngiltere', en: 'Kenya · England' },
    field: { tr: 'Paleoantropoloji · Evrim', en: 'Paleoanthropology · Evolution' },
    bio: {
      tr: 'Kenya’da misyoner ailesinin çocuğu olarak doğdu; Cambridge’de eğitim aldı ve Doğu Afrika’da fosil aradı.',
      en: 'Born in Kenya to missionary parents; educated at Cambridge and searched for fossils in East Africa.',
    },
    discoveries: [
      { tr: 'Olduvai Gorge’da insan atası fosilleri.', en: 'Early hominin fossils at Olduvai Gorge.' },
      { tr: 'Homo habilis ve Australopithecus fosillerinin tanımlanması.', en: 'Naming Homo habilis and Australopithecus fossils.' },
    ],
    contribution: {
      tr: 'İnsan evriminin Afrika’da gerçekleştiğini gösteren kanıtları topladı; Goodall, Fossey ve Galdikas’ın çalışmalarını destekledi.',
      en: 'Gathered evidence that human evolution occurred in Africa and supported the work of Goodall, Fossey, and Galdikas.',
    },
    legacy: {
      tr: 'İnsan paleontolojisi ve primatoloji alanlarının gelişiminde öncüdür.',
      en: 'A pioneer in human paleontology and primatology.',
    },
  },
  {
    id: 'mary-leakey',
    name: 'Mary Leakey',
    years: '1913–1996',
    fieldGroup: 'evolution',
    country: { tr: 'İngiltere · Kenya', en: 'England · Kenya' },
    field: { tr: 'Paleoantropoloji · Arkeoloji', en: 'Paleoanthropology · Archaeology' },
    bio: {
      tr: 'Londra’da doğdu; çizim ve kazı becerileriyle Doğu Afrika’da fosil araştırmalarına katıldı.',
      en: 'Born in London; joined fossil research in East Africa through drawing and excavation skills.',
    },
    discoveries: [
      { tr: 'Olduvai’de Proconsul ve Zinjanthropus fosilleri.', en: 'Proconsul and Zinjanthropus fossils at Olduvai.' },
      { tr: 'Laetoli’de 3,6 milyon yıllık insan ayak izleri (1976).', en: '3.6-million-year-old hominin footprints at Laetoli (1976).' },
    ],
    contribution: {
      tr: 'Ayak izleri atalarımızın iki ayak üzerinde yürüdüğünü kanıtladı; ilk hominin fosil kazılarını yönetti.',
      en: 'The footprints proved our ancestors walked upright; she led early hominin excavations.',
    },
    legacy: {
      tr: 'Laetoli izleri insan evrimi çalışmalarının dönüm noktalarından biridir.',
      en: 'The Laetoli footprints are a milestone in human evolution studies.',
    },
  },
];
