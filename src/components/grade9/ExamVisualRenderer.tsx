import React from 'react';
import type { ExamVisualPayload } from '../../types/grade9';

export const ExamVisualRenderer: React.FC<{ visual: ExamVisualPayload }> = ({ visual }) => {
  switch (visual.kind) {
    case 'data-table':
      return (
        <div className="my-3 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50/70 dark:bg-slate-950">
          <div className="px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-900">
            {visual.title}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-start">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60">
                  {visual.headers.map((h) => (
                    <th key={h} className="px-3 py-2 font-semibold text-slate-800 dark:text-slate-200 text-start">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visual.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="border-b last:border-b-0 border-slate-200/70 dark:border-slate-800">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-3 py-2 text-slate-700 dark:text-slate-300 font-mono tabular-nums">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'experiment-tubes':
      return (
        <div className="my-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3">
          <div className="text-xs font-bold text-slate-800 dark:text-slate-100 mb-2.5">{visual.title}</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {visual.tubes.map((t) => (
              <div key={t.label} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 flex items-center gap-3">
                <svg viewBox="0 0 36 72" className="w-8 h-16 shrink-0">
                  <rect x="6" y="4" width="24" height="64" rx="11" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
                  <rect x="8" y="24" width="20" height="42" rx="9" fill={t.resultColor} fillOpacity="0.88" />
                </svg>
                <div className="text-xs">
                  <div className="font-bold text-slate-900 dark:text-white">{t.label}</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300">{t.contents}</div>
                  <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">{t.condition}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'enzyme-curve': {
      const minX = visual.points[0]?.x ?? 0;
      const maxX = visual.points[visual.points.length - 1]?.x ?? 100;
      const spanX = Math.max(1, maxX - minX);
      const pts = visual.points
        .map((p) => {
          const px = 48 + ((p.x - minX) / spanX) * 280;
          const py = 128 - (p.y / 100) * 96;
          return `${px},${py}`;
        })
        .join(' ');
      return (
        <div className="my-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{visual.title}</span>
            <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">{visual.optimumLabel}</span>
          </div>
          <svg viewBox="0 0 380 156" className="w-full max-w-md h-40 text-slate-700 dark:text-slate-200">
            <line x1="48" y1="128" x2="345" y2="128" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="48" y1="128" x2="48" y2="20" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            <polyline fill="none" stroke="#10b981" strokeWidth="3" points={pts} />
            {visual.points.map((p) => {
              const px = 48 + ((p.x - minX) / spanX) * 280;
              const py = 128 - (p.y / 100) * 96;
              return (
                <g key={`${p.x}-${p.y}`}>
                  <circle cx={px} cy={py} r="4" fill="#059669" />
                  {p.label && (
                    <text x={px} y="144" textAnchor="middle" fill="currentColor" fontSize="9.5">
                      {p.label}
                    </text>
                  )}
                </g>
              );
            })}
            <text x="195" y="155" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="9">{visual.xAxisLabel}</text>
            <text x="14" y="75" textAnchor="middle" transform="rotate(-90,14,75)" fill="currentColor" opacity="0.7" fontSize="9">{visual.yAxisLabel}</text>
          </svg>
        </div>
      );
    }

    case 'osmosis-beaker':
      return (
        <div className="my-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3">
          <div className="text-xs font-bold text-slate-800 dark:text-slate-100 mb-2">{visual.title}</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 border border-sky-300/60 dark:border-sky-800 rounded-lg overflow-hidden bg-white dark:bg-slate-900">
            <div className="p-3 bg-sky-50/70 dark:bg-sky-950/30 border-b sm:border-b-0 sm:border-e border-dashed border-sky-500">
              <div className="text-xs font-bold text-slate-900 dark:text-white">{visual.leftLabel}</div>
              <div className="font-mono text-xs text-sky-700 dark:text-sky-300 mt-1">{visual.leftConcentration}</div>
            </div>
            <div className="p-3 bg-emerald-50/60 dark:bg-emerald-950/25">
              <div className="text-xs font-bold text-slate-900 dark:text-white">{visual.rightLabel}</div>
              <div className="font-mono text-xs text-emerald-700 dark:text-emerald-300 mt-1">{visual.rightConcentration}</div>
            </div>
          </div>
          <div className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">
            <strong>Zar Özellikleri:</strong> {visual.membraneNote} · <em>{visual.directionHint}</em>
          </div>
        </div>
      );

    case 'taxonomy-ladder':
      return (
        <div className="my-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 overflow-hidden">
          <div className="px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
            {visual.title} · Ortak Sınır: {visual.sharedUntilRank}
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
                <th className="px-3 py-1.5 text-start">Basamak</th>
                <th className="px-3 py-1.5 text-start italic">{visual.organismA}</th>
                <th className="px-3 py-1.5 text-start italic">{visual.organismB}</th>
              </tr>
            </thead>
            <tbody>
              {visual.ranks.map((r) => (
                <tr key={r.rank} className="border-b last:border-b-0 border-slate-200/70 dark:border-slate-800">
                  <td className="px-3 py-1.5 font-semibold text-slate-700 dark:text-slate-300">{r.rank}</td>
                  <td className="px-3 py-1.5 font-mono text-slate-800 dark:text-slate-200">{r.aValue}</td>
                  <td className="px-3 py-1.5 font-mono text-slate-800 dark:text-slate-200">{r.bValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
};
