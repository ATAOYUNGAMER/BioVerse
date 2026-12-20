import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Globe2, GitBranch, Maximize2, Minimize2 } from 'lucide-react';
import { ORGANISMS } from '../../data/organisms';
import { pickLocalized } from '../../i18n/translations';
import { locText as L, useTranslationStoreSnapshot } from '../../i18n/translationStore';

interface PhylogenyAndRangeLabProps {
  lang: string;
  isDark: boolean;
  onSelectOrganism?: (id: string) => void;
}

const CLADES = [
  {
    id: 'luca',
    title: { tr: 'LUCA (Son Evrensel Ortak Ata)', en: 'LUCA (Last Universal Common Ancestor)' },
    era: '~3.8 – 4.0 Ga',
    trait: {
      tr: 'Tüm hücresel yaşamın paylaştığı evrensel genetik kod (DNA→RNA→Protein), L-amino asitler, ATP biyoenerjetiği ve fosfolipit/lipit zar.',
      en: 'Universal genetic code, ribonucleoprotein translation (ribosomes), L-amino acids, and ATP chemiosmosis shared by all life.',
    },
  },
  {
    id: 'bacteria',
    title: { tr: 'Domain Bacteria (Bakteriler)', en: 'Domain Bacteria' },
    era: '~3.5 Ga',
    trait: {
      tr: 'Ester bağlı lipit zar, D-amino asitli peptidoglikan hücre duvarı ve çekirdeksiz halkasal kromozom (70S ribozom).',
      en: 'Ester-linked membranes, peptidoglycan murein cell walls, and unenclosed circular DNA (70S ribosomes).',
    },
  },
  {
    id: 'archaea',
    title: { tr: 'Domain Archaea (Arkeler)', en: 'Domain Archaea' },
    era: '~3.5 Ga (Eukarya kardeş grubu)',
    trait: {
      tr: 'Dallı izoprenoit ETER lipit zarı, S-tabakası, peptidoglikansız duvar ve Asgard arkeal/histon-benzeri kromatin proteinleri.',
      en: 'Ether-linked isoprenoid membranes, S-layer armor, zero peptidoglycan, and eukaryote-like transcription/histones.',
    },
  },
  {
    id: 'eukarya-plants',
    title: { tr: 'Archaeplastida (Bitkiler & Algler)', en: 'Eukarya · Archaeplastida (Plants)' },
    era: '~1.6 Ga → 470 Ma karaya çıkış',
    trait: {
      tr: 'Siyanobakteriyel birincil endosimbiyozla kazanılan çift zarlı kloroplast, selüloz duvar ve döl almaşı.',
      en: 'Primary cyanobacterial chloroplast endosymbiosis, cellulose walls, and alternation of generations.',
    },
  },
  {
    id: 'eukarya-fungi-animals',
    title: { tr: 'Opisthokonta (Mantarlar & Hayvanlar)', en: 'Eukarya · Opisthokonta (Fungi & Animals)' },
    era: '~1.3 Ga',
    trait: {
      tr: 'Tek arka kamçı kökeni, glikojen depolama; Mantarlarda kitin duvar + absorptif beslenme, Hayvanlarda kolajen + sinir/kas dokuları.',
      en: 'Posterior flagellum ancestry & glycogen storage; Fungi evolved chitin/absorptive hyphae while Metazoa evolved collagen & neuromuscular tissues.',
    },
  },
];

const GEOLOGICAL_ERAS = [
  { id: 'hadean', ma: '4000 – 2500 Ma', o2: '0.01%', title: { tr: 'Arkeen: İlk Prokaryotlar & Stromatolitler', en: 'Archean: Prokaryotes & Stromatolites' }, summary: { tr: 'Hidrotermal bacalarda kemooototrof yaşam ve ilk siyanobakteriyel oksijen üretimi.', en: 'Chemoautotrophic life at vents and early cyanobacterial photosynthesis.' } },
  { id: 'proterozoic', ma: '2500 – 541 Ma', o2: '2 → 10%', title: { tr: 'Proterozoik: Büyük Oksijenlenme & Ökaryogenez', en: 'Proterozoic: Great Oxidation & Eukaryogenesis' }, summary: { tr: 'Endosimbiyoz ile mitokondri ve kloroplastın kazanımı; Ediacara çok hücrelileri.', en: 'Endosymbiotic acquisition of mitochondria and plastids; Ediacaran fauna.' } },
  { id: 'paleozoic', ma: '541 – 252 Ma', o2: '21 → 30%', title: { tr: 'Paleozoik: Kambriyen Patlaması & Karaya Çıkış', en: 'Paleozoic: Cambrian Explosion & Terrestrialization' }, summary: { tr: 'Tüm temel hayvan şubeleri, ilk damarlı bitkiler, amfibiler ve dev eğrelti ormanları.', en: 'Modern animal phyla radiate; vascular plants, tetrapods, and amniotes colonize land.' } },
  { id: 'mesozoic', ma: '252 – 66 Ma', o2: '18 – 24%', title: { tr: 'Mesozoik: Açık Tohumlular, Dinozorlar & İlk Çiçekler', en: 'Mesozoic: Gymnosperms, Reptiles & Early Birds/Angiosperms' }, summary: { tr: 'Kuşların teropodlardan evrimi, erken memeliler ve Kretase çiçekli bitki devrimi.', en: 'Avian evolution, early mammals, and Cretaceous angiosperm radiation.' } },
  { id: 'cenozoic', ma: '66 Ma – Günümüz', o2: '21%', title: { tr: 'Senozoik: Memeliler, Kuşlar, Çiçekli Bitkiler & İnsan', en: 'Cenozoic: Mammals, Songbirds, Angiosperms & Homo sapiens' }, summary: { tr: 'Modern karasal biyomların, mercan resiflerinin ve insan biyosferinin şekillenmesi.', en: 'Modern biomes, placental mammal radiation, and human-biodiversity stewardship.' } },
];

