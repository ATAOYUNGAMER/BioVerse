import type { VirusEntry } from '../types/bioverse';
import { resolveEntityImage } from '../utils/speciesImage';
import { CATALOG_VIRUSES } from './virusesCatalog';

const ICTV_SOURCE = {
  name: 'ICTV — International Committee on Taxonomy of Viruses',
  url: 'https://ictv.global/taxonomy',
  lastUpdated: '2026-02-01',
  reliability: 'taxonomic-authority' as const,
};

const BASE_VIRUSES: VirusEntry[] = [
  {
    id: 'bacteriophage-t4',
    scientificName: 'Tequatrovirus T4',
    commonName: { tr: 'Bakteriyofaj T4', en: 'Bacteriophage T4'},
    baltimoreGroup: 'Group I (dsDNA)',
    genomeType: 'dsDNA',
    enveloped: false,
    hostRange: ['bacteria'],
    capsidSymmetry: {
      tr: 'Baş-kuyruk kompleksi (ikozahedral baş + kasılabilir helikal kuyruk)',
      en: 'Head-tail complex (prolate icosahedral capsid + contractile tail sheath)',
    },
    sizeNm: '200 nm × 90 nm',
    taxonomy: {
      realm: 'Duplodnaviria',
      kingdom: 'Heunggongvirae',
      phylum: 'Uroviricota',
      class: 'Caudoviricetes',
      family: 'Straboviridae',
      genus: 'Tequatrovirus',
      species: 'Tequatrovirus T4',
    },
    summary: {
      tr: 'Escherichia coli bakterilerini enfekte eden, moleküler şırınga mekanizmasıyla DNA’sını doğrudan bakteri hücresine enjekte eden zarfsız çift iplikli DNA virüsü.',
      en: 'Non-enveloped double-stranded DNA bacteriophage infecting E. coli via a contractile molecular syringe.',
    },
    structureDetails: {
      tr: '169 kbp lineer dsDNA içeren ikozahedral baş, boyun yaka, kasılabilir kuyruk kılıfı, taban plakası ve 6 kuyruk ipliğinden oluşur.',
      en: 'Prolate icosahedral head (169 kbp dsDNA), collar, contractile sheath, hexagonal baseplate, and 6 tail fibers.',
    },
    transmission: {
      tr: 'Sularda ve bağırsak mikrobiyomunda pasif difüzyonla konak bakterinin LPS ve OmpC reseptörlerine tutunur.',
      en: 'Passive diffusion in aqueous environments until tail fibers bind host LPS and OmpC receptors.',
    },
    entryMechanism: {
      tr: 'Kuyruk iplikleri bağlanınca kuyruk kılıfı kasılır, içi boş iğne dış zarı deler ve DNA sitoplazmaya enjekte edilir; kapsid dışarıda kalır.',
      en: 'Baseplate triggers sheath contraction, driving the tail tube through the cell envelope while the empty capsid stays outside.',
    },
    replicationCycle: {
      tr: 'Kesin litik döngü (~25 dk): Konak DNA’sı parçalanır, ~150 yeni faj birleşir ve holin/lizozim ile bakteri patlatılarak (lizis) salınır.',
      en: 'Strictly lytic cycle (~25 min): host DNA degradation, staged phage gene expression, assembly of ~150 virions, and lysis.',
    },
    ecologicalRole: {
      tr: 'Bakteriyel popülasyonları dengeler ve antibiyotik direncine karşı faj terapisi araştırmalarının merkezindedir.',
      en: 'Regulates bacterial biomass and anchors phage therapy research.',
    },
    knownHosts: ['Escherichia coli', 'Shigella spp.'],
    researchHistory: {
      tr: 'Hershey-Chase deneyleri ve genetik kodun üçlü doğasının çözümünde kilit rol oynamıştır.',
      en: 'Central to molecular genetics breakthroughs proving DNA as genetic material and triplet codons.',
    },
    livingStatusDebate: {
      tr: 'Virüsler hücresel yapıya ve bağımsız ATP metabolizmasına sahip olmadıkları için canlı-cansız sınırında zorunlu hücre içi parazit olarak tanımlanır.',
      en: 'Obligate intracellular entities straddling the boundary between chemistry and living cells; inert outside hosts.',
    },
    animationType: 'bacteriophage-cycle',
    sources: [
      ICTV_SOURCE,
      {
        name: 'ViralZone (Swiss Institute of Bioinformatics)',
        url: 'https://viralzone.expasy.org',
        lastUpdated: '2026-01-30',
        reliability: 'peer-reviewed',
      },
    ],
  },
  {
    id: 'sars-cov-2',
    scientificName: 'Betacoronavirus pandemicum',
    commonName: { tr: 'SARS-CoV-2 (Koronavirüs)', en: 'SARS-CoV-2'},
    baltimoreGroup: 'Group IV (+ssRNA)',
    genomeType: '+ssRNA',
    enveloped: true,
    hostRange: ['human', 'animal'],
    capsidSymmetry: {
      tr: 'Helikal nükleokapsid + lipid çift katmanlı zarf ve Spike glikoproteinleri',
      en: 'Helical nucleocapsid enclosed in a lipid bilayer envelope with Spike trimers',
    },
    sizeNm: '80 – 120 nm',
    taxonomy: {
      realm: 'Riboviria',
      kingdom: 'Orthornavirae',
      phylum: 'Pisuviricota',
      class: 'Pisoniviricetes',
      order: 'Nidovirales',
      family: 'Coronaviridae',
      genus: 'Betacoronavirus',
      species: 'Betacoronavirus pandemicum',
    },
    summary: {
      tr: 'İnsan solunum yolu epitelindeki ACE2 reseptörüne Spike (S) proteini ile bağlanan, ~29.9 kb pozitif tek iplikli RNA genomlu zarflı virüs.',
      en: 'Enveloped +ssRNA coronavirus (~29.9 kb) entering human respiratory cells via Spike–ACE2 engagement.',
    },
    structureDetails: {
      tr: 'S, M, E, N yapısal proteinleri ve RNA kopyalama hatalarını azaltan ExoN (nsp14) düzeltme enzimi taşır.',
      en: 'Four structural proteins (S, M, E, N) plus an nsp14 exoribonuclease proofreading domain.',
    },
    transmission: {
      tr: 'Solunum damlacıkları ve aerosoller aracılığıyla bulaşır.',
      en: 'Respiratory droplets and aerosols.',
    },
    entryMechanism: {
      tr: 'Spike RBD bölgesi ACE2 reseptörüne bağlanır; TMPRSS2 proteazı kesimi ile zar füzyonu gerçekleşir ve +ssRNA sitoplazmaya salınır.',
      en: 'Spike binds ACE2; TMPRSS2 cleavage triggers membrane fusion, releasing +ssRNA into the cytosol.',
    },
    replicationCycle: {
      tr: 'Pozitif RNA doğrudan konak ribozomlarında çevrilir; RdRp çift zarlı veziküllerde genomu çoğaltır ve Golgi üzerinden ekzositozla dışarı atılır.',
      en: '+ssRNA is directly translated; RdRp replicates genomes in double-membrane vesicles prior to ER-Golgi exocytosis.',
    },
    ecologicalRole: {
      tr: 'Doğal rezervuarları nalburunlu yarasalardır; zoonotik geçiş mekanizmalarında incelenen başlıca RNA virüsüdür.',
      en: 'Natural reservoirs reside in Rhinolophus bats; key model for zoonotic spillover dynamics.',
    },
    knownHosts: ['Homo sapiens', 'Rhinolophus spp.', 'Odocoileus virginianus'],
    researchHistory: {
      tr: '2019 sonlarında tanımlanmış ve ilk klinik mRNA aşılarının geliştirilmesine ivme kazandırmıştır.',
      en: 'Sequenced in early 2020, catalyzing global clinical deployment of mRNA vaccines.',
    },
    livingStatusDebate: {
      tr: 'Konak hücre dışında metabolik olarak tamamen inerttir.',
      en: 'Metabolically inert outside host epithelia; wholly reliant on host ribosomes.',
    },
    animationType: 'enveloped-virus-cycle',
    sources: [ICTV_SOURCE],
  },
  {
    id: 'hiv-1',
    scientificName: 'Lentivirus humimdef1',
    commonName: { tr: 'HIV-1 (Retrovirüs)', en: 'HIV-1'},
    baltimoreGroup: 'Group VI (ssRNA-RT)',
    genomeType: 'ssRNA-RT',
    enveloped: true,
    hostRange: ['human'],
    capsidSymmetry: {
      tr: 'Koni biçimli p24 kapsid + 2 kopya RNA + ters transkriptaz',
      en: 'Conical p24 capsid containing two +ssRNA copies and reverse transcriptase',
    },
    sizeNm: '~120 nm',
    taxonomy: {
      realm: 'Riboviria',
      kingdom: 'Pararnavirae',
      phylum: 'Artverviricota',
      class: 'Revtraviricetes',
      order: 'Ortervirales',
      family: 'Retroviridae',
      genus: 'Lentivirus',
      species: 'Lentivirus humimdef1',
    },
    summary: {
      tr: 'Ters transkriptaz enzimiyle RNA’dan DNA sentezleyip CD4+ T lenfosit genomuna entegre olan zarflı retrovirüs.',
      en: 'Enveloped retrovirus reverse-transcribing RNA into dsDNA and integrating into CD4+ T-cell chromosomes.',
    },
    structureDetails: {
      tr: 'gp120/gp41 zarf proteinleri, konik p24 kapsid ve RT, IN, PR enzimleri içerir.',
      en: 'gp120/gp41 surface trimers, conical capsid, and RT/IN/PR enzymes.',
    },
    transmission: {
      tr: 'Kan, cinsel temas ve perinatal yollarla bulaşır.',
      en: 'Bloodborne, sexual, and perinatal routes.',
    },
    entryMechanism: {
      tr: 'gp120, CD4 ve CCR5/CXCR4 reseptörlerine bağlanır; gp41 füzyonu sağlar.',
      en: 'gp120 binds CD4 and CCR5/CXCR4 co-receptors; gp41 fuses viral and plasma membranes.',
    },
    replicationCycle: {
      tr: 'RNA → dsDNA (RT) → Provirüs entegrasyonu (Integraz) → Konak transkripsiyonu → Tomurcuklanma.',
      en: 'Reverse transcription → integrase-mediated proviral insertion → transcription → budding.',
    },
    ecologicalRole: {
      tr: 'SIVcpz kökenlidir; günümüzde kombine antiretroviral tedaviyle (ART) baskılanmaktadır.',
      en: 'Derived from SIVcpz; managed clinically with combination antiretroviral therapy (ART).',
    },
    knownHosts: ['Homo sapiens'],
    researchHistory: {
      tr: '1983’te keşfedilmiş; lentiviral vektörler modern gen tedavisinin temelini oluşturmuştur.',
      en: 'Isolated in 1983; lentiviral biology now underpins modern CAR-T and gene therapy vectors.',
    },
    livingStatusDebate: {
      tr: 'Hücre dışı bağımsız canlılık özelliği taşımayan zorunlu hücre içi parazittir.',
      en: 'Obligate intracellular retro-element lacking autonomous translation.',
    },
    animationType: 'enveloped-virus-cycle',
    sources: [ICTV_SOURCE],
  },
  {
    id: 'tobacco-mosaic-virus',
    scientificName: 'Tobamovirus tabaci',
    commonName: { tr: 'Tütün Mozaik Virüsü (TMV)', en: 'Tobacco Mosaic Virus (TMV)'},
    baltimoreGroup: 'Group IV (+ssRNA)',
    genomeType: '+ssRNA',
    enveloped: false,
    hostRange: ['plant'],
    capsidSymmetry: {
      tr: '2.130 protein alt birimli sert helikal çubuk kapsid',
      en: 'Rigid helical rod composed of 2,130 coat protein subunits',
    },
    sizeNm: '300 nm × 18 nm',
    taxonomy: {
      realm: 'Riboviria',
      kingdom: 'Orthornavirae',
      phylum: 'Kitrinoviricota',
      class: 'Alsuviricetes',
      order: 'Martellivirales',
      family: 'Virgaviridae',
      genus: 'Tobamovirus',
      species: 'Tobamovirus tabaci',
    },
    summary: {
      tr: 'Tarihte keşfedilen ilk virüs; bitki yapraklarında mozaik lekelere yol açan zarfsız helikal +ssRNA bitki virüsüdür.',
      en: 'First virus discovered in history (1892/1898); non-enveloped helical plant virus spreading through plasmodesmata.',
    },
    structureDetails: {
      tr: 'Zarfsız, ısıya dayanıklı çubuk kapsid içinde 6.4 kb +ssRNA taşır.',
      en: 'Non-enveloped heat-stable rod capsid enclosing a ~6.4 kb +ssRNA genome.',
    },
    transmission: {
      tr: 'Mekanik temas ve yaralanmış yaprak dokusu üzerinden bulaşır.',
      en: 'Mechanical contact and agricultural tool transmission.',
    },
    entryMechanism: {
      tr: 'Hücre duvarındaki mikro-yaralardan girer ve hareket proteiniyle (MP) plazmodesmalardan komşu bitki hücrelerine geçer.',
      en: 'Enters via mechanical micro-wounds and moves cell-to-cell across plasmodesmata.',
    },
    replicationCycle: {
      tr: 'Sitoplazmada viral replikaz çevrilir ve kapsid proteinleri +ssRNA çevresinde kendiliğinden birleşir (self-assembly).',
      en: 'Cytoplasmic translation of viral replicase followed by spontaneous capsid self-assembly.',
    },
    ecologicalRole: {
      tr: 'Solanaceae bitkilerini enfekte eder; nanobiyoteknolojide protein iskele olarak da kullanılır.',
      en: 'Infects Solanaceae plants; used in bionanotechnology as nanoscale scaffolds.',
    },
    knownHosts: ['Nicotiana tabacum', 'Solanum lycopersicum'],
    researchHistory: {
      tr: 'Ivanovsky (1892) ve Beijerinck (1898) tarafından keşfedilmiş, Stanley (1935) tarafından kristalize edilmiştir.',
      en: 'Discovered by Ivanovsky & Beijerinck; first virus crystallized by Wendell Stanley (1935).',
    },
    livingStatusDebate: {
      tr: 'Kimyasal kristaller gibi saflaştırılabilmesi canlılık tanımını sorgulatan ilk bulgu olmuştur.',
      en: 'Crystallizability placed TMV at the chemistry–biology frontier.',
    },
    animationType: 'enveloped-virus-cycle',
    sources: [ICTV_SOURCE],
  },
  {
    id: 'influenza-a',
    scientificName: 'Alphainfluenzavirus influenzae',
    commonName: { tr: 'İnfluenza A Virüsü', en: 'Influenza A Virus'},
    baltimoreGroup: 'Group V (-ssRNA)',
    genomeType: '-ssRNA',
    enveloped: true,
    hostRange: ['human', 'animal'],
    capsidSymmetry: {
      tr: '8 segmentli negatif RNA genomu + HA ve NA yüzey glikoproteinli lipid zarf',
      en: '8-segment -ssRNA helical RNP inside an envelope studded with HA and NA spikes',
    },
    sizeNm: '80 – 120 nm',
    taxonomy: {
      realm: 'Riboviria',
      kingdom: 'Orthornavirae',
      phylum: 'Negarnaviricota',
      class: 'Insthoviricetes',
      order: 'Articulavirales',
      family: 'Orthomyxoviridae',
      genus: 'Alphainfluenzavirus',
      species: 'Alphainfluenzavirus influenzae',
    },
    summary: {
      tr: '8 parçalı -ssRNA genomu ile antijenik kayma yapabilen ve çoğu RNA virüsünden farklı olarak konak çekirdeğinde çoğalan zarflı virüs.',
      en: 'Segmented -ssRNA orthomyxovirus replicating inside the host nucleus and capable of antigenic shift via segment reassortment.',
    },
    structureDetails: {
      tr: 'Hemaglutinin (HA) girişte, Nöraminidaz (NA) çıkışta, M2 iyon kanalı ise zarf soyulmasında görev alır.',
      en: 'Hemagglutinin (HA) mediates attachment, Neuraminidase (NA) enables release, M2 proton channel triggers uncoating.',
    },
    transmission: {
      tr: 'Solunum damlacıkları ve aerosoller yoluyla bulaşır.',
      en: 'Respiratory aerosols and droplets.',
    },
    entryMechanism: {
      tr: 'HA sialik asit reseptörüne bağlanır; endozom asidifikasyonuyla zar füzyonu gerçekleşir.',
      en: 'HA binds sialic acid; endosomal acidification triggers membrane fusion.',
    },
    replicationCycle: {
      tr: '-ssRNA segmentleri konak çekirdeğine taşınır, viral RdRp tarafından kopyalanır ve hücre zarından tomurcuklanarak salınır.',
      en: 'RNP segments enter the nucleus for viral RdRp replication, then bud from the plasma membrane.',
    },
    ecologicalRole: {
      tr: 'Yabani su kuşları doğal rezervuarıdır.',
      en: 'Wild waterfowl act as the natural ecological reservoir.',
    },
    knownHosts: ['Homo sapiens', 'Anas platyrhynchos', 'Sus domesticus'],
    researchHistory: {
      tr: '1933’te izole edilmiştir; küresel sürveyansla mevsimsel aşılar her yıl güncellenir.',
      en: 'Isolated in 1933; continuous global surveillance informs annual vaccine formulations.',
    },
    livingStatusDebate: {
      tr: 'Konak hücresi dışında metabolik aktivite göstermez.',
      en: 'Inert outside host epithelial cells.',
    },
    animationType: 'enveloped-virus-cycle',
    sources: [ICTV_SOURCE],
  },
  {
    id: 'rotavirus-a',
    scientificName: 'Rotavirus alphagastroenteritidis',
    commonName: { tr: 'Rotavirüs A (dsRNA)', en: 'Rotavirus A'},
    baltimoreGroup: 'Group III (dsRNA)',
    genomeType: 'dsRNA',
    enveloped: false,
    hostRange: ['human', 'animal'],
    capsidSymmetry: {
      tr: 'Zarfsız üç katmanlı ikozahedral tekerlek biçimli kapsid',
      en: 'Non-enveloped triple-layered icosahedral wheel-like capsid',
    },
    sizeNm: '~75 nm',
    taxonomy: {
      realm: 'Riboviria',
      kingdom: 'Orthornavirae',
      phylum: 'Duplornaviricota',
      class: 'Resentoviricetes',
      order: 'Reovirales',
      family: 'Sedoreoviridae',
      genus: 'Rotavirus',
      species: 'Rotavirus alphagastroenteritidis',
    },
    summary: {
      tr: '11 parçalı çift iplikli RNA (dsRNA) genomunu üç katmanlı protein kabuk içinde koruyan zarfsız enterik virüs.',
      en: 'Non-enveloped segmented dsRNA virus protected by a triple-layered capsid.',
    },
    structureDetails: {
      tr: 'VP2, VP6, VP4/VP7 protein katmanları mide asidine karşı dayanıklılık sağlar.',
      en: 'Triple protein shell (VP2/VP6/VP4/VP7) withstands gastric acidity.',
    },
    transmission: {
      tr: 'Fekal-oral yolla bulaşır.',
      en: 'Fecal-oral route.',
    },
    entryMechanism: {
      tr: 'Tripsin VP4’ü aktifleştirir; dış kabuk soyulunca çift katmanlı transkripsiyon parçacığı sitoplazmaya girer.',
      en: 'Trypsin primes VP4; uncoating releases transcriptionally active double-layered particles.',
    },
    replicationCycle: {
      tr: 'Kapsid içindeki viral RdRp, dsRNA’dan +mRNA sentezler ve sitoplazmik viroplazmalarda yeni segmentleri paketler.',
      en: 'Viral RdRp inside the particle transcribes +mRNA from dsRNA inside cytoplasmic viroplasms.',
    },
    ecologicalRole: {
      tr: 'Memeli ve kuş bağırsak epitelini enfekte eder; oral aşılarla ağır hastalık oranı azaltılmıştır.',
      en: 'Infects intestinal enterocytes; oral vaccines sharply reduced global severe gastroenteritis.',
    },
    knownHosts: ['Homo sapiens', 'Bos taurus', 'Sus domesticus'],
    researchHistory: {
      tr: '1973’te Ruth Bishop tarafından keşfedilmiştir.',
      en: 'Discovered in 1973 by Ruth Bishop.',
    },
    livingStatusDebate: {
      tr: 'Konak ribozomlarına bağımlı hücresel olmayan viriondur.',
      en: 'Acellular virion dependent on host translation.',
    },
    animationType: 'bacteriophage-cycle',
    sources: [ICTV_SOURCE],
  },
];

