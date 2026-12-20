import type { GlossaryTerm } from '../types/bioverse';

export const GLOSSARY_MORE_A: GlossaryTerm[] = [
  {
    id: 'osmosis',
    term: { tr: 'Osmoz', en: 'Osmosis' },
    scientificRoot: 'Gr. osmos (push)',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'Su moleküllerinin seçici geçirgen zardan, çözünen madde derişiminin düşük olduğu taraftan yüksek olduğu tarafa doğru net geçişi.',
      en: 'Net diffusion of water across a selectively permeable membrane from a region of lower solute concentration to higher solute concentration.',
    },
  },
  {
    id: 'diffusion',
    term: { tr: 'Difüzyon', en: 'Diffusion' },
    scientificRoot: 'Lat. diffusio',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'Moleküllerin enerji harcamadan, derişimlerinin yüksek olduğu ortamdan düşük olduğu ortama doğru rastgele hareketle yayılması.',
      en: 'Passive net movement of molecules from higher to lower concentration driven by random thermal motion.',
    },
  },
  {
    id: 'active-transport',
    term: { tr: 'Aktif Taşıma', en: 'Active Transport' },
    scientificRoot: 'ATP-dependent transport',
    category: 'Hücre Biyolojisi',
    definition: {
      tr: 'İyon veya moleküllerin derişim gradyanına ters yönde, ATP gibi enerji kullanılarak zar proteinleri aracılığıyla taşınması.',
      en: 'Energy-requiring movement of solutes across a membrane against their concentration gradient, mediated by transport proteins.',
    },
  },
  {
    id: 'plasmolysis',
    term: { tr: 'Plazmoliz', en: 'Plasmolysis' },
    scientificRoot: 'Gr. plasma + lysis',
    category: 'Botanik',
    definition: {
      tr: 'Bitki hücresinin hipertonik ortamda su kaybederek sitoplazmasının hücre çeperinden ayrılması.',
      en: 'Shrinking of a plant cell’s protoplast away from the cell wall due to water loss in a hypertonic solution.',
    },
  },
  {
    id: 'turgor-pressure',
    term: { tr: 'Turgor Basıncı', en: 'Turgor Pressure' },
    scientificRoot: 'Lat. turgere (to swell)',
    category: 'Botanik',
    definition: {
      tr: 'Bitki hücresinin su alıp çepere karşı oluşturduğu iç basınç; otsu bitkilerin dik durmasını sağlar.',
      en: 'Internal hydrostatic pressure of a plant cell pushing its plasma membrane against the cell wall, keeping herbaceous plants upright.',
    },
  },
  {
    id: 'transcription',
    term: { tr: 'Transkripsiyon (Yazılım)', en: 'Transcription' },
    scientificRoot: 'Lat. transcribere',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'DNA’daki gen dizisinin RNA polimeraz enzimiyle kalıp iplikten tamamlayıcı mRNA’ya kopyalanması.',
      en: 'RNA polymerase–catalyzed synthesis of a complementary mRNA strand from a DNA template.',
    },
  },
  {
    id: 'translation',
    term: { tr: 'Translasyon (Çeviri)', en: 'Translation' },
    scientificRoot: 'Lat. translatio',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'Ribozomlarda mRNA kodonlarının tRNA’lardaki antikodonlarla eşleşerek amino asit zincirine dönüştürülmesi.',
      en: 'Ribosome-mediated decoding of mRNA codons by tRNA anticodons into a polypeptide chain.',
    },
  },
  {
    id: 'replication',
    term: { tr: 'Replikasyon (DNA Kopyalanması)', en: 'DNA Replication' },
    scientificRoot: 'Lat. replicare',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'Hücre bölünmesi öncesinde çift sarmalın yarı korunumlu biçimde iki özdeş DNA molekülüne kopyalanması.',
      en: 'Semiconservative duplication of a DNA double helix into two identical copies before cell division.',
    },
  },
  {
    id: 'codon',
    term: { tr: 'Kodon', en: 'Codon' },
    scientificRoot: 'Genetik şifre birimi',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'mRNA üzerinde belirli bir amino asidi veya dur sinyalini belirleyen üç nükleotitten oluşan birim.',
      en: 'Triplet of mRNA nucleotides specifying one amino acid or a stop signal during translation.',
    },
  },
  {
    id: 'intron-exon',
    term: { tr: 'İntron ve Ekzon', en: 'Intron & Exon' },
    scientificRoot: 'RNA splicing',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'Ökaryot genlerinde protein kodlayan bölümler (ekzon) ile transkripsiyon sonrası RNA kırpılmasıyla çıkarılan kodlamayan bölümler (intron).',
      en: 'Coding segments (exons) and non-coding intervening sequences (introns) removed from pre-mRNA by splicing.',
    },
  },
  {
    id: 'rna-splicing',
    term: { tr: 'RNA Kırpılması (Splicing)', en: 'RNA Splicing' },
    scientificRoot: 'Spliceosome',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'Ön-mRNA’dan intronların çıkarılıp ekzonların birleştirilmesi; alternatif kırpılma tek genden farklı proteinler üretir.',
      en: 'Removal of introns and joining of exons in pre-mRNA; alternative splicing lets one gene encode multiple proteins.',
    },
  },
  {
    id: 'promoter',
    term: { tr: 'Promotör', en: 'Promoter' },
    scientificRoot: 'Lat. promovere',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'Genin başlangıcında yer alan, RNA polimerazın bağlanıp transkripsiyonu başlattığı DNA dizisi.',
      en: 'DNA sequence upstream of a gene where RNA polymerase binds to initiate transcription.',
    },
  },
  {
    id: 'operon',
    term: { tr: 'Operon', en: 'Operon' },
    scientificRoot: 'Jacob & Monod (1961)',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'Bakterilerde aynı promotörden birlikte transkribe edilen ilgili gen grubu (ör. laktoz operonu).',
      en: 'Cluster of bacterial genes transcribed together from a single promoter, such as the lac operon.',
    },
  },
  {
    id: 'plasmid',
    term: { tr: 'Plazmit', en: 'Plasmid' },
    scientificRoot: 'Bakteriyel ekstrakromozomal DNA',
    category: 'Biyoteknoloji',
    definition: {
      tr: 'Bakterilerde kromozom dışında bulunan, bağımsız çoğalabilen küçük halkasal DNA; gen aktarımında vektör olarak kullanılır.',
      en: 'Small extrachromosomal circular DNA in bacteria that replicates independently and serves as a vector in genetic engineering.',
    },
  },
  {
    id: 'restriction-enzyme',
    term: { tr: 'Restriksiyon Enzimi', en: 'Restriction Enzyme' },
    scientificRoot: 'Bakteriyel savunma sistemi',
    category: 'Biyoteknoloji',
    definition: {
      tr: 'Bakterilerde faj DNA’sını parçalayan, belirli palindromik dizileri tanıyıp kesen enzimler; gen klonlamada kullanılır.',
      en: 'Bacterial endonuclease that cuts DNA at specific palindromic recognition sequences, used in cloning.',
    },
  },
  {
    id: 'polymerase-chain-reaction',
    term: { tr: 'PCR (Polimeraz Zincir Tepkimesi)', en: 'Polymerase Chain Reaction' },
    scientificRoot: 'Kary Mullis (1983)',
    category: 'Biyoteknoloji',
    definition: {
      tr: 'Isıl döngülerle DNA’nın belirli bir bölgesini milyonlarca kez enzimatik olarak çoğaltma yöntemi.',
      en: 'Molecular technique amplifying a specific DNA segment millions of times through repeated thermal cycles.',
    },
  },
  {
    id: 'gel-electrophoresis',
    term: { tr: 'Jel Elektroforezi', en: 'Gel Electrophoresis' },
    scientificRoot: 'Gr. elektron + phoresis',
    category: 'Biyoteknoloji',
    definition: {
      tr: 'Yüklü moleküllerin (DNA, RNA, protein) elektrik alanında boyutlarına göre jel içinde ayrılması.',
      en: 'Technique separating charged molecules such as DNA or proteins by size through a gel matrix under an electric field.',
    },
  },
  {
    id: 'sanger-sequencing',
    term: { tr: 'Sanger Dizileme', en: 'Sanger Sequencing' },
    scientificRoot: 'Frederick Sanger (1977)',
    category: 'Biyoteknoloji',
    definition: {
      tr: 'Zincir sonlanması yöntemiyle DNA’daki nükleotid dizisini belirleyen klasik dizi analizi tekniği.',
      en: 'Chain-termination method for determining nucleotide sequences using fluorescently labeled dideoxynucleotides.',
    },
  },
  {
    id: 'gene-therapy',
    term: { tr: 'Gen Tedavisi', en: 'Gene Therapy' },
    scientificRoot: 'Gen aktarımı',
    category: 'Biyoteknoloji',
    definition: {
      tr: 'Hatalı veya eksik genlerin vektörlerle çalışan kopyalarla değiştirilmesi ya da düzeltilmesi yoluyla hastalığı tedavi etme yaklaşımı.',
      en: 'Therapeutic approach delivering functional copies of genes or editing defective genes via viral or synthetic vectors.',
    },
  },
  {
    id: 'monoclonal-antibody',
    term: { tr: 'Monoklonal Antikor', en: 'Monoclonal Antibody' },
    scientificRoot: 'Klonlanmış B hücresi',
    category: 'İmmünoloji',
    definition: {
      tr: 'Tek bir B hücresi klonundan üretilen ve yalnızca belirli bir antijen epitopuna bağlanan özdeş antikorlar.',
      en: 'Identical antibodies produced from a single B-cell clone that bind one specific antigen epitope.',
    },
  },
  {
    id: 'antigen-antibody',
    term: { tr: 'Antijen–Antikor Tepkimesi', en: 'Antigen–Antibody Binding' },
    scientificRoot: 'Specific immune recognition',
    category: 'İmmünoloji',
    definition: {
      tr: 'Bağışıklık sistemi antikorlarının yabancı bir antijenin epitopuna kilitle-anahtar uyumuyla özgül bağlanması.',
      en: 'Lock-and-key specific binding of an antibody’s variable region to an epitope on a foreign antigen.',
    },
  },
  {
    id: 'phagocytosis',
    term: { tr: 'Fagositoz', en: 'Phagocytosis' },
    scientificRoot: 'Gr. phagein + kytos',
    category: 'İmmünoloji',
    definition: {
      tr: 'Makrofaj ve nötrofillerin bakterileri veya hücre kalıntılarını yalancı ayaklarla sarıp içine alarak sindirmesi.',
      en: 'Engulfment and destruction of bacteria or debris by macrophages and neutrophils via pseudopod extension.',
    },
  },
  {
    id: 'inflammation',
    term: { tr: 'İnflamasyon (İltihap)', en: 'Inflammation' },
    scientificRoot: 'Lat. inflammare',
    category: 'İmmünoloji',
    definition: {
      tr: 'Doku hasarına karşı kılcal damarların genişlemesi, kızarıklık, ısı, şişlik ve ağrıyla kendini gösteren doğuştan bağışıklık yanıtı.',
      en: 'Innate immune response to tissue injury marked by vasodilation, heat, swelling, redness, and pain.',
    },
  },
  {
    id: 'vaccine',
    term: { tr: 'Aşı', en: 'Vaccine' },
    scientificRoot: 'Lat. vacca (cow), Jenner 1796',
    category: 'İmmünoloji',
    definition: {
      tr: 'Zayıflatılmış, ölü veya parça antijen içeren, bağışıklık sistemini bellek hücreleri oluşturarak hazırlayan biyolojik ürün.',
      en: 'Biological preparation of weakened, killed, or subunit antigens that induces immunological memory without disease.',
    },
  },
  {
    id: 'histone',
    term: { tr: 'Histon', en: 'Histone' },
    scientificRoot: 'Gr. histos (tissue)',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'DNA’nın etrafına sarıldığı, pozitif yüklü bazik proteinlerden oluşan ve kromatinin temel yapı birimi nükleozomu oluşturan proteinler.',
      en: 'Positively charged basic proteins around which DNA wraps to form nucleosomes, the basic units of chromatin.',
    },
  },
  {
    id: 'nucleosome',
    term: { tr: 'Nükleozom', en: 'Nucleosome' },
    scientificRoot: 'Kromatin birimi',
    category: 'Moleküler Genetik',
    definition: {
      tr: 'DNA’nın bir histon oktameri etrafına yaklaşık 1,65 tur sarılmasıyla oluşan “boncuk” yapısı.',
      en: 'Unit of chromatin consisting of about 147 base pairs of DNA wrapped ~1.65 turns around a histone octamer.',
    },
  },
  {
    id: 'mutation',
    term: { tr: 'Mutasyon', en: 'Mutation' },
    scientificRoot: 'Lat. mutare (to change)',
    category: 'Genetik',
    definition: {
      tr: 'DNA dizisinde radyasyon, kimyasal veya kopyalama hatasıyla oluşan kalıcı değişiklik.',
      en: 'Heritable change in DNA sequence caused by replication errors or mutagens.',
    },
  },
  {
    id: 'point-mutation',
    term: { tr: 'Nokta Mutasyonu', en: 'Point Mutation' },
    scientificRoot: 'Tek baz değişimi',
    category: 'Genetik',
    definition: {
      tr: 'Tek bir nükleotidin değişmesiyle oluşan, sessiz (sessiz), yanlış anlamlı veya anlamsız (dur kodonu) sonuç doğurabilen mutasyon.',
      en: 'Single-nucleotide change that may be silent, missense, or nonsense depending on the affected codon.',
    },
  },
  {
    id: 'frameshift-mutation',
    term: { tr: 'Çerçeve Kayması Mutasyonu', en: 'Frameshift Mutation' },
    scientificRoot: 'İnsersiyon/delesyon',
    category: 'Genetik',
    definition: {
      tr: 'Üçün katı olmayan baz eklenmesi veya çıkarılmasının okuma çerçevesini kaydırarak sonraki tüm kodonları değiştirmesi.',
      en: 'Insertion or deletion of a number of nucleotides not divisible by three, altering the downstream reading frame.',
    },
  },
  {
    id: 'allele',
    term: { tr: 'Alel', en: 'Allele' },
    scientificRoot: 'Gr. allelon (each other)',
    category: 'Genetik',
    definition: {
      tr: 'Bir genin kromozomda aynı lokusta bulunan farklı biçimlerinden her biri.',
      en: 'One of the alternative forms of a gene occupying the same locus on homologous chromosomes.',
    },
  },
  {
    id: 'genotype-phenotype',
    term: { tr: 'Genotip ve Fenotip', en: 'Genotype & Phenotype' },
    scientificRoot: 'Gen + tip',
    category: 'Genetik',
    definition: {
      tr: 'Genotip bir bireyin kalıtsal alel bileşimi; fenotip ise bu donanımın çevreyle etkileşiminden ortaya çıkan gözlenebilir özelliklerdir.',
      en: 'Genotype is an organism’s inherited allele combination; phenotype is the observable trait resulting from gene–environment interactions.',
    },
  },
  {
    id: 'dominance',
    term: { tr: 'Tam, Eksik ve Eş Baskınlık', en: 'Dominance (Complete, Incomplete, Codominance)' },
    scientificRoot: 'Mendel kalıtımı',
    category: 'Genetik',
    definition: {
      tr: 'Heterozigotta bir alelin diğerini bastırması (tam), ara nitelik doğması (eksik) veya iki alelin birlikte aynı güçte ifade edilmesi (eş baskınlık).',
      en: 'Relationship between alleles where one masks the other (complete), an intermediate trait appears (incomplete), or both are fully expressed (codominant).',
    },
  },
  {
    id: 'linked-genes',
    term: { tr: 'Bağlantılı Genler', en: 'Linked Genes' },
    scientificRoot: 'Morgan (1911)',
    category: 'Genetik',
    definition: {
      tr: 'Aynı kromozom üzerinde birbirine yakın konumlanan ve krossing-over sıklığı düşük olduğundan çoğunlukla birlikte kalıtılan genler.',
      en: 'Genes located close together on the same chromosome that tend to be inherited together due to infrequent crossing-over.',
    },
  },
  {
    id: 'polyploidy',
    term: { tr: 'Poliploidi', en: 'Polyploidy' },
    scientificRoot: 'Gr. polys + ploos',
    category: 'Genetik',
    definition: {
      tr: 'Bir hücrenin ikiden fazla tam kromozom seti taşıması; bitkilerde ve bazı hayvanlarda türleşmede önemlidir.',
      en: 'Condition in which a cell contains more than two complete chromosome sets; common in plants and important in speciation.',
    },
  },
  {
    id: 'karyotype',
    term: { tr: 'Karyotip', en: 'Karyotype' },
    scientificRoot: 'Gr. karyon + typos',
    category: 'Genetik',
    definition: {
      tr: 'Bir bireyin kromozomlarının sayı, boyut ve bant desenleriyle düzenlenmiş görüntüsü; kromozomal anöploidileri belirler.',
      en: 'Ordered profile of an individual’s chromosomes by number, size, and banding pattern, used to detect aneuploidies.',
    },
  },
  {
    id: 'genetic-code-degeneracy',
    term: { tr: 'Genetik Şifre ve Kod Tekrarı', en: 'Genetic Code & Degeneracy' },
    scientificRoot: '64 kodon / 20 amino asit',
    category: 'Moleküler Genetik',
    definition: {
      tr: '64 kodonun 20 amino asit ve dur sinyallerini belirlediği evrensel şifre; birden fazla kodonun aynı amino asidi kodlamasına tekrar (yozlaşma) denir.',
      en: 'Universal mapping of 64 codons to 20 amino acids and stop signals, with multiple codons often specifying the same amino acid.',
    },
  },
];
