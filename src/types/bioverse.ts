export type LanguageCode = string;

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  turkishName: string;
  rtl?: boolean;
  coverage: 'full' | 'core-ui' | 'ai-assisted';
}

export type LocalizedString = Record<string, string> & {
  tr: string;
  en: string;
};

export interface ScientificSource {
  name: string;
  url: string;
  lastUpdated: string;
  reliability: 'peer-reviewed' | 'taxonomic-authority' | 'debated';
  note?: LocalizedString;
}

export type BiologySectionId =
  | 'home'
  | 'organisms'
  | 'viruses'
  | 'human-biology'
  | 'cell-molecular'
  | 'genetics'
  | 'ecology'
  | 'biochemistry'
  | 'grade9'
  | 'scientists'
  | 'everyday-biology'
  | 'evolution'
  | 'plant-care'
  | 'discover'
  | 'search'
  | 'tools'
  | 'settings'
  | 'labs'
  | 'biyo-ai';

export interface BiyoAiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  at: number;
}

export type ConservationStatusCode = 'LC' | 'NT' | 'VU' | 'EN' | 'CR' | 'EW' | 'EX' | 'DD' | 'NE';

export type HumanAnatomyLayerId =
  | 'skin'
  | 'muscular'
  | 'skeletal'
  | 'circulatory'
  | 'nervous'
  | 'respiratory'
  | 'digestive'
  | 'lymphatic'
  | 'reproductive';

export type ThemeMode = 'light' | 'dark' | 'system';
export type AccentPalette = 'sapphire' | 'emerald' | 'teal' | 'amber' | 'slate';
export type UiDensity = 'comfortable' | 'compact';
export type FontSizeScale = 'normal' | 'large' | 'xlarge';

export interface UserSettings {
  themeMode: ThemeMode;
  accentPalette: AccentPalette;
  density: UiDensity;
  autoPlayAnimations: boolean;
  fontSize: FontSizeScale;
  reduceMotion: boolean;
  highContrast: boolean;
  enhancedFocus: boolean;
  defaultTestSize: 10 | 15 | 20;
  defaultTestDifficulty: 'easy' | 'medium' | 'hard' | 'mixed';
}

export interface TaxonomyNode {
  id: string;
  rank: 'domain' | 'kingdom' | 'phylum' | 'class' | 'order' | 'family' | 'genus' | 'species';
  scientificName: string;
  name: LocalizedString;
  summary: LocalizedString;
  organismId?: string;
  children?: TaxonomyNode[];
}

export interface TaxonomicRankLine {
  domain: string;
  kingdom: string;
  phylum?: string;
  class?: string;
  order?: string;
  family?: string;
  genus?: string;
  species?: string;
}

export type OrganismCategory = 'bacteria' | 'archaea' | 'animal' | 'plant' | 'fungus' | 'protist';

export type AnimationType =
  | 'circulation'
  | 'respiration'
  | 'digestion'
  | 'nervous-impulse'
  | 'muscle-contraction'
  | 'skeletal-biomechanics'
  | 'endocrine-feedback'
  | 'excretory-nephron'
  | 'reproductive-meiosis'
  | 'immune-phagocytosis'
  | 'lymphatic-drainage'
  | 'integumentary-thermoregulation'
  | 'fish-gills'
  | 'bird-respiration'
  | 'insect-trachea'
  | 'photosynthesis'
  | 'mitosis'
  | 'binary-fission'
  | 'bacteriophage-cycle'
  | 'enveloped-virus-cycle'
  | 'dna-replication'
  | 'transcription-translation'
  | 'membrane-transport'
  | 'cellular-respiration'
  | 'apoptosis'
  | 'plant-xylem-phloem'
  | 'stomata-transpiration'
  | 'biofilm-antibiotic';

export interface OrganismEntry {
  id: string;
  category: OrganismCategory;
  scientificName: string;
  /** GBIF'te eşleşen ad bilimsel adla aynı değilse kullanılacak sorgu. */
  gbifQuery?: string;
  /** NCBI Taxonomy'de eşleşen ad bilimsel adla aynı değilse kullanılacak sorgu. */
  ncbiQuery?: string;
  commonName: LocalizedString;
  synonyms?: string[];
  taxonomy: TaxonomicRankLine;
  image?: string;
  accentColor: string;
  habitat: 'terrestrial' | 'aquatic' | 'extreme' | 'host-associated' | 'cosmopolitan';
  nutrition: 'heterotroph' | 'autotroph' | 'chemotroph' | 'phototroph' | 'saprotroph';
  conservationStatus?: ConservationStatusCode;
  geographicRegions?: string[];
  sizeRange?: string;
  popularityRank?: number;
  addedOrder?: number;
  summary: LocalizedString;
  evolutionaryHistory: LocalizedString;
  origin: LocalizedString;
  anatomy: LocalizedString;
  physiology: LocalizedString;
  cellStructure: LocalizedString;
  genetics: {
    chromosomeCount?: string;
    genomeSize: string;
    notes: LocalizedString;
  };
  reproduction: LocalizedString;
  metabolism: LocalizedString;
  lifeCycle: LocalizedString;
  ecologicalRole: LocalizedString;
  behaviorAndAdaptations: LocalizedString;
  keyFacts: Array<{ label: LocalizedString; value: string }>;
  animationType?: AnimationType;
  sources: ScientificSource[];
}

