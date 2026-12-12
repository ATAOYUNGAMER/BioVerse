import React, { useMemo, useState } from 'react';
import { Check, Globe2, Search, Sparkles, X } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { getLanguageMeta, WORLD_LANGUAGES } from '../i18n/languages';

export const LanguagePickerModal: React.FC = () => {
  const { lang, setLang, languageModalOpen, setLanguageModalOpen, t } = useBioverse();
  const [query, setQuery] = useState('');

  const currentMeta = getLanguageMeta(lang);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WORLD_LANGUAGES;
    return WORLD_LANGUAGES.filter(
      (l) =>
        l.nativeName.toLowerCase().includes(q) ||
        l.englishName.toLowerCase().includes(q) ||
        l.turkishName.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [query]);

  if (!languageModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('lang.title')}
    >
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Globe2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{t('lang.title')}</h2>
          </div>
          <button
            type="button"
            onClick={() => setLanguageModalOpen(false)}
            aria-label={t('common.close')}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('lang.searchPlaceholder')}
              className="w-full ps-9 pe-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            {currentMeta.coverage === 'full' ? t('lang.coverageFull') : t('lang.coveragePartial')}
          </p>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {filtered.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setLang(item.code);
                  setLanguageModalOpen(false);
                }}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-start transition ${
                  active
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                <div>
                  <div className="text-sm font-semibold">{item.nativeName}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    {item.code.toUpperCase()}
                    {item.rtl ? ' · RTL' : ''} · 100%
                  </div>
                </div>
                {active && <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
