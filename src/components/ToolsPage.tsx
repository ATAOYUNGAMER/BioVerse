import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  GitBranch,
  GitCompare,
  Layers,
  Map,
  Microscope,
  Plus,
  RotateCw,
  StickyNote,
  Trash2,
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { DAILY_MISSIONS, FLASHCARDS, GLOSSARY_TERMS, LEARNING_PATHS } from '../data/domainsAndTools';
import { ORGANISMS } from '../data/organisms';
import { VIRUSES } from '../data/viruses';
import type { FlashcardItem } from '../types/bioverse';
import { storage, type FavoriteRef } from '../utils/storage';
import {
  getLocalizedHabitatLabel,
  getLocalizedNutritionLabel,
  stripParentheticalLatin,
} from '../utils/taxonomyHelper';
import { MicroscopeScaleLab } from './labs/MicroscopeScaleLab';
import { PhylogenyAndRangeLab } from './labs/PhylogenyAndRangeLab';
import { ProcessSimulatorLab } from './labs/ProcessSimulatorLab';

type ToolsTab =
  | 'favorites'
  | 'compare'
  | 'glossary'
  | 'flashcards'
  | 'paths'
  | 'simulator'
  | 'microscope'
  | 'phylogeny'
  | 'notes'
  | 'missions';