// Katalogdaki bazı kısaltılmış bilimsel adlar NCBI Taxonomy'de bulunmaz; bu virüsler için NCBI'da geçerli sorguyu kullan.
const NCBI_QUERY_OVERRIDES: Record<string, string> = {
  'Coronaviridae SARS1': 'Severe acute respiratory syndrome-related coronavirus',
  'Baculovirus autographacalifornica': 'Autographa californica nucleopolyhedrovirus',
  'Iridovirus armadillidium': 'Armadillidium vulgare iridescent virus',
  'Siphovirus Phi29': 'Bacillus phage phi29',
  'Megavirus chilensis': 'Megavirus chiliensis',
};

const seenVirusIds = new Set<string>();
const seenVirusNames = new Set<string>();

export const VIRUSES: VirusEntry[] = [
  ...BASE_VIRUSES.map((v, i) => ({ ...v, popularityRank: v.popularityRank ?? i + 1 })),
  ...CATALOG_VIRUSES,
]
  .filter((v) => {
    const id = v.id.trim().toLowerCase();
    const sci = v.scientificName.trim().toLowerCase();
    if (seenVirusIds.has(id) || seenVirusNames.has(sci)) return false;
    seenVirusIds.add(id);
    seenVirusNames.add(sci);
    return true;
  })
  .map((v) => ({
    ...v,
    ncbiQuery: v.ncbiQuery ?? NCBI_QUERY_OVERRIDES[v.scientificName],
    image: resolveEntityImage('virus', { id: v.id, label: v.commonName.en }),
  }));

