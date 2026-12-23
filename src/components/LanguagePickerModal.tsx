import React from 'react';
import { Check, Globe2, Sparkles, X } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { getLanguageMeta, WORLD_LANGUAGES } from '../i18n/languages';

export const LanguagePickerModal: React.FC = () => {
  const { lang, setLang, languageModalOpen, setLanguageModalOpen, t } = useBioverse();

  const currentMeta = getLanguageMeta(lang);

  if (!languageModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('lang.title')}
    >
      <div className="w-full max-w-2xl max-h-[calc(100dvh-2rem)] bio-card rounded-[2rem] shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <Globe2 className="w-5 h-5 text-blue-600 dark:text-blue-300" />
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

        <div className="px-5 py-3 border-b border-slate-900/[0.06] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] shrink-0">
          <p className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-300 shrink-0" />
            {currentMeta.coverage === 'full' ? t('lang.coverageFull') : t('lang.coveragePartial')}
          </p>
        </div>

        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto overscroll-contain min-h-0">
          {WORLD_LANGUAGES.map((item) => {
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
                    ? 'border-blue-500 bg-blue-50/80 dark:border-blue-400/60 dark:bg-blue-950/40 text-slate-900 dark:text-slate-100'
                    : 'border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-slate-800 dark:text-slate-200 hover:border-blue-500/45'
                }`}
              >
                <div>
                  <div className="text-sm font-semibold">{item.nativeName}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    {item.code.toUpperCase()}
                    {item.rtl ? ' · RTL' : ''}
                  </div>
                </div>
                {active && <Check className="w-4 h-4 text-blue-600 dark:text-blue-300 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
