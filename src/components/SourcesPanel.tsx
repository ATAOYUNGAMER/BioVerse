import React from 'react';
import { BookCheck, ExternalLink } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import type { ScientificSource } from '../types/bioverse';

const RELIABILITY_LABEL: Record<ScientificSource['reliability'], { tr: string; en: string }> = {
  'peer-reviewed': {
    tr: 'Hakemli Bilimsel Yayın',
    en: 'Peer-Reviewed',
  },
  'taxonomic-authority': {
    tr: 'Resmî Taksonomik Otorite',
    en: 'Taxonomic Authority',
  },
  debated: {
    tr: 'Aktif Bilimsel Tartışma',
    en: 'Active Scientific Debate',
  },
};

export const SourcesPanel: React.FC<{ sources: ScientificSource[] }> = ({ sources }) => {
  const { t, loc } = useBioverse();
  if (!sources || sources.length === 0) return null;

  return (
    <section className="bio-card relative overflow-hidden rounded-[2.1rem] sm:rounded-[2.6rem] p-5 sm:p-7">
      <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
        <span className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white grid place-items-center ring-1 ring-white/25 shadow-[0_12px_26px_-12px_rgb(var(--bio-cta-glow)/0.65)]">
          <BookCheck className="w-4 h-4" />
        </span>
        <h3>{t('common.sources')}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
        {sources.map((src, idx) => (
          <div
            key={`${src.url}-${idx}`}
            className="rounded-[1.4rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-4 flex flex-col justify-between gap-2"
          >
            <div>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-blue-700 dark:text-blue-300 hover:underline inline-flex items-center gap-1.5"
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
