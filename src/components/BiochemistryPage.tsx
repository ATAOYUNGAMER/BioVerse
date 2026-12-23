import React, { useMemo, useState } from 'react';
import { Atom, Sparkles } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { MOLECULES } from '../data/molecules';
import type { LocalizedString, MoleculeEntry } from '../types/bioverse';
import { DetailActionBar } from './DetailActionBar';
import { Molecule3DViewer } from './Molecule3DViewer';
import { SectionLogo } from './SectionLogo';
import { SourcesPanel } from './SourcesPanel';

const SUBGROUP_LABELS: Record<string, LocalizedString> = {
  water: { tr: 'Su', en: 'Water' },
  acid: { tr: 'Asitler', en: 'Acids' },
  base: { tr: 'Bazlar', en: 'Bases' },
  mineral: { tr: 'Mineraller', en: 'Minerals' },
  salt: { tr: 'Tuzlar ve İyonlar', en: 'Salts & Ions' },
  carbohydrate: { tr: 'Karbonhidratlar', en: 'Carbohydrates' },
  lipid: { tr: 'Lipitler', en: 'Lipids' },
  protein: { tr: 'Proteinler', en: 'Proteins' },
  'nucleic-acid': { tr: 'Nükleik Asitler', en: 'Nucleic Acids' },
  atp: { tr: 'Hücresel Enerji (ATP)', en: 'Cellular Energy (ATP)' },
  vitamin: { tr: 'Vitaminler ve Koenzimler', en: 'Vitamins & Coenzymes' },
};

