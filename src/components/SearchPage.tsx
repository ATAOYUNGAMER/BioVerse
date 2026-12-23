import React, { useMemo, useState } from 'react';
import { ArrowRight, History, Search, Sparkles } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { formatLocaleNumber } from '../i18n/translationStore';
import type { LocalizedString, SearchableItem } from '../types/bioverse';
import { buildSearchIndex, searchBioverse } from '../utils/searchEngine';

const POPULAR_SEARCHES: Array<{ key: string; label?: LocalizedString; fixed?: string }> = [
  { key: 'halobacterium', fixed: 'Halobacterium' },
  { key: 'homo-sapiens', fixed: 'Homo sapiens' },
  { key: 'phage-t4', fixed: 'Bacteriophage T4' },
  { key: 'atp', fixed: 'ATP' },
  { key: 'dna', fixed: 'DNA' },
  { key: 'heart', label: { tr: 'Kalp', en: 'Heart'} },
  { key: 'mitosis', label: { tr: 'Mitoz', en: 'Mitosis'} },
  { key: 'crispr', fixed: 'CRISPR' },
];

const CHIP_CLASS =
  'px-3 py-1.5 rounded-full border border-slate-900/[0.07] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-700 dark:hover:text-blue-200 transition';

export const SearchPage: React.FC = () => {
  const {
    lang,
    aiCacheForLang,
    searchQuery,
    setSearchQuery,
    searchHistory,
    recordSearch,
    navigate,
    t,
    loc,
  } = useBioverse();

  const [entityFilter, setEntityFilter] = useState<SearchableItem['entityType'] | 'all'>('all');

  const index = useMemo(() => buildSearchIndex(lang, aiCacheForLang), [lang, aiCacheForLang]);

  const results = useMemo(
    () => searchBioverse(searchQuery, index, entityFilter),
    [searchQuery, index, entityFilter]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    recordSearch(searchQuery);
  };

  const applyPreset = (term: string) => {
    setSearchQuery(term);
    recordSearch(term);
  };

  const filterButtons: Array<{ id: SearchableItem['entityType'] | 'all'; label: string }> = [
    { id: 'all', label: t('common.all') },
    { id: 'organism', label: t('nav.organisms') },
    { id: 'virus', label: t('nav.viruses') },
    { id: 'body-system', label: t('nav.humanBiology') },
    { id: 'molecule', label: t('nav.biochemistry') },
    { id: 'domain-topic', label: t('nav.discover') },
    { id: 'glossary', label: t('tools.glossary') },
  ];

  return (
    <div className="space-y-4 sm:space-y-5 pb-16">
      <div className="bio-card relative overflow-hidden rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9">
        <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-blue-500/25" aria-hidden="true" />
        <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-violet-500/15 dark:bg-violet-600/20" aria-hidden="true" />
        <div className="relative">
          <span className="bio-chip mb-3.5">
            <Sparkles className="w-3 h-3" />
            {loc({ tr: 'Akıllı arama', en: 'Smart search' })}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold tracking-tight leading-[1.06] bio-text-gradient">
            {t('search.title')}
          </h1>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            {loc({
              tr: 'Yazım hatalarına toleranslı akıllı arama; bilimsel isimler, eş anlamlılar ve kavramlar arasında anında eşleşme sağlar.',
              en: 'Typo-tolerant smart search across scientific names, common names, synonyms, and biological concepts.',
            })}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-1.5 p-1.5 rounded-[1.6rem] sm:rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] backdrop-blur-xl shadow-[0_18px_40px_-26px_rgba(37,99,235,0.55)] focus-within:border-blue-500/50 focus-within:ring-4 focus-within:ring-blue-500/10 transition"
      >
        <div className="relative flex-1 min-w-0">
          <Search className="w-5 h-5 text-blue-600/70 dark:text-blue-300/70 absolute start-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full ps-12 pe-4 py-3 rounded-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="bio-cta inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white text-sm font-semibold shrink-0"
        >
          <Search className="w-4 h-4" />
          {t('hero.searchButton')}
        </button>
      </form>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-1.5">
        {filterButtons.map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setEntityFilter(btn.id)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition ${
              entityFilter === btn.id
                ? 'bio-cta border-transparent text-white'
                : 'border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-blue-500/45'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Popular + History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bio-card rounded-[2rem] p-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-blue-600/80 dark:text-blue-300/80 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {t('search.popular')}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_SEARCHES.map((preset) => {
              const term = preset.fixed ?? loc(preset.label!);
              return (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() => applyPreset(term)}
                  className={CHIP_CLASS}
                >
                  {term}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bio-card rounded-[2rem] p-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-blue-600/80 dark:text-blue-300/80 mb-3 flex items-center gap-1.5">
            <History className="w-3.5 h-3.5" />
            {t('search.history')}
          </div>
          {searchHistory.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {searchHistory.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className={CHIP_CLASS}
                >
                  {term}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400">—</p>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div>
        <span className="bio-chip">
          {formatLocaleNumber(results.length, lang)} {t('search.resultsCount')}
        </span>
      </div>

      {results.length === 0 ? (
        <div className="bio-card rounded-[2rem] p-8 text-center text-sm text-slate-500 dark:text-slate-400">
          {t('common.noResults')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((item) => {
            const displayTitle = item.rawTitle ? loc(item.rawTitle) : item.title;
            const displaySubtitle = item.rawSubtitle ? loc(item.rawSubtitle) : item.subtitle;
            return (
              <button
                key={`${item.entityType}-${item.id}`}
                type="button"
                onClick={() => {
                  if (searchQuery.trim()) recordSearch(searchQuery);
                  navigate(item.targetSection, item.entityType === 'glossary' ? 'glossary' : item.id);
                }}
                className="bio-card bio-lift text-start rounded-[1.8rem] p-4 flex gap-4 items-start min-w-0"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={displayTitle}
                    className="w-20 h-20 rounded-[1.1rem] object-cover shrink-0 border border-slate-200 dark:border-slate-800"
                  />
                )}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="text-[11px] font-mono text-blue-600 dark:text-blue-300 truncate">
                    {item.categoryLabel}
                  </div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white truncate">{displayTitle}</h2>
                  {item.scientificName && (
                    <div className="text-xs italic text-slate-500 dark:text-slate-400 truncate">
                      {item.scientificName}
                    </div>
                  )}
                  {item.taxonomyTrail && item.taxonomyTrail.length > 0 && (
                    <div className="text-[10px] font-mono text-slate-400 truncate">
                      {item.taxonomyTrail.map((n) => n.scientificName).join(' → ')}
                    </div>
                  )}
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{displaySubtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-blue-500/70 shrink-0 mt-1 rtl:rotate-180" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
