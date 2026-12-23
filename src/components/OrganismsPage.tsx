import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Dna,
  ExternalLink,
  GitBranch,
  Globe2,
  Home,
  LayoutGrid,
  Loader2,
  Scale,
  Search,
  Table2,
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { ORGANISMS, TAXONOMY_TREE } from '../data/organisms';
import { pickLocalized } from '../i18n/translations';
import { locDynamic } from '../i18n/translationStore';
import type { ConservationStatusCode, OrganismEntry, TaxonomyNode } from '../types/bioverse';
import { findTaxonomyPath } from '../utils/searchEngine';
import { buildSpecimenPlate } from '../utils/speciesImage';
import { fetchGbifTaxonomy, fetchNcbiTaxonomy } from '../utils/taxonomyClient';
import {
  collectSpeciesUnderNode,
  countDirectSubgroups,
  countSpeciesInNode,
  findNodeByPathIds,
  getLocalizedHabitatLabel,
  getLocalizedNutritionLabel,
  getLocalizedRankLabel,
  getNodeArtwork,
  getNodeFallbackArtwork,
  stripParentheticalLatin,
} from '../utils/taxonomyHelper';
import { BiologicalAnimationStage } from './BiologicalAnimationStage';
import { SectionLogo } from './SectionLogo';
import { DetailActionBar } from './DetailActionBar';
import { SourcesPanel } from './SourcesPanel';
import {
  IUCN_COLORS,
  matchesGroupFilter,
  ORGANISMS_PAGE_SIZE as PAGE_SIZE,
  type ExternalVerifyState,
  type GroupFilterId,
  type SortKey,
  type ViewMode,
} from './organisms/organismHelpers';

