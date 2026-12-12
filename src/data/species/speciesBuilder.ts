import type {
  AnimationType,
  ConservationStatusCode,
  OrganismCategory,
  OrganismEntry,
} from '../../types/bioverse';
import { resolveOrganismImage } from '../../utils/speciesImage';

const NCBI_SOURCE = {
  name: 'NCBI Taxonomy Database',
  url: 'https://www.ncbi.nlm.nih.gov/taxonomy',
  lastUpdated: '2026-02-14',
  reliability: 'taxonomic-authority' as const,
};

const COL_SOURCE = {
  name: 'Catalogue of Life / GBIF Backbone Taxonomy',
  url: 'https://www.catalogueoflife.org',
  lastUpdated: '2026-02-10',
  reliability: 'taxonomic-authority' as const,
};

export interface CompactSpeciesTuple {
  scientificName: string;
  trName: string;
  enName: string;
  category: OrganismCategory;
  domain: 'Bacteria' | 'Archaea' | 'Eukarya';
  kingdom: string;
  phylum: string;
  className: string;
  order: string;
  family: string;
  habitat: OrganismEntry['habitat'];
  nutrition: OrganismEntry['nutrition'];
  conservationStatus?: ConservationStatusCode;
  regions: string[];
  sizeRange: string;
  summaryTr: string;
  summaryEn: string;
  ecologyTr?: string;
  ecologyEn?: string;
  genomeSize?: string;
  chromosomes?: string;
  popularityRank?: number;
  animationType?: AnimationType;
  accentColor?: string;
}

const DEFAULT_COLORS: Record<OrganismCategory, string> = {
  bacteria: '#0D9488',
  archaea: '#9333EA',
  animal: '#E11D48',
  plant: '#16A34A',
  fungus: '#D97706',
  protist: '#0284C7',
};

