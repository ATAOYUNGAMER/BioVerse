import React, { useEffect, useState } from 'react';
import { Activity, Box, ChevronDown, Dna, FlaskConical, GitBranch, Microscope, PlayCircle, Sun } from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { Cell3DLab } from './Cell3DLab';
import { CellDivisionLab } from './CellDivisionLab';
import { ChloroplastPhotosynthesisLab } from './ChloroplastPhotosynthesisLab';
import { Dna3DLab } from './Dna3DLab';
import { Enzyme3DLab } from './Enzyme3DLab';
import { InteractiveBiologyLab } from './InteractiveBiologyLab';
import { MicroscopeScaleLab } from './MicroscopeScaleLab';
import { PhylogenyAndRangeLab } from './PhylogenyAndRangeLab';
import { ProcessSimulatorLab } from './ProcessSimulatorLab';
import { locText as L, useTranslationStoreSnapshot } from '../../i18n/translationStore';

type HubTabId =
  | 'cell-3d'
  | 'interactive-bio'
  | 'dna-3d'
  | 'enzyme-3d'
  | 'chloroplast'
  | 'division'
  | 'simulator'
  | 'microscope'
  | 'phylogeny';

const VALID_TABS = new Set<string>([
  'cell-3d',
  'interactive-bio',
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
  const [mobilePickerOpen, setMobilePickerOpen] = useState(false);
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
      label: L(lang, '3D Hücre', '3D Cell'),
      badge: '13',
      blurb: L(lang, 'Hücre mimarisi ve organeller', 'Cell architecture and organelles'),
    },
    {
      id: 'interactive-bio',
      icon: <PlayCircle className="w-4 h-4" />,
      label: L(lang, 'İnteraktif Biyoloji Lab', 'Interactive Biology Lab'),
      badge: '13',
      blurb: L(lang, 'Fizyoloji, hücre ve viroloji', 'Physiology, cell and virology'),
    },
    {
      id: 'dna-3d',
      icon: <Dna className="w-4 h-4" />,
      label: L(lang, 'DNA Sarmalı', 'DNA Helix'),
      badge: '24 bp',
      blurb: L(lang, 'Baz çiftleri ve replikasyon', 'Base pairs and replication'),
    },
    {
      id: 'enzyme-3d',
      icon: <FlaskConical className="w-4 h-4" />,
      label: L(lang, 'Enzim Kinetiği', 'Enzyme Kinetics'),
      badge: 'pH',
      blurb: L(lang, 'Sıcaklık, pH, denatürasyon', 'Temperature, pH, denaturation'),
    },
    {
      id: 'chloroplast',
      icon: <Sun className="w-4 h-4" />,
      label: L(lang, 'Kloroplast', 'Chloroplast'),
      badge: '2',
      blurb: L(lang, 'Işık tepkimesi ve Calvin döngüsü', 'Light reaction and Calvin cycle'),
    },
    {
      id: 'division',
      icon: <Dna className="w-4 h-4" />,
      label: L(lang, 'Mitoz ve Mayoz', 'Mitosis & Meiosis'),
      badge: '16',
      blurb: L(lang, 'Bölünme evreleri', 'Division stages'),
    },
    {
      id: 'simulator',
      icon: <Activity className="w-4 h-4" />,
      label: L(lang, 'Süreç Simülatörü', 'Process Simulator'),
      badge: '7',
      blurb: L(lang, 'Enzim, fotosentez, nüfus', 'Enzyme, photosynthesis, population'),
    },
    {
      id: 'microscope',
      icon: <Microscope className="w-4 h-4" />,
      label: L(lang, 'Mikroskop Ölçeği', 'Microscope Scale'),
      badge: 'nm–m',
      blurb: L(lang, '0,1 nm – 30 m ölçek yolculuğu', 'A 0.1 nm – 30 m scale journey'),
    },
    {
      id: 'phylogeny',
      icon: <GitBranch className="w-4 h-4" />,
      label: L(lang, 'Filogeni', 'Phylogeny'),
      badge: 'Atlas',
      blurb: L(lang, 'Zaman, biyom ve soyağacı', 'Time, biomes and the tree of life'),
    },
  ];

  const activeMeta = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <div className="space-y-4 sm:space-y-5 pb-16 min-w-0 w-full max-w-full">
      <section className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {L(lang, '3D Laboratuvarlar', '3D Laboratories')}
        </h1>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          9 {L(lang, 'etkileşimli laboratuvar', 'interactive labs')}
        </span>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <aside className="xl:col-span-3 min-w-0">
          {/* Mobil / Tablet Kompakt Laboratuvar Seçici */}
          <div className="xl:hidden bio-panel p-2.5 space-y-2.5">
            <button
              type="button"
              onClick={() => setMobilePickerOpen((prev) => !prev)}
              aria-expanded={mobilePickerOpen}
              className="w-full flex items-center justify-between gap-3 rounded-lg px-2 py-1 text-start"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 grid place-items-center shrink-0">
                  {activeMeta.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-slate-900 dark:text-white truncate">
                    {activeMeta.label}
                  </span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {activeMeta.blurb}
                  </span>
                </span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 shrink-0">
                <span>{L(lang, 'Değiştir', 'Switch')}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${mobilePickerOpen ? 'rotate-180' : ''}`} />
              </span>
            </button>

            {mobilePickerOpen && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 pt-2 border-t border-slate-200 dark:border-white/10">
                {tabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id);
                        navigate('labs', tab.id);
                        setMobilePickerOpen(false);
                      }}
                      className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-start text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <span className="shrink-0">{tab.icon}</span>
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Masaüstü Sol Liste */}
          <div className="hidden xl:flex xl:flex-col gap-1.5 xl:sticky xl:top-20 bio-panel p-1.5">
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
                  className={`group flex items-center gap-2.5 text-start rounded-lg px-3 py-2.5 transition-colors shrink-0 xl:shrink ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="shrink-0">
                    {tab.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold leading-tight whitespace-nowrap xl:whitespace-normal xl:truncate">{tab.label}</span>
                    <span className="hidden xl:block text-[11px] opacity-75 truncate mt-0.5">
                      {tab.blurb}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="xl:col-span-9 min-w-0">
          <div className="bio-panel overflow-hidden">
            <div className="hidden xl:flex items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-white/10">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-800 dark:text-slate-100 min-w-0 truncate">
                {activeMeta.icon}
                <span className="truncate">{activeMeta.label}</span>
              </div>
            </div>
            <div className="p-0 min-w-0 w-full overflow-x-hidden">
              {activeTab === 'cell-3d' && <Cell3DLab lang={lang} isDark={isDark} />}
              {activeTab === 'interactive-bio' && <InteractiveBiologyLab lang={lang} isDark={isDark} />}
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
