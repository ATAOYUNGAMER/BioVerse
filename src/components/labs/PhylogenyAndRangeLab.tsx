import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Globe2, GitBranch, Maximize2, Minimize2 } from 'lucide-react';
import { ORGANISMS } from '../../data/organisms';
import {
  ANTARCTICA_PATH,
  BIOGEOGRAPHIC_REALM_SHAPES,
  REALM_MAP_VIEWBOX,
} from '../../data/biogeographicRealms';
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

const CLADE_COLORS: Record<string, string> = {
  luca: '#64748b',
  bacteria: '#14b8a6',
  archaea: '#a855f7',
  'eukarya-plants': '#22c55e',
  'eukarya-fungi-animals': '#f43f5e',
};

/** Kökten seçilen klada uzanan soy hattı (vurgulama için segment kimlikleri). */
const PATH_BY_CLADE: Record<string, string[]> = {
  luca: ['root'],
  bacteria: ['root', 'bact-vert', 'bacteria'],
  archaea: ['root', 'bact-vert', 'neomura', 'neo-vert', 'archaea'],
  'eukarya-plants': ['root', 'bact-vert', 'neomura', 'neo-vert', 'euk-stem', 'euk-vert', 'plants'],
  'eukarya-fungi-animals': ['root', 'bact-vert', 'neomura', 'neo-vert', 'euk-stem', 'euk-vert', 'opistho'],
};

const TIP_ORDER = ['bacteria', 'archaea', 'eukarya-plants', 'eukarya-fungi-animals'];

function splitCladeTitle(text: string): [string, string | null] {
  const idx = text.indexOf(' (');
  if (idx === -1) return [text, null];
  return [text.slice(0, idx), text.slice(idx + 1)];
}

/**
 * Zaman kalibreli üç-alan kladogramı: dal uzunlukları jeolojik zamana orantılıdır,
 * iç düğümlerde ayrışma noktaları, altta zaman ekseni ve seçilen soy hattı vurgusu bulunur.
 */
