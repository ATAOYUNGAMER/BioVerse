import React, { useEffect, useState } from 'react';
import { Activity, Box, Dna, FlaskConical, GitBranch, Microscope, PlayCircle, Sparkles, Sun } from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { SectionLogo } from '../SectionLogo';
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

  const selectTab = (tabId: HubTabId) => {
    setActiveTab(tabId);
    navigate('labs', tabId);
  };

  return (
    <div className="space-y-4 sm:space-y-5 pb-16 min-w-0 w-full max-w-full">
      {/* ============ 1. HERO + AKTİF LABORATUVAR ============ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="bio-card relative overflow-hidden lg:col-span-8 rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9 flex flex-col justify-center">
          <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-blue-500/25 dark:bg-blue-500/25" aria-hidden="true" />
          <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-violet-500/15 dark:bg-violet-600/20" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3.5">
              <SectionLogo section="labs" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
              <span className="bio-chip">
                <Sparkles className="w-3 h-3" />
                {L(lang, '3B sahneler · Gerçek zamanlı deneyler', '3D scenes · Real-time experiments')}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold tracking-tight leading-[1.06] bio-text-gradient">
              {L(lang, '3D Laboratuvarlar', '3D Laboratories')}
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              {L(
                lang,
                'Hücreden DNA’ya, kloroplasttan bölünmeye kadar 9 etkileşimli laboratuvarı döndür, kes, ölç ve dene.',
                'From cells to DNA, chloroplasts to division: rotate, slice, measure and test 9 interactive labs.',
              )}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <Box className="w-3.5 h-3.5 text-blue-700 dark:text-blue-300" />
                {L(lang, `${tabs.length} etkileşimli laboratuvar`, `${tabs.length} interactive labs`)}
              </span>
              <span className="bio-chip">WebGL · 3B</span>
            </div>
          </div>
        </div>

        <div className="bio-card relative overflow-hidden lg:col-span-4 rounded-[2.4rem] sm:rounded-[3rem] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <span className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white grid place-items-center ring-1 ring-white/25 shadow-[0_14px_30px_-12px_rgba(37,99,235,0.7)]">
              {activeMeta.icon}
            </span>
            <span className="rounded-full border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {L(lang, 'Şu an açık', 'Now open')}
            </span>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-600/80 dark:text-blue-300/80">
              {L(lang, 'Aktif laboratuvar', 'Active laboratory')}
            </div>
            <div className="mt-1 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {activeMeta.label}
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {activeMeta.blurb}
            </p>
          </div>
        </div>
      </section>

      {/* ============ 2. LABORATUVAR DOCK'U ============ */}
      <nav
        className="bio-card rounded-[2.2rem] sm:rounded-[3rem] p-2 sm:p-2.5 grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5"
        aria-label={L(lang, 'Laboratuvar seçici', 'Laboratory picker')}
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => selectTab(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`group inline-flex items-center gap-2 rounded-full px-2 py-1.5 pe-3.5 text-start min-w-0 transition-all ${
                active
                  ? 'bio-cta text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-blue-500/[0.08] dark:hover:bg-white/[0.07]'
              }`}
            >
              <span
                className={`w-8 h-8 shrink-0 rounded-full grid place-items-center transition-colors ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-gradient-to-br from-blue-600/15 to-cyan-500/15 ring-1 ring-blue-500/15 text-blue-700 dark:text-blue-300'
                }`}
              >
                {tab.icon}
              </span>
              <span className="min-w-0 text-[12px] font-semibold truncate">{tab.label}</span>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-900/[0.05] dark:bg-white/[0.08] text-slate-500 dark:text-slate-400'
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </nav>

      {/* ============ 3. ÇALIŞMA ALANI ============ */}
      <section className="bio-card rounded-[2.2rem] sm:rounded-[2.8rem] min-w-0">
        <div className="flex items-center gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-900/[0.06] dark:border-white/10 rounded-t-[2.2rem] sm:rounded-t-[2.8rem]">
          <span className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-blue-600/15 to-cyan-500/15 ring-1 ring-blue-500/15 grid place-items-center text-blue-700 dark:text-blue-300">
            {activeMeta.icon}
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-semibold text-slate-900 dark:text-white truncate">
              {activeMeta.label}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{activeMeta.blurb}</div>
          </div>
          <span className="shrink-0 rounded-full border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hidden sm:inline-flex">
            {L(lang, 'Etkileşimli', 'Interactive')}
          </span>
        </div>
        <div className="labs-scope p-2 sm:p-3.5 min-w-0 w-full">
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
      </section>
    </div>
  );
};
