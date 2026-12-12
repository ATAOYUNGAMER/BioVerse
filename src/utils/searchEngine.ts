import { DOMAIN_TOPICS, GLOSSARY_TERMS } from '../data/domainsAndTools';
import { EVOLUTION_TIMELINE } from '../data/evolutionTimeline';
import { EVERYDAY_TOPICS } from '../data/everydayBiology';
import { HUMAN_BODY_SYSTEMS } from '../data/humanSystems';
import { PLANT_CARE_GUIDES } from '../data/plantCare';
import { SCIENTISTS } from '../data/scientists';
import { MOLECULES } from '../data/molecules';
import { ORGANISMS, TAXONOMY_TREE } from '../data/organisms';
import { VIRUSES } from '../data/viruses';
import { pickLocalized } from '../i18n/translations';
import type { SearchableItem, TaxonomyNode } from '../types/bioverse';

const CHAR_MAP: Record<string, string> = {
  ş: 's',
  ğ: 'g',
  ı: 'i',
  İ: 'i',
  ö: 'o',
  ü: 'u',
  ç: 'c',
  â: 'a',
  î: 'i',
  û: 'u',
  ä: 'a',
  ë: 'e',
  ï: 'i',
  é: 'e',
  è: 'e',
  ê: 'e',
  á: 'a',
  à: 'a',
  ó: 'o',
  ú: 'u',
  ñ: 'n',
};

export function normalizeSearchText(input: string): string {
  const lowered = input.trim().toLowerCase();
  let mapped = '';
  for (const ch of lowered) {
    mapped += CHAR_MAP[ch] ?? ch;
  }
  return mapped
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);

  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

export function findTaxonomyPath(
  nodes: TaxonomyNode[],
  organismId: string,
  trail: TaxonomyNode[] = []
): TaxonomyNode[] {
  for (const node of nodes) {
    const nextTrail = [...trail, node];
    if (node.organismId === organismId) {
      return nextTrail;
    }
    if (node.children && node.children.length > 0) {
      const found = findTaxonomyPath(node.children, organismId, nextTrail);
      if (found.length > 0) return found;
    }
  }
  return [];
}

export interface SearchResult extends SearchableItem {
  score: number;
  taxonomyTrail?: TaxonomyNode[];
}

