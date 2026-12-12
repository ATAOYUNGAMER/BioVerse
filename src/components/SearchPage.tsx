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
  { key: 'heart', label: { tr: 'Kalp', en: 'Heart', fa: 'قلب', ar: 'قلب' } },
  { key: 'mitosis', label: { tr: 'Mitoz', en: 'Mitosis', fa: 'میتوز', ar: 'الانقسام المتساوي' } },
  { key: 'crispr', fixed: 'CRISPR' },
];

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
    <div className="space-y-6 pb-16">
      <div className="relative overflow-hidden rounded-[2rem] bio-panel-strong px-5 sm:px-6 py-5">
        <div className="absolute -top-24 -end-16 w-64 h-64 rounded-full bg-sky-400/15 blur-[80px]" aria-hidden="true" />
        <span className="bio-chip !text-sky-600 dark:!text-sky-300">
          {loc({ tr: 'Akıllı arama', en: 'Smart search', fa: 'جستجوی هوشمند', ar: 'بحث ذكي' })}
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mt-2.5">
          {t('search.title')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
          {loc({
            tr: 'Yazım hatalarına toleranslı akıllı arama; bilimsel isimler, eş anlamlılar ve kavramlar arasında anında eşleşme sağlar.',
            en: 'Typo-tolerant smart search across scientific names, common names, synonyms, and biological concepts.',
            fa: 'جستجوی هوشمند مقاوم در برابر خطای تایپی در میان نام‌های علمی، مترادف‌ها و مفاهیم زیستی.',
            ar: 'بحث ذكي متسامح مع الأخطاء الإملائية عبر الأسماء العلمية والمرادفات والمفاهيم الحيوية.',
          })}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full ps-11 pe-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition shrink-0"
        >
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
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              entityFilter === btn.id
                ? 'bg-emerald-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Popular + History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-mono uppercase text-slate-500 mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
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
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition"
                >
                  {term}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-mono uppercase text-slate-500 mb-2 flex items-center gap-1.5">
            <History className="w-3.5 h-3.5 text-sky-600" />
            {t('search.history')}
          </div>
          {searchHistory.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {searchHistory.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/50 transition"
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
      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
        {formatLocaleNumber(results.length, lang)} {t('search.resultsCount')}
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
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
                className="text-start rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-emerald-500/60 hover:shadow-md transition flex gap-4 items-start"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={displayTitle}
                    className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-200 dark:border-slate-800"
                  />
                )}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 truncate">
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
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1 rtl:rotate-180" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