export interface VirusEntry {
  id: string;
  scientificName: string;
  /** NCBI Taxonomy'de eşleşen ad bilimsel adla aynı değilse kullanılacak sorgu. */
  ncbiQuery?: string;
  commonName: LocalizedString;
  baltimoreGroup: string;
  genomeType: 'dsDNA' | 'ssDNA' | 'dsRNA' | '+ssRNA' | '-ssRNA' | 'ssRNA-RT' | 'dsDNA-RT';
  enveloped: boolean;
  hostRange: ('bacteria' | 'plant' | 'animal' | 'human')[];
  capsidSymmetry: LocalizedString;
  sizeNm: string;
  popularityRank?: number;
  taxonomy: {
    realm: string;
    kingdom?: string;
    phylum?: string;
    class?: string;
    order?: string;
    family: string;
    genus: string;
    species: string;
  };
  image?: string;
  summary: LocalizedString;
  structureDetails: LocalizedString;
  transmission: LocalizedString;
  entryMechanism: LocalizedString;
  replicationCycle: LocalizedString;
  ecologicalRole: LocalizedString;
  knownHosts: string[];
  researchHistory: LocalizedString;
  livingStatusDebate: LocalizedString;
  animationType: AnimationType;
  sources: ScientificSource[];
}

export interface OrganDetail {
  id: string;
  name: LocalizedString;
  latinName?: string;
  location?: LocalizedString;
  role: LocalizedString;
  structure?: LocalizedString;
  systemRelation?: LocalizedString;
  scientificNote?: LocalizedString;
  keyMetric: string;
}

export interface BodySystemEntry {
  id: string;
  name: LocalizedString;
  latinName: string;
  shortDesc: LocalizedString;
  accentColor: string;
  image?: string;
  animationType: AnimationType;
  organs: OrganDetail[];
  simulationSteps: Array<{
    step: number;
    title: LocalizedString;
    description: LocalizedString;
    organId: string;
  }>;
  physiologyFacts: Array<{ label: LocalizedString; value: string }>;
  sources: ScientificSource[];
}

export interface Atom3D {
  id: string;
  element: 'C' | 'H' | 'O' | 'N' | 'P' | 'S' | 'Na' | 'Cl' | 'Mg' | 'Fe';
  x: number;
  y: number;
  z: number;
  label?: string;
}

export interface Bond3D {
  from: string;
  to: string;
  order: 1 | 2;
}

export interface MoleculeEntry {
  id: string;
  group: 'inorganic' | 'organic';
  subgroup:
    | 'water'
    | 'mineral'
    | 'acid-base-salt'
    | 'gas'
    | 'carbohydrate'
    | 'lipid'
    | 'protein'
    | 'enzyme'
    | 'nucleic-acid'
    | 'vitamin'
    | 'atp'
    | 'hormone'
    | 'pigment';
  name: LocalizedString;
  formula: string;
  molarMass: string;
  summary: LocalizedString;
  chemicalStructureDesc: LocalizedString;
  atomComposition: string;
  functions: LocalizedString;
  occurrence: LocalizedString;
  biologicalImportance: LocalizedString;
  relatedMolecules: string[];
  image?: string;
  model3D: {
    atoms: Atom3D[];
    bonds: Bond3D[];
    mode: 'ball-stick' | 'dna-helix';
  };
  sources: ScientificSource[];
}

export interface DomainTopicEntry {
  id: string;
  domain: 'cell-molecular' | 'genetics' | 'evolution' | 'ecology' | 'other-disciplines';
  subbranch: string;
  title: LocalizedString;
  summary: LocalizedString;
  keyPrinciples: LocalizedString[];
  keyMetrics: Array<{ label: LocalizedString; value: string }>;
  animationType?: AnimationType;
  has3DCell?: boolean;
  sources: ScientificSource[];
}

export interface GlossaryTerm {
  id: string;
  term: LocalizedString;
  scientificRoot?: string;
  category: string;
  definition: LocalizedString;
}

export interface FlashcardItem {
  id: string;
  category: LocalizedString;
  front: LocalizedString;
  back: LocalizedString;
  hint?: string;
}

export interface LearningPath {
  id: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'university' | 'academic';
  title: LocalizedString;
  description: LocalizedString;
  modules: Array<{
    id: string;
    title: LocalizedString;
    targetSection: BiologySectionId;
    targetItemId?: string;
  }>;
}

export interface DailyMission {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  targetSection: BiologySectionId;
}

export interface UserNote {
  id: string;
  title: string;
  content: string;
  linkedEntityId?: string;
  linkedEntityTitle?: string;
  updatedAt: string;
}

export interface SearchableItem {
  id: string;
  entityType:
    | 'organism'
    | 'virus'
    | 'body-system'
    | 'molecule'
    | 'domain-topic'
    | 'glossary'
    | 'scientist'
    | 'everyday-topic'
    | 'evolution-event';
  title: string;
  subtitle: string;
  rawTitle?: LocalizedString;
  rawSubtitle?: LocalizedString;
  scientificName?: string;
  synonyms: string[];
  keywords: string[];
  categoryLabel: string;
  targetSection: BiologySectionId;
  image?: string;
  accentColor?: string;
}
