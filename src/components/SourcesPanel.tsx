import React from 'react';
import { BookCheck, ExternalLink } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import type { ScientificSource } from '../types/bioverse';

const RELIABILITY_LABEL: Record<ScientificSource['reliability'], { tr: string; en: string; fa: string; ar: string }> = {
  'peer-reviewed': {
    tr: 'Hakemli Bilimsel Yayın',
    en: 'Peer-Reviewed',
    fa: 'مقاله داوری‌شده علمی',
    ar: 'محكّم علمياً',
  },
  'taxonomic-authority': {
    tr: 'Resmî Taksonomik Otorite',
    en: 'Taxonomic Authority',
    fa: 'مرجع رسمی رده‌بندی',
    ar: 'مرجع تصنيفي رسمي',
  },
  debated: {
    tr: 'Aktif Bilimsel Tartışma',
    en: 'Active Scientific Debate',
    fa: 'بحث علمی فعال',
    ar: 'نقاش علمي نشط',
  },
};

export const SourcesPanel: React.FC<{ sources: ScientificSource[] }> = ({ sources }) => {
  const { t, loc } = useBioverse();
  if (!sources || sources.length === 0) return null;

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
        <BookCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        <h3>{t('common.sources')}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {sources.map((src, idx) => (
          <div
            key={`${src.url}-${idx}`}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3.5 flex flex-col justify-between gap-2"
          >
            <div>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1.5"
              >
                {src.name}
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              {src.note && (
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{loc(src.note)}</p>
              )}
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-2">
              <span>{t('common.reliability')}: {loc(RELIABILITY_LABEL[src.reliability])}</span>
              <span>·</span>
              <span>{t('common.lastUpdated')}: {src.lastUpdated}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
