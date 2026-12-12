import React, { useMemo, useState } from 'react';
import { ChevronDown, HeartPulse, Search } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { EVERYDAY_TOPICS } from '../data/everydayBiology';

export const EverydayBiologyPage: React.FC = () => {
  const { loc } = useBioverse();
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(EVERYDAY_TOPICS[0]?.id ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EVERYDAY_TOPICS;
    return EVERYDAY_TOPICS.filter((topic) =>
      [topic.question.tr, topic.question.en, topic.shortAnswer.tr, topic.shortAnswer.en, topic.explanation.tr, topic.explanation.en, ...topic.keywords]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  return (
    <div className="space-y-6 pb-16">
      <header className="relative overflow-hidden rounded-[2rem] bio-panel-strong p-6 sm:p-8">
        <div className="absolute -top-24 -end-16 w-72 h-72 rounded-full bg-rose-400/15 blur-[90px]" aria-hidden="true" />
        <div className="relative">
          <span className="bio-chip !text-rose-600 dark:!text-rose-300">
            <HeartPulse className="w-3.5 h-3.5" />
            {loc({ tr: 'Vücudun ve günlük yaşamın biyolojisi', en: 'Biology of the body & everyday life' })}
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {loc({ tr: 'Günlük Biyoloji', en: 'Everyday Biology' })}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {loc({
              tr: 'Uykudan terlemeye, kas gelişiminden yara iyileşmesine kadar vücudunda olup bitenleri bilimsel olarak anlayan kısa açıklamalar.',
              en: 'Short scientific explanations of what happens in your body, from sleep and sweating to muscle growth and wound healing.',
            })}
          </p>
          <div className="relative mt-5 max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={loc({ tr: 'Bir konu ara: uyku, kalp, kas…', en: 'Search a topic: sleep, heart, muscle…' })}
              className="w-full rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 ps-10 pe-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400/40"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((topic) => {
          const open = openId === topic.id;
          return (
            <article
              key={topic.id}
              className={`rounded-2xl border bg-white dark:bg-slate-900 overflow-hidden transition ${
                open ? 'border-rose-400/60 shadow-md' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(open ? null : topic.id)}
                aria-expanded={open}
                className="w-full text-start p-5 flex items-start gap-3"
              >
                <span className="text-2xl leading-none mt-0.5" aria-hidden="true">{topic.emoji}</span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {loc(topic.question)}
                  </span>
                  <span className="block text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {loc(topic.shortAnswer)}
                  </span>
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
              </button>
              {open && (
                <div className="px-5 pb-5 space-y-3">
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                    {loc(topic.explanation)}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {topic.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-[10px] font-mono text-rose-700 dark:text-rose-300"
                      >
                        #{keyword}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
          {loc({ tr: 'Aramanla eşleşen konu bulunamadı.', en: 'No topic matched your search.' })}
        </div>
      )}

      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        {loc({
          tr: 'Not: Bu içerikler genel eğitim amaçlıdır, tıbbi teşhis veya tedavi önerisi değildir. Sağlık şikâyetlerinde bir hekime başvurun.',
          en: 'Note: This content is educational only and is not medical diagnosis or treatment advice. Consult a clinician for health concerns.',
        })}
      </p>
    </div>
  );
};
