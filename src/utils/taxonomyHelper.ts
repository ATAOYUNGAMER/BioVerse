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
    tr: 'Üst Âlem', en: 'Domain', de: 'Domäne', fr: 'Domaine', es: 'Dominio', it: 'Dominio', pt: 'Domínio',
    ru: 'Домен', ar: 'النطاق', fa: 'حوزه', zh: '域', ja: 'ドメイン', ko: '영역', hi: 'डोमेन',
  },
  kingdom: {
    tr: 'Âlem', en: 'Kingdom', de: 'Reich', fr: 'Règne', es: 'Reino', it: 'Regno', pt: 'Reino',
    ru: 'Царство', ar: 'المملكة', fa: 'فرمانرو', zh: '界', ja: '界', ko: '계', hi: 'जगत',
  },
  phylum: {
    tr: 'Şube', en: 'Phylum', de: 'Stamm', fr: 'Embranchement', es: 'Filo', it: 'Phylum', pt: 'Filo',
    ru: 'Тип', ar: 'الشعبة', fa: 'شاخه', zh: '门', ja: '門', ko: '문', hi: 'संघ',
  },
  class: {
    tr: 'Sınıf', en: 'Class', de: 'Klasse', fr: 'Classe', es: 'Clase', it: 'Classe', pt: 'Classe',
    ru: 'Класс', ar: 'الطائفة', fa: 'رده', zh: '纲', ja: '綱', ko: '강', hi: 'वर्ग',
  },
  order: {
    tr: 'Takım', en: 'Order', de: 'Ordnung', fr: 'Ordre', es: 'Orden', it: 'Ordine', pt: 'Ordem',
    ru: 'Отряд', ar: 'الرتبة', fa: 'راسته', zh: '目', ja: '目', ko: '목', hi: 'गण',
  },
  family: {
    tr: 'Familya', en: 'Family', de: 'Familie', fr: 'Famille', es: 'Familia', it: 'Famiglia', pt: 'Família',
    ru: 'Семейство', ar: 'الفصيلة', fa: 'تیره', zh: '科', ja: '科', ko: '과', hi: 'कुल',
  },
  genus: {
    tr: 'Cins', en: 'Genus', de: 'Gattung', fr: 'Genre', es: 'Género', it: 'Genere', pt: 'Gênero',
    ru: 'Род', ar: 'الجنس', fa: 'سرده', zh: '属', ja: '属', ko: '속', hi: 'वंश',
  },
  species: {
    tr: 'Tür', en: 'Species', de: 'Art', fr: 'Espèce', es: 'Especie', it: 'Specie', pt: 'Espécie',
    ru: 'Вид', ar: 'النوع', fa: 'گونه', zh: '种', ja: '種', ko: '종', hi: 'प्रजाति',
  },
};

export function getLocalizedRankLabel(rank: TaxonomyNode['rank'], lang: string): string {
  const entry = RANK_LABELS[rank];
  return entry[lang] ?? entry.en;
}

