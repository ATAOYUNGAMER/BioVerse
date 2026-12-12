import type { ConservationStatusCode, OrganismEntry } from '../../types/bioverse';

export type ViewMode = 'visual' | 'tree';

export type GroupFilterId =
  | 'all'
  | 'bacteria'
  | 'archaea'
  | 'mammals'
  | 'birds'
  | 'reptiles'
  | 'amphibians'
  | 'fish'
  | 'arthropods'
  | 'other-inverts'
  | 'plants'
  | 'fungi'
  | 'protists';

export type SortKey = 'popular' | 'az' | 'za' | 'recent';

export const ORGANISMS_PAGE_SIZE = 24;

export interface ExternalVerifyState {
  loading: boolean;
  gbif?: {
    usageKey: number | null;
    scientificName: string;
    rank: string | null;
    status: string | null;
    confidence: number | null;
    gbifUrl: string;
  } | null;
  ncbi?: {
    taxId: string | null;
    scientificName: string | null;
    division: string | null;
    ncbiUrl: string;
  } | null;
  error?: string;
}

export const IUCN_COLORS: Record<ConservationStatusCode, string> = {
  LC: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  NT: 'bg-lime-500/15 text-lime-700 dark:text-lime-300 border-lime-500/30',
  VU: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  EN: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30',
  CR: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
  EW: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
  EX: 'bg-slate-600/20 text-slate-700 dark:text-slate-300 border-slate-500/40',
  DD: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
  NE: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-400/30',
};

export function matchesGroupFilter(org: OrganismEntry, group: GroupFilterId): boolean {
  switch (group) {
    case 'all':
      return true;
    case 'bacteria':
      return org.category === 'bacteria';
    case 'archaea':
      return org.category === 'archaea';
    case 'mammals':
      return org.taxonomy.class === 'Mammalia';
    case 'birds':
      return org.taxonomy.class === 'Aves';
    case 'reptiles':
      return org.taxonomy.class === 'Reptilia';
    case 'amphibians':
      return org.taxonomy.class === 'Amphibia';
    case 'fish':
      return org.taxonomy.class === 'Actinopterygii' || org.taxonomy.class === 'Chondrichthyes';
    case 'arthropods':
      return org.taxonomy.phylum === 'Arthropoda';
    case 'other-inverts':
      return org.category === 'animal' && org.taxonomy.phylum !== 'Chordata' && org.taxonomy.phylum !== 'Arthropoda';
    case 'plants':
      return org.category === 'plant';
    case 'fungi':
      return org.category === 'fungus';
    case 'protists':
      return org.category === 'protist';
    default:
      return true;
  }
}