const BIOME_REGIONS = [
  { id: 'Palearctic', label: { tr: 'Palearktik (Avrasya & Anadolu)', en: 'Palearctic (Eurasia & Anatolia)' }, coords: 'M300 45 L495 45 L515 110 L390 120 L295 100 Z', color: '#0d9488' },
  { id: 'Nearctic', label: { tr: 'Nearktik (Kuzey Amerika)', en: 'Nearctic (North America)' }, coords: 'M55 40 L210 40 L195 120 L85 118 Z', color: '#0284c7' },
  { id: 'Neotropics', label: { tr: 'Neotropikal (Güney Amerika & Amazon)', en: 'Neotropics (South America)' }, coords: 'M130 130 L215 130 L185 235 L125 220 Z', color: '#16a34a' },
  { id: 'Afrotropical', label: { tr: 'Afrotropikal (Afrika)', en: 'Afrotropical (Africa)' }, coords: 'M275 115 L370 115 L350 220 L285 205 Z', color: '#ea580c' },
  { id: 'Indomalayan', label: { tr: 'Hint-Malay (Güney Asya)', en: 'Indomalayan (South Asia)' }, coords: 'M405 122 L505 122 L495 178 L415 170 Z', color: '#eab308' },
  { id: 'Australasia', label: { tr: 'Avustralasya (Okyanusya)', en: 'Australasia & Oceania' }, coords: 'M475 182 L565 182 L560 238 L475 230 Z', color: '#8b5cf6' },
  { id: 'Marine-Global', label: { tr: 'Okyanuslar & Kutuplar (Cosmopolitan)', en: 'Global Oceans & Polar' }, coords: 'M15 244 L585 244 L585 274 L15 274 Z', color: '#0369a1' },
];

