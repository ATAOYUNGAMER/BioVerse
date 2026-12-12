import React, { useEffect, useState } from 'react';
import { Activity, Box, Dna, FlaskConical, GitBranch, Microscope, Sun, UserRound } from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { Cell3DLab } from './Cell3DLab';
import { CellDivisionLab } from './CellDivisionLab';
import { ChloroplastPhotosynthesisLab } from './ChloroplastPhotosynthesisLab';
import { Dna3DLab } from './Dna3DLab';
import { Enzyme3DLab } from './Enzyme3DLab';
import { Human3DZoomLab } from './Human3DZoomLab';
import { MicroscopeScaleLab } from './MicroscopeScaleLab';
import { PhylogenyAndRangeLab } from './PhylogenyAndRangeLab';
import { ProcessSimulatorLab } from './ProcessSimulatorLab';
import { locText as L, useTranslationStoreSnapshot } from '../../i18n/translationStore';

type HubTabId =
  | 'cell-3d'
  | 'human-3d'
  | 'dna-3d'
  | 'enzyme-3d'
  | 'chloroplast'
  | 'division'
  | 'simulator'
  | 'microscope'
  | 'phylogeny';

const VALID_TABS = new Set<string>([
  'cell-3d',
  'human-3d',
  'dna-3d',
  'enzyme-3d',
  'chloroplast',
  'division',
  'simulator',
  'microscope',
  'phylogeny',
]);