export const ToolsPage: React.FC = () => {
  const {
    selectedId,
    navigate,
    lang,
    theme,
    favorites,
    toggleFavorite,
    notes,
    addNote,
    deleteNote,
    completedMissions,
    toggleMission,
    compareIds,
    setCompareSlot,
    t,
    loc,
  } = useBioverse();

  const [tab, setTab] = useState<ToolsTab>('glossary');
  const [glossaryFilter, setGlossaryFilter] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('all');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [compareMode, setCompareMode] = useState<'organisms' | 'viruses'>('organisms');
  const [compareSearch, setCompareSearch] = useState('');
  const [virusCompareIds, setVirusCompareIds] = useState<[string, string]>([
    VIRUSES[0]?.id ?? 'bacteriophage-t4',
    VIRUSES[1]?.id ?? 'sars-cov-2',
  ]);

  const [customCards, setCustomCards] = useState<FlashcardItem[]>(() => storage.getCustomFlashcards());
  const [masteredIds, setMasteredIds] = useState<string[]>(() => storage.getMasteredFlashcards());
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newHint, setNewHint] = useState('');

  useEffect(() => {
    if (
      selectedId &&
      [
        'favorites',
        'compare',
        'glossary',
        'flashcards',
        'paths',
        'simulator',
        'microscope',
        'phylogeny',
        'notes',
        'missions',
      ].includes(selectedId)
    ) {
      setTab(selectedId as ToolsTab);
    }
  }, [selectedId]);

  const orgA = ORGANISMS.find((o) => o.id === compareIds[0]) ?? ORGANISMS[0];
  const orgB = ORGANISMS.find((o) => o.id === compareIds[1]) ?? ORGANISMS[1];
  const virusA = VIRUSES.find((v) => v.id === virusCompareIds[0]) ?? VIRUSES[0];
  const virusB = VIRUSES.find((v) => v.id === virusCompareIds[1]) ?? VIRUSES[1];

  const compareOrganismOptions = useMemo(() => {
    const q = compareSearch.trim().toLowerCase();
    const list = q
      ? ORGANISMS.filter(
          (o) =>
            o.scientificName.toLowerCase().includes(q) ||
            loc(o.commonName).toLowerCase().includes(q),
        )
      : ORGANISMS;
    const sliced = list.slice(0, 120);
    if (!sliced.some((o) => o.id === orgA.id)) sliced.unshift(orgA);
    if (!sliced.some((o) => o.id === orgB.id)) sliced.push(orgB);
    return sliced;
  }, [compareSearch, loc, orgA, orgB]);

  const compareVirusOptions = useMemo(() => {
    const q = compareSearch.trim().toLowerCase();
    const list = q
      ? VIRUSES.filter(
          (v) =>
            v.scientificName.toLowerCase().includes(q) ||
            loc(v.commonName).toLowerCase().includes(q) ||
            v.taxonomy.family.toLowerCase().includes(q),
        )
      : VIRUSES;
    return list.slice(0, 146);
  }, [compareSearch, loc]);

  const glossaryCategories = useMemo(
    () => ['all', ...Array.from(new Set(GLOSSARY_TERMS.map((g) => g.category)))],
    [],
  );

  const filteredGlossary = useMemo(() => {
    const q = glossaryFilter.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((g) => {
      if (glossaryCategory !== 'all' && g.category !== glossaryCategory) return false;
      if (!q) return true;
      return (
        loc(g.term).toLowerCase().includes(q) ||
        loc(g.definition).toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [glossaryFilter, glossaryCategory, loc]);

  const allCards = useMemo(() => [...FLASHCARDS, ...customCards], [customCards]);
  const activeCard = allCards[cardIndex % allCards.length];

  const handleAddCustomCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    const item: FlashcardItem = {
      id: `custom-${Date.now()}`,
      category: { tr: 'Kişisel Kart', en: 'Custom Card' },
      front: { tr: newFront.trim(), en: newFront.trim() },
      back: { tr: newBack.trim(), en: newBack.trim() },
      hint: newHint.trim() || undefined,
    };
    const next = [...customCards, item];
    setCustomCards(next);
    storage.setCustomFlashcards(next);
    setNewFront('');
    setNewBack('');
    setNewHint('');
    setCardIndex(FLASHCARDS.length + next.length - 1);
    setFlipped(false);
  };

  const toggleMastered = (id: string) => {
    const next = masteredIds.includes(id)
      ? masteredIds.filter((x) => x !== id)
      : [...masteredIds, id];
    setMasteredIds(next);
    storage.setMasteredFlashcards(next);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    addNote(noteTitle, noteContent);
    setNoteTitle('');
    setNoteContent('');
  };

  const getEntityTypeLabel = (entityType: FavoriteRef['entityType']): string => {
    switch (entityType) {
      case 'organism':
        return t('nav.organisms');
      case 'virus':
        return t('nav.viruses');
      case 'body-system':
        return t('nav.humanBiology');
      case 'molecule':
        return t('nav.biochemistry');
      default:
        return t('nav.discover');
    }
  };

  const getLearningLevelLabel = (level: string): string => {
    if (level === 'beginner') {
      return loc({ tr: '1 · Başlangıç', en: '1 · Beginner'});
    }
    if (level === 'intermediate') {
      return loc({ tr: '2 · Orta Düzey', en: '2 · Intermediate'});
    }
    if (level === 'advanced') {
      return loc({ tr: '3 · İleri Düzey', en: '3 · Advanced'});
    }
    if (level === 'university') {
      return loc({ tr: '4 · Üniversite', en: '4 · University'});
    }
    if (level === 'academic') {
      return loc({ tr: '5 · Akademik', en: '5 · Academic'});
    }
    return level;
  };

  const tabs: Array<{ id: ToolsTab; label: string; icon: React.ReactNode }> = [
    { id: 'favorites', label: `${t('tools.favorites')} (${favorites.length})`, icon: <Bookmark className="w-3.5 h-3.5" /> },
    { id: 'compare', label: t('tools.compare'), icon: <GitCompare className="w-3.5 h-3.5" /> },
    { id: 'glossary', label: `${t('tools.glossary')} (${GLOSSARY_TERMS.length})`, icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'flashcards', label: `${t('tools.flashcards')} (${allCards.length})`, icon: <RotateCw className="w-3.5 h-3.5" /> },
    { id: 'paths', label: `${t('tools.learningPaths')} (5)`, icon: <Map className="w-3.5 h-3.5" /> },
    { id: 'simulator', label: loc({ tr: 'Süreç Simülatörü', en: 'Process Curves' }), icon: <Activity className="w-3.5 h-3.5" /> },
    { id: 'microscope', label: loc({ tr: 'Ölçek Lab', en: 'Scale Lab' }), icon: <Microscope className="w-3.5 h-3.5" /> },
    { id: 'phylogeny', label: loc({ tr: 'Filogeni & Harita', en: 'Phylogeny & Map' }), icon: <GitBranch className="w-3.5 h-3.5" /> },
    { id: 'notes', label: `${t('tools.notes')} (${notes.length})`, icon: <StickyNote className="w-3.5 h-3.5" /> },
    { id: 'missions', label: t('tools.dailyMission'), icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6 pb-16">
      <div className="bio-card relative overflow-hidden rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9">
        <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-blue-500/25" aria-hidden="true" />
        <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-violet-500/15 dark:bg-violet-600/20" aria-hidden="true" />
        <div className="relative">
          <span className="bio-chip mb-3.5">
            <Layers className="w-3 h-3" />
            {loc({ tr: 'Çalışma, karşılaştırma ve simülasyon merkezi', en: 'Study, comparison & simulation workbench'})}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold tracking-tight leading-[1.06] bio-text-gradient">
            {t('nav.tools')}
          </h1>
        </div>
      </div>

      <div className="bio-card rounded-[2.2rem] sm:rounded-[3rem] p-2 sm:p-2.5 flex flex-wrap gap-1.5">
        {tabs.map((tb) => {
          const active = tab === tb.id;
          return (
            <button
              key={tb.id}
              type="button"
              onClick={() => setTab(tb.id)}
              className={`inline-flex items-center gap-2 px-2 py-1.5 pe-3.5 rounded-full text-xs font-semibold transition ${
                active
                  ? 'bio-cta text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-blue-500/[0.08] dark:hover:bg-white/[0.07]'
              }`}
            >
              <span
                className={`w-7 h-7 shrink-0 rounded-full grid place-items-center transition-colors ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-gradient-to-br from-blue-600/15 to-cyan-500/15 ring-1 ring-blue-500/15 text-blue-700 dark:text-blue-300'
                }`}
              >
                {tb.icon}
              </span>
              {tb.label}
            </button>
          );
        })}
      </div>

      {tab === 'favorites' && (
        <div className="bio-card rounded-[2rem] p-5 sm:p-6">
          {favorites.length === 0 ? (
            <div className="flex flex-col items-center text-center py-10 px-4">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/15 to-cyan-500/15 ring-1 ring-blue-500/15 text-blue-600 dark:text-blue-300 flex items-center justify-center mb-3">
                <Bookmark className="w-6 h-6" />
              </span>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                {loc({ tr: 'Henüz favori eklemedin', en: 'No favourites yet' })}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                {loc({
                  tr: 'Canlı, virüs, molekül veya vücut sistemi detaylarında “Favorilere Ekle” ile burada biriktir.',
                  en: 'Use “Add to favourites” on any organism, virus, molecule or body system to collect it here.',
                })}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {favorites.map((fav) => (
                <div
                  key={fav.id}
                  className="rounded-[1.5rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/70 dark:bg-white/[0.04] p-4 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      const sec =
                        fav.entityType === 'organism'
                          ? 'organisms'
                          : fav.entityType === 'virus'
                            ? 'viruses'
                            : fav.entityType === 'body-system'
                              ? 'human-biology'
                              : fav.entityType === 'molecule'
                                ? 'biochemistry'
                                : 'discover';
                      navigate(sec, fav.id);
                    }}
                    className="text-start flex-1 min-w-0"
                  >
                    <div className="text-[10px] font-mono uppercase text-blue-600 dark:text-blue-300">
                      {getEntityTypeLabel(fav.entityType)}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{fav.title}</div>
                    {fav.scientificName && (
                      <div className="text-xs italic text-slate-500 truncate">{fav.scientificName}</div>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(fav)}
                    aria-label={t('settings.clearFavorites')}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'compare' && (
        <div className="bio-card rounded-[2rem] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] p-1">
              <button
                type="button"
                onClick={() => setCompareMode('organisms')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                  compareMode === 'organisms'
                    ? 'bio-cta text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {t('nav.organisms')} ({ORGANISMS.length})
              </button>
              <button
                type="button"
                onClick={() => setCompareMode('viruses')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                  compareMode === 'viruses'
                    ? 'bio-cta text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {t('nav.viruses')} ({VIRUSES.length})
              </button>
            </div>
            <input
              type="text"
              value={compareSearch}
              onChange={(e) => setCompareSearch(e.target.value)}
              placeholder={loc({ tr: 'Listeyi filtrele...', en: 'Filter dropdown species...' })}
              className="px-3.5 py-2 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          {compareMode === 'organisms' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[0, 1].map((slot) => (
                  <select
                    key={slot}
                    value={slot === 0 ? orgA.id : orgB.id}
                    onChange={(e) => setCompareSlot(slot as 0 | 1, e.target.value)}
                    className="rounded-2xl border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
                  >
                    {compareOrganismOptions.map((o) => (
                      <option key={o.id} value={o.id}>
                        {stripParentheticalLatin(loc(o.commonName), o.scientificName)} ({o.scientificName})
                      </option>
                    ))}
                  </select>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-start border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <th className="py-2.5 px-3 text-xs font-mono text-slate-500 text-start">{t('tools.feature')}</th>
                      <th className="py-2.5 px-3 text-start font-bold text-slate-900 dark:text-white">
                        {stripParentheticalLatin(loc(orgA.commonName), orgA.scientificName)}
                      </th>
                      <th className="py-2.5 px-3 text-start font-bold text-slate-900 dark:text-white">
                        {stripParentheticalLatin(loc(orgB.commonName), orgB.scientificName)}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {[
                      {
                        k: t('tools.domainKingdom'),
                        a: `${orgA.taxonomy.domain} · ${orgA.taxonomy.kingdom}`,
                        b: `${orgB.taxonomy.domain} · ${orgB.taxonomy.kingdom}`,
                      },
                      {
                        k: t('organisms.habitat'),
                        a: getLocalizedHabitatLabel(orgA.habitat, lang),
                        b: getLocalizedHabitatLabel(orgB.habitat, lang),
                      },
                      {
                        k: t('organisms.nutrition'),
                        a: getLocalizedNutritionLabel(orgA.nutrition, lang),
                        b: getLocalizedNutritionLabel(orgB.nutrition, lang),
                      },
                      {
                        k: t('tools.genome'),
                        a: `${orgA.genetics.genomeSize} (${orgA.genetics.chromosomeCount ?? '—'})`,
                        b: `${orgB.genetics.genomeSize} (${orgB.genetics.chromosomeCount ?? '—'})`,
                      },
                      { k: t('organisms.cellStructure'), a: loc(orgA.cellStructure), b: loc(orgB.cellStructure) },
                      { k: t('organisms.metabolism'), a: loc(orgA.metabolism), b: loc(orgB.metabolism) },
                    ].map((row) => (
                      <tr key={row.k}>
                        <td className="py-3 px-3 text-xs font-mono text-slate-500 align-top whitespace-nowrap">{row.k}</td>
                        <td className="py-3 px-3 text-xs text-slate-700 dark:text-slate-200 align-top">{row.a}</td>
                        <td className="py-3 px-3 text-xs text-slate-700 dark:text-slate-200 align-top">{row.b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[0, 1].map((slot) => (
                  <select
                    key={slot}
                    value={slot === 0 ? virusA.id : virusB.id}
                    onChange={(e) => {
                      const val = e.target.value;
                      setVirusCompareIds((prev) => (slot === 0 ? [val, prev[1]] : [prev[0], val]));
                    }}
                    className="rounded-2xl border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
                  >
                    {compareVirusOptions.map((v) => (
                      <option key={v.id} value={v.id}>
                        {loc(v.commonName)} ({v.scientificName})
                      </option>
                    ))}
                  </select>
                ))}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-start border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <th className="py-2.5 px-3 text-xs font-mono text-slate-500 text-start">{t('tools.feature')}</th>
                      <th className="py-2.5 px-3 text-start font-bold text-slate-900 dark:text-white">{loc(virusA.commonName)}</th>
                      <th className="py-2.5 px-3 text-start font-bold text-slate-900 dark:text-white">{loc(virusB.commonName)}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {[
                      { k: 'Baltimore / Genome', a: `${virusA.baltimoreGroup} · ${virusA.genomeType}`, b: `${virusB.baltimoreGroup} · ${virusB.genomeType}` },
                      { k: 'ICTV Family / Genus', a: `${virusA.taxonomy.family} / ${virusA.taxonomy.genus}`, b: `${virusB.taxonomy.family} / ${virusB.taxonomy.genus}` },
                      { k: 'Size & Envelope', a: `${virusA.sizeNm} · ${virusA.enveloped ? 'Enveloped' : 'Non-enveloped'}`, b: `${virusB.sizeNm} · ${virusB.enveloped ? 'Enveloped' : 'Non-enveloped'}` },
                      { k: 'Known Hosts', a: virusA.knownHosts.join(', '), b: virusB.knownHosts.join(', ') },
                      { k: t('viruses.entry'), a: loc(virusA.entryMechanism), b: loc(virusB.entryMechanism) },
                    ].map((row) => (
                      <tr key={row.k}>
                        <td className="py-3 px-3 text-xs font-mono text-slate-500 align-top whitespace-nowrap">{row.k}</td>
                        <td className="py-3 px-3 text-xs text-slate-700 dark:text-slate-200 align-top">{row.a}</td>
                        <td className="py-3 px-3 text-xs text-slate-700 dark:text-slate-200 align-top">{row.b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {tab === 'glossary' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={glossaryFilter}
              onChange={(e) => setGlossaryFilter(e.target.value)}
              placeholder={t('search.placeholder')}
              className="w-full max-w-md px-4 py-2.5 rounded-2xl border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
            />
            <div className="flex flex-wrap gap-1.5">
              {glossaryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGlossaryCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                    glossaryCategory === cat
                      ? 'bio-cta border-transparent text-white'
                      : 'border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-blue-500/45'
                  }`}
                >
                  {cat === 'all' ? t('common.all') : cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredGlossary.map((g) => (
              <div key={g.id} className="bio-card bio-lift rounded-[1.8rem] p-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-blue-600 dark:text-blue-300">
                  <span>{g.category}</span>
                  {g.scientificRoot && <span className="text-slate-400">{g.scientificRoot}</span>}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{loc(g.term)}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">{loc(g.definition)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'flashcards' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="bio-card bio-lift w-full min-h-[250px] rounded-[2rem] p-8 text-center flex flex-col items-center justify-center gap-3"
            >
              <span className="text-xs font-mono text-blue-600 dark:text-blue-300">
                {loc(activeCard.category)} · {(cardIndex % allCards.length) + 1}/{allCards.length}
              </span>
              <p className="text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
                {flipped ? loc(activeCard.back) : loc(activeCard.front)}
              </p>
              <span className="text-xs text-slate-400">
                {flipped ? '✓' : activeCard.hint ?? t('tools.clickReveal')}
              </span>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setCardIndex((i) => (i - 1 + allCards.length) % allCards.length);
                  }}
                  className="px-4 py-2 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/45 transition"
                >
                  {t('common.previous')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setCardIndex((i) => (i + 1) % allCards.length);
                  }}
                  className="px-4 py-2 rounded-full bio-cta text-white text-xs font-semibold"
                >
                  {t('common.next')}
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleMastered(activeCard.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                  masteredIds.includes(activeCard.id)
                    ? 'bio-cta border-transparent text-white'
                    : 'border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200'
                }`}
              >
                {masteredIds.includes(activeCard.id)
                  ? loc({ tr: '✓ Öğrenildi', en: '✓ Mastered' })
                  : loc({ tr: 'Öğrenildi İşaretle', en: 'Mark Mastered' })}
              </button>
            </div>
          </div>

          <form
            onSubmit={handleAddCustomCard}
            className="bio-card lg:col-span-5 rounded-[2rem] p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-blue-600 dark:text-blue-300" />
                {loc({ tr: 'Kişisel Bilgi Kartı Oluştur', en: 'Create Custom Flashcard' })}
              </h3>
              <span className="text-[11px] font-mono text-slate-500">
                {masteredIds.length}/{allCards.length}
              </span>
            </div>
            <input
              type="text"
              value={newFront}
              onChange={(e) => setNewFront(e.target.value)}
              placeholder={loc({ tr: 'Ön yüz (Soru / Kavram)...', en: 'Front (Question / Concept)...' })}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
            />
            <textarea
              rows={3}
              value={newBack}
              onChange={(e) => setNewBack(e.target.value)}
              placeholder={loc({ tr: 'Arka yüz (Bilimsel açıklama)...', en: 'Back (Scientific answer)...' })}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
            />
            <input
              type="text"
              value={newHint}
              onChange={(e) => setNewHint(e.target.value)}
              placeholder={loc({ tr: 'İpucu (İsteğe bağlı)', en: 'Hint (Optional)' })}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bio-cta text-white text-xs font-bold"
            >
              {loc({ tr: 'Kart Ekle', en: 'Add Flashcard' })}
            </button>
          </form>
        </div>
      )}

      {tab === 'paths' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LEARNING_PATHS.map((lp) => (
            <div key={lp.id} className="bio-card bio-lift rounded-[2rem] p-5 space-y-3">
              <div className="text-[11px] font-mono uppercase text-sky-600 dark:text-sky-400">
                {getLearningLevelLabel(lp.level)}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{loc(lp.title)}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">{loc(lp.description)}</p>
              <div className="space-y-1.5 pt-2">
                {lp.modules.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => navigate(m.targetSection, m.targetItemId ?? null)}
                    className="w-full text-start px-3.5 py-2.5 rounded-[1.1rem] bg-white/70 dark:bg-white/[0.05] border border-slate-900/[0.06] dark:border-white/10 text-xs font-medium text-slate-800 dark:text-slate-200 hover:border-blue-500/50 flex items-center justify-between"
                  >
                    <span>{loc(m.title)}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-blue-300" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'simulator' && <ProcessSimulatorLab lang={lang} isDark={theme === 'dark'} />}
      {tab === 'microscope' && <MicroscopeScaleLab lang={lang} />}
      {tab === 'phylogeny' && (
        <PhylogenyAndRangeLab
          lang={lang}
          isDark={theme === 'dark'}
          onSelectOrganism={(id) => navigate('organisms', id)}
        />
      )}

      {tab === 'notes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <form
            onSubmit={handleAddNote}
            className="bio-card lg:col-span-5 rounded-[2rem] p-5 sm:p-6 space-y-3"
          >
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{t('common.addNote')}</h3>
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder={t('tools.noteTitlePlaceholder')}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
            />
            <textarea
              rows={4}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="..."
              className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-full bio-cta text-white text-xs font-bold"
            >
              {t('common.addNote')}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {notes.length === 0 ? (
              <div className="bio-card rounded-[2rem] p-6 text-sm text-slate-500 dark:text-slate-400">
                —
              </div>
            ) : (
              notes.map((n) => (
                <div
                  key={n.id}
                  className="bio-card rounded-[1.8rem] p-4 flex justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{n.title}</div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 whitespace-pre-wrap">{n.content}</p>
                    <div className="text-[10px] font-mono text-slate-400 mt-2">{n.updatedAt}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteNote(n.id)}
                    aria-label={t('common.close')}
                    className="p-1.5 text-slate-400 hover:text-rose-600 self-start"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'missions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DAILY_MISSIONS.map((m) => {
            const done = completedMissions.includes(m.id);
            return (
              <div
                key={m.id}
                className="bio-card bio-lift rounded-[2rem] p-5 flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{loc(m.title)}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{loc(m.description)}</p>
                  <button
                    type="button"
                    onClick={() => navigate(m.targetSection)}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-300 inline-flex items-center gap-1 pt-1"
                  >
                    {t('home.openEntry')} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => toggleMission(m.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 ${
                    done
                      ? 'bio-cta text-white'
                      : 'border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {done ? '✓' : t('tools.markDone')}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
