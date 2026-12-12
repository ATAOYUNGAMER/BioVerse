import React from 'react';
import { ArrowRight, Clock, GitBranch, Sparkles } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { EVOLUTION_CONCEPTS, EVOLUTION_TIMELINE } from '../data/evolutionTimeline';

export const EvolutionPage: React.FC = () => {
  const { loc, navigate } = useBioverse();

  return (
    <div className="space-y-6 pb-16">
      <header className="relative overflow-hidden rounded-[2rem] bio-panel-strong p-6 sm:p-8">
        <div className="absolute -top-24 -end-16 w-72 h-72 rounded-full bg-violet-400/18 blur-[90px]" aria-hidden="true" />
        <div className="absolute -bottom-28 start-10 w-64 h-64 rounded-full bg-emerald-400/15 blur-[90px]" aria-hidden="true" />
        <div className="relative">
          <span className="bio-chip !text-violet-600 dark:!text-violet-300">
            <GitBranch className="w-3.5 h-3.5" />
            {loc({ tr: 'Evrim ve yaşamın tarihi', en: 'Evolution & the history of life' })}
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {loc({ tr: 'Evrim Merkezi', en: 'Evolution Center' })}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {loc({
              tr: 'Dünya’nın oluşumundan insan soyuna uzanan derin zaman çizelgesi; doğal seçilim, adaptasyon ve ortak ata kavramları - tarihler yaklaşık bilimsel tahminlerdir.',
              en: 'A deep-time timeline from Earth’s formation to the human lineage, with natural selection, adaptation, and common ancestry - dates are approximate scientific estimates.',
            })}
          </p>
          <button
            type="button"
            onClick={() => navigate('labs', 'phylogeny')}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold hover:opacity-90 transition"
          >
            {loc({ tr: 'Filogeni Ağacı Laboratuvarını Aç', en: 'Open Phylogeny Lab' })}
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </button>
        </div>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-600" />
          {loc({ tr: 'Derin Zaman Çizelgesi', en: 'Deep-Time Timeline' })}
        </h2>
        <ol className="relative border-s-2 border-slate-200 dark:border-slate-800 ms-3 space-y-4">
          {EVOLUTION_TIMELINE.map((event, index) => (
            <li key={event.id} className="ms-5 relative">
              <span className="absolute -start-[29px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-950" />
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900">
                    {loc(event.when)}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">#{index + 1}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">{loc(event.title)}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{loc(event.description)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-sky-600" />
          {loc({ tr: 'Temel Kavramlar', en: 'Core Concepts' })}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EVOLUTION_CONCEPTS.map((concept) => (
            <article key={concept.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{loc(concept.title)}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{loc(concept.definition)}</p>
              <p className="text-[11px] text-sky-700 dark:text-sky-300 mt-2 italic">↳ {loc(concept.example)}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        {loc({
          tr: 'Not: Yaş tahminleri fosil, radyometrik tarihlendirme ve moleküler saat verilerine dayanır ve aralıklarla verilir; evrim bilimsel kanıtlarla desteklenen, sürmekte olan bir araştırma alanıdır.',
          en: 'Note: Age estimates rely on fossils, radiometric dating, and molecular clocks and are given as ranges; evolution is an evidence-supported, ongoing field of research.',
        })}
      </p>
    </div>
  );
};
