import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, HeartPulse, Search } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { SectionLogo } from './SectionLogo';
import { EVERYDAY_TOPICS } from '../data/everydayBiology';

export const EverydayBiologyPage: React.FC = () => {
  const { loc, selectedId } = useBioverse();
  const [query, setQuery] = useState('');
  // Arama sonucundan gelen bağlantı: "#everyday-biology/everyday-<konu>"
  const routeTopicId = selectedId?.startsWith('everyday-') ? selectedId.slice('everyday-'.length) : null;
  const [openId, setOpenId] = useState<string | null>(routeTopicId ?? EVERYDAY_TOPICS[0]?.id ?? null);

  useEffect(() => {
    if (!routeTopicId) return;
    setOpenId(routeTopicId);
    document.getElementById(`everyday-${routeTopicId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [routeTopicId]);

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
    <div className="space-y-4 sm:space-y-5 pb-16">
      <header className="bio-card relative overflow-hidden rounded-[2.4rem] sm:rounded-[3rem] p-5 sm:p-8 lg:p-10">
        <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-rose-500/20" aria-hidden="true" />
        <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-orange-400/15" aria-hidden="true" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <SectionLogo section="everyday-biology" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
            <span className="bio-chip !text-rose-600 dark:!text-rose-300">
              <HeartPulse className="w-3.5 h-3.5" />
              {loc({ tr: 'Vücudun ve günlük yaşamın biyolojisi', en: 'Biology of the body & everyday life' })}
            </span>
          </div>
          <h1 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.08] bio-text-gradient">
            {loc({ tr: 'Günlük Biyoloji', en: 'Everyday Biology' })}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {loc({
              tr: 'Uykudan terlemeye, kas gelişiminden yara iyileşmesine kadar vücudunda olup bitenleri bilimsel olarak anlayan kısa açıklamalar.',
              en: 'Short scientific explanations of what happens in your body, from sleep and sweating to muscle growth and wound healing.',
            })}
          </p>
          <div className="relative mt-5 max-w-xl flex items-center gap-2 p-1.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.06] shadow-[0_18px_40px_-26px_rgba(37,99,235,0.55)] focus-within:border-blue-500/50 focus-within:ring-4 focus-within:ring-blue-500/10 transition">
            <Search className="w-4 h-4 text-slate-400 ms-3 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={loc({ tr: 'Bir konu ara: uyku, kalp, kas…', en: 'Search a topic: sleep, heart, muscle…' })}
              className="w-full bg-transparent border-0 pe-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
        {filtered.map((topic) => {
          const open = openId === topic.id;
          return (
            <article
              key={topic.id}
              id={`everyday-${topic.id}`}
              className={`bio-card overflow-hidden transition-all ${open ? 'rounded-[2.1rem] sm:rounded-[2.6rem]' : 'rounded-[1.8rem] sm:rounded-[2.2rem]'}`}
            >
              <button
                type="button"
                onClick={() => setOpenId(open ? null : topic.id)}
                aria-expanded={open}
                className="w-full text-start p-4 sm:p-5 flex items-start gap-3.5 hover:bg-blue-500/[0.03] dark:hover:bg-white/[0.03] transition-colors"
              >
                <span className="w-11 h-11 shrink-0 rounded-full grid place-items-center bg-gradient-to-br from-rose-500/15 to-orange-400/15 ring-1 ring-rose-500/15 text-xl leading-none" aria-hidden="true">
                  {topic.emoji}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {loc(topic.question)}
                  </span>
                  <span className="block text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {loc(topic.shortAnswer)}
                  </span>
                </span>
                <span className={`w-8 h-8 shrink-0 rounded-full grid place-items-center bg-slate-900/[0.04] dark:bg-white/[0.06] text-slate-400 transition-all ${open ? 'rotate-180 bg-blue-600 text-white dark:bg-blue-500' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>
              {open && (
                <div className="px-4 sm:px-5 pb-5 space-y-3">
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-900/[0.06] dark:border-white/10 pt-3.5">
                    {loc(topic.explanation)}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {topic.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="px-2.5 py-0.5 rounded-full bg-rose-500/[0.07] dark:bg-rose-500/10 border border-rose-500/20 text-[10px] font-mono text-rose-700 dark:text-rose-300"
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
        <div className="bio-card rounded-[1.8rem] p-8 text-center text-sm text-slate-500 dark:text-slate-400">
          {loc({ tr: 'Aramanla eşleşen konu bulunamadı.', en: 'No topic matched your search.' })}
        </div>
      )}

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {loc({
          tr: 'Not: Bu içerikler genel eğitim amaçlıdır, tıbbi teşhis veya tedavi önerisi değildir. Sağlık şikâyetlerinde bir hekime başvurun.',
          en: 'Note: This content is educational only and is not medical diagnosis or treatment advice. Consult a clinician for health concerns.',
        })}
      </p>
    </div>
  );
};