const HABITAT_LABELS: Record<OrganismEntry['habitat'], Record<string, string>> = {
  terrestrial: {
    tr: 'Karasal', en: 'Terrestrial', de: 'Terrestrisch', fr: 'Terrestre', es: 'Terrestre', it: 'Terrestre', pt: 'Terrestre',
    ru: 'Наземный', ar: 'بري', fa: 'خشکی‌زی', zh: '陆生', ja: '陸生', ko: '육상', hi: 'स्थलीय',
  },
  aquatic: {
    tr: 'Sucul', en: 'Aquatic', de: 'Aquatisch', fr: 'Aquatique', es: 'Acuático', it: 'Acquatico', pt: 'Aquático',
    ru: 'Водный', ar: 'مائي', fa: 'آبزی', zh: '水生', ja: '水生', ko: '수생', hi: 'जलीय',
  },
  extreme: {
    tr: 'Ekstrem Ortam', en: 'Extreme', de: 'Extremstandort', fr: 'Milieu extrême', es: 'Ambiente extremo', it: 'Ambiente estremo', pt: 'Ambiente extremo',
    ru: 'Экстремальная среда', ar: 'بيئة قاسية', fa: 'محیط افراطی', zh: '极端环境', ja: '極限環境', ko: '극한 환경', hi: 'चरम वातावरण',
  },
  'host-associated': {
    tr: 'Konakçıya Bağlı', en: 'Host-Associated', de: 'Wirtsgebunden', fr: 'Lié à un hôte', es: 'Asociado a huésped', it: 'Associato a ospite', pt: 'Associado a hospedeiro',
    ru: 'Связанный с хозяином', ar: 'مرتبط بمضيف', fa: 'وابسته به میزبان', zh: '宿主相关', ja: '宿主依存', ko: '숙주 의존', hi: 'मेज़बान-संबद्ध',
  },
  cosmopolitan: {
    tr: 'Kozmopolit', en: 'Cosmopolitan', de: 'Kosmopolitisch', fr: 'Cosmopolite', es: 'Cosmopolita', it: 'Cosmopolita', pt: 'Cosmopolita',
    ru: 'Космополит', ar: 'عالمي الانتشار', fa: 'جهان‌وطن', zh: '广布型', ja: '汎存種', ko: '전 세계 분포', hi: 'सर्वव्यापी',
  },
};

export function getLocalizedHabitatLabel(habitat: OrganismEntry['habitat'], lang: string): string {
  const entry = HABITAT_LABELS[habitat];
  return entry[lang] ?? entry.en;
}

const NUTRITION_LABELS: Record<OrganismEntry['nutrition'], Record<string, string>> = {
  heterotroph: {
    tr: 'Heterotrof', en: 'Heterotroph', de: 'Heterotroph', fr: 'Hétérotrophe', es: 'Heterótrofo', it: 'Eterotrofo', pt: 'Heterótrofo',
    ru: 'Гетеротроф', ar: 'غيري التغذية', fa: 'دگرپرورد', zh: '异养', ja: '従属栄養', ko: '종속영양', hi: 'परपोषी',
  },
  autotroph: {
    tr: 'Ototrof', en: 'Autotroph', de: 'Autotroph', fr: 'Autotrophe', es: 'Autótrofo', it: 'Autotrofo', pt: 'Autótrofo',
    ru: 'Автотроф', ar: 'ذاتي التغذية', fa: 'خودپرورد', zh: '自养', ja: '独立栄養', ko: '독립영양', hi: 'स्वपोषी',
  },
  phototroph: {
    tr: 'Fototrof', en: 'Phototroph', de: 'Phototroph', fr: 'Phototrophe', es: 'Fotótrofo', it: 'Fototrofo', pt: 'Fotótrofo',
    ru: 'Фототроф', ar: 'ضوئي التغذية', fa: 'نورپرورد', zh: '光能营养', ja: '光栄養', ko: '광영양', hi: 'प्रकाशपोषी',
  },
  chemotroph: {
    tr: 'Kemotrof', en: 'Chemotroph', de: 'Chemotroph', fr: 'Chimiotrophe', es: 'Quimiótrofo', it: 'Chemiotrofo', pt: 'Quimiotrófo',
    ru: 'Хемотроф', ar: 'كيميائي التغذية', fa: 'شیمیوپرورد', zh: '化能营养', ja: '化学栄養', ko: '화학영양', hi: 'रसायनपोषी',
  },
  saprotroph: {
    tr: 'Saprofit', en: 'Saprotroph', de: 'Saprotroph', fr: 'Saprotrophe', es: 'Saprótrofo', it: 'Saprotrofo', pt: 'Saprótrofo',
    ru: 'Сапротроф', ar: 'رمي التغذية', fa: 'گندروی', zh: '腐生', ja: '腐生栄養', ko: '부생영양', hi: 'मृतजीवी',
  },
};

export function getLocalizedNutritionLabel(nutrition: OrganismEntry['nutrition'], lang: string): string {
  const entry = NUTRITION_LABELS[nutrition];
  return entry[lang] ?? entry.en;
}