const PhylogenyTree: React.FC<{
  lang: string;
  isDark: boolean;
  selectedCladeId: string;
  onSelectClade: (id: string) => void;
}> = ({ lang, isDark, selectedCladeId, onSelectClade }) => {
  const left = 20;
  const right = 430;
  const X = (t: number) => left + ((4 - t) / 4) * (right - left);

  const tipY: Record<string, number> = {
    bacteria: 64,
    archaea: 116,
    'eukarya-plants': 172,
    'eukarya-fungi-animals': 224,
  };
  const eukY = (tipY['eukarya-plants'] + tipY['eukarya-fungi-animals']) / 2;
  const neoY = (tipY.archaea + eukY) / 2;
  const rootY = (tipY.bacteria + neoY) / 2;

  const rootX = X(3.9);
  const bactX = X(3.5);
  const neoX = X(3.0);
  const eukX = X(1.6);

  const segments: Array<{ id: string; d: string }> = [
    { id: 'root', d: `M${rootX} ${rootY} H${bactX}` },
    { id: 'bact-vert', d: `M${bactX} ${tipY.bacteria} V${neoY}` },
    { id: 'bacteria', d: `M${bactX} ${tipY.bacteria} H${right}` },
    { id: 'neomura', d: `M${bactX} ${neoY} H${neoX}` },
    { id: 'neo-vert', d: `M${neoX} ${tipY.archaea} V${eukY}` },
    { id: 'archaea', d: `M${neoX} ${tipY.archaea} H${right}` },
    { id: 'euk-stem', d: `M${neoX} ${eukY} H${eukX}` },
    { id: 'euk-vert', d: `M${eukX} ${tipY['eukarya-plants']} V${tipY['eukarya-fungi-animals']}` },
    { id: 'plants', d: `M${eukX} ${tipY['eukarya-plants']} H${right}` },
    { id: 'opistho', d: `M${eukX} ${tipY['eukarya-fungi-animals']} H${right}` },
  ];

  const highlight = new Set(PATH_BY_CLADE[selectedCladeId] ?? ['root']);
  const gridColor = isDark ? '#334155' : '#cbd5e1';
  const lineColor = isDark ? '#475569' : '#94a3b8';
  const textColor = isDark ? '#e2e8f0' : '#0f172a';
  const mutedColor = isDark ? '#94a3b8' : '#64748b';
  const surface = isDark ? '#0f172a' : '#f8fafc';
  const selectedColor = CLADE_COLORS[selectedCladeId] ?? CLADE_COLORS.luca;

  const eraBands = [
    { from: 4.0, to: 2.5, color: '#f59e0b', label: 'Arkeen' },
    { from: 2.5, to: 0.541, color: '#38bdf8', label: 'Proterozoik' },
    { from: 0.541, to: 0, color: '#22c55e', label: 'Fanerozoik' },
  ];

  return (
    <svg viewBox="0 0 620 290" className="w-full h-auto" role="img" aria-label="Zaman kalibreli üç alan filogenetik ağacı">
      {/* Jeolojik devir bantları */}
      {eraBands.map((band) => {
        const x1 = X(band.from);
        const x2 = X(band.to);
        return (
          <g key={band.label}>
            <rect x={x2} y={26} width={x1 - x2} height={226} fill={band.color} opacity={0.05} />
            <text x={(x1 + x2) / 2} y={20} textAnchor="middle" fontSize="9.5" fontWeight="600" fill={mutedColor} opacity={0.8}>
              {band.label}
            </text>
          </g>
        );
      })}

      {/* Zaman ızgarası */}
      {[4, 3, 2, 1, 0].map((t) => (
        <line
          key={t}
          x1={X(t)}
          y1={26}
          x2={X(t)}
          y2={252}
          stroke={gridColor}
          strokeWidth="0.7"
          strokeDasharray="2 5"
          opacity={0.55}
        />
      ))}

      {/* Temel ağaç */}
      <g fill="none" strokeLinecap="round">
        {segments.map((s) => (
          <path key={s.id} d={s.d} stroke={lineColor} strokeWidth="1.8" opacity="0.7" />
        ))}
      </g>

      {/* Seçilen soy hattı vurgusu */}
      <g fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 5px ${selectedColor}55)` }}>
        {segments
          .filter((s) => highlight.has(s.id))
          .map((s) => (
            <path key={s.id} d={s.d} stroke={selectedColor} strokeWidth="3" />
          ))}
      </g>

      {/* İç düğümler (ayrışma noktaları) */}
      {[
        { x: bactX, y: neoY },
        { x: neoX, y: neoY },
        { x: eukX, y: eukY },
      ].map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={3} fill={mutedColor} stroke={surface} strokeWidth="1.5" />
      ))}

      {/* LUCA kökü */}
      <g onClick={() => onSelectClade('luca')} className="cursor-pointer">
        <circle
          cx={rootX}
          cy={rootY}
          r={selectedCladeId === 'luca' ? 7 : 4.5}
          fill={CLADE_COLORS.luca}
          stroke={surface}
          strokeWidth="2"
        />
        <text x={rootX} y={rootY - 13} fontSize="11.5" fontWeight="700" fill={selectedCladeId === 'luca' ? CLADE_COLORS.luca : textColor}>
          LUCA
        </text>
        <text x={rootX} y={rootY + 20} fontSize="9.5" fill={mutedColor}>
          ~3.9 Ga
        </text>
      </g>

      {/* Uç dallar ve etiketleri */}
      {TIP_ORDER.map((id) => {
        const clade = CLADES.find((c) => c.id === id);
        if (!clade) return null;
        const [main, sub] = splitCladeTitle(pickLocalized(clade.title, lang));
        const y = tipY[id];
        const selected = selectedCladeId === id;
        const color = CLADE_COLORS[id];
        return (
          <g key={id} onClick={() => onSelectClade(id)} className="cursor-pointer">
            <rect x={right - 8} y={y - 16} width={180} height={32} fill="transparent" />
            <circle cx={right} cy={y} r={selected ? 7.5 : 5} fill={color} stroke={surface} strokeWidth="2" />
            <text x={right + 13} y={y + 4} fontSize="12" fontWeight="700" fill={selected ? color : textColor}>
              {main}
            </text>
            {sub && (
              <text x={right + 13} y={y + 16} fontSize="9.5" fill={mutedColor}>
                {sub}
              </text>
            )}
          </g>
        );
      })}

      {/* Zaman ekseni */}
      <line x1={left} y1={262} x2={right} y2={262} stroke={lineColor} strokeWidth="1.2" />
      {[4, 3, 2, 1, 0].map((t) => (
        <g key={t}>
          <line x1={X(t)} y1={258} x2={X(t)} y2={266} stroke={lineColor} strokeWidth="1.2" />
          <text x={X(t)} y={278} textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill={mutedColor}>
            {t === 0 ? '0 Ga' : t.toFixed(1)}
          </text>
        </g>
      ))}
    </svg>
  );
};

const BIOME_REGIONS = [
  { id: 'Palearctic', label: { tr: 'Palearktik (Avrasya & Anadolu)', en: 'Palearctic (Eurasia & Anatolia)' }, color: '#0d9488' },
  { id: 'Nearctic', label: { tr: 'Nearktik (Kuzey Amerika)', en: 'Nearctic (North America)' }, color: '#0284c7' },
  { id: 'Neotropics', label: { tr: 'Neotropikal (Güney Amerika & Amazon)', en: 'Neotropics (South America)' }, color: '#16a34a' },
  { id: 'Afrotropical', label: { tr: 'Afrotropikal (Afrika)', en: 'Afrotropical (Africa)' }, color: '#ea580c' },
  { id: 'Indomalayan', label: { tr: 'Hint-Malay (Güney Asya)', en: 'Indomalayan (South Asia)' }, color: '#eab308' },
  { id: 'Australasia', label: { tr: 'Avustralasya (Okyanusya)', en: 'Australasia & Oceania' }, color: '#8b5cf6' },
  { id: 'Marine-Global', label: { tr: 'Okyanuslar & Kutuplar (Cosmopolitan)', en: 'Global Oceans & Polar' }, color: '#0369a1' },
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
          ? 'fixed inset-3 z-50 rounded-[2rem] border border-slate-900/[0.08] dark:border-white/10 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl p-5 space-y-4 overflow-y-auto shadow-2xl'
          : 'p-5 space-y-4'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-300">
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
                ? 'bio-cta border-transparent text-white'
                : 'border-slate-900/[0.08] dark:border-white/10 text-slate-700 dark:text-slate-200'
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
                ? 'bio-cta border-transparent text-white'
                : 'border-slate-900/[0.08] dark:border-white/10 text-slate-700 dark:text-slate-200'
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
                ? 'bio-cta border-transparent text-white'
                : 'border-slate-900/[0.08] dark:border-white/10 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            {L(lang, 'Coğrafi Dağılım Haritası', 'Geographic Range Map')}
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label={L(lang, 'Tam ekran', 'Fullscreen')}
            className="p-1.5 rounded-lg border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-blue-500/45"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {subTab === 'tree' && (
        <div className="space-y-4 min-w-0">
          <div className="min-w-0 rounded-xl border border-slate-900/[0.06] dark:border-white/10 bg-white/70 dark:bg-white/[0.04] p-3">
            <div className="overflow-x-auto">
              <div className="min-w-[560px]">
                <PhylogenyTree
                  lang={lang}
                  isDark={isDark}
                  selectedCladeId={selectedCladeId}
                  onSelectClade={setSelectedCladeId}
                />
              </div>
            </div>
          </div>
          <div className="min-w-0 rounded-xl p-4 bg-white/70 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/10 flex flex-wrap items-start gap-x-6 gap-y-2">
            <div className="shrink-0">
              <span className="font-mono text-xs text-blue-600 dark:text-blue-300">{activeClade.era}</span>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                {pickLocalized(activeClade.title, lang)}
              </h4>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 min-w-[240px]">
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
                    ? 'bio-cta border-transparent text-white'
                    : 'border-slate-900/[0.06] dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="font-mono text-[10px] opacity-80">{era.ma}</div>
                <div>{pickLocalized(era.title, lang).split(':')[0]}</div>
              </button>
            ))}
          </div>
          <div className="rounded-xl p-4 bg-white/70 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-mono text-xs text-blue-600 dark:text-blue-300">{activeEra.ma}</div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                {pickLocalized(activeEra.title, lang)}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {pickLocalized(activeEra.summary, lang)}
              </p>
            </div>
            <div className="shrink-0 px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-900/[0.06] dark:border-white/10 text-center">
              <div className="text-[11px] font-mono text-slate-500">{L(lang, 'Atmosferik O₂', 'Atmospheric O₂')}</div>
              <div className="text-xl font-bold font-mono text-sky-600">{activeEra.o2}</div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'map' && (
        <div className="space-y-4 min-w-0">
          <div className="rounded-xl border border-slate-900/[0.06] dark:border-white/10 bg-sky-50/50 dark:bg-white/[0.04] p-3">
            <svg viewBox={REALM_MAP_VIEWBOX} className="w-full h-auto" role="img" aria-label="Interactive biogeographical realms map">
              {/* Okyanuslar (deniz alemi seçilebilir) */}
              <rect
                x="0"
                y="0"
                width="600"
                height="320"
                fill="#0369a1"
                fillOpacity={selectedRegion === 'Marine-Global' ? 0.38 : 0.14}
                onClick={() => setSelectedRegion('Marine-Global')}
                className="cursor-pointer"
              />
              {/* Antarktika - nötr kıta */}
              <path
                d={ANTARCTICA_PATH}
                fill="currentColor"
                className="text-slate-300 dark:text-slate-700"
                fillOpacity="0.6"
              />
              {/* Biyocoğrafik alemler (gerçek ülke sınırlarından) */}
              {BIOGEOGRAPHIC_REALM_SHAPES.map((reg) => {
                const selected = selectedRegion === reg.id;
                return (
                  <path
                    key={reg.id}
                    d={reg.d}
                    onClick={() => setSelectedRegion(reg.id)}
                    className="cursor-pointer transition-[fill-opacity]"
                    fill={reg.color}
                    fillOpacity={selected ? 0.95 : 0.55}
                    stroke={reg.color}
                    strokeWidth={0.4}
                    strokeLinejoin="round"
                    style={selected ? { filter: 'drop-shadow(0 0 5px rgba(253, 224, 71, 0.85))' } : undefined}
                  />
                );
              })}
            </svg>
            <div className="mt-2 flex items-center justify-between gap-2 text-[10px] font-mono text-slate-500 dark:text-slate-400">
              <span>{L(lang, 'Robinson projeksiyonu · Natural Earth 1:110m', 'Robinson projection · Natural Earth 1:110m')}</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0369a1]/40" />
                {L(lang, 'Okyanus', 'Ocean')}
              </span>
            </div>
          </div>
          <div className="rounded-xl p-4 bg-white/70 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/10 space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              {(() => {
                const found = BIOME_REGIONS.find((r) => r.id === selectedRegion);
                return found ? pickLocalized(found.label, lang) : selectedRegion;
              })()}
            </h4>
            <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto">
              {regionSpecies.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => onSelectOrganism?.(org.id)}
                  className="px-2.5 py-1.5 rounded-lg text-xs border border-slate-900/[0.06] dark:border-white/10 bg-white dark:bg-slate-950 hover:border-emerald-500 text-start"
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