export const PhylogenyAndRangeLab: React.FC<PhylogenyAndRangeLabProps> = ({
  lang,
  isDark,
  onSelectOrganism,
}) => {
  useTranslationStoreSnapshot();
  const [subTab, setSubTab] = useState<'tree' | 'timeline' | 'map'>('tree');
  const [selectedCladeId, setSelectedCladeId] = useState('archaea');
  const [selectedEraId, setSelectedEraId] = useState('proterozoic');
  const [selectedRegion, setSelectedRegion] = useState('Palearctic');
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  const activeClade = CLADES.find((c) => c.id === selectedCladeId) ?? CLADES[0];
  const activeEra = GEOLOGICAL_ERAS.find((e) => e.id === selectedEraId) ?? GEOLOGICAL_ERAS[0];

  const regionSpecies = useMemo(() => {
    const token = selectedRegion.toLowerCase();
    return ORGANISMS.filter((o) => {
      if (o.geographicRegions?.some((r) => r.toLowerCase().includes(token.split('-')[0]))) return true;
      if (selectedRegion === 'Marine-Global' && (o.habitat === 'aquatic' || o.habitat === 'cosmopolitan')) return true;
      return false;
    }).slice(0, 12);
  }, [selectedRegion]);

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-3 z-50 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 space-y-4 overflow-y-auto shadow-2xl'
          : 'p-5 space-y-4'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            {L(lang, 'Evrimsel Filogeni, Yaşam Zaman Çizelgesi & Biyocoğrafya', 'Phylogenetic Tree, Life Timeline & Biogeography')}
          </span>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {L(lang, 'Yaşamın 3.8 Milyar Yıllık Ağacı ve Dünya Dağılımı', '3.8 Billion Years of Evolutionary Diversification')}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab('tree')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border inline-flex items-center gap-1.5 ${
              subTab === 'tree'
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            {L(lang, 'Filogenetik Ağaç', 'Phylogenetic Tree')}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('timeline')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border inline-flex items-center gap-1.5 ${
              subTab === 'timeline'
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {L(lang, 'Yaşam Zaman Çizelgesi', 'Life Timeline')}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('map')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border inline-flex items-center gap-1.5 ${
              subTab === 'map'
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            {L(lang, 'Coğrafi Dağılım Haritası', 'Geographic Range Map')}
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label={L(lang, 'Tam ekran', 'Fullscreen')}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {subTab === 'tree' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center min-w-0">
          <div className="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3">
            <svg viewBox="0 0 600 260" className="w-full h-60" role="img" aria-label="Three-domain phylogenetic tree from LUCA">
              {/* Root LUCA */}
              <path d="M55 130 L175 130" stroke="#64748b" strokeWidth="4" />
              <path d="M175 130 L285 52 L530 52" stroke="#0d9488" strokeWidth="3.5" fill="none" />
              <path d="M175 130 L285 170 L375 170" stroke="#a855f7" strokeWidth="3.5" fill="none" />
              <path d="M375 170 L435 128 L530 128" stroke="#a855f7" strokeWidth="3" fill="none" />
              <path d="M375 170 L435 212 L530 212" stroke="#16a34a" strokeWidth="3.5" fill="none" />
              <path d="M435 212 L475 236 L530 236" stroke="#f43f5e" strokeWidth="3.5" fill="none" />

              {[
                { id: 'luca', cx: 88, cy: 130, color: '#475569', label: L(lang, 'LUCA (3.8 Ga)', 'LUCA (3.8 Ga)') },
                { id: 'bacteria', cx: 440, cy: 52, color: '#0d9488', label: L(lang, 'BACTERIA (Ester + Murein)', 'BACTERIA (Ester + Murein)') },
                { id: 'archaea', cx: 472, cy: 128, color: '#a855f7', label: L(lang, 'ARCHAEA (Eter + S-Tabaka)', 'ARCHAEA (Ether + S-Layer)') },
                { id: 'eukarya-plants', cx: 482, cy: 204, color: '#16a34a', label: L(lang, 'EUKARYA: Bitkiler & Algler', 'EUKARYA: Plants & Algae') },
                { id: 'eukarya-fungi-animals', cx: 482, cy: 242, color: '#f43f5e', label: L(lang, 'EUKARYA: Mantarlar & Hayvanlar', 'EUKARYA: Fungi & Animals') },
              ].map((n) => (
                <g key={n.id} onClick={() => setSelectedCladeId(n.id)} className="cursor-pointer">
                  <circle
                    cx={n.cx}
                    cy={n.cy}
                    r={selectedCladeId === n.id ? 11 : 8}
                    fill={n.color}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  <text x={n.cx - 10} y={n.cy - 13} fontSize="11" fontWeight="700" fill={isDark ? '#e2e8f0' : '#0f172a'}>
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <div className="lg:col-span-5 min-w-0 rounded-xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">{activeClade.era}</span>
            <h4 className="font-bold text-base text-slate-900 dark:text-white">
              {pickLocalized(activeClade.title, lang)}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {pickLocalized(activeClade.trait, lang)}
            </p>
          </div>
        </div>
      )}

      {subTab === 'timeline' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {GEOLOGICAL_ERAS.map((era) => (
              <button
                key={era.id}
                type="button"
                onClick={() => setSelectedEraId(era.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                  selectedEraId === era.id
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="font-mono text-[10px] opacity-80">{era.ma}</div>
                <div>{pickLocalized(era.title, lang).split(':')[0]}</div>
              </button>
            ))}
          </div>
          <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400">{activeEra.ma}</div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                {pickLocalized(activeEra.title, lang)}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {pickLocalized(activeEra.summary, lang)}
              </p>
            </div>
            <div className="shrink-0 px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
              <div className="text-[11px] font-mono text-slate-500">{L(lang, 'Atmosferik O₂', 'Atmospheric O₂')}</div>
              <div className="text-xl font-bold font-mono text-sky-600">{activeEra.o2}</div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'map' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-sky-50/40 dark:bg-slate-900 p-3">
            <svg viewBox="0 0 600 286" className="w-full h-60" role="img" aria-label="Interactive biogeographical realms map">
              {BIOME_REGIONS.map((reg) => (
                <g key={reg.id} onClick={() => setSelectedRegion(reg.id)} className="cursor-pointer">
                  <path
                    d={reg.coords}
                    fill={reg.color}
                    fillOpacity={selectedRegion === reg.id ? 0.85 : 0.35}
                    stroke={selectedRegion === reg.id ? '#fde047' : reg.color}
                    strokeWidth={selectedRegion === reg.id ? 3 : 1.5}
                  />
                </g>
              ))}
            </svg>
          </div>
          <div className="lg:col-span-5 rounded-xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              {(() => {
                const found = BIOME_REGIONS.find((r) => r.id === selectedRegion);
                return found ? pickLocalized(found.label, lang) : selectedRegion;
              })()}
            </h4>
            <div className="flex flex-wrap gap-1.5 max-h-44 overflow-y-auto">
              {regionSpecies.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => onSelectOrganism?.(org.id)}
                  className="px-2.5 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-emerald-500 text-start"
                >
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {pickLocalized(org.commonName, lang)}
                  </span>{' '}
                  <span className="italic text-[11px] text-slate-500">({org.scientificName})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
