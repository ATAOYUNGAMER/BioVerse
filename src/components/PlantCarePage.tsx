import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Droplets, ExternalLink, Leaf, Search, Sun, ThermometerSnowflake } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { SectionLogo } from './SectionLogo';
import { ORGANISMS } from '../data/organisms';
import { PLANT_CARE_GUIDES, PLANT_CARE_PRINCIPLES, PLANT_CARE_SOURCES } from '../data/plantCare';

export const PlantCarePage: React.FC = () => {
  const { loc, navigate, selectedId } = useBioverse();
  const [query, setQuery] = useState('');
  // Arama sonucundan gelen bağlantı: "#plant-care/bitki-<rehber>"
  const routeGuideId = selectedId?.startsWith('bitki-') ? selectedId.slice('bitki-'.length) : null;

  useEffect(() => {
    if (!routeGuideId) return;
    document.getElementById(`bitki-${routeGuideId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [routeGuideId]);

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
    <div className="space-y-4 sm:space-y-5 pb-16">
      <header className="bio-card relative overflow-hidden rounded-[2.4rem] sm:rounded-[3rem] p-5 sm:p-8 lg:p-10">
        <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-emerald-500/20" aria-hidden="true" />
        <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-lime-400/15" aria-hidden="true" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <SectionLogo section="plant-care" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
            <span className="bio-chip">
              <Leaf className="w-3.5 h-3.5" />
              {loc({ tr: 'Pratik bitki bilimi', en: 'Practical plant science' })}
            </span>
          </div>
          <h1 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.08] bio-text-gradient">
            {loc({ tr: 'Bitki Bakımı', en: 'Plant Care' })}
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {loc({
              tr: 'Fesleğenden aloe veraya, evde ve balkonda yetiştirilen bitkilerin ışık, su, toprak ve sıcaklık ihtiyaçları; en sık yapılan hatalar ve bilimsel kaynaklar.',
              en: 'Light, water, soil, and temperature needs of home-grown plants from basil to aloe vera, common mistakes, and scientific sources.',
            })}
          </p>
          <div className="relative mt-5 max-w-xl flex items-center gap-2 p-1.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.06] shadow-[0_18px_40px_-26px_rgba(37,99,235,0.55)] focus-within:border-blue-500/50 focus-within:ring-4 focus-within:ring-blue-500/10 transition">
            <Search className="w-4 h-4 text-slate-400 ms-3 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={loc({ tr: 'Bitki ara: fesleğen, nane, lavanta…', en: 'Search a plant: basil, mint, lavender…' })}
              className="w-full bg-transparent border-0 pe-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>
      </header>

      <section className="space-y-3.5">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white px-1">
          {loc({ tr: 'Doğru Bakımın 5 İlkesi', en: '5 Principles of Good Care' })}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3.5">
          {PLANT_CARE_PRINCIPLES.map((principle, index) => (
            <article
              key={principle.id}
              className="bio-card bio-lift rounded-[1.9rem] p-4 sm:p-5 flex flex-col gap-2.5"
            >
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-600 to-lime-500 text-white text-xs font-black grid place-items-center ring-1 ring-white/25 shadow-[0_12px_26px_-12px_rgb(var(--bio-cta-glow)/0.65)]">
                {index + 1}
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{loc(principle.title)}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{loc(principle.body)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-3.5">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white px-1">
          {loc({ tr: 'Bitki Rehberleri', en: 'Plant Guides' })}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-4">
          {filtered.map((guide) => (
            <article
              key={guide.id}
              id={`bitki-${guide.id}`}
              className={`bio-card rounded-[2.1rem] sm:rounded-[2.6rem] p-5 space-y-3.5 transition-shadow ${
                routeGuideId === guide.id ? 'ring-2 ring-emerald-500/50' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold bio-text-gradient tracking-tight">{loc(guide.name)}</h3>
                  <div className="text-xs italic text-slate-500 dark:text-slate-400 font-mono mt-0.5">{guide.scientificName}</div>
                </div>
                <button
                  type="button"
                  onClick={() => openOrganism(guide.scientificName)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] text-[11px] font-semibold text-blue-700 dark:text-blue-300 hover:border-blue-500/50 transition shrink-0"
                >
                  {loc({ tr: 'Tür Sayfası', en: 'Species Page' })}
                  <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="rounded-[1.3rem] bg-amber-500/[0.07] dark:bg-amber-500/10 border border-amber-500/20 p-3">
                  <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300 mb-1">
                    <Sun className="w-3.5 h-3.5" /> {loc({ tr: 'Işık', en: 'Light' })}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-snug">{loc(guide.light)}</p>
                </div>
                <div className="rounded-[1.3rem] bg-blue-500/[0.07] dark:bg-blue-500/10 border border-blue-500/20 p-3">
                  <div className="flex items-center gap-1.5 font-bold text-blue-800 dark:text-blue-300 mb-1">
                    <Droplets className="w-3.5 h-3.5" /> {loc({ tr: 'Su', en: 'Water' })}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-snug">{loc(guide.water)}</p>
                </div>
                <div className="rounded-[1.3rem] bg-emerald-500/[0.07] dark:bg-emerald-500/10 border border-emerald-500/20 p-3">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                    <Leaf className="w-3.5 h-3.5" /> {loc({ tr: 'Toprak', en: 'Soil' })}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-snug">{loc(guide.soil)}</p>
                </div>
                <div className="rounded-[1.3rem] bg-slate-500/[0.06] dark:bg-white/[0.05] border border-slate-900/[0.07] dark:border-white/10 p-3">
                  <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200 mb-1">
                    <ThermometerSnowflake className="w-3.5 h-3.5" /> {loc({ tr: 'Sıcaklık', en: 'Temperature' })}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-snug">{loc(guide.temperature)}</p>
                </div>
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {loc({ tr: 'Hasat / Bakım', en: 'Harvest / Maintenance' })}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{loc(guide.harvest)}</p>
              </div>

              <div className="rounded-[1.3rem] border border-rose-500/20 bg-rose-500/[0.05] dark:bg-rose-500/10 p-3">
                <div className="text-[10px] font-mono uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-1.5">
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

              <p className="text-xs text-emerald-800 dark:text-emerald-200 bg-emerald-500/[0.07] dark:bg-emerald-500/10 rounded-[1.3rem] px-3.5 py-2.5 leading-relaxed">
                💡 {loc(guide.tip)}
              </p>
            </article>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="bio-card rounded-[1.8rem] p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            {loc({ tr: 'Aramanla eşleşen bitki rehberi bulunamadı.', en: 'No plant guide matched your search.' })}
          </div>
        )}
      </section>

      <section className="bio-card rounded-[2rem] sm:rounded-[2.6rem] p-5 sm:p-7">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5">
          {loc({ tr: 'Kaynakça', en: 'Sources' })}
        </h2>
        <ul className="space-y-2">
          {PLANT_CARE_SOURCES.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-blue-700 dark:text-blue-300 hover:underline"
              >
                <ExternalLink className="w-3 h-3" />
                {source.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
          {loc({
            tr: 'Not: Bakım önerileri genel bahçecilik kılavuzlarına dayanır; tür ve iklime göre değişebilir.',
            en: 'Note: Care advice follows general horticultural guidance and may vary by species and climate.',
          })}
        </p>
      </section>
    </div>
  );
};