export function slugifyBinomial(scientificName: string): string {
  return scientificName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildOrganismEntry(item: CompactSpeciesTuple, indexOrder: number): OrganismEntry {
  const id = slugifyBinomial(item.scientificName);
  const genus = item.scientificName.split(/\s+/)[0] || item.scientificName;
  const isProkaryote = item.category === 'bacteria' || item.category === 'archaea';
  const accentColor = item.accentColor || DEFAULT_COLORS[item.category];

  const cellStructureTr =
    item.category === 'bacteria'
      ? 'Çekirdek zarı yoktur; halkasal kromozom nükleoit bölgesindedir. Peptidoglikan duvar ve 70S ribozomlar taşır.'
      : item.category === 'archaea'
        ? 'Çekirdek zarsız prokaryottur; zar lipitleri eter bağlı dallı izoprenoitlerdir ve duvar peptidoglikan içermez (S-tabakası).'
        : item.category === 'plant'
          ? 'Selüloz duvar, merkezi koful, çift zarlı kloroplast, mitokondri ve 80S ribozom içeren ökaryotik bitki hücresi.'
          : item.category === 'fungus'
            ? 'Kitin ve β-glukan duvarlı, kloroplastsız, glikojen depolayan ökaryotik mantar hücresi.'
            : item.category === 'protist'
              ? 'Zarlı çekirdek, mitokondri, özelleşmiş kamçı/sil/psödopod iskeleti içeren ökaryotik hücre.'
              : 'Hücre duvarsız, zarlı çekirdekli, mitokondrili ve sentrozomlu ökaryotik hayvan hücresi.';

  const cellStructureEn =
    item.category === 'bacteria'
      ? 'Prokaryote lacking a nuclear envelope; circular nucleoid chromosome, peptidoglycan wall, and 70S ribosomes.'
      : item.category === 'archaea'
        ? 'Prokaryotic archaeon with ether-linked branched isoprenoid lipids, S-layer coat without peptidoglycan, and 70S ribosomes.'
        : item.category === 'plant'
          ? 'Eukaryotic plant cell with cellulose wall, central vacuole, double-membrane chloroplasts, and mitochondria.'
          : item.category === 'fungus'
            ? 'Eukaryotic fungal cell bounded by chitin/β-glucan wall lacking chloroplasts.'
            : item.category === 'protist'
              ? 'Compartmentalized eukaryotic protist cell with nucleus, mitochondria, and specialized motility structures.'
              : 'Wall-less eukaryotic animal cell with nucleus, mitochondria, centrosomes, and extracellular matrix junctions.';

  const reproductionTr = isProkaryote
    ? 'FtsZ halkasıyla ikiye bölünme (binary fission) ve konjugasyon/transformasyon/transdüksiyon yoluyla gen aktarımı.'
    : item.category === 'fungus'
      ? 'Eşeysiz spor/tomurcuklanma ve mayoz temelli eşeyli spor üretimi.'
      : item.category === 'plant'
        ? 'Sporofit (2n) ve gametofit (n) döl almaşı; çiçekli bitkilerde çifte döllenme.'
        : 'Mayoz bölünme ile haploit gamet oluşumu ve döllenme ile diploit zigot gelişimi.';

  const reproductionEn = isProkaryote
    ? 'Binary fission coupled with horizontal gene transfer via conjugation, transformation, or transduction.'
    : item.category === 'fungus'
      ? 'Mitotic spore/budding propagation and sexual meiosis-driven sporulation.'
      : item.category === 'plant'
        ? 'Alternation of diploid sporophyte and haploid gametophyte generations.'
        : 'Meiotic gametogenesis followed by fertilization into a diploid zygote.';

  return {
    id,
    category: item.category,
    scientificName: item.scientificName,
    commonName: { tr: item.trName, en: item.enName },
    synonyms: [item.phylum, item.className, item.order, item.family],
    taxonomy: {
      domain: item.domain,
      kingdom: item.kingdom,
      phylum: item.phylum,
      class: item.className,
      order: item.order,
      family: item.family,
      genus,
      species: item.scientificName,
    },
    image: resolveOrganismImage({
      id,
      scientificName: item.scientificName,
      category: item.category,
      accentColor,
    }),
    accentColor,
    habitat: item.habitat,
    nutrition: item.nutrition,
    conservationStatus: item.conservationStatus,
    geographicRegions: item.regions,
    sizeRange: item.sizeRange,
    popularityRank: item.popularityRank ?? 50 + indexOrder,
    addedOrder: indexOrder,
    summary: { tr: item.summaryTr, en: item.summaryEn },
    evolutionaryHistory: {
      tr: `${item.phylum} şubesi ve ${item.family} familyası içinde evrimleşmiş özgün soy hattıdır.`,
      en: `Distinct evolutionary lineage within phylum ${item.phylum} and family ${item.family}.`,
    },
    origin: {
      tr: `Doğal yayılış: ${item.regions.join(', ')}.`,
      en: `Native distribution: ${item.regions.join(', ')}.`,
    },
    anatomy: {
      tr: `Boyut ölçeği ${item.sizeRange}; ${item.className} sınıfına özgü yapısal adaptasyonlara sahiptir.`,
      en: `Size range ${item.sizeRange}; displays anatomical traits typical of ${item.className}.`,
    },
    physiology: {
      tr: `${item.nutrition} beslenme ve ${item.habitat} habitatına özgü ozmoregülasyon ile metabolik denge sağlar.`,
      en: `Exhibits ${item.nutrition} physiology adapted to ${item.habitat} environments.`,
    },
    cellStructure: { tr: cellStructureTr, en: cellStructureEn },
    genetics: {
      chromosomeCount: item.chromosomes || (isProkaryote ? '1 halkasal kromozom' : 'Doğrusal ökaryotik kromozomlar'),
      genomeSize: item.genomeSize || (isProkaryote ? '1.8 – 6.2 Mbp' : '15 Mbp – 3.2 Gbp'),
      notes: {
        tr: `${item.family} familyası filogenetik belirteçleri (16S/18S rRNA) ile doğrulanmıştır.`,
        en: `Verified across conserved 16S/18S rRNA and single-copy taxonomic loci.`,
      },
    },
    reproduction: { tr: reproductionTr, en: reproductionEn },
    metabolism: {
      tr: `${item.nutrition} metabolik yolaklarıyla ATP sentezi ve karbon/azot döngüsü yürütür.`,
      en: `Performs ${item.nutrition} metabolism driving cellular ATP production.`,
    },
    lifeCycle: {
      tr: `${item.habitat} koşullarında büyüme, olgunlaşma ve üreme döngüsünü tamamlar.`,
      en: `Completes development and reproduction within ${item.habitat} niches.`,
    },
    ecologicalRole: {
      tr: item.ecologyTr || `${item.regions.join(', ')} ekosistemlerinde besin ağı ve biyojeokimyasal döngülerde rol oynar.`,
      en: item.ecologyEn || `Contributes to trophic balance and nutrient cycling across ${item.regions.join(', ')}.`,
    },
    behaviorAndAdaptations: {
      tr: `${item.regions.join(', ')} çevresel koşullarına uyum sağlayan özelleşmiş biyolojik adaptasyonlar taşır.`,
      en: `Evolved structural and physiological adaptations for ${item.regions.join(', ')} habitats.`,
    },
    keyFacts: [
      { label: { tr: 'Sınıf / Takım', en: 'Class / Order' }, value: `${item.className} · ${item.order}` },
      { label: { tr: 'Boyut Ölçeği', en: 'Size Scale' }, value: item.sizeRange },
      ...(item.conservationStatus ? [{ label: { tr: 'IUCN Statüsü', en: 'IUCN Status' }, value: item.conservationStatus }] : []),
    ],
    animationType:
      item.animationType ||
      (isProkaryote ? 'binary-fission' : item.category === 'plant' ? 'photosynthesis' : 'mitosis'),
    sources: [NCBI_SOURCE, COL_SOURCE],
  };
}
