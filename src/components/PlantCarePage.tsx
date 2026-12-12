import React, { useMemo, useState } from 'react';
import { ArrowRight, Droplets, ExternalLink, Leaf, Search, Sun, ThermometerSnowflake } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { ORGANISMS } from '../data/organisms';
import { PLANT_CARE_GUIDES, PLANT_CARE_PRINCIPLES, PLANT_CARE_SOURCES } from '../data/plantCare';

export const PlantCarePage: React.FC = () => {
  const { loc, navigate } = useBioverse();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PLANT_CARE_GUIDES;
    return PLANT_CARE_GUIDES.filter((guide) =>
      [guide.name.tr, guide.name.en, guide.scientificName, guide.tip.tr, guide.tip.en]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  const openOrganism = (scientificName: string) => {
    const match = ORGANISMS.find((o) => o.scientificName.toLowerCase() === scientificName.toLowerCase());
    if (match) navigate('organisms', match.id);
  };

  return (
    <div className="space-y-6 pb-16">
      <header className="relative overflow-hidden rounded-[2rem] bio-panel-strong p-6 sm:p-8">
        <div className="absolute -top-24 -end-16 w-72 h-72 rounded-full bg-emerald-400/15 blur-[90px]" aria-hidden="true" />
        <div className="relative">
          <span className="bio-chip">
            <Leaf className="w-3.5 h-3.5" />
            {loc({ tr: 'Pratik bitki bilimi', en: 'Practical plant science' })}
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {loc({ tr: 'Bitki Bakımı', en: 'Plant Care' })}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {loc({
              tr: 'Fesleğenden aloe veraya, evde ve balkonda yetiştirilen bitkilerin ışık, su, toprak ve sıcaklık ihtiyaçları; en sık yapılan hatalar ve bilimsel kaynaklar.',
              en: 'Light, water, soil, and temperature needs of home-grown plants from basil to aloe vera, common mistakes, and scientific sources.',
            })}
          </p>
          <div className="relative mt-5 max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={loc({ tr: 'Bitki ara: fesleğen, nane, lavanta…', en: 'Search a plant: basil, mint, lavender…' })}
              className="w-full rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 ps-10 pe-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
            />
          </div>
        </div>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          {loc({ tr: 'Doğru Bakımın 5 İlkesi', en: '5 Principles of Good Care' })}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
          {PLANT_CARE_PRINCIPLES.map((principle, index) => (
            <article
              key={principle.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col gap-2"
            >
              <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white text-xs font-black grid place-items-center">
                {index + 1}
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{loc(principle.title)}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{loc(principle.body)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          {loc({ tr: 'Bitki Rehberleri', en: 'Plant Guides' })}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((guide) => (
            <article
              key={guide.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{loc(guide.name)}</h3>
                  <div className="text-xs italic text-slate-500 dark:text-slate-400 font-mono">{guide.scientificName}</div>
                </div>
                <button
                  type="button"
                  onClick={() => openOrganism(guide.scientificName)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 transition shrink-0"
                >
                  {loc({ tr: 'Tür Sayfası', en: 'Species Page' })}
                  <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 p-2.5">
                  <div className="flex items-center gap-1 font-bold text-amber-800 dark:text-amber-300 mb-0.5">
                    <Sun className="w-3.5 h-3.5" /> {loc({ tr: 'Işık', en: 'Light' })}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-snug">{loc(guide.light)}</p>
                </div>
                <div className="rounded-xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200/60 dark:border-sky-900/40 p-2.5">
                  <div className="flex items-center gap-1 font-bold text-sky-800 dark:text-sky-300 mb-0.5">
                    <Droplets className="w-3.5 h-3.5" /> {loc({ tr: 'Su', en: 'Water' })}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-snug">{loc(guide.water)}</p>
                </div>
                <div className="rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 p-2.5">
                  <div className="flex items-center gap-1 font-bold text-emerald-800 dark:text-emerald-300 mb-0.5">
                    <Leaf className="w-3.5 h-3.5" /> {loc({ tr: 'Toprak', en: 'Soil' })}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-snug">{loc(guide.soil)}</p>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                  <div className="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                    <ThermometerSnowflake className="w-3.5 h-3.5" /> {loc({ tr: 'Sıcaklık', en: 'Temperature' })}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-snug">{loc(guide.temperature)}</p>
                </div>
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1">
                  {loc({ tr: 'Hasat / Bakım', en: 'Harvest / Maintenance' })}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{loc(guide.harvest)}</p>
              </div>

              <div className="rounded-xl border border-rose-200/60 dark:border-rose-900/40 bg-rose-50/50 dark:bg-rose-950/20 p-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-1">
                  {loc({ tr: 'Sık Yapılan Hatalar', en: 'Common Mistakes' })}
                </div>
                <ul className="space-y-1">
                  {guide.commonMistakes.map((mistake) => (
                    <li key={mistake.en} className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300 leading-snug">
                      <span className="text-rose-500 mt-0.5">✕</span>
                      <span>{loc(mistake)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 rounded-xl px-3 py-2 leading-relaxed">
                💡 {loc(guide.tip)}
              </p>
            </article>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
            {loc({ tr: 'Aramanla eşleşen bitki rehberi bulunamadı.', en: 'No plant guide matched your search.' })}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
          {loc({ tr: 'Kaynakça', en: 'Sources' })}
        </h2>
        <ul className="space-y-1.5">
          {PLANT_CARE_SOURCES.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-sky-700 dark:text-sky-400 hover:underline"
              >
                <ExternalLink className="w-3 h-3" />
                {source.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
          {loc({
            tr: 'Not: Bakım önerileri genel bahçecilik kılavuzlarına dayanır; tür ve iklime göre değişebilir.',
            en: 'Note: Care advice follows general horticultural guidance and may vary by species and climate.',
          })}
        </p>
      </section>
    </div>
  );
};
