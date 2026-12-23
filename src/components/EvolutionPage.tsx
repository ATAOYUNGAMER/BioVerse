import React, { useEffect } from 'react';
import { ArrowRight, Clock, GitBranch, Sparkles } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { SectionLogo } from './SectionLogo';
import { EVOLUTION_CONCEPTS, EVOLUTION_TIMELINE } from '../data/evolutionTimeline';

export const EvolutionPage: React.FC = () => {
  const { loc, navigate, selectedId } = useBioverse();
  // Arama sonucundan gelen bağlantı: "#evolution/evrim-<olay>"
  const routeEventId = selectedId?.startsWith('evrim-') ? selectedId.slice('evrim-'.length) : null;

  useEffect(() => {
    if (!routeEventId) return;
    document.getElementById(`evrim-${routeEventId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [routeEventId]);

  return (
    <div className="space-y-4 sm:space-y-5 pb-16">
      <header className="bio-card relative overflow-hidden rounded-[2.4rem] sm:rounded-[3rem] p-5 sm:p-8 lg:p-10">
        <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-violet-500/25" aria-hidden="true" />
        <div className="bio-orb -bottom-28 start-10 h-64 w-64 bg-blue-500/15" aria-hidden="true" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <SectionLogo section="evolution" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
            <span className="bio-chip !text-violet-600 dark:!text-violet-300">
              <GitBranch className="w-3.5 h-3.5" />
              {loc({ tr: 'Evrim ve yaşamın tarihi', en: 'Evolution & the history of life' })}
            </span>
          </div>
          <h1 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.08] bio-text-gradient">
            {loc({ tr: 'Evrim Merkezi', en: 'Evolution Center' })}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {loc({
              tr: 'Dünya’nın oluşumundan insan soyuna uzanan derin zaman çizelgesi; doğal seçilim, adaptasyon ve ortak ata kavramları - tarihler yaklaşık bilimsel tahminlerdir.',
              en: 'A deep-time timeline from Earth’s formation to the human lineage, with natural selection, adaptation, and common ancestry - dates are approximate scientific estimates.',
            })}
          </p>
          <button
            type="button"
            onClick={() => navigate('labs', 'phylogeny')}
            className="bio-cta mt-5 inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full text-white text-sm font-semibold"
          >
            {loc({ tr: 'Filogeni Ağacı Laboratuvarını Aç', en: 'Open Phylogeny Lab' })}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      </header>

      <section className="bio-card rounded-[2.1rem] sm:rounded-[2.6rem] p-5 sm:p-7">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5 mb-5">
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-white grid place-items-center ring-1 ring-white/25 shadow-[0_12px_26px_-12px_rgb(var(--bio-cta-glow)/0.65)]">
            <Clock className="w-4 h-4" />
          </span>
          {loc({ tr: 'Derin Zaman Çizelgesi', en: 'Deep-Time Timeline' })}
        </h2>
        <ol className="relative border-s-2 border-slate-900/[0.08] dark:border-white/10 ms-4 space-y-3.5">
          {EVOLUTION_TIMELINE.map((event, index) => (
            <li key={event.id} id={`evrim-${event.id}`} className="ms-5 relative">
              <span className="absolute -start-[29px] top-4 w-4 h-4 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 border-4 border-white dark:border-slate-950 shadow-[0_6px_14px_-4px_rgb(var(--bio-cta-glow)/0.8)]" />
              <div className="rounded-[1.5rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-4 hover:border-blue-500/30 transition-colors">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bio-chip !text-[10px] !py-0.5">{loc(event.when)}</span>
                  <span className="text-[10px] font-mono text-slate-400">#{index + 1}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">{loc(event.title)}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{loc(event.description)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-3.5">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5 px-1">
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-violet-500 text-white grid place-items-center ring-1 ring-white/25 shadow-[0_12px_26px_-12px_rgb(var(--bio-cta-glow)/0.65)]">
            <Sparkles className="w-4 h-4" />
          </span>
          {loc({ tr: 'Temel Kavramlar', en: 'Core Concepts' })}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {EVOLUTION_CONCEPTS.map((concept) => (
            <article key={concept.id} className="bio-card bio-lift rounded-[1.9rem] p-5">
              <span className="block w-8 h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 mb-3" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{loc(concept.title)}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">{loc(concept.definition)}</p>
              <p className="text-[11px] text-blue-700 dark:text-blue-300 mt-2.5 italic leading-relaxed">↳ {loc(concept.example)}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {loc({
          tr: 'Not: Yaş tahminleri fosil, radyometrik tarihlendirme ve moleküler saat verilerine dayanır ve aralıklarla verilir; evrim bilimsel kanıtlarla desteklenen, sürmekte olan bir araştırma alanıdır.',
          en: 'Note: Age estimates rely on fossils, radiometric dating, and molecular clocks and are given as ranges; evolution is an evidence-supported, ongoing field of research.',
        })}
      </p>
    </div>
  );
};