export const LabsHubPage: React.FC = () => {
  useTranslationStoreSnapshot();
  const { selectedId, theme, lang, navigate } = useBioverse();

  const initialTab: HubTabId = selectedId && VALID_TABS.has(selectedId) ? (selectedId as HubTabId) : 'cell-3d';
  const [activeTab, setActiveTab] = useState<HubTabId>(initialTab);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (selectedId && VALID_TABS.has(selectedId) && selectedId !== activeTab) {
      setActiveTab(selectedId as HubTabId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  const tabs: Array<{
    id: HubTabId;
    icon: React.ReactNode;
    label: string;
    badge: string;
    blurb: string;
  }> = [
    {
      id: 'cell-3d',
      icon: <Box className="w-4 h-4" />,
      label: L(lang, '3D Hücre', '3D Cell', 'خلية', 'خلية'),
      badge: '13',
      blurb: L(lang, 'Hücre mimarisi ve organeller', 'Cell architecture and organelles', 'بنية الخلية', 'بنية الخلية'),
    },
    {
      id: 'human-3d',
      icon: <UserRound className="w-4 h-4" />,
      label: L(lang, 'İnsan Anatomisi', 'Human Anatomy', 'تشريح', 'تشريح'),
      badge: '3D',
      blurb: L(lang, 'Vücut, organ, doku, hücre', 'Body, organ, tissue, cell', 'الجسم والعضو', 'الجسم والعضو'),
    },
    {
      id: 'dna-3d',
      icon: <Dna className="w-4 h-4" />,
      label: L(lang, 'DNA Sarmalı', 'DNA Helix', 'اللولب', 'اللولب'),
      badge: '24 bp',
      blurb: L(lang, 'Baz çiftleri ve replikasyon', 'Base pairs and replication', 'أزواج القواعد', 'أزواج القواعد'),
    },
    {
      id: 'enzyme-3d',
      icon: <FlaskConical className="w-4 h-4" />,
      label: L(lang, 'Enzim Kinetiği', 'Enzyme Kinetics', 'حركية', 'حركية'),
      badge: 'pH',
      blurb: L(lang, 'Sıcaklık, pH, denatürasyon', 'Temperature, pH, denaturation', 'الحرارة وpH', 'الحرارة وpH'),
    },
    {
      id: 'chloroplast',
      icon: <Sun className="w-4 h-4" />,
      label: L(lang, 'Kloroplast', 'Chloroplast', 'البلاستيدة', 'البلاستيدة'),
      badge: '2',
      blurb: L(lang, 'Işık tepkimesi ve Calvin döngüsü', 'Light reaction and Calvin cycle', 'الضوء وكالفن', 'الضوء وكالفن'),
    },
    {
      id: 'division',
      icon: <Dna className="w-4 h-4" />,
      label: L(lang, 'Mitoz ve Mayoz', 'Mitosis & Meiosis', 'الانقسام', 'الانقسام'),
      badge: '16',
      blurb: L(lang, 'Bölünme evreleri', 'Division stages', '16 مرحلة', '16 مرحلة'),
    },
    {
      id: 'simulator',
      icon: <Activity className="w-4 h-4" />,
      label: L(lang, 'Süreç Simülatörü', 'Process Simulator', 'المحاكي', 'المحاكي'),
      badge: '7',
      blurb: L(lang, 'Enzim, fotosentez, nüfus', 'Enzyme, photosynthesis, population', '7 منحنيات', '7 منحنيات'),
    },
    {
      id: 'microscope',
      icon: <Microscope className="w-4 h-4" />,
      label: L(lang, 'Mikroskop Ölçeği', 'Microscope Scale', 'المجهر', 'المجهر'),
      badge: 'nm–m',
      blurb: L(lang, '0,1 nm – 30 m ölçek yolculuğu', 'A 0.1 nm – 30 m scale journey', 'رحلة القياس', 'رحلة القياس'),
    },
    {
      id: 'phylogeny',
      icon: <GitBranch className="w-4 h-4" />,
      label: L(lang, 'Filogeni', 'Phylogeny', 'التطور', 'التطور'),
      badge: 'Atlas',
      blurb: L(lang, 'Zaman, biyom ve soyağacı', 'Time, biomes and the tree of life', 'شجرة الحياة', 'شجرة الحياة'),
    },
  ];

  const activeMeta = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <div className="space-y-5 pb-16">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="bio-label">{L(lang, 'Biyoloji laboratuvarı', 'Biology laboratory', 'مختبر', 'مختبر')}</span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {L(lang, '3D Laboratuvarlar', '3D Laboratories', 'مختبرات ثلاثية الأبعاد', 'مختبرات ثلاثية الأبعاد')}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            {L(
              lang,
              'Hücreden insan anatomisine kadar gerçek zamanlı, döndürülebilir ve kesit alınabilir modeller.',
              'Real-time, rotatable and sliceable models from cells to human anatomy.',
              'نماذج تفاعلية قابلة للدوران.',
              'نماذج تفاعلية قابلة للدوران.',
            )}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />
          WebGL · 9 {L(lang, 'laboratuvar', 'labs', 'مختبر', 'مختبر')}
        </span>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <aside className="xl:col-span-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-1 gap-1 xl:sticky xl:top-20 bio-panel p-1.5">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    navigate('labs', tab.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`group flex items-center gap-2.5 xl:gap-3 text-start rounded-lg px-2.5 xl:px-3 py-2.5 transition-colors ${
                    active
                      ? 'bg-teal-700/10 dark:bg-teal-500/15 text-teal-800 dark:text-teal-300'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className={`shrink-0 ${active ? 'text-teal-700 dark:text-teal-300' : 'text-slate-400 dark:text-slate-500'}`}>
                    {tab.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-medium leading-tight truncate">{tab.label}</span>
                    <span className="hidden xl:block text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {tab.blurb}
                    </span>
                  </span>
                  <span className="hidden xl:inline text-[9px] font-mono text-slate-400 dark:text-slate-500 tabular-nums">
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="xl:col-span-9">
          <div className="bio-panel overflow-hidden">
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-white/5">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-800 dark:text-slate-100">
                {activeMeta.icon}
                {activeMeta.label}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                {activeMeta.badge}
              </span>
            </div>
            <div className="p-0">
              {activeTab === 'cell-3d' && <Cell3DLab lang={lang} isDark={isDark} />}
              {activeTab === 'human-3d' && <Human3DZoomLab lang={lang} isDark={isDark} />}
              {activeTab === 'dna-3d' && <Dna3DLab lang={lang} isDark={isDark} />}
              {activeTab === 'enzyme-3d' && <Enzyme3DLab lang={lang} isDark={isDark} />}
              {activeTab === 'chloroplast' && <ChloroplastPhotosynthesisLab lang={lang} isDark={isDark} />}
              {activeTab === 'division' && <CellDivisionLab lang={lang} isDark={isDark} />}
              {activeTab === 'simulator' && <ProcessSimulatorLab lang={lang} isDark={isDark} />}
              {activeTab === 'microscope' && <MicroscopeScaleLab lang={lang} />}
              {activeTab === 'phylogeny' && (
                <PhylogenyAndRangeLab
                  lang={lang}
                  isDark={isDark}
                  onSelectOrganism={(id) => navigate('organisms', id)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
