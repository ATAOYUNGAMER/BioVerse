import React, { useMemo, useState } from 'react';
import { Atom } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { MOLECULES } from '../data/molecules';
import type { LocalizedString, MoleculeEntry } from '../types/bioverse';
import { DetailActionBar } from './DetailActionBar';
import { Molecule3DViewer } from './Molecule3DViewer';
import { SourcesPanel } from './SourcesPanel';

const SUBGROUP_LABELS: Record<string, LocalizedString> = {
  water: { tr: 'Su', en: 'Water', fa: 'آب', ar: 'الماء' },
  acid: { tr: 'Asitler', en: 'Acids', fa: 'اسیدها', ar: 'الأحماض' },
  base: { tr: 'Bazlar', en: 'Bases', fa: 'بازها', ar: 'القواعد' },
  mineral: { tr: 'Mineraller', en: 'Minerals', fa: 'مواد معدنی', ar: 'المعادن' },
  salt: { tr: 'Tuzlar ve İyonlar', en: 'Salts & Ions', fa: 'نمک‌ها و یون‌ها', ar: 'الأملاح والأيونات' },
  carbohydrate: { tr: 'Karbonhidratlar', en: 'Carbohydrates', fa: 'کربوهیدرات‌ها', ar: 'الكربوهيدرات' },
  lipid: { tr: 'Lipitler', en: 'Lipids', fa: 'لیپیدها', ar: 'الدهون' },
  protein: { tr: 'Proteinler', en: 'Proteins', fa: 'پروتئین‌ها', ar: 'البروتينات' },
  'nucleic-acid': { tr: 'Nükleik Asitler', en: 'Nucleic Acids', fa: 'اسیدهای نوکلئیک', ar: 'الأحماض النووية' },
  atp: { tr: 'Hücresel Enerji (ATP)', en: 'Cellular Energy (ATP)', fa: 'انرژی سلولی (ATP)', ar: 'الطاقة الخلوية (ATP)' },
  vitamin: { tr: 'Vitaminler ve Koenzimler', en: 'Vitamins & Coenzymes', fa: 'ویتامین‌ها و کوآنزیم‌ها', ar: 'الفيتامينات ومرافقات الإنزيم' },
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
    <div className="space-y-6 pb-16">
      <div className="relative overflow-hidden rounded-[2rem] bio-panel-strong px-5 sm:px-6 py-5 flex flex-wrap items-end justify-between gap-3">
        <div className="absolute -top-24 -end-16 w-64 h-64 rounded-full bg-sky-400/15 blur-[80px]" aria-hidden="true" />
        <div className="relative">
          <span className="bio-chip !text-sky-600 dark:!text-sky-300">
            {loc({ tr: '3D moleküler biyokimya laboratuvarı', en: '3D molecular biochemistry lab', fa: 'آزمایشگاه بیوشیمی مولکولی سه‌بعدی', ar: 'مختبر الكيمياء الحيوية ثلاثي الأبعاد' })}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mt-2.5">
            {t('molecules.title')}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">{t('molecules.subtitle')}</p>
        </div>

        <div className="flex items-center gap-1.5">
          {[
            { id: 'all', label: t('common.all') },
            { id: 'inorganic', label: t('molecules.inorganic') },
            { id: 'organic', label: t('molecules.organic') },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setGroupFilter(btn.id as typeof groupFilter)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                groupFilter === btn.id
                  ? 'bg-slate-900 dark:bg-sky-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Molecule Picker Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
        {filteredMolecules.map((mol) => {
          const active = mol.id === activeMolecule.id;
          return (
            <button
              key={mol.id}
              type="button"
              onClick={() => navigate('biochemistry', mol.id)}
              className={`text-start px-3 py-2.5 rounded-xl border transition ${
                active
                  ? 'border-slate-900 dark:border-sky-500 bg-slate-900 dark:bg-sky-600 text-white shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-sky-400/60'
              }`}
            >
              <div className={`text-[11px] font-mono ${active ? 'text-slate-300 dark:text-sky-100' : 'text-sky-600 dark:text-sky-400'}`}>
                {mol.formula}
              </div>
              <div className="text-xs font-bold truncate mt-0.5">{loc(mol.name)}</div>
            </button>
          );
        })}
      </div>

      {/* Selected Molecule 3D + Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-4">
          <Molecule3DViewer
            molecule={activeMolecule}
            lang={lang}
            isDark={theme === 'dark'}
            rotateHint={t('molecules.rotateHint')}
            clickHint={t('molecules.clickAtom')}
          />

          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
              <div className="text-[11px] text-slate-500">{t('molecules.formula')}</div>
              <div className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                {activeMolecule.formula}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
              <div className="text-[11px] text-slate-500">{t('molecules.molarMass')}</div>
              <div className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                {activeMolecule.molarMass}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
              <div className="text-[11px] text-slate-500">{t('molecules.atoms')}</div>
              <div className="text-xs font-mono font-semibold text-slate-900 dark:text-white mt-0.5">
                {activeMolecule.atomComposition}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div>
              <div className="text-xs font-mono uppercase text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
                <Atom className="w-3.5 h-3.5" />
                {activeMolecule.group === 'inorganic' ? t('molecules.inorganic') : t('molecules.organic')} · {subgroupLabel}
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{loc(activeMolecule.name)}</h2>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{loc(activeMolecule.summary)}</p>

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
            { title: loc({ tr: 'Kimyasal Yapı', en: 'Chemical Structure', fa: 'ساختار شیمیایی', ar: 'البنية الكيميائية' }), body: loc(activeMolecule.chemicalStructureDesc) },
            { title: t('molecules.functions'), body: loc(activeMolecule.functions) },
            { title: t('molecules.occurrence'), body: loc(activeMolecule.occurrence) },
            { title: t('molecules.importance'), body: loc(activeMolecule.biologicalImportance) },
          ].map((sec) => (
            <article key={sec.title} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{sec.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </div>
      </div>

      <SourcesPanel sources={activeMolecule.sources} />
    </div>
  );
};
