import React, { useEffect, useState } from 'react';
import { Maximize2, Microscope, Minimize2, ZoomIn, ZoomOut } from 'lucide-react';
import { pickLocalized } from '../../i18n/translations';
import { locText as L, useTranslationStoreSnapshot } from '../../i18n/translationStore';
import type { LocalizedString } from '../../types/bioverse';

interface ScaleSpecimen {
  id: string;
  logMeters: number; // e.g. -9 for 1 nm, -6 for 1 um
  sizeLabel: string;
  name: LocalizedString;
  instrument: LocalizedString;
  description: LocalizedString;
  color: string;
}

const SCALE_SPECIMENS: ScaleSpecimen[] = [
  {
    id: 'water-atom',
    logMeters: -9.5,
    sizeLabel: '0.28 nm',
    name: { tr: 'Su Molekülü (H₂O)', en: 'Water Molecule (H₂O)' },
    instrument: { tr: 'X-Işını Kristalografisi / Cryo-EM', en: 'X-Ray Crystallography' },
    description: {
      tr: 'Polar kovalent bağları ve hidrojen bağlarıyla tüm biyokimyasal tepkimelerin çözücüsü.',
      en: 'Polar universal solvent driving protein folding and cellular reactions.',
    },
    color: '#0ea5e9',
  },
  {
    id: 'dna-helix',
    logMeters: -8.7,
    sizeLabel: '2.0 nm çap',
    name: { tr: 'DNA Çift Sarmalı', en: 'DNA Double Helix' },
    instrument: { tr: 'Cryo-EM / Atomik Kuvvet Mikroskobu', en: 'Cryo-EM / AFM' },
    description: {
      tr: 'Her tam dönüşü 3.4 nm (10 baz çifti) olan 2 nm genişliğindeki genetik bilgi polinükleotidi.',
      en: '2 nm wide antiparallel polynucleotide carrying genetic code (3.4 nm per helical turn).',
    },
    color: '#6366f1',
  },
  {
    id: 'ribosome',
    logMeters: -7.6,
    sizeLabel: '25 nm',
    name: { tr: 'Ribozom (80S / 70S)', en: 'Ribosome Complex' },
    instrument: { tr: 'Elektron Mikroskobu (TEM)', en: 'Transmission Electron Microscope' },
    description: {
      tr: 'mRNA’yı amino asit dizisine çeviren zarsız ribonükleoprotein katalitik makinesi.',
      en: 'Membraneless rRNA-protein machine translating genetic codons into polypeptides.',
    },
    color: '#ec4899',
  },
  {
    id: 'virus-hiv',
    logMeters: -6.9,
    sizeLabel: '120 nm',
    name: { tr: 'HIV-1 / SARS-CoV-2 Virionu', en: 'Enveloped Virus (HIV / SARS-CoV-2)' },
    instrument: { tr: 'Elektron Mikroskobu (Işık mikroskobunda görünmez)', en: 'Electron Microscope (below light diffraction limit)' },
    description: {
      tr: '200 nm ışık mikroskobu kırınım sınırının altında kaldığı için ancak elektron mikroskobuyla görüntülenir.',
      en: 'Smaller than the 200 nm optical Abbe diffraction limit; requires TEM/SEM.',
    },
    color: '#e11d48',
  },
  {
    id: 'ecoli',
    logMeters: -5.8,
    sizeLabel: '1.5 µm (1,500 nm)',
    name: { tr: 'Escherichia coli & Mitokondri', en: 'E. coli Bacterium & Mitochondrion' },
    instrument: { tr: 'Işık Mikroskobu (1000x Yağ İmmersiyonu)', en: 'Light Microscope (1000x Oil Immersion)' },
    description: {
      tr: 'Mitokondri ve çubuk bakterilerin aynı ~1–2 µm ölçeği paylaşması endosimbiyotik kökenin çarpıcı kanıtıdır.',
      en: 'Mitochondria share the ~1–2 µm bacterial scale—a hallmark signature of endosymbiosis.',
    },
    color: '#0d9488',
  },
  {
    id: 'eukaryotic-cell',
    logMeters: -4.7,
    sizeLabel: '20 µm',
    name: { tr: 'Tipik Ökaryotik Hücre (Akyuvar / Epitel)', en: 'Typical Eukaryotic Cell' },
    instrument: { tr: 'Standart Işık Mikroskobu (400x)', en: 'Standard Light Microscope (400x)' },
    description: {
      tr: 'Prokaryotlardan yaklaşık 10 kat daha uzun ve 1000 kat daha hacimli bölmelenmiş hücre.',
      en: 'Ten times wider (~1000x volume) than bacteria, compartmentalized by organelles.',
    },
    color: '#16a34a',
  },
  {
    id: 'human-ovum',
    logMeters: -3.9,
    sizeLabel: '120 µm (0.12 mm)',
    name: { tr: 'İnsan Yumurta Hücresi (Oosit)', en: 'Human Ovum (Naked-Eye Limit)' },
    instrument: { tr: 'Çıplak Göz Sınırı / Stereo Mikroskop', en: 'Naked Eye Threshold / Stereo Scope' },
    description: {
      tr: 'Çıplak gözün ayırt edebildiği (~100 µm) en küçük yapılardan biri ve insan vücudunun en büyük hücresidir.',
      en: 'Sits right at the ~100 µm naked-eye resolution limit; largest human cell.',
    },
    color: '#f59e0b',
  },
  {
    id: 'macro-whale',
    logMeters: 1.4,
    sizeLabel: '30 m (Mavi Balina)',
    name: { tr: 'Mavi Balina (Balaenoptera musculus)', en: 'Blue Whale (Largest Animal)' },
    instrument: { tr: 'Doğrudan Gözlem', en: 'Direct Macroscopic Observation' },
    description: {
      tr: 'Hücre bölünmesi ve çok hücreli özelleşmeyle 100 µm’lik zigottan 30 metrelik deve ulaşan yaşam ölçeği.',
      en: 'Multicellularity scales from a 0.1 mm zygote up to the 30-meter marine giant.',
    },
    color: '#0284c7',
  },
];