export function buildSearchIndex(lang: string, aiCache?: Record<string, string>): SearchableItem[] {
  const items: SearchableItem[] = [];

  for (const org of ORGANISMS) {
    const title = pickLocalized(org.commonName, lang, aiCache, `org.${org.id}.name`, false);
    const summary = pickLocalized(org.summary, lang, aiCache, `org.${org.id}.summary`, false);
    items.push({
      id: org.id,
      entityType: 'organism',
      title,
      subtitle: summary,
      rawTitle: org.commonName,
      rawSubtitle: org.summary,
      scientificName: org.scientificName,
      synonyms: [
        org.commonName.tr,
        org.commonName.en,
        org.commonName.fa ?? '',
        org.commonName.ar ?? '',
        ...(org.synonyms ?? []),
        org.taxonomy.domain,
        org.taxonomy.kingdom,
        org.taxonomy.phylum ?? '',
        org.taxonomy.class ?? '',
        org.taxonomy.order ?? '',
        org.taxonomy.family ?? '',
      ].filter(Boolean),
      keywords: [
        org.category,
        org.habitat,
        org.nutrition,
        org.metabolism.tr,
        org.metabolism.en,
        org.genetics.notes.tr,
        org.genetics.notes.en,
      ],
      categoryLabel: `${org.taxonomy.domain} · ${org.taxonomy.kingdom}`,
      targetSection: 'organisms',
      image: org.image,
      accentColor: org.accentColor,
    });
  }

  for (const virus of VIRUSES) {
    const title = pickLocalized(virus.commonName, lang, aiCache, `virus.${virus.id}.name`, false);
    const summary = pickLocalized(virus.summary, lang, aiCache, `virus.${virus.id}.summary`, false);
    items.push({
      id: virus.id,
      entityType: 'virus',
      title,
      subtitle: summary,
      rawTitle: virus.commonName,
      rawSubtitle: virus.summary,
      scientificName: virus.scientificName,
      synonyms: [
        virus.commonName.tr,
        virus.commonName.en,
        virus.commonName.fa ?? '',
        virus.commonName.ar ?? '',
        virus.baltimoreGroup,
        virus.genomeType,
        virus.taxonomy.family,
      ].filter(Boolean),
      keywords: [
        ...virus.knownHosts,
        ...virus.hostRange,
        virus.enveloped ? 'enveloped zarflı' : 'non-enveloped zarfsız',
        virus.structureDetails.tr,
        virus.structureDetails.en,
      ],
      categoryLabel: `ICTV · ${virus.genomeType}`,
      targetSection: 'viruses',
      image: virus.image,
      accentColor: '#9333ea',
    });
  }

  for (const sys of HUMAN_BODY_SYSTEMS) {
    const title = pickLocalized(sys.name, lang, aiCache, `sys.${sys.id}.name`, false);
    const desc = pickLocalized(sys.shortDesc, lang, aiCache, `sys.${sys.id}.desc`, false);
    items.push({
      id: sys.id,
      entityType: 'body-system',
      title,
      subtitle: desc,
      rawTitle: sys.name,
      rawSubtitle: sys.shortDesc,
      scientificName: sys.latinName,
      synonyms: [
        sys.name.tr,
        sys.name.en,
        sys.name.fa ?? '',
        sys.name.ar ?? '',
        ...sys.organs.flatMap((o) => [o.name.tr, o.name.en]),
      ].filter(Boolean),
      keywords: sys.organs.flatMap((o) => [o.role.tr, o.role.en]),
      categoryLabel: sys.latinName,
      targetSection: 'human-biology',
      image: sys.image,
      accentColor: sys.accentColor,
    });
  }

  for (const mol of MOLECULES) {
    const title = pickLocalized(mol.name, lang, aiCache, `mol.${mol.id}.name`, false);
    const summary = pickLocalized(mol.summary, lang, aiCache, `mol.${mol.id}.summary`, false);
    items.push({
      id: mol.id,
      entityType: 'molecule',
      title,
      subtitle: summary,
      rawTitle: mol.name,
      rawSubtitle: mol.summary,
      scientificName: mol.formula,
      synonyms: [
        mol.name.tr,
        mol.name.en,
        mol.name.fa ?? '',
        mol.name.ar ?? '',
        mol.formula,
        mol.subgroup,
      ].filter(Boolean),
      keywords: [
        mol.group,
        mol.atomComposition,
        mol.functions.tr,
        mol.functions.en,
        mol.occurrence.tr,
      ],
      categoryLabel: `${mol.group.toUpperCase()} · ${mol.formula}`,
      targetSection: 'biochemistry',
      image: mol.image,
      accentColor: '#0284c7',
    });
  }

  for (const topic of DOMAIN_TOPICS) {
    const title = pickLocalized(topic.title, lang, aiCache, `domain.${topic.id}.title`, false);
    const summary = pickLocalized(topic.summary, lang, aiCache, `domain.${topic.id}.summary`, false);
    const targetSection =
      topic.domain === 'cell-molecular'
        ? 'cell-molecular'
        : topic.domain === 'genetics'
          ? 'genetics'
          : topic.domain === 'ecology'
            ? 'ecology'
            : 'discover';
    items.push({
      id: topic.id,
      entityType: 'domain-topic',
      title,
      subtitle: summary,
      rawTitle: topic.title,
      rawSubtitle: topic.summary,
      scientificName: topic.subbranch,
      synonyms: [topic.title.tr, topic.title.en, topic.title.fa ?? '', topic.title.ar ?? ''].filter(Boolean),
      keywords: [topic.domain, topic.subbranch, ...topic.keyPrinciples.map((p) => `${p.tr} ${p.en}`)],
      categoryLabel: topic.subbranch,
      targetSection,
      accentColor: '#0d9488',
    });
  }

  for (const term of GLOSSARY_TERMS) {
    const title = pickLocalized(term.term, lang, aiCache, `glossary.${term.id}.term`, false);
    const def = pickLocalized(term.definition, lang, aiCache, `glossary.${term.id}.def`, false);
    items.push({
      id: term.id,
      entityType: 'glossary',
      title,
      subtitle: def,
      rawTitle: term.term,
      rawSubtitle: term.definition,
      scientificName: term.scientificRoot,
      synonyms: [term.term.tr, term.term.en, term.term.fa ?? '', term.term.ar ?? ''].filter(Boolean),
      keywords: [term.category, term.definition.tr, term.definition.en],
      categoryLabel: term.category,
      targetSection: 'tools',
      accentColor: '#16a34a',
    });
  }

  for (const scientist of SCIENTISTS) {
    items.push({
      id: scientist.id,
      entityType: 'scientist',
      title: scientist.name,
      subtitle: pickLocalized(scientist.field, lang, aiCache, `scientist.${scientist.id}.field`, false),
      rawTitle: { tr: scientist.name, en: scientist.name },
      rawSubtitle: scientist.field,
      synonyms: [scientist.years, scientist.field.tr, scientist.field.en, scientist.country.tr, scientist.country.en],
      keywords: [
        scientist.bio.tr,
        scientist.bio.en,
        ...scientist.discoveries.flatMap((d) => [d.tr, d.en]),
        scientist.contribution.tr,
        scientist.contribution.en,
        scientist.legacy.tr,
        scientist.legacy.en,
      ],
      categoryLabel: 'Bilim İnsanı',
      targetSection: 'scientists',
      accentColor: '#0d9488',
    });
  }

  for (const topic of EVERYDAY_TOPICS) {
    items.push({
      id: `everyday-${topic.id}`,
      entityType: 'everyday-topic',
      title: pickLocalized(topic.question, lang, aiCache, `everyday.${topic.id}.q`, false),
      subtitle: pickLocalized(topic.shortAnswer, lang, aiCache, `everyday.${topic.id}.a`, false),
      rawTitle: topic.question,
      rawSubtitle: topic.shortAnswer,
      synonyms: [topic.question.tr, topic.question.en, ...topic.keywords],
      keywords: [topic.explanation.tr, topic.explanation.en, ...topic.keywords],
      categoryLabel: 'Günlük Biyoloji',
      targetSection: 'everyday-biology',
      accentColor: '#e11d48',
    });
  }

  for (const guide of PLANT_CARE_GUIDES) {
    items.push({
      id: `bitki-${guide.id}`,
      entityType: 'everyday-topic',
      title: pickLocalized(guide.name, lang, aiCache, `plantcare.${guide.id}.name`, false),
      subtitle: pickLocalized(guide.tip, lang, aiCache, `plantcare.${guide.id}.tip`, false),
      rawTitle: guide.name,
      rawSubtitle: guide.tip,
      scientificName: guide.scientificName,
      synonyms: [guide.scientificName, guide.name.tr, guide.name.en],
      keywords: [
        guide.light.tr, guide.light.en,
        guide.water.tr, guide.water.en,
        guide.soil.tr, guide.soil.en,
        ...guide.commonMistakes.flatMap((m) => [m.tr, m.en]),
      ],
      categoryLabel: 'Bitki Bakımı',
      targetSection: 'plant-care',
      accentColor: '#16a34a',
    });
  }

  for (const event of EVOLUTION_TIMELINE) {
    items.push({
      id: `evrim-${event.id}`,
      entityType: 'evolution-event',
      title: pickLocalized(event.title, lang, aiCache, `evolution.${event.id}.title`, false),
      subtitle: pickLocalized(event.description, lang, aiCache, `evolution.${event.id}.desc`, false),
      rawTitle: event.title,
      rawSubtitle: event.description,
      synonyms: [event.title.tr, event.title.en, event.when.tr, event.when.en],
      keywords: [event.when.tr, event.when.en, event.description.tr, event.description.en],
      categoryLabel: 'Evrim Zaman Çizelgesi',
      targetSection: 'evolution',
      accentColor: '#4338ca',
    });
  }

  return items;
}