export const BiochemistryPage: React.FC = () => {
  const { selectedId, navigate, theme, lang, t, loc } = useBioverse();
  const [groupFilter, setGroupFilter] = useState<'all' | 'inorganic' | 'organic'>('all');

  const filteredMolecules = useMemo(() => {
    if (groupFilter === 'all') return MOLECULES;
    return MOLECULES.filter((m) => m.group === groupFilter);
  }, [groupFilter]);

  const activeMolecule: MoleculeEntry = useMemo(() => {
    if (selectedId) {
      const found = MOLECULES.find((m) => m.id === selectedId);
      if (found) return found;
    }
    return filteredMolecules[0] ?? MOLECULES[0];
  }, [selectedId, filteredMolecules]);

  const subgroupLabel = SUBGROUP_LABELS[activeMolecule.subgroup]
    ? loc(SUBGROUP_LABELS[activeMolecule.subgroup])
    : activeMolecule.subgroup;

  return (
    <div className="space-y-4 sm:space-y-5 pb-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="bio-card relative overflow-hidden lg:col-span-8 rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9 flex flex-col justify-center">
          <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-violet-500/25" aria-hidden="true" />
          <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-sky-500/15" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <SectionLogo section="biochemistry" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
              <span className="bio-chip">
                <Sparkles className="w-3 h-3" />
                {loc({ tr: `${MOLECULES.length} molekül · 3B modeller`, en: `${MOLECULES.length} molecules · 3D models` })}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold bio-text-gradient tracking-tight leading-[1.06]">
              {t('molecules.title')}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-2xl leading-relaxed">
              {t('molecules.subtitle')}
            </p>
          </div>
        </div>

        <div className="bio-card relative overflow-hidden lg:col-span-4 rounded-[2.4rem] sm:rounded-[3rem] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <span className="w-12 h-12 shrink-0 rounded-full bio-cta text-white grid place-items-center">
              <Atom className="w-5 h-5" />
            </span>
            <span className="bio-chip font-mono tabular-nums">{activeMolecule.formula}</span>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {loc({ tr: 'Seçili molekül', en: 'Active molecule' })}
            </div>
            <div className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white truncate">
              {loc(activeMolecule.name)}
            </div>
          </div>
          <div className="inline-flex w-full rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.05] p-1">
            {[
              { id: 'all', label: t('common.all') },
              { id: 'inorganic', label: t('molecules.inorganic') },
              { id: 'organic', label: t('molecules.organic') },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setGroupFilter(btn.id as typeof groupFilter)}
                className={`flex-1 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  groupFilter === btn.id
                    ? 'bio-cta text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-blue-500/[0.08] dark:hover:bg-white/[0.07]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Molecule Picker Strip */}
      <div className="bio-card rounded-[2rem] sm:rounded-[2.6rem] p-2.5 sm:p-3 max-h-[190px] sm:max-h-[210px] overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
        {filteredMolecules.map((mol) => {
          const active = mol.id === activeMolecule.id;
          return (
            <button
              key={mol.id}
              type="button"
              onClick={() => navigate('biochemistry', mol.id)}
              className={`text-start px-3.5 py-2.5 rounded-[1.3rem] transition-colors ${
                active
                  ? 'bio-cta text-white'
                  : 'border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-slate-800 dark:text-slate-200 hover:border-blue-500/40 hover:bg-blue-500/[0.05] dark:hover:bg-white/[0.06]'
              }`}
            >
              <div className={`text-[11px] font-mono ${active ? 'text-white/80' : 'text-blue-700 dark:text-blue-300'}`}>
                {mol.formula}
              </div>
              <div className="text-xs font-bold truncate mt-0.5">{loc(mol.name)}</div>
            </button>
          );
        })}
      </div>

      {/* Selected Molecule 3D + Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        <div className="lg:col-span-6 space-y-4">
          <Molecule3DViewer
            molecule={activeMolecule}
            lang={lang}
            isDark={theme === 'dark'}
            rotateHint={t('molecules.rotateHint')}
            clickHint={t('molecules.clickAtom')}
          />

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: t('molecules.formula'), value: activeMolecule.formula },
              { label: t('molecules.molarMass'), value: activeMolecule.molarMass },
              { label: t('molecules.atoms'), value: activeMolecule.atomComposition },
            ].map((stat) => (
              <div key={stat.label} className="bio-card rounded-[1.5rem] p-3.5">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{stat.label}</div>
                <div className="text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="bio-card relative overflow-hidden rounded-[2.1rem] sm:rounded-[2.6rem] p-5 sm:p-7 space-y-4">
            <div className="bio-orb -top-24 -end-20 h-56 w-56 bg-violet-500/15" aria-hidden="true" />
            <div className="relative">
              <div className="text-xs font-mono uppercase text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                <Atom className="w-3.5 h-3.5" />
                {activeMolecule.group === 'inorganic' ? t('molecules.inorganic') : t('molecules.organic')} · {subgroupLabel}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold bio-text-gradient tracking-tight mt-1.5">
                {loc(activeMolecule.name)}
              </h2>
            </div>

            <p className="relative text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{loc(activeMolecule.summary)}</p>

            <DetailActionBar
              item={{
                id: activeMolecule.id,
                entityType: 'molecule',
                title: loc(activeMolecule.name),
                scientificName: activeMolecule.formula,
              }}
              shareHash={`#biochemistry/${activeMolecule.id}`}
            />
          </div>

          {[
            { title: loc({ tr: 'Kimyasal Yapı', en: 'Chemical Structure' }), body: loc(activeMolecule.chemicalStructureDesc) },
            { title: t('molecules.functions'), body: loc(activeMolecule.functions) },
            { title: t('molecules.occurrence'), body: loc(activeMolecule.occurrence) },
            { title: t('molecules.importance'), body: loc(activeMolecule.biologicalImportance) },
          ].map((sec) => (
            <article key={sec.title} className="bio-card rounded-[1.8rem] p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                <span className="w-1.5 h-4 rounded-full bg-gradient-to-b from-blue-600 to-cyan-500" aria-hidden="true" />
                {sec.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </div>
      </div>

      <SourcesPanel sources={activeMolecule.sources} />
    </div>
  );
};
