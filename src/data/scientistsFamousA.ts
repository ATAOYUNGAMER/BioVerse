import type { ScientistEntry } from './scientists';

/** Famous molecular biologists and geneticists added to the Scientists center. */
export const MORE_SCIENTISTS_FAMOUS_A: ScientistEntry[] = [
  {
    id: 'aziz-sancar',
    name: 'Aziz Sancar',
    years: '1946–',
    fieldGroup: 'biochemistry',
    country: { tr: 'Türkiye · ABD', en: 'Türkiye · United States' },
    field: { tr: 'Moleküler biyoloji · DNA onarımı', en: 'Molecular biology · DNA repair' },
    bio: {
      tr: 'Mardin Savur’da doğdu; İstanbul Tıp Fakültesi’ni bitirdi, ABD’de doktora yaptı ve Kuzey Karolina Üniversitesi’nde çalıştı.',
      en: 'Born in Savur, Mardin; graduated from Istanbul Faculty of Medicine, earned a PhD in the US, and worked at the University of North Carolina.',
    },
    discoveries: [
      { tr: 'Nükleotid eksizyon onarımı mekanizmasının çözülmesi.', en: 'Elucidating the nucleotide excision repair mechanism.' },
      { tr: 'Fotoliyaz ve kriptokrom enzimleriyle sirkadiyen ritim çalışmaları.', en: 'Photolyase and cryptochrome work on circadian rhythms.' },
    ],
    contribution: {
      tr: '2015 Nobel Kimya Ödülü’nü Tomas Lindahl ve Paul Modrich ile paylaştı; hücrelerin UV hasarlı DNA’yı nasıl onardığını gösterdi.',
      en: 'Shared the 2015 Nobel Prize in Chemistry with Tomas Lindahl and Paul Modrich; showed how cells repair UV-damaged DNA.',
    },
    legacy: {
      tr: 'Nobel alan ilk Türk bilim insanıdır; DNA onarımı araştırmaları kanser tedavisinin temelidir.',
      en: 'The first Turkish Nobel laureate in the sciences; DNA repair research is fundamental to cancer therapy.',
    },
  },
  {
    id: 'craig-venter',
    name: 'Craig Venter',
    years: '1946–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Genomik · Sentetik biyoloji', en: 'Genomics · Synthetic biology' },
    bio: {
      tr: 'Utah’da doğdu; Vietnam’da sağlık görevlisi olarak çalıştıktan sonra fizyoloji ve farmakoloji doktorası yaptı.',
      en: 'Born in Utah; after serving as a medic in Vietnam he earned a PhD in physiology and pharmacology.',
    },
    discoveries: [
      { tr: 'İnsan genomunun hızlı dizilenmesinde “shotgun” yöntemi.', en: 'Shotgun sequencing for fast human genome sequencing.' },
      { tr: 'İlk sentetik bakteri genomu ve hücre (2010).', en: 'First synthetic bacterial genome and cell (2010).' },
      { tr: 'Çevresel genom dizileme (metagenomik) çalışmaları.', en: 'Environmental genome sequencing (metagenomics).' },
    ],
    contribution: {
      tr: 'Özel sektörde insan genomu projesini hızlandırdı; genetikten sentetik yaşama uzanan çalışmalar yaptı.',
      en: 'Accelerated the human genome project in the private sector and moved from genetics to synthetic life.',
    },
    legacy: {
      tr: 'Genom çağını ve sentetik biyoloji alanını şekillendirdi.',
      en: 'Shaped the genomic era and the field of synthetic biology.',
    },
  },
  {
    id: 'francis-collins',
    name: 'Francis Collins',
    years: '1950–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'İnsan genetiği · Genomik', en: 'Human genetics · Genomics' },
    bio: {
      tr: 'Virginia’da doğdu; tıp ve kimya eğitimi aldı, Michigan Üniversitesi’nde genetik çalıştı.',
      en: 'Born in Virginia; trained in medicine and chemistry and worked in genetics at the University of Michigan.',
    },
    discoveries: [
      { tr: 'İnsan Genomu Projesi’nin yönetilmesi (1993–2008).', en: 'Leading the Human Genome Project (1993–2008).' },
      { tr: 'Kistik fibrozis geninin ve birçok hastalık geninin bulunması.', en: 'Finding the cystic fibrosis gene and other disease genes.' },
    ],
    contribution: {
      tr: 'Uluslararası İnsan Genomu Projesi’ni tamamlayarak insan DNA’sının ilk taslağını 2001’de yayımladı.',
      en: 'Completed the international Human Genome Project and published the first human DNA draft in 2001.',
    },
    legacy: {
      tr: 'Hastalık genetiği ve kişiselleştirilmiş tıp araştırmalarının mimarıdır.',
      en: 'An architect of disease genetics and personalized medicine research.',
    },
  },
  {
    id: 'paul-berg',
    name: 'Paul Berg',
    years: '1926–2023',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler biyoloji · Rekombinant DNA', en: 'Molecular biology · Recombinant DNA' },
    bio: {
      tr: 'New York’ta doğdu; Stanford Üniversitesi’nde biyokimya profesörü olarak çalıştı.',
      en: 'Born in New York; worked as a biochemistry professor at Stanford University.',
    },
    discoveries: [
      { tr: 'İlk rekombinant DNA molekülünün oluşturulması (1972).', en: 'Constructing the first recombinant DNA molecule (1972).' },
      { tr: 'Gen aktarımı için vektör ve enzim yöntemleri.', en: 'Vector and enzyme methods for gene transfer.' },
    ],
    contribution: {
      tr: '1980 Nobel Kimya Ödülü’nü Gilbert ve Sanger ile paylaştı; genetik mühendisliğinin temelini attı.',
      en: 'Shared the 1980 Nobel Prize in Chemistry with Gilbert and Sanger and founded genetic engineering.',
    },
    legacy: {
      tr: 'Rekombinant DNA teknolojisi insülin üretimi ve gen terapisine yol açtı.',
      en: 'Recombinant DNA technology led to insulin production and gene therapy.',
    },
  },
  {
    id: 'walter-gilbert',
    name: 'Walter Gilbert',
    years: '1932–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler biyoloji · DNA dizileme', en: 'Molecular biology · DNA sequencing' },
    bio: {
      tr: 'Boston’da doğdu; Harvard’da fizik ve biyokimya alanlarında çalıştı.',
      en: 'Born in Boston; worked in physics and biochemistry at Harvard.',
    },
    discoveries: [
      { tr: 'DNA dizileme yönteminin geliştirilmesi (1977).', en: 'Development of a DNA sequencing method (1977).' },
      { tr: 'Genlerin “ekzon-intron” yapısının ve alternatif birleşmenin gösterilmesi.', en: 'Showing exon-intron gene structure and alternative splicing.' },
    ],
    contribution: {
      tr: '1980 Nobel Kimya Ödülü’nü Berg ve Sanger ile paylaştı; modern genom dizilemenin temelini attı.',
      en: 'Shared the 1980 Nobel Prize in Chemistry with Berg and Sanger and laid the base for modern genome sequencing.',
    },
    legacy: {
      tr: 'İnsan Genomu Projesi’nin teknik altyapısı onun yöntemlerine dayanır.',
      en: 'The technical base of the Human Genome Project rests on his methods.',
    },
  },
  {
    id: 'har-gobind-khorana',
    name: 'Har Gobind Khorana',
    years: '1922–2011',
    fieldGroup: 'genetics',
    country: { tr: 'Hindistan · ABD', en: 'India · United States' },
    field: { tr: 'Moleküler biyoloji · Genetik kod', en: 'Molecular biology · Genetic code' },
    bio: {
      tr: 'Hindistan’da doğdu; Liverpool’da doktora yaptı ve ABD’de MIT’de çalıştı.',
      en: 'Born in India; earned a PhD in Liverpool and worked at MIT in the US.',
    },
    discoveries: [
      { tr: 'Genetik kodun üçlü kodonlarının çözülmesi (1960’lar).', en: 'Deciphering triplet codons of the genetic code (1960s).' },
      { tr: 'İlk yapay gen sentezi.', en: 'Synthesis of the first artificial gene.' },
    ],
    contribution: {
      tr: '1968 Nobel Fizyoloji veya Tıp Ödülü’nü Nirenberg ve Holley ile paylaştı; DNA’nın dilini çözdü.',
      en: 'Shared the 1968 Nobel Prize in Physiology or Medicine with Nirenberg and Holley and decoded DNA’s language.',
    },
    legacy: {
      tr: 'Gen sentezi ve genetik kod bilgisi biyoteknolojinin temelidir.',
      en: 'Gene synthesis and the genetic code are basic to biotechnology.',
    },
  },
  {
    id: 'elizabeth-blackburn',
    name: 'Elizabeth Blackburn',
    years: '1948–',
    fieldGroup: 'genetics',
    country: { tr: 'Avustralya · ABD', en: 'Australia · United States' },
    field: { tr: 'Moleküler genetik · Telomerler', en: 'Molecular genetics · Telomeres' },
    bio: {
      tr: 'Tasmanya’da doğdu; Melbourne ve Cambridge’de eğitim aldı, Berkeley ve UCSF’de çalıştı.',
      en: 'Born in Tasmania; educated in Melbourne and Cambridge and worked at Berkeley and UCSF.',
    },
    discoveries: [
      { tr: 'Telomerlerin yapısı ve telomeraz enziminin keşfi.', en: 'Telomere structure and discovery of telomerase.' },
      { tr: 'Kromozom uçlarının korunma mekanizması.', en: 'How chromosome ends are protected.' },
    ],
    contribution: {
      tr: '2009 Nobel Fizyoloji veya Tıp Ödülü’nü Greider ve Szostak ile paylaştı; hücre yaşlanmasının genetik temelini gösterdi.',
      en: 'Shared the 2009 Nobel Prize in Physiology or Medicine with Greider and Szostak and showed the genetic basis of cell aging.',
    },
    legacy: {
      tr: 'Telomer araştırmaları yaşlanma ve kanser biyolojisinin merkezindedir.',
      en: 'Telomere research is central to aging and cancer biology.',
    },
  },
  {
    id: 'carol-greider',
    name: 'Carol Greider',
    years: '1961–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler biyoloji · Telomeraz', en: 'Molecular biology · Telomerase' },
    bio: {
      tr: 'California’da doğdu; Berkeley’de doktora yaparken telomeraz enzimini inceledi.',
      en: 'Born in California; studied telomerase during her PhD at Berkeley.',
    },
    discoveries: [
      { tr: 'Telomeraz enziminin keşfi (1984).', en: 'Discovery of the telomerase enzyme (1984).' },
      { tr: 'Telomer uzunluğunun hücre bölünme sayısını belirlemesi.', en: 'Telomere length controlling cell division limits.' },
    ],
    contribution: {
      tr: '2009 Nobel Fizyoloji veya Tıp Ödülü’nü Blackburn ve Szostak ile paylaştı; telomerazın kromozom uçlarını uzattığını gösterdi.',
      en: 'Shared the 2009 Nobel Prize in Physiology or Medicine with Blackburn and Szostak; showed telomerase extends chromosome ends.',
    },
    legacy: {
      tr: 'Kök hücre ve kanser araştırmaları telomeraz üzerinden ilerler.',
      en: 'Stem cell and cancer research advances through telomerase.',
    },
  },
  {
    id: 'craig-mello',
    name: 'Craig Mello',
    years: '1960–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'RNA biyolojisi · Gen susturma', en: 'RNA biology · Gene silencing' },
    bio: {
      tr: 'New Haven’da doğdu; Brown ve Harvard’da biyoloji eğitimi aldı, Massachusetts Üniversitesi’nde çalıştı.',
      en: 'Born in New Haven; studied biology at Brown and Harvard and worked at the University of Massachusetts.',
    },
    discoveries: [
      { tr: 'RNA interferans (RNAi) mekanizmasının keşfi (1998).', en: 'Discovery of RNA interference (RNAi, 1998).' },
      { tr: 'Çift iplikli RNA’nın gen susturması.', en: 'Gene silencing by double-stranded RNA.' },
    ],
    contribution: {
      tr: '2006 Nobel Fizyoloji veya Tıp Ödülü’nü Andrew Fire ile paylaştı; gen anlatımını susturan doğal mekanizmayı buldu.',
      en: 'Shared the 2006 Nobel Prize in Physiology or Medicine with Andrew Fire for finding the natural gene-silencing mechanism.',
    },
    legacy: {
      tr: 'RNAi bugün ilaç geliştirmede ve gen fonksiyonu çalışmalarında kullanılır.',
      en: 'RNAi is now used in drug development and gene function studies.',
    },
  },
  {
    id: 'andrew-fire',
    name: 'Andrew Fire',
    years: '1959–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Moleküler genetik · RNA', en: 'Molecular genetics · RNA' },
    bio: {
      tr: 'Palo Alto’da doğdu; MIT ve Stanford’da eğitim aldı, Carnegie Enstitüsü ve Stanford’da çalıştı.',
      en: 'Born in Palo Alto; educated at MIT and Stanford and worked at the Carnegie Institution and Stanford.',
    },
    discoveries: [
      { tr: 'RNA interferans mekanizması (Mello ile, 1998).', en: 'The RNA interference mechanism (with Mello, 1998).' },
      { tr: 'GenDüzenlenmesinde küçük RNA’ların rolü.', en: 'The role of small RNAs in gene regulation.' },
    ],
    contribution: {
      tr: '2006 Nobel Fizyoloji veya Tıp Ödülü’nü Mello ile paylaştı; hücrenin kendi RNA’sını tanıyıp susturmasını keşfetti.',
      en: 'Shared the 2006 Nobel Prize in Physiology or Medicine with Mello and discovered how cells recognize and silence their own RNA.',
    },
    legacy: {
      tr: 'RNAi teknolojisi moleküler biyolojinin standart aracıdır.',
      en: 'RNAi technology is a standard tool of molecular biology.',
    },
  },
  {
    id: 'shinya-yamanaka',
    name: 'Shinya Yamanaka',
    years: '1962–',
    fieldGroup: 'genetics',
    country: { tr: 'Japonya', en: 'Japan' },
    field: { tr: 'Kök hücre biyolojisi · Yeniden programlama', en: 'Stem cell biology · Reprogramming' },
    bio: {
      tr: 'Osaka’da doğdu; Kobe’de tıp okudu, Glasgow ve San Francisco’da araştırma yaptı, Kyoto Üniversitesi’nde çalıştı.',
      en: 'Born in Osaka; studied medicine in Kobe, researched in Glasgow and San Francisco, and worked at Kyoto University.',
    },
    discoveries: [
      { tr: 'iPS hücrelerinin (uyarılmış pluripotent kök hücre) üretilmesi (2006).', en: 'Creation of iPS (induced pluripotent stem) cells (2006).' },
      { tr: 'Dört genle yetişkin hücrenin kök hücreye dönüştürülmesi.', en: 'Reprogramming adult cells to stem cells with four genes.' },
    ],
    contribution: {
      tr: '2012 Nobel Fizyoloji veya Tıp Ödülü’nü John Gurdon ile paylaştı; embriyo kullanmadan kök hücre elde etmenin yolunu açtı.',
      en: 'Shared the 2012 Nobel Prize in Physiology or Medicine with John Gurdon and opened a way to make stem cells without embryos.',
    },
    legacy: {
      tr: 'iPS hücreleri doku onarımı ve hastalık modellerinde devrim yarattı.',
      en: 'iPS cells revolutionized tissue repair and disease modeling.',
    },
  },
  {
    id: 'john-gurdon',
    name: 'John Gurdon',
    years: '1933–',
    fieldGroup: 'genetics',
    country: { tr: 'İngiltere', en: 'England' },
    field: { tr: 'Gelişim biyolojisi · Hücre çekirdeği', en: 'Developmental biology · Cell nuclei' },
    bio: {
      tr: 'İngiltere’de doğdu; Oxford’da zooloji okudu ve Cambridge’de gelişim biyolojisi çalıştı.',
      en: 'Born in England; studied zoology at Oxford and developmental biology at Cambridge.',
    },
    discoveries: [
      { tr: 'Kurbağa yumurtasında çekirdek nakliyle klonlama (1962).', en: 'Cloning by nuclear transfer in frog eggs (1962).' },
      { tr: 'Yetişkin hücre çekirdeğinin tam bir organizma oluşturabildiğinin gösterilmesi.', en: 'Showing adult cell nuclei can create a whole organism.' },
    ],
    contribution: {
      tr: '2012 Nobel Fizyoloji veya Tıp Ödülü’nü Yamanaka ile paylaştı; hücre farklılaşmasının geri döndürülebilir olduğunu gösterdi.',
      en: 'Shared the 2012 Nobel Prize in Physiology or Medicine with Yamanaka and showed cell differentiation is reversible.',
    },
    legacy: {
      tr: 'Klonlama ve yeniden programlama araştırmalarının bilimsel temelidir.',
      en: 'The scientific base of cloning and reprogramming research.',
    },
  },
  {
    id: 'herbert-boyer',
    name: 'Herbert Boyer',
    years: '1936–',
    fieldGroup: 'genetics',
    country: { tr: 'ABD', en: 'United States' },
    field: { tr: 'Biyoteknoloji · Rekombinant DNA', en: 'Biotechnology · Recombinant DNA' },
    bio: {
      tr: 'Pennsylvania’da doğdu; UCSF’de biyokimya ve biyofizik profesörü olarak çalıştı.',
      en: 'Born in Pennsylvania; worked as a professor of biochemistry and biophysics at UCSF.',
    },
    discoveries: [
      { tr: 'Rekombinant DNA ile insan insülininin bakteride üretilmesi.', en: 'Producing human insulin in bacteria by recombinant DNA.' },
      { tr: 'Genentech biyoteknoloji şirketinin kurulması (1976).', en: 'Co-founding the biotech company Genentech (1976).' },
    ],
    contribution: {
      tr: 'Stanley Cohen ile birlikte genetik mühendisliğinin ilk ticari uygulamalarını gösterdi.',
      en: 'With Stanley Cohen he demonstrated the first commercial uses of genetic engineering.',
    },
    legacy: {
      tr: 'Biyoteknoloji endüstrisi ve biyoilaçlar onun çalışmalarıyla kuruldu.',
      en: 'The biotech industry and biopharmaceuticals were founded on his work.',
    },
  },
  {
    id: 'susumu-tonegawa',
    name: 'Susumu Tonegawa',
    years: '1939–',
    fieldGroup: 'microbiology',
    country: { tr: 'Japonya · ABD', en: 'Japan · United States' },
    field: { tr: 'İmmünoloji · Moleküler genetik', en: 'Immunology · Molecular genetics' },
    bio: {
      tr: 'Nagoya’da doğdu; Kyoto ve California’da eğitim aldı, Basel ve MIT’de çalıştı.',
      en: 'Born in Nagoya; educated in Kyoto and California and worked in Basel and at MIT.',
    },
    discoveries: [
      { tr: 'Antikor çeşitliliğinin gen yeniden düzenlenmesiyle oluştuğunun gösterilmesi (1976).', en: 'Showing antibody diversity arises from gene rearrangement (1976).' },
      { tr: 'B ve T lenfositlerin gelişim genetiği.', en: 'Developmental genetics of B and T lymphocytes.' },
    ],
    contribution: {
      tr: '1987 Nobel Fizyoloji veya Tıp Ödülü’nü aldı; bağışıklık sisteminin milyonlarca farklı antikoru nasıl ürettiğini çözdü.',
      en: 'Received the 1987 Nobel Prize in Physiology or Medicine for explaining how the immune system makes millions of different antibodies.',
    },
    legacy: {
      tr: 'Bağışıklık genetiği ve aşı araştırmaları onun keşfiyle ilerledi.',
      en: 'Immune genetics and vaccine research advanced through his discovery.',
    },
  },
];