const PROMINENCE_MAP = new Map<string, number>([
  ...ORGANISMS.map((o): [string, number] => [o.id, o.popularityRank ?? 500]),
  ...VIRUSES.map((v): [string, number] => [v.id, v.popularityRank ?? 5]),
]);

export function searchBioverse(
  query: string,
  items: SearchableItem[],
  filterType: SearchableItem['entityType'] | 'all' = 'all'
): SearchResult[] {
  const normQuery = normalizeSearchText(query);
  const filtered = filterType === 'all' ? items : items.filter((item) => item.entityType === filterType);

  if (!normQuery) {
    return filtered.slice(0, 24).map((item) => ({
      ...item,
      score: 1,
      taxonomyTrail: item.entityType === 'organism' ? findTaxonomyPath(TAXONOMY_TREE, item.id) : undefined,
    }));
  }

  const queryTokens = normQuery.split(' ').filter(Boolean);
  const results: SearchResult[] = [];

  for (const item of filtered) {
    const normTitle = normalizeSearchText(item.title);
    const normSci = normalizeSearchText(item.scientificName ?? '');
    const normSynonyms = item.synonyms.map(normalizeSearchText);
    const normSub = normalizeSearchText(item.subtitle);
    const normKeywords = normalizeSearchText(item.keywords.join(' '));

    let score = 0;

    if (normTitle === normQuery || normSci === normQuery) {
      score += 120;
    } else if (normTitle.startsWith(normQuery) || normSci.startsWith(normQuery)) {
      score += 95;
    } else if (normSynonyms.some((s) => s === normQuery)) {
      score += 90;
    } else if (normTitle.includes(normQuery) || normSci.includes(normQuery)) {
      score += 75;
    } else if (normSynonyms.some((s) => s.includes(normQuery))) {
      score += 65;
    } else if (normSub.includes(normQuery) || normKeywords.includes(normQuery)) {
      score += 40;
    }

    const titleAndSciWords = [
      ...normTitle.split(/[^a-z0-9]+/),
      ...normSci.split(/[^a-z0-9]+/),
    ].filter((w) => w.length >= 3);

    const synonymWords = normSynonyms
      .flatMap((s) => s.split(/[^a-z0-9]+/))
      .filter((w) => w.length >= 3);

    let tokenMatches = 0;
    for (const qt of queryTokens) {
      if (qt.length < 2) continue;
      if (
        normTitle.includes(qt) ||
        normSci.includes(qt) ||
        normSynonyms.some((s) => s.includes(qt)) ||
        normKeywords.includes(qt)
      ) {
        tokenMatches += 1;
        score += normTitle.includes(qt) || normSci.includes(qt) ? 26 : 16;
        continue;
      }

      if (qt.length >= 4) {
        const maxDist = qt.length >= 8 ? 2 : 1;
        let bestPrimaryDist = Infinity;
        for (const cw of titleAndSciWords) {
          if (Math.abs(cw.length - qt.length) > maxDist) continue;
          const dist = levenshteinDistance(qt, cw);
          if (dist < bestPrimaryDist) bestPrimaryDist = dist;
        }
        if (bestPrimaryDist <= maxDist) {
          tokenMatches += 1;
          score += bestPrimaryDist === 1 ? 48 : 32;
          continue;
        }

        let bestSynDist = Infinity;
        for (const cw of synonymWords) {
          if (Math.abs(cw.length - qt.length) > maxDist) continue;
          const dist = levenshteinDistance(qt, cw);
          if (dist < bestSynDist) bestSynDist = dist;
        }
        if (bestSynDist <= maxDist) {
          tokenMatches += 1;
          score += bestSynDist === 1 ? 30 : 20;
        }
      }
    }

    if (queryTokens.length > 1 && tokenMatches === queryTokens.length) {
      score += 25;
    }

    if (score > 0) {
      if (item.entityType !== 'glossary') {
        score += 10;
      }
      const rank = PROMINENCE_MAP.get(item.id) ?? 500;
      score += Math.max(0, 2000 - rank) * 0.002;
      results.push({
        ...item,
        score,
      });
    }
  }

  return results
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .slice(0, 60)
    .map((item) => ({
      ...item,
      taxonomyTrail: item.entityType === 'organism' ? findTaxonomyPath(TAXONOMY_TREE, item.id) : undefined,
    }));
}