export const OrganismsPage: React.FC = () => {
  const { selectedId, navigate, lang, theme, settings, t, loc } = useBioverse();
  const [viewMode, setViewMode] = useState<ViewMode>('visual');
  const [showDomainMatrix, setShowDomainMatrix] = useState(false);
  const [explorerPath, setExplorerPath] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<GroupFilterId>('all');
  const [habitatFilter, setHabitatFilter] = useState<OrganismEntry['habitat'] | 'all'>('all');
  const [nutritionFilter, setNutritionFilter] = useState<OrganismEntry['nutrition'] | 'all'>('all');
  const [iucnFilter, setIucnFilter] = useState<ConservationStatusCode | 'all'>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [sortKey, setSortKey] = useState<SortKey>('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [verifyState, setVerifyState] = useState<Record<string, ExternalVerifyState>>({});
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    'domain-bacteria': true,
    'domain-archaea': true,
    'domain-eukarya': true,
    'kingdom-animalia': true,
    'phylum-chordata': true,
    'class-mammalia': true,
    'order-primates': true,
  });

  const activeOrganism: OrganismEntry | null = useMemo(() => {
    if (!selectedId) return null;
    return ORGANISMS.find((o) => o.id === selectedId) ?? null;
  }, [selectedId]);

  useEffect(() => {
    if (activeOrganism) {
      const trail = findTaxonomyPath(TAXONOMY_TREE, activeOrganism.id);
      if (trail.length > 0) {
        setExpandedNodes((prev) => {
          const next = { ...prev };
          trail.forEach((n) => {
            next[n.id] = true;
          });
          return next;
        });
      }
    }
  }, [activeOrganism]);

  // Reset pagination on filter/sort/path changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, groupFilter, habitatFilter, nutritionFilter, iucnFilter, regionFilter, sortKey, explorerPath]);

  const groupCounts = useMemo(() => {
    const counts: Record<GroupFilterId, number> = {
      all: ORGANISMS.length,
      bacteria: 0,
      archaea: 0,
      mammals: 0,
      birds: 0,
      reptiles: 0,
      amphibians: 0,
      fish: 0,
      arthropods: 0,
      'other-inverts': 0,
      plants: 0,
      fungi: 0,
      protists: 0,
    };
    for (const org of ORGANISMS) {
      if (org.category === 'bacteria') counts.bacteria += 1;
      else if (org.category === 'archaea') counts.archaea += 1;
      else if (org.category === 'plant') counts.plants += 1;
      else if (org.category === 'fungus') counts.fungi += 1;
      else if (org.category === 'protist') counts.protists += 1;
      else if (org.taxonomy.class === 'Mammalia') counts.mammals += 1;
      else if (org.taxonomy.class === 'Aves') counts.birds += 1;
      else if (org.taxonomy.class === 'Reptilia') counts.reptiles += 1;
      else if (org.taxonomy.class === 'Amphibia') counts.amphibians += 1;
      else if (org.taxonomy.class === 'Actinopterygii' || org.taxonomy.class === 'Chondrichthyes') counts.fish += 1;
      else if (org.taxonomy.phylum === 'Arthropoda') counts.arthropods += 1;
      else counts['other-inverts'] += 1;
    }
    return counts;
  }, []);

  const groupButtons: Array<{ id: GroupFilterId; label: string }> = [
    { id: 'all', label: t('common.all') },
    { id: 'bacteria', label: loc({ tr: 'Bakteriler', en: 'Bacteria' }) },
    { id: 'archaea', label: loc({ tr: 'Arkeler', en: 'Archaea' }) },
    { id: 'mammals', label: loc({ tr: 'Memeliler', en: 'Mammals' }) },
    { id: 'birds', label: loc({ tr: 'Kuşlar', en: 'Birds' }) },
    { id: 'reptiles', label: loc({ tr: 'Sürüngenler', en: 'Reptiles' }) },
    { id: 'amphibians', label: loc({ tr: 'Amfibiler', en: 'Amphibians' }) },
    { id: 'fish', label: loc({ tr: 'Balıklar', en: 'Fishes' }) },
    { id: 'arthropods', label: loc({ tr: 'Eklembacaklılar', en: 'Arthropods' }) },
    { id: 'other-inverts', label: loc({ tr: 'Diğer Omurgasızlar', en: 'Other Inverts' }) },
    { id: 'plants', label: loc({ tr: 'Bitkiler', en: 'Plants' }) },
    { id: 'fungi', label: loc({ tr: 'Mantarlar', en: 'Fungi' }) },
    { id: 'protists', label: loc({ tr: 'Protistler', en: 'Protists' }) },
  ];

  const availableRegions = useMemo(() => {
    const set = new Set<string>();
    for (const o of ORGANISMS) {
      o.geographicRegions?.forEach((r) => set.add(r));
    }
    return Array.from(set).sort();
  }, []);

  const breadcrumbNodes = useMemo(() => {
    const list: TaxonomyNode[] = [];
    let currentList: TaxonomyNode[] | undefined = TAXONOMY_TREE;
    for (const id of explorerPath) {
      const found: TaxonomyNode | undefined = currentList?.find((n) => n.id === id);
      if (!found) break;
      list.push(found);
      currentList = found.children;
    }
    return list;
  }, [explorerPath]);

  const currentParentNode = useMemo(
    () => findNodeByPathIds(TAXONOMY_TREE, explorerPath),
    [explorerPath],
  );

  const currentLevelNodes = useMemo(() => {
    const base = currentParentNode ? currentParentNode.children ?? [] : TAXONOMY_TREE;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter((node) => {
      const nameStr = loc(node.name).toLowerCase();
      const sciStr = node.scientificName.toLowerCase();
      const sumStr = loc(node.summary).toLowerCase();
      return nameStr.includes(q) || sciStr.includes(q) || sumStr.includes(q);
    });
  }, [currentParentNode, searchQuery, loc]);

  const branchOrganisms = useMemo(() => {
    if (currentParentNode) {
      return collectSpeciesUnderNode(currentParentNode, ORGANISMS);
    }
    return ORGANISMS;
  }, [currentParentNode]);

  const hasActiveFilter =
    searchQuery.trim().length > 0 ||
    groupFilter !== 'all' ||
    habitatFilter !== 'all' ||
    nutritionFilter !== 'all' ||
    iucnFilter !== 'all' ||
    regionFilter !== 'all';

  const filteredOrganisms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const baseList = hasActiveFilter ? ORGANISMS : branchOrganisms;

    const list = baseList.filter((org) => {
      if (!matchesGroupFilter(org, groupFilter)) return false;
      if (habitatFilter !== 'all' && org.habitat !== habitatFilter) return false;
      if (nutritionFilter !== 'all' && org.nutrition !== nutritionFilter) return false;
      if (iucnFilter !== 'all' && org.conservationStatus !== iucnFilter) return false;
      if (regionFilter !== 'all' && !(org.geographicRegions ?? []).includes(regionFilter)) return false;
      if (q) {
        const cachedName = pickLocalized(org.commonName, lang, undefined, undefined, false).toLowerCase();
        const cachedSummary = pickLocalized(org.summary, lang, undefined, undefined, false).toLowerCase();
        const matches =
          cachedName.includes(q) ||
          org.commonName.en.toLowerCase().includes(q) ||
          org.commonName.tr.toLowerCase().includes(q) ||
          org.scientificName.toLowerCase().includes(q) ||
          cachedSummary.includes(q) ||
          org.taxonomy.kingdom.toLowerCase().includes(q) ||
          (org.taxonomy.phylum?.toLowerCase().includes(q) ?? false) ||
          (org.taxonomy.class?.toLowerCase().includes(q) ?? false) ||
          (org.taxonomy.family?.toLowerCase().includes(q) ?? false);
        if (!matches) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortKey === 'az') {
        return stripParentheticalLatin(pickLocalized(a.commonName, lang, undefined, undefined, false), a.scientificName).localeCompare(
          stripParentheticalLatin(pickLocalized(b.commonName, lang, undefined, undefined, false), b.scientificName),
        );
      }
      if (sortKey === 'za') {
        return stripParentheticalLatin(pickLocalized(b.commonName, lang, undefined, undefined, false), b.scientificName).localeCompare(
          stripParentheticalLatin(pickLocalized(a.commonName, lang, undefined, undefined, false), a.scientificName),
        );
      }
      if (sortKey === 'recent') {
        return (b.addedOrder ?? 0) - (a.addedOrder ?? 0);
      }
      return (a.popularityRank ?? 9999) - (b.popularityRank ?? 9999);
    });
  }, [branchOrganisms, hasActiveFilter, groupFilter, habitatFilter, nutritionFilter, iucnFilter, regionFilter, searchQuery, sortKey, lang]);

  const totalPages = Math.max(1, Math.ceil(filteredOrganisms.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedOrganisms = useMemo(
    () => filteredOrganisms.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredOrganisms, safePage],
  );

  const toggleNode = (id: string) => {
    setExpandedNodes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleVerifyExternal = async (org: OrganismEntry) => {
    // Önceki doğrulama sonucunu koru; yeniden doğrularken panel kaybolup geri gelmesin.
    setVerifyState((prev) => ({
      ...prev,
      [org.id]: { ...prev[org.id], loading: true, error: undefined },
    }));
    try {
      // Tek bir servis çökse bile diğeri gösterilsin; zaman aşımı "eşleşme yok" gibi görünmesin.
      const [gbifRes, ncbiRes] = await Promise.allSettled([
        fetchGbifTaxonomy(org.gbifQuery ?? org.scientificName),
        fetchNcbiTaxonomy(org.ncbiQuery ?? org.scientificName),
      ]);
      const gbifData = gbifRes.status === 'fulfilled' ? gbifRes.value : null;
      const ncbiData = ncbiRes.status === 'fulfilled' ? ncbiRes.value : null;
      const gbifMatched = gbifData && gbifData.usageKey ? gbifData : undefined;
      const ncbiMatched = ncbiData && ncbiData.taxId ? ncbiData : undefined;
      const bothFailed = gbifRes.status === 'rejected' && ncbiRes.status === 'rejected';
      setVerifyState((prev) => ({
        ...prev,
        [org.id]: {
          loading: false,
          gbif: gbifMatched,
          ncbi: ncbiMatched,
          error: bothFailed
            ? loc({
                tr: 'Taksonomi sunucusuna ulaşılamadı. Lütfen tekrar deneyin.',
                en: 'Taxonomy service could not be reached. Please try again.',
              })
            : !gbifMatched && !ncbiMatched
              ? loc({
                  tr: 'GBIF ve NCBI’da bu canlı için eşleşme bulunamadı.',
                  en: 'No matching record was found on GBIF or NCBI for this organism.',
                })
              : undefined,
        },
      }));
    } catch {
      setVerifyState((prev) => ({
        ...prev,
        [org.id]: {
          loading: false,
          error: loc({ tr: 'Taksonomi servisine bağlanırken ağ hatası oluştu.', en: 'Network error contacting taxonomy endpoints.' }),
        },
      }));
    }
  };

  const renderTreeNodes = (nodes: TaxonomyNode[], depth = 0): React.ReactNode => {
    return (
      <ul
        className={
          depth === 0
            ? 'space-y-1.5'
            : 'mt-1 ms-4 ps-3 border-s border-slate-200 dark:border-slate-800 space-y-1'
        }
      >
        {nodes.map((node) => {
          const hasChildren = Boolean(node.children && node.children.length > 0);
          const isOpen = Boolean(expandedNodes[node.id]);
          const isSelected = Boolean(node.organismId && activeOrganism?.id === node.organismId);
          const displayTitle = stripParentheticalLatin(loc(node.name), node.scientificName);

          return (
            <li key={node.id}>
              <div className="flex items-center gap-1">
                {hasChildren ? (
                  <button
                    type="button"
                    onClick={() => toggleNode(node.id)}
                    aria-expanded={isOpen}
                    className="p-1 rounded-full text-slate-500 hover:bg-white/70 dark:hover:bg-white/10"
                  >
                    {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />}
                  </button>
                ) : (
                  <span className="w-5.5 inline-block text-center text-emerald-500">·</span>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (node.organismId) {
                      navigate('organisms', node.organismId);
                    } else if (hasChildren) {
                      toggleNode(node.id);
                    }
                  }}
                  className={`flex-1 text-start px-3 py-1.5 rounded-full text-xs transition ${
                    isSelected
                      ? 'bg-emerald-600 text-white font-semibold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-semibold">{displayTitle}</span>
                  <span
                    className={`ms-1.5 text-[11px] font-mono italic ${
                      isSelected ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {node.scientificName}
                  </span>
                </button>
              </div>

              {hasChildren && isOpen && renderTreeNodes(node.children!, depth + 1)}
            </li>
          );
        })}
      </ul>
    );
  };

  const renderOrganismDetail = (org: OrganismEntry) => {
    const trail = findTaxonomyPath(TAXONOMY_TREE, org.id);
    const cleanCommon = stripParentheticalLatin(loc(org.commonName), org.scientificName);
    const ext = verifyState[org.id];

    const infoSections = [
      { label: t('organisms.evolution'), body: loc(org.evolutionaryHistory) },
      { label: t('organisms.origin'), body: loc(org.origin) },
      { label: t('organisms.anatomy'), body: loc(org.anatomy) },
      { label: t('organisms.physiology'), body: loc(org.physiology) },
      { label: t('organisms.cellStructure'), body: loc(org.cellStructure) },
      { label: t('organisms.reproduction'), body: loc(org.reproduction) },
      { label: t('organisms.metabolism'), body: loc(org.metabolism) },
      { label: t('organisms.lifeCycle'), body: loc(org.lifeCycle) },
      { label: t('organisms.ecology'), body: loc(org.ecologicalRole) },
      { label: t('organisms.behavior'), body: loc(org.behaviorAndAdaptations) },
    ];

    const taxRanks = [
      { rank: 'domain' as const, val: org.taxonomy.domain },
      { rank: 'kingdom' as const, val: org.taxonomy.kingdom },
      org.taxonomy.phylum ? { rank: 'phylum' as const, val: org.taxonomy.phylum } : null,
      org.taxonomy.class ? { rank: 'class' as const, val: org.taxonomy.class } : null,
      org.taxonomy.order ? { rank: 'order' as const, val: org.taxonomy.order } : null,
      org.taxonomy.family ? { rank: 'family' as const, val: org.taxonomy.family } : null,
      org.taxonomy.genus ? { rank: 'genus' as const, val: org.taxonomy.genus } : null,
      org.taxonomy.species ? { rank: 'species' as const, val: org.taxonomy.species } : null,
    ].filter(Boolean) as Array<{ rank: TaxonomyNode['rank']; val: string }>;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('organisms', null)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.06] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500/60 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t('common.back')}
          </button>

          {trail.length > 0 && (
            <nav aria-label="Taxonomy breadcrumb" className="text-xs flex flex-wrap items-center gap-1.5">
              {trail.map((node, idx) => {
                const isLast = idx === trail.length - 1;
                const nodeLabel = stripParentheticalLatin(loc(node.name), node.scientificName);
                return (
                  <React.Fragment key={node.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (!isLast) {
                          setViewMode('visual');
                          setExplorerPath(trail.slice(0, idx + 1).map((n) => n.id));
                          navigate('organisms', null);
                        }
                      }}
                      className={`px-2 py-0.5 rounded-md transition ${
                        isLast
                          ? 'font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 cursor-default'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {nodeLabel}
                    </button>
                    {!isLast && <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                  </React.Fragment>
                );
              })}
            </nav>
          )}
        </div>

        {/* Detail Hero Card */}
        <div className="bio-card rounded-[2rem] sm:rounded-[2.4rem] overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {org.image && (
              <div className="md:col-span-5 bg-slate-950 relative">
                <img
                  src={org.image}
                  alt={org.scientificName}
                  onError={(e) => {
                    const el = e.currentTarget;
                    el.onerror = null;
                    el.src = buildSpecimenPlate(org.category, org.id, org.scientificName, org.accentColor);
                  }}
                  className="w-full h-full min-h-[240px] max-h-[340px] object-cover"
                />
                {org.image.startsWith('http') && (
                  <a
                    href={`https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(org.scientificName)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute bottom-2 end-2 px-2 py-1 rounded-md bg-slate-950/75 text-[10px] text-slate-200 hover:text-white border border-white/10 backdrop-blur-sm"
                  >
                    {loc({ tr: 'Görsel: Wikimedia Commons', en: 'Image: Wikimedia Commons' })}
                  </a>
                )}
              </div>
            )}
            <div className={`${org.image ? 'md:col-span-7' : 'md:col-span-12'} p-6 space-y-4`}>
              <div>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60">
                    {org.taxonomy.domain} · {org.taxonomy.kingdom}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {getLocalizedHabitatLabel(org.habitat, lang)}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {getLocalizedNutritionLabel(org.nutrition, lang)}
                  </span>
                  {org.conservationStatus && (
                    <span className={`px-2 py-0.5 rounded-md border font-bold ${IUCN_COLORS[org.conservationStatus]}`}>
                      IUCN: {org.conservationStatus}
                    </span>
                  )}
                  {org.sizeRange && (
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      <Scale className="w-3 h-3 inline me-1" />
                      {org.sizeRange}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2 tracking-tight">
                  {cleanCommon}
                </h2>
                <p className="text-base italic font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {org.scientificName}
                </p>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{loc(org.summary)}</p>

              {org.geographicRegions && org.geographicRegions.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <Globe2 className="w-3.5 h-3.5 text-sky-600" />
                  <span>{org.geographicRegions.map((r) => loc({ tr: r, en: r })).join(' · ')}</span>
                </div>
              )}

              <DetailActionBar
                item={{
                  id: org.id,
                  entityType: 'organism',
                  title: cleanCommon,
                  scientificName: org.scientificName,
                }}
                shareHash={`#organisms/${org.id}`}
                allowCompare
              />
            </div>
          </div>
        </div>

        {/* Live GBIF / NCBI Verification Panel */}
        <div className="bio-card rounded-[2rem] sm:rounded-[2.4rem] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {loc({
                tr: 'Canlı Taksonomi Doğrulama (GBIF & NCBI Proxy)',
                en: 'Live Taxonomic Verification (GBIF Backbone & NCBI Taxonomy)',
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {loc({
                tr: `${org.scientificName} için resmi GBIF tür anahtarı ve NCBI Taxonomy ID sorgulayın.`,
                en: `Query official GBIF Species Match and NCBI Taxonomy ID for ${org.scientificName}.`,
              })}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleVerifyExternal(org)}
            disabled={ext?.loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bio-cta disabled:opacity-60 text-white text-xs font-semibold"
          >
            {ext?.loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Globe2 className="w-3.5 h-3.5" />}
            {loc({ tr: 'GBIF & NCBI Doğrula', en: 'Verify on GBIF & NCBI' })}
          </button>

          {ext && (ext.gbif || ext.ncbi || ext.error) && (
            <div className="w-full pt-2 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {ext.gbif && (
                <div className="rounded-[1.3rem] bg-white/50 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/10 p-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                      GBIF BACKBONE · {ext.gbif.status ?? 'MATCHED'}
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-white mt-0.5">
                      usageKey: {ext.gbif.usageKey ?? '—'} ({ext.gbif.confidence ?? '—'}%)
                    </div>
                  </div>
                  <a
                    href={ext.gbif.gbifUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 hover:underline font-medium shrink-0"
                  >
                    GBIF <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
              {ext.ncbi && (
                <div className="rounded-[1.3rem] bg-white/50 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/10 p-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] text-sky-600 dark:text-sky-400">
                      NCBI TAXONOMY · {ext.ncbi.division ?? 'VERIFIED'}
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-white mt-0.5">
                      taxid: {ext.ncbi.taxId ?? '—'}
                    </div>
                  </div>
                  <a
                    href={ext.ncbi.ncbiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 hover:underline font-medium shrink-0"
                  >
                    NCBI <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
              {ext.error && <div className="sm:col-span-2 text-amber-600 dark:text-amber-400">{ext.error}</div>}
            </div>
          )}
        </div>

        {/* Taxonomic Line + Genetics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 bio-card rounded-[2rem] sm:rounded-[2.4rem] p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-emerald-600" />
              {t('organisms.taxonomyTree')}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {taxRanks.map((r) => (
                <div
                  key={r.rank}
                  className="rounded-[1.3rem] bg-white/50 dark:bg-white/[0.04] p-2.5 border border-slate-900/[0.06] dark:border-white/10"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {getLocalizedRankLabel(r.rank, lang)}
                  </div>
                  <div
                    className={`text-xs font-semibold text-slate-900 dark:text-slate-100 mt-0.5 ${
                      r.rank === 'genus' || r.rank === 'species' ? 'italic' : ''
                    }`}
                  >
                    {r.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bio-card rounded-[2rem] sm:rounded-[2.4rem] p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Dna className="w-4 h-4 text-sky-600" />
              {t('organisms.genetics')}
            </h3>
            <div className="space-y-2 text-xs">
              {org.genetics.chromosomeCount && (
                <div className="flex justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-1.5">
                  <span className="text-slate-500 dark:text-slate-400 shrink-0">
                    {loc({ tr: 'Kromozom / Ploidi', en: 'Chromosomes / Ploidy'})}
                  </span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-white text-end tabular-nums">
                    {locDynamic(org.genetics.chromosomeCount, lang)}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-1.5">
                <span className="text-slate-500 dark:text-slate-400 shrink-0">
                  {loc({ tr: 'Genom Boyutu', en: 'Genome Size'})}
                </span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white text-end tabular-nums">
                  {locDynamic(org.genetics.genomeSize, lang)}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed pt-1">{loc(org.genetics.notes)}</p>
            </div>
          </div>
        </div>

        {/* Quantitative Facts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {org.keyFacts.map((kf, idx) => (
            <div
              key={idx}
              className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-4"
            >
              <div className="text-xs text-slate-500 dark:text-slate-400">{loc(kf.label)}</div>
              <div className="text-base font-bold font-mono text-slate-900 dark:text-white mt-1 tabular-nums">
                {kf.value}
              </div>
            </div>
          ))}
        </div>

        {org.animationType && (
          <BiologicalAnimationStage
            animationType={org.animationType}
            title={`${cleanCommon} — ${t('organisms.simulation')}`}
            lang={lang}
            autoPlay={settings.autoPlayAnimations}
            isDark={theme === 'dark'}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {infoSections.map((sec) => (
            <article
              key={sec.label}
              className="bio-card rounded-[2rem] sm:rounded-[2.4rem] p-5"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{sec.label}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </div>

        <SourcesPanel sources={org.sources} />
      </div>
    );
  };

  if (activeOrganism) {
    return <div className="space-y-6 pb-16">{renderOrganismDetail(activeOrganism)}</div>;
  }

  return (
    <div className="space-y-5 sm:space-y-6 pb-16">
      {/* Page Bento Hero + View Mode & Domain Comparison Switcher */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="bio-card relative overflow-hidden lg:col-span-8 rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9 flex flex-col justify-center">
          <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-blue-500/20" aria-hidden="true" />
          <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-emerald-500/15" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <SectionLogo section="organisms" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
              <span className="bio-chip">
                <Compass className="w-3 h-3" />
                {loc({ tr: `${ORGANISMS.length} kayıtlı canlı türü`, en: `${ORGANISMS.length} cataloged species` })}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold bio-text-gradient tracking-tight leading-[1.06]">
              {t('organisms.title')}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-2xl leading-relaxed">
              {t('organisms.subtitle')}
            </p>
          </div>
        </div>

        <div className="bio-card relative overflow-hidden lg:col-span-4 rounded-[2.4rem] sm:rounded-[3rem] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {loc({ tr: 'Görünüm ve karşılaştırma', en: 'View & comparison' })}
            </span>
            <button
              type="button"
              onClick={() => setShowDomainMatrix((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition ${
                showDomainMatrix
                  ? 'bio-cta text-white'
                  : 'border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              {loc({ tr: '3 Üst Âlem', en: '3-Domain Matrix' })}
            </button>
          </div>

          <div className="inline-flex w-full rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.05] p-1">
            <button
              type="button"
              onClick={() => setViewMode('visual')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition ${
                viewMode === 'visual'
                  ? 'bio-cta text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-blue-500/[0.08] dark:hover:bg-white/[0.07]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              {t('organisms.visualExplorer')}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('tree')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition ${
                viewMode === 'tree'
                  ? 'bio-cta text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-blue-500/[0.08] dark:hover:bg-white/[0.07]'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              {t('organisms.treeView')}
            </button>
          </div>
        </div>
      </section>

      {/* Eukaryote vs Bacteria vs Archaea Comparison Matrix */}
      {showDomainMatrix && (
        <div className="bio-card overflow-hidden rounded-[2rem] sm:rounded-[2.4rem]">
          <div className="px-4 py-3 bg-emerald-50/70 dark:bg-emerald-950/30 border-b border-emerald-200/70 dark:border-emerald-900/50 text-xs font-bold text-emerald-900 dark:text-emerald-200">
            {loc({
              tr: 'Üç Üst Âlem Karşılaştırması: Bacteria vs Archaea vs Eukarya',
              en: 'Three-Domain Cellular Comparison: Bacteria vs Archaea vs Eukarya',
            })}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-start">
              <thead className="bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="p-3 text-start">{loc({ tr: 'Özellik', en: 'Trait' })}</th>
                  <th className="p-3 text-start text-teal-700 dark:text-teal-300">Bacteria</th>
                  <th className="p-3 text-start text-purple-700 dark:text-purple-300">Archaea</th>
                  <th className="p-3 text-start text-sky-700 dark:text-sky-300">Eukarya</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
                {[
                  [
                    loc({ tr: 'Zarlı Çekirdek', en: 'Membrane-Bound Nucleus' }),
                    loc({ tr: 'Yok (Nükleoit)', en: 'Absent (Nucleoid)' }),
                    loc({ tr: 'Yok (Nükleoit)', en: 'Absent (Nucleoid)' }),
                    loc({ tr: 'Var (Çift Zar)', en: 'Present (Double Envelope)' }),
                  ],
                  [
                    loc({ tr: 'Hücre Duvarı Kimyası', en: 'Cell Wall Chemistry' }),
                    loc({ tr: 'Peptidoglikan (Mürein)', en: 'Peptidoglycan' }),
                    loc({ tr: 'S-Tabakası / Psödomürein (Peptidoglikan YOK)', en: 'S-layer / Pseudopeptidoglycan (No Peptidoglycan)' }),
                    loc({ tr: 'Selüloz (Bitki) / Kitin (Mantar) / Yok (Hayvan)', en: 'Cellulose / Chitin / None (Animal)' }),
                  ],
                  [
                    loc({ tr: 'Zar Lipit Bağları', en: 'Membrane Lipid Linkages' }),
                    loc({ tr: 'Ester-bağlı dalsız yağ asitleri', en: 'Ester-linked unbranched fatty acids' }),
                    loc({ tr: 'Eter-bağlı dallı izoprenoit (Tek/Çift kat)', en: 'Ether-linked branched isoprenoids' }),
                    loc({ tr: 'Ester-bağlı fosfolipit çift katman', en: 'Ester-linked phospholipid bilayer' }),
                  ],
                  [
                    loc({ tr: 'Ribozomlar & Histonlar', en: 'Ribosomes & Histones' }),
                    loc({ tr: '70S · Histon yok', en: '70S · Histon yok' }),
                    loc({ tr: '70S · Arkeal histonlar var', en: '70S · Archaeal histones present' }),
                    loc({ tr: '80S · Çekirdek histon oktameri', en: '80S · Nuclear histone octamers' }),
                  ],
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="p-3 font-semibold">{row[0]}</td>
                    <td className="p-3">{row[1]}</td>
                    <td className="p-3">{row[2]}</td>
                    <td className="p-3">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Multi-Facet Search, Filters & Sort Bar */}
      <div className="bio-card rounded-[2rem] sm:rounded-[2.4rem] p-4 sm:p-5 space-y-3 shadow-xs">
        <div className="flex flex-col xl:flex-row xl:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('organisms.searchCategory')}
              className="w-full rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.06] ps-10 pe-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={habitatFilter}
              onChange={(e) => setHabitatFilter(e.target.value as OrganismEntry['habitat'] | 'all')}
              aria-label={t('organisms.habitat')}
              className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="all">{t('organisms.habitat')}: {t('common.all')}</option>
              <option value="terrestrial">{getLocalizedHabitatLabel('terrestrial', lang)}</option>
              <option value="aquatic">{getLocalizedHabitatLabel('aquatic', lang)}</option>
              <option value="extreme">{getLocalizedHabitatLabel('extreme', lang)}</option>
              <option value="host-associated">{getLocalizedHabitatLabel('host-associated', lang)}</option>
              <option value="cosmopolitan">{getLocalizedHabitatLabel('cosmopolitan', lang)}</option>
            </select>

            <select
              value={nutritionFilter}
              onChange={(e) => setNutritionFilter(e.target.value as OrganismEntry['nutrition'] | 'all')}
              aria-label={t('organisms.nutrition')}
              className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="all">{t('organisms.nutrition')}: {t('common.all')}</option>
              <option value="heterotroph">{getLocalizedNutritionLabel('heterotroph', lang)}</option>
              <option value="phototroph">{getLocalizedNutritionLabel('phototroph', lang)}</option>
              <option value="chemotroph">{getLocalizedNutritionLabel('chemotroph', lang)}</option>
              <option value="saprotroph">{getLocalizedNutritionLabel('saprotroph', lang)}</option>
              <option value="autotroph">{getLocalizedNutritionLabel('autotroph', lang)}</option>
            </select>

            <select
              value={iucnFilter}
              onChange={(e) => setIucnFilter(e.target.value as ConservationStatusCode | 'all')}
              aria-label="IUCN Status"
              className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="all">IUCN: {t('common.all')}</option>
              {(['LC', 'NT', 'VU', 'EN', 'CR', 'EW', 'EX', 'DD', 'NE'] as const).map((code) => (
                <option key={code} value={code}>{code}</option>
              ))}
            </select>

            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              aria-label="Geographic Region"
              className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="all">{loc({ tr: 'Bölge', en: 'Region' })}: {t('common.all')}</option>
              {availableRegions.map((reg) => (
                <option key={reg} value={reg}>{loc({ tr: reg, en: reg })}</option>
              ))}
            </select>

            <div className="inline-flex items-center gap-1 rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-2.5 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortKey}
                onChange={(e) => setSortKey(e.target.value as SortKey)}
                aria-label="Sort species"
                className="bg-transparent text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
              >
                <option value="popular">{loc({ tr: 'Popülerlik', en: 'Popularity' })}</option>
                <option value="az">A–Z</option>
                <option value="za">Z–A</option>
                <option value="recent">{loc({ tr: 'Yeni Eklenenler', en: 'Recently Added' })}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Granular Taxonomic Group Chips with Live Array Counts */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {groupButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setGroupFilter(btn.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition tabular-nums ${
                groupFilter === btn.id
                  ? 'bio-cta text-white font-semibold'
                  : 'bg-white/60 dark:bg-white/[0.06] border border-slate-900/[0.06] dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/[0.1]'
              }`}
            >
              {btn.label} ({groupCounts[btn.id]})
            </button>
          ))}
        </div>
      </div>

      {viewMode === 'visual' ? (
        <div className="space-y-6">
          {!hasActiveFilter && (
            <div className="flex flex-wrap items-center justify-between gap-2 bio-card rounded-[2rem] sm:rounded-[2.4rem] px-4 py-3">
              <nav aria-label="Explorer breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setExplorerPath([])}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold transition ${
                    explorerPath.length === 0
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  {t('organisms.browseAll')}
                </button>

                {breadcrumbNodes.map((node, idx) => {
                  const isLast = idx === breadcrumbNodes.length - 1;
                  const cleanTitle = stripParentheticalLatin(loc(node.name), node.scientificName);
                  return (
                    <React.Fragment key={node.id}>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <button
                        type="button"
                        onClick={() => setExplorerPath(explorerPath.slice(0, idx + 1))}
                        className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                          isLast
                            ? 'bio-cta text-white'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {cleanTitle}
                      </button>
                    </React.Fragment>
                  );
                })}
              </nav>

              {explorerPath.length > 0 && (
                <button
                  type="button"
                  onClick={() => setExplorerPath((prev) => prev.slice(0, -1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.06] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {t('common.back')}
                </button>
              )}
            </div>
          )}

          {!hasActiveFilter && currentParentNode && (
            <div className="bio-card rounded-[2rem] sm:rounded-[2.4rem] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span>{getLocalizedRankLabel(currentParentNode.rank, lang)}</span>
                  <span>·</span>
                  <span className="italic normal-case">{currentParentNode.scientificName}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {stripParentheticalLatin(loc(currentParentNode.name), currentParentNode.scientificName)}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {loc(currentParentNode.summary)}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono">
                <div className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-3.5 py-2 text-center">
                  <div className="text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                    {countDirectSubgroups(currentParentNode)}
                  </div>
                  <div className="text-[10px] text-slate-500">{t('organisms.subgroupsCount')}</div>
                </div>
                <div className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-3.5 py-2 text-center">
                  <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {countSpeciesInNode(currentParentNode)}
                  </div>
                  <div className="text-[10px] text-slate-500">{t('organisms.speciesCount')}</div>
                </div>
              </div>
            </div>
          )}

          {!hasActiveFilter && currentLevelNodes.length > 0 && currentLevelNodes.length <= 24 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentLevelNodes.map((node) => {
                const isLeaf = Boolean(node.organismId);
                const speciesCount = countSpeciesInNode(node);
                const subgroupCount = countDirectSubgroups(node);
                const artwork = getNodeArtwork(node, ORGANISMS);
                const cleanTitle = stripParentheticalLatin(loc(node.name), node.scientificName);

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      if (node.organismId) {
                        navigate('organisms', node.organismId);
                      } else {
                        setExplorerPath((prev) => [...prev, node.id]);
                      }
                    }}
                    className="group text-start bio-card bio-lift overflow-hidden rounded-[2rem] flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-36 w-full bg-slate-900 overflow-hidden">
                        <img
                          src={artwork}
                          alt={node.scientificName}
                          onError={(e) => {
                            const el = e.currentTarget;
                            el.onerror = null;
                            el.src = getNodeFallbackArtwork(node);
                          }}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                        <div className="absolute top-3 start-3">
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider font-semibold bg-slate-950/80 text-emerald-300 border border-white/10 backdrop-blur-sm">
                            {getLocalizedRankLabel(node.rank, lang)}
                          </span>
                        </div>
                        <div className="absolute bottom-3 start-3 end-3">
                          <h3 className="text-lg font-bold text-white leading-tight">{cleanTitle}</h3>
                          <div className="text-xs italic font-mono text-slate-300 mt-0.5">{node.scientificName}</div>
                        </div>
                      </div>

                      <div className="p-4">
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                          {loc(node.summary)}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span className="tabular-nums">
                        {isLeaf
                          ? t('organisms.speciesCount')
                          : `${subgroupCount} ${t('organisms.subgroupsCount')} · ${speciesCount} ${t('organisms.speciesCount')}`}
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold group-hover:translate-x-0.5 transition">
                        {isLeaf
                          ? t('home.openEntry')
                          : loc({ tr: 'Keşfet', en: 'Explore'})}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Paginated 1-4 Column Species Gallery */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-600" />
                {hasActiveFilter
                  ? loc({ tr: 'Filtrelenmiş Tür Galerisi', en: 'Filtered Species Gallery' })
                  : loc({ tr: 'Tür Galerisi', en: 'Verified Species Gallery' })}
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {filteredOrganisms.length} {t('organisms.speciesCount')} · {loc({ tr: 'Sayfa', en: 'Page' })} {safePage}/{totalPages}
              </span>
            </div>

            {filteredOrganisms.length === 0 ? (
              <div className="bio-card rounded-[2rem] sm:rounded-[2.4rem] p-8 text-center text-sm text-slate-500">
                {t('common.noResults')}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {paginatedOrganisms.map((org) => {
                    const cleanTitle = stripParentheticalLatin(loc(org.commonName), org.scientificName);
                    return (
                      <button
                        key={org.id}
                        type="button"
                        onClick={() => navigate('organisms', org.id)}
                        className="group text-start bio-card bio-lift overflow-hidden rounded-[2rem] flex flex-col justify-between"
                      >
                        <div>
                          {org.image && (
                            <div className="relative h-32 w-full bg-slate-900 overflow-hidden">
                              <img
                                src={org.image}
                                alt={org.scientificName}
                                loading="lazy"
                                onError={(e) => {
                                  const el = e.currentTarget;
                                  el.onerror = null;
                                  el.src = buildSpecimenPlate(org.category, org.id, org.scientificName, org.accentColor);
                                }}
                                className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                              />
                              {org.conservationStatus && (
                                <span
                                  className={`absolute top-2 end-2 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border backdrop-blur-sm ${IUCN_COLORS[org.conservationStatus]}`}
                                >
                                  {org.conservationStatus}
                                </span>
                              )}
                            </div>
                          )}
                          <div className="p-4 space-y-1">
                            <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                              <span className="text-emerald-700 dark:text-emerald-400 font-semibold truncate">
                                {org.taxonomy.class || org.taxonomy.kingdom}
                              </span>
                              <span className="text-slate-400">·</span>
                              <span className="text-slate-500 dark:text-slate-400">
                                {getLocalizedHabitatLabel(org.habitat, lang)}
                              </span>
                            </div>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{cleanTitle}</h3>
                            <div className="text-[11px] italic text-slate-500 dark:text-slate-400 truncate">
                              {org.scientificName}
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 pt-1">
                              {loc(org.summary)}
                            </p>
                          </div>
                        </div>
                        <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
                          <span>{org.sizeRange || '—'}</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                            {(org.geographicRegions?.[0] ?? org.taxonomy.domain)} →
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {totalPages > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      {loc({ tr: 'Önceki', en: 'Previous' })}
                    </button>
                    <span className="text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                      {loc({ tr: 'Sayfa', en: 'Page' })} {safePage} / {totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40"
                    >
                      {loc({ tr: 'Sonraki', en: 'Next' })}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      ) : (
        /* Classic Interactive Taxonomic Tree View + Paginated Right Gallery */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-4 bio-card rounded-[2rem] sm:rounded-[2.4rem] p-4 lg:sticky lg:top-20 max-h-[78vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-emerald-600" />
                {t('organisms.taxonomyTree')}
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">{ORGANISMS.length}</span>
            </div>
            {renderTreeNodes(TAXONOMY_TREE)}
          </aside>

          <div className="lg:col-span-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {paginatedOrganisms.map((org) => {
                const cleanTitle = stripParentheticalLatin(loc(org.commonName), org.scientificName);
                return (
                  <button
                    key={org.id}
                    type="button"
                    onClick={() => navigate('organisms', org.id)}
                    className="text-start bio-card bio-lift overflow-hidden rounded-[2rem] flex flex-col justify-between"
                  >
                    {org.image && (
                      <img src={org.image} alt={org.scientificName} loading="lazy" className="w-full h-32 object-cover" />
                    )}
                    <div className="p-4 space-y-1.5">
                      <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                        {org.taxonomy.domain} · {org.taxonomy.kingdom} · {getLocalizedHabitatLabel(org.habitat, lang)}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{cleanTitle}</h3>
                      <div className="text-xs italic text-slate-500 dark:text-slate-400">{org.scientificName}</div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 pt-1">{loc(org.summary)}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-xs font-semibold disabled:opacity-40"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  {loc({ tr: 'Önceki', en: 'Previous' })}
                </button>
                <span className="text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                  {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-xs font-semibold disabled:opacity-40"
                >
                  {loc({ tr: 'Sonraki', en: 'Next' })}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