interface MicroscopeScaleLabProps {
  lang: string;
}

export const MicroscopeScaleLab: React.FC<MicroscopeScaleLabProps> = ({ lang }) => {
  useTranslationStoreSnapshot();
  const [logScale, setLogScale] = useState(-5.8);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  const closest = SCALE_SPECIMENS.reduce((best, cur) =>
    Math.abs(cur.logMeters - logScale) < Math.abs(best.logMeters - logScale) ? cur : best,
  );

  const formatMetric = (exp: number) => {
    const m = Math.pow(10, exp);
    if (m < 1e-6) return `${(m * 1e9).toFixed(1)} nm`;
    if (m < 1e-3) return `${(m * 1e6).toFixed(1)} µm`;
    if (m < 1) return `${(m * 1e3).toFixed(1)} mm`;
    return `${m.toFixed(1)} m`;
  };

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-3 z-50 rounded-[2rem] border border-slate-900/[0.08] dark:border-white/10 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl p-5 space-y-5 overflow-y-auto shadow-2xl'
          : 'p-5 space-y-5'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-teal-600 dark:text-teal-400">
            <Microscope className="w-3.5 h-3.5" />
            {L(lang, 'Logaritmik Mikroskop & Ölçek Laboratuvarı', 'Logarithmic Biological Scale & Microscopy Lab')}
          </span>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
            0.2 nm (Molekül) ↔ 30 m (Mavi Balina)
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLogScale((v) => Math.max(-9.8, Number((v - 0.5).toFixed(1))))}
            className="p-2 rounded-lg border border-slate-900/[0.08] dark:border-white/10 text-slate-700 dark:text-slate-200"
            aria-label="Zoom in to smaller scale"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <span className="font-mono text-sm font-bold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 text-teal-700 dark:text-teal-300">
            ~{formatMetric(logScale)} (10^{logScale.toFixed(1)} m)
          </span>
          <button
            type="button"
            onClick={() => setLogScale((v) => Math.min(1.5, Number((v + 0.5).toFixed(1))))}
            className="p-2 rounded-lg border border-slate-900/[0.08] dark:border-white/10 text-slate-700 dark:text-slate-200"
            aria-label="Zoom out to larger scale"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label={L(lang, 'Tam ekran', 'Fullscreen')}
            className="p-2 rounded-lg border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-blue-500/45"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Continuous Log Slider */}
      <div className="space-y-2">
        <input
          type="range"
          min={-9.8}
          max={1.5}
          step={0.1}
          value={logScale}
          onChange={(e) => setLogScale(Number(e.target.value))}
          aria-label="Biological Log Scale Slider"
          className="w-full accent-teal-600"
        />
        <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-[10px] sm:text-[11px] font-mono text-slate-500">
          <span>0.2 nm · Electron Scope</span>
          <span>200 nm · Light Scope Limit</span>
          <span>100 µm · Naked Eye</span>
          <span>30 m · Biosphere</span>
        </div>
      </div>

      {/* Specimen Presets */}
      <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto pb-1 sm:pb-0">
        {SCALE_SPECIMENS.map((sp) => (
          <button
            key={sp.id}
            type="button"
            onClick={() => setLogScale(sp.logMeters)}
            className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              closest.id === sp.id
                ? 'bg-teal-600 border-teal-600 text-white'
                : 'border-slate-900/[0.06] dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-teal-400'
            }`}
          >
            {pickLocalized(sp.name, lang).split(' (')[0]} · {sp.sizeLabel}
          </button>
        ))}
      </div>

      {/* Active Scale Card */}
      <div className="rounded-xl p-4 bg-white/70 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-4 flex flex-col items-center justify-center p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-900/[0.06] dark:border-white/10">
          <div
            className="rounded-full transition-all duration-300 border-4"
            style={{
              width: `${Math.max(18, Math.min(96, 56 + (logScale - closest.logMeters) * 28))}px`,
              height: `${Math.max(18, Math.min(96, 56 + (logScale - closest.logMeters) * 28))}px`,
              backgroundColor: `${closest.color}22`,
              borderColor: closest.color,
            }}
          />
          <span className="mt-2 font-mono text-xs font-bold text-slate-900 dark:text-white">{closest.sizeLabel}</span>
        </div>
        <div className="md:col-span-8 space-y-2">
          <div className="text-xs font-mono text-teal-600 dark:text-teal-400">
            {pickLocalized(closest.instrument, lang)}
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-white">
            {pickLocalized(closest.name, lang)}
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {pickLocalized(closest.description, lang)}
          </p>
        </div>
      </div>
    </div>
  );
};
