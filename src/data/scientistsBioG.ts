import type { ScientistEntry } from './scientists';

/** Biology profiles (genetics, microbiology, cell biology) added to the Scientists center. */
export const MORE_SCIENTISTS_G: ScientistEntry[] = [
  {
    id: 'frederick-griffith',
    name: 'Frederick Griffith',
    years: '1877–1941',
    fieldGroup: 'genetics',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Bakteriyoloji · Genetik', en: 'Bacteriology · Genetics' },
    bio: {
      tr: 'İngiliz sağlık bakanlığında patolog olarak çalıştı; zatürre bakterileriyle fare deneyleri yaptı.',
      en: 'Worked as a pathologist for the English health ministry; ran mouse experiments with pneumonia bacteria.',
    },
    discoveries: [
      { tr: 'Bakterilerde “dönüşüm” olayının keşfi (1928).', en: 'Discovery of bacterial “transformation” (1928).' },
      { tr: 'Ölü bakterilerin genetik bilgi aktarabildiğinin gösterilmesi.', en: 'Showing dead bacteria can pass genetic information.' },
    ],
    contribution: {
      tr: 'Deneyi, genetik maddenin DNA olduğunu gösteren araştırmaların başlangıcı oldu.',
      en: 'His experiment started the research that identified DNA as the genetic material.',
    },
    legacy: {
      tr: 'Dönüşüm deneyi moleküler genetiğin ilk dönüm noktalarından biridir.',
      en: 'The transformation experiment is an early milestone of molecular genetics.',
    },
  },
  {
    id: 'alfred-sturtevant',
    name: 'Alfred Sturtevant',
    years: '1891–1970',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Genetik · Gen haritalama', en: 'Genetics · Gene mapping' },
    bio: {
      tr: 'Columbia Üniversitesi’nde Thomas Hunt Morgan’ın “sinek odası” ekibinde çalıştı.',
      en: 'Worked in Thomas Hunt Morgan’s “fly room” team at Columbia University.',
    },
    discoveries: [
      { tr: 'İlk genetik bağlantı haritası (1913).', en: 'The first genetic linkage map (1913).' },
      { tr: 'Genlerin kromozom üzerindeki sırasının belirlenmesi.', en: 'Ordering genes along chromosomes.' },
      { tr: 'Drosophila genetiği çalışmaları.', en: 'Drosophila genetics research.' },
    ],
    contribution: {
      tr: 'Genler arasındaki uzaklığı “harita birimi” ile ölçmeyi önerdi; kromozom haritalama yöntemini kurdu.',
      en: 'Proposed measuring distance between genes in map units and founded chromosome mapping.',
    },
    legacy: {
      tr: 'Modern genom haritalama ve bağlantı analizi onun yöntemine dayanır.',
      en: 'Modern genome mapping and linkage analysis rest on his method.',
    },
  },
  {
    id: 'david-baltimore',
    name: 'David Baltimore',
    years: '1938–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler biyoloji · Viroloji', en: 'Molecular biology · Virology' },
    bio: {
      tr: 'New York’ta doğdu; Rockefeller ve MIT’de moleküler biyoloji ve immünoloji çalıştı.',
      en: 'Born in New York; worked in molecular biology and immunology at Rockefeller and MIT.',
    },
    discoveries: [
      { tr: 'Ters transkriptaz enziminin keşfi (1970).', en: 'Discovery of reverse transcriptase (1970).' },
      { tr: 'Retrovirüslerin genetik yapısının çözülmesi.', en: 'Elucidating retrovirus genetics.' },
    ],
    contribution: {
      tr: '1975 Nobel Tıp Ödülü’nü Dulbecco ve Temin ile paylaştı; retrovirüslerin DNA’dan RNA’ya değil, RNA’dan DNA’ya bilgi aktardığını gösterdi.',
      en: 'Shared the 1975 Nobel Prize in Medicine with Dulbecco and Temin; showed retroviruses copy RNA into DNA.',
    },
    legacy: {
      tr: 'Ters transkriptaz bugünkü HIV tedavisi ve mRNA aşı araştırmalarının temelidir.',
      en: 'Reverse transcriptase is basic to HIV treatment and mRNA vaccine research today.',
    },
  },
  {
    id: 'mary-claire-king',
    name: 'Mary-Claire King',
    years: '1946–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'İnsan genetiği · Meme kanseri', en: 'Human genetics · Breast cancer' },
    bio: {
      tr: 'Chicago’da doğdu; Berkeley’de genetik profesörü olarak insan genetiği çalıştı.',
      en: 'Born in Chicago; worked in human genetics as a Berkeley professor.',
    },
    discoveries: [
      { tr: 'BRCA1 meme kanseri geninin haritalanması (1990).', en: 'Mapping of the BRCA1 breast cancer gene (1990).' },
      { tr: 'İnsan ve şempanze proteinlerinin benzerliğinin gösterilmesi.', en: 'Showing human and chimpanzee proteins are highly similar.' },
      { tr: 'Kayıp insanların kimliklendirilmesinde genetik yöntemler.', en: 'Genetic methods for identifying missing persons.' },
    ],
    contribution: {
      tr: 'Kalıtsal meme kanserinin genetik temelini gösterdi; insan hakları alanında DNA kimliklendirme yöntemleri geliştirdi.',
      en: 'Showed the genetic basis of hereditary breast cancer and developed DNA identification methods for human rights.',
    },
    legacy: {
      tr: 'BRCA1 keşfi kanser genetiğini ve hedefe yönelik tedavileri başlattı.',
      en: 'The BRCA1 discovery launched cancer genetics and targeted therapies.',
    },
  },
  {
    id: 'victor-ambros',
    name: 'Victor Ambros',
    years: '1953–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler genetik · RNA düzenlenmesi', en: 'Molecular genetics · RNA regulation' },
    bio: {
      tr: 'ABD’de doğdu; Harvard ve Massachusetts Üniversitesi’nde gelişim genetiği çalıştı.',
      en: 'Born in the US; studied developmental genetics at Harvard and the University of Massachusetts.',
    },
    discoveries: [
      { tr: 'İlk mikroRNA’nın (lin-4) keşfi (1993).', en: 'Discovery of the first microRNA (lin-4, 1993).' },
      { tr: 'Gen ifadesinin küçük RNA’larla düzenlenmesi.', en: 'Regulation of gene expression by small RNAs.' },
    ],
    contribution: {
      tr: '2024 Nobel Tıp Ödülü’nü Gary Ruvkun ile paylaştı; hatırlayıcı bir mekanizma olan mikroRNA’ları buldu.',
      en: 'Shared the 2024 Nobel Prize in Medicine with Gary Ruvkun for discovering microRNAs.',
    },
    legacy: {
      tr: 'MikroRNA’lar bugünkü kanser ve gelişim biyolojisi araştırmalarının merkezindedir.',
      en: 'MicroRNAs are now central to cancer and developmental biology research.',
    },
  },
  {
    id: 'rebecca-lancefield',
    name: 'Rebecca Lancefield',
    years: '1895–1981',
    fieldGroup: 'microbiology',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Mikrobiyoloji · Bakteriyoloji', en: 'Microbiology · Bacteriology' },
    bio: {
      tr: 'New York’ta doğdu; Columbia ve Rockefeller Üniversitesi’nde streptokok bakterilerini inceledi.',
      en: 'Born in New York; studied streptococcus bacteria at Columbia and Rockefeller University.',
    },
    discoveries: [
      { tr: 'Streptokokların serolojik sınıflandırma sistemi (A–V grubu).', en: 'Serological classification of streptococci (groups A–V).' },
      { tr: 'Bakteriyel hücre duvarı antijenlerinin tanımlanması.', en: 'Identification of bacterial cell-wall antigens.' },
    ],
    contribution: {
      tr: 'A grubu streptokokların tanısında kullanılan “Lancefield gruplaması” onun adını taşır.',
      en: 'The “Lancefield grouping” used to identify group A streptococci carries her name.',
    },
    legacy: {
      tr: 'Klinik mikrobiyolojide tanı yöntemleri ve aşı araştırmaları onun çalışmalarına dayanır.',
      en: 'Diagnostic methods and vaccine research in clinical microbiology rest on her work.',
    },
  },
  {
    id: 'gerhard-domagk',
    name: 'Gerhard Domagk',
    years: '1895–1964',
    fieldGroup: 'microbiology',
    country: { tr: 'Almanya', en: 'Germany' },
    field: { tr: 'Patoloji · Antibakteriyel ilaçlar', en: 'Pathology · Antibacterial drugs' },
    bio: {
      tr: 'Almanya’da doğdu; Münster ve Wuppertal’de patoloji ve ilaç araştırmaları yaptı.',
      en: 'Born in Germany; researched pathology and drugs in Münster and Wuppertal.',
    },
    discoveries: [
      { tr: 'Sülfonamid ilaçlarının (prontosil) antibakteriyel etkisi (1932).', en: 'Antibacterial action of sulfonamide drugs (prontosil, 1932).' },
      { tr: 'Streptokok enfeksiyonlarının ilaçla ilk tedavisi.', en: 'First drug treatment of streptococcal infections.' },
    ],
    contribution: {
      tr: '1939 Nobel Tıp Ödülü’nü aldı; ilk etkili sistemik antibakteriyel ilaç olan sülfonamidleri keşfetti.',
      en: 'Received the 1939 Nobel Prize in Medicine for discovering sulfonamides, the first effective systemic antibacterial drugs.',
    },
    legacy: {
      tr: 'Sülfonamidler ve türevleri bugün de idrar yolu ve cilt enfeksiyonlarında kullanılır.',
      en: 'Sulfonamides and their derivatives are still used for urinary and skin infections.',
    },
  },
  {
    id: 'albert-szent-gyorgyi',
    name: 'Albert Szent-Györgyi',
    years: '1893–1986',
    fieldGroup: 'biochemistry',
    country: { tr: 'Macaristan · ABD', en: 'Hungary · United States' },
    field: { tr: 'Biyokimya · Hücresel solunum', en: 'Biochemistry · Cellular respiration' },
    bio: {
      tr: 'Budapeşte’de doğdu; Macaristan, Almanya ve İngiltere’de tıp ve kimya çalıştı.',
      en: 'Born in Budapest; studied medicine and chemistry in Hungary, Germany, and England.',
    },
    discoveries: [
      { tr: 'C vitamini (askorbik asit) ve biyolojik oksidasyon.', en: 'Vitamin C (ascorbic acid) and biological oxidation.' },
      { tr: 'Kas kasılmasında aktin ve miyozinin rolü.', en: 'Role of actin and myosin in muscle contraction.' },
    ],
    contribution: {
      tr: '1937 Nobel Tıp Ödülü’nü aldı; hücresel solunum basamaklarını ve askorbik asidin yapısını aydınlattı.',
      en: 'Received the 1937 Nobel Prize in Medicine for clarifying cellular respiration steps and the structure of ascorbic acid.',
    },
    legacy: {
      tr: 'Biyokimya ve vitamin araştırmalarının öncülerindendir.',
      en: 'A pioneer of biochemistry and vitamin research.',
    },
  },
  {
    id: 'keith-porter',
    name: 'Keith Porter',
    years: '1912–1997',
    fieldGroup: 'cell',
    country: { tr: 'Kanada · ABD', en: 'Canada · United States' },
    field: { tr: 'Hücre biyolojisi · Elektron mikroskobu', en: 'Cell biology · Electron microscopy' },
    bio: {
      tr: 'Kanada’da doğdu; Rockefeller Üniversitesi’nde elektron mikroskobuyla hücre içi yapıları görüntüledi.',
      en: 'Born in Canada; imaged cell structures with electron microscopy at Rockefeller University.',
    },
    discoveries: [
      { tr: 'Endoplazmik retikulumun keşfi (1945).', en: 'Discovery of the endoplasmic reticulum (1945).' },
      { tr: 'Mikrotübüller ve hücre iskeletinin ilk tanımı.', en: 'First description of microtubules and the cytoskeleton.' },
      { tr: 'Hücre kültüründe elektron mikroskobu örnekleme yöntemleri.', en: 'Electron microscopy methods for cell culture.' },
    ],
    contribution: {
      tr: 'Elektron mikroskobunu hücre biyolojisinin ana aracına dönüştürdü ve hücre içi yapı atlasi oluşturdu.',
      en: 'Turned electron microscopy into a main tool of cell biology and mapped internal cell structures.',
    },
    legacy: {
      tr: 'Hücre iskeleti kavramı ve modern hücre görüntüleme onun çalışmalarıyla kuruldu.',
      en: 'The cytoskeleton concept and modern cell imaging were founded on his work.',
    },
  },
  {
    id: 'christian-de-duve',
    name: 'Christian de Duve',
    years: '1917–2013',
    fieldGroup: 'cell',
    country: { tr: 'Belçika', en: 'Belgium' },
    field: { tr: 'Sitoloji · Hücre organelleri', en: 'Cytology · Cell organelles' },
    bio: {
      tr: 'İngiltere’de doğdu, Belçika’da büyüdü; Louvain Katolik Üniversitesi’nde çalıştı.',
      en: 'Born in England and raised in Belgium; worked at the Catholic University of Louvain.',
    },
    discoveries: [
      { tr: 'Lizozomların keşfi (1955).', en: 'Discovery of lysosomes (1955).' },
      { tr: 'Peroksizomların ve hücre zarı sınıflandırmasının tanımlanması.', en: 'Identifying peroxisomes and membrane systems.' },
    ],
    contribution: {
      tr: '1974 Nobel Tıp Ödülü’nü Claude ve Palade ile paylaştı; hücrenin sindirim ve temizleme organellerini buldu.',
      en: 'Shared the 1974 Nobel Prize in Medicine with Claude and Palade and found the cell’s digestive organelles.',
    },
    legacy: {
      tr: 'Lizozom hastalıkları ve otofaji araştırmaları onun keşfiyle başladı.',
      en: 'Lysosomal disease and autophagy research began with his discovery.',
    },
  },
  {
    id: 'yoshinori-ohsumi',
    name: 'Yoshinori Ohsumi',
    years: '1945–',
    fieldGroup: 'cell',
    country: { tr: 'Japonya', en: 'Japan' },
    field: { tr: 'Hücre biyolojisi · Otofaji', en: 'Cell biology · Autophagy' },
    bio: {
      tr: 'Fukuoka’da doğdu; Tokyo Teknoloji Enstitüsü’nde maya hücrelerinde otofajiyi inceledi.',
      en: 'Born in Fukuoka; studied autophagy in yeast at the Tokyo Institute of Technology.',
    },
    discoveries: [
      { tr: 'Otofaji genlerinin keşfi ve mekanizmasının çözülmesi.', en: 'Discovery of autophagy genes and their mechanism.' },
      { tr: 'Hücrenin kendi parçalarını geri dönüştürme süreci.', en: 'The cell’s recycling of its own components.' },
    ],
    contribution: {
      tr: '2016 Nobel Tıp Ödülü’nü aldı; otofajinin açlık, yaşlanma ve hastalıklarla ilişkisini aydınlattı.',
      en: 'Received the 2016 Nobel Prize in Medicine for clarifying autophagy’s links to starvation, aging, and disease.',
    },
    legacy: {
      tr: 'Otofaji bugün kanser, nörodejenerasyon ve bağışıklık araştırmalarının merkezindedir.',
      en: 'Autophagy is now central to cancer, neurodegeneration, and immunity research.',
    },
  },
  {
    id: 'peter-agre',
    name: 'Peter Agre',
    years: '1949–',
    fieldGroup: 'cell',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Hücre biyolojisi · Su kanalları', en: 'Cell biology · Water channels' },
    bio: {
      tr: 'Minnesota’da doğdu; Johns Hopkins Üniversitesi’nde hücre zarı proteinlerini inceledi.',
      en: 'Born in Minnesota; studied cell membrane proteins at Johns Hopkins University.',
    },
    discoveries: [
      { tr: 'Akuaaporin su kanallarının keşfi (1992).', en: 'Discovery of aquaporin water channels (1992).' },
    ],
    contribution: {
      tr: '2003 Nobel Kimya Ödülü’nü MacKinnon ile paylaştı; hücrelerin suyu nasıl taşıdığını gösterdi.',
      en: 'Shared the 2003 Nobel Prize in Chemistry with MacKinnon and showed how cells transport water.',
    },
    legacy: {
      tr: 'Böbrek hastalıkları ve su dengesi araştırmaları akuaaporinlere dayanır.',
      en: 'Kidney disease and water balance research rely on aquaporins.',
    },
  },
];
