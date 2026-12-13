import { getMappedImage } from '../data/mediaImageMap';
import type { OrganismCategory, OrganismEntry, TaxonomyNode } from '../types/bioverse';
import { buildSpecimenPlate, resolveOrganismImage } from './speciesImage';

const LATIN_PARENTHETICAL_TERMS = new Set([
  'bacteria',
  'archaea',
  'eukarya',
  'animalia',
  'plantae',
  'fungi',
  'protista',
  'mammalia',
  'aves',
  'reptilia',
  'amphibia',
  'chordata',
  'arthropoda',
  'mollusca',
  'annelida',
  'cnidaria',
  'echinodermata',
  'homo sapiens',
  'pan troglodytes',
]);

/**
 * Strips redundant parenthetical Latin duplicates (e.g. "Bakteriler (Bacteria)" -> "Bakteriler")
 * while keeping meaningful localized descriptors such as "Balıklar (Işınsal Yüzgeçliler)".
 */
export function stripParentheticalLatin(label: string, scientificName?: string): string {
  const match = label.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (!match) return label;

  const base = match[1].trim();
  const paren = match[2].trim();
  const parenLower = paren.toLowerCase();
  const sciLower = scientificName?.trim().toLowerCase();

  if (
    (sciLower && parenLower === sciLower) ||
    LATIN_PARENTHETICAL_TERMS.has(parenLower)
  ) {
    return base || label;
  }
  return label;
}

export function countSpeciesInNode(node: TaxonomyNode): number {
  let count = node.organismId ? 1 : 0;
  if (node.children) {
    for (const child of node.children) {
      count += countSpeciesInNode(child);
    }
  }
  return count;
}

export function countDirectSubgroups(node: TaxonomyNode): number {
  return node.children ? node.children.length : 0;
}

export function findNodeByPathIds(roots: TaxonomyNode[], pathIds: string[]): TaxonomyNode | null {
  if (pathIds.length === 0) return null;
  let currentList: TaxonomyNode[] | undefined = roots;
  let found: TaxonomyNode | null = null;

  for (const id of pathIds) {
    const match: TaxonomyNode | null = currentList?.find((n) => n.id === id) ?? null;
    if (!match) return null;
    found = match;
    currentList = match.children;
  }

  return found;
}

export function findNodeTrailById(roots: TaxonomyNode[], targetId: string): TaxonomyNode[] {
  for (const node of roots) {
    if (node.id === targetId) return [node];
    if (node.children) {
      const sub = findNodeTrailById(node.children, targetId);
      if (sub.length > 0) return [node, ...sub];
    }
  }
  return [];
}

export function collectSpeciesIdsUnderNode(node: TaxonomyNode): string[] {
  const ids: string[] = [];
  if (node.organismId) {
    ids.push(node.organismId);
  }
  if (node.children) {
    for (const child of node.children) {
      ids.push(...collectSpeciesIdsUnderNode(child));
    }
  }
  return ids;
}

export function collectSpeciesUnderNode(node: TaxonomyNode, organisms: OrganismEntry[]): OrganismEntry[] {
  const idSet = new Set(collectSpeciesIdsUnderNode(node));
  return organisms.filter((org) => idSet.has(org.id));
}

function inferPlateKind(node: TaxonomyNode): OrganismCategory {
  if (node.id.includes('bacteria') || node.scientificName.toLowerCase().includes('bacteria')) return 'bacteria';
  if (node.id.includes('archaea') || node.scientificName.toLowerCase().includes('archaea')) return 'archaea';
  if (node.id.includes('plant') || node.scientificName === 'Plantae') return 'plant';
  if (node.id.includes('fung') || node.scientificName === 'Fungi') return 'fungus';
  if (node.id.includes('protist') || node.scientificName.startsWith('Protista')) return 'protist';
  return 'animal';
}

const NODE_ARTWORK_OVERRIDES: Record<string, string> = {
  // A real micrograph of a eukaryote reads better on the domain card than a human portrait.
  'domain-eukarya':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Rhodomonas_salina_CCMP_322_%28cropped%29.jpg/960px-Rhodomonas_salina_CCMP_322_%28cropped%29.jpg',
};

/** Uses a real photo of a representative species from the branch, never a generic stock image. */
export function getNodeArtwork(node: TaxonomyNode, organisms: OrganismEntry[]): string {
  const override = NODE_ARTWORK_OVERRIDES[node.id];
  if (override) return override;

  const matching = collectSpeciesUnderNode(node, organisms);
  const representative =
    matching.find((o) => Boolean(getMappedImage('organism', o.id))) ?? matching[0];

  if (representative) {
    return resolveOrganismImage({
      id: representative.id,
      scientificName: representative.scientificName,
      category: representative.category,
      accentColor: representative.accentColor,
    });
  }

  return buildSpecimenPlate(inferPlateKind(node), node.id, node.scientificName);
}

/** Safe offline artwork for a taxonomy node when its remote photo fails to load. */
export function getNodeFallbackArtwork(node: TaxonomyNode): string {
  return buildSpecimenPlate(inferPlateKind(node), node.id, node.scientificName);
}

const RANK_LABELS: Record<TaxonomyNode['rank'], Record<string, string>> = {
  domain: {
    tr: 'Üst Âlem', en: 'Domain',     
  },
  kingdom: {
    tr: 'Âlem', en: 'Kingdom',     
  },
  phylum: {
    tr: 'Şube', en: 'Phylum',     
  },
  class: {
    tr: 'Sınıf', en: 'Class',     
  },
  order: {
    tr: 'Takım', en: 'Order',     
  },
  family: {
    tr: 'Familya', en: 'Family',     
  },
  genus: {
    tr: 'Cins', en: 'Genus',     
  },
  species: {
    tr: 'Tür', en: 'Species',     
  },
};

export function getLocalizedRankLabel(rank: TaxonomyNode['rank'], lang: string): string {
  const entry = RANK_LABELS[rank];
  return entry[lang] ?? entry.en;
}

const HABITAT_LABELS: Record<OrganismEntry['habitat'], Record<string, string>> = {
  terrestrial: {
    tr: 'Karasal', en: 'Terrestrial',     
  },
  aquatic: {
    tr: 'Sucul', en: 'Aquatic',     
  },
  extreme: {
    tr: 'Ekstrem Ortam', en: 'Extreme',     
  },
  'host-associated': {
    tr: 'Konakçıya Bağlı', en: 'Host-Associated',     
  },
  cosmopolitan: {
    tr: 'Kozmopolit', en: 'Cosmopolitan',     
  },
};

export function getLocalizedHabitatLabel(habitat: OrganismEntry['habitat'], lang: string): string {
  const entry = HABITAT_LABELS[habitat];
  return entry[lang] ?? entry.en;
}

const NUTRITION_LABELS: Record<OrganismEntry['nutrition'], Record<string, string>> = {
  heterotroph: {
    tr: 'Heterotrof', en: 'Heterotroph',     
  },
  autotroph: {
    tr: 'Ototrof', en: 'Autotroph',     
  },
  phototroph: {
    tr: 'Fototrof', en: 'Phototroph',     
  },
  chemotroph: {
    tr: 'Kemotrof', en: 'Chemotroph',     
  },
  saprotroph: {
    tr: 'Saprofit', en: 'Saprotroph',     
  },
};

export function getLocalizedNutritionLabel(nutrition: OrganismEntry['nutrition'], lang: string): string {
  const entry = NUTRITION_LABELS[nutrition];
  return entry[lang] ?? entry.en;
}
