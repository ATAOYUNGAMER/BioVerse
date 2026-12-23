import React, { useEffect, useMemo, useState } from 'react';
import { Activity, Layers, MapPin, Microscope, Network, Sparkles } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { HUMAN_BODY_SYSTEMS } from '../data/humanSystems';
import type { BodySystemEntry, HumanAnatomyLayerId, LocalizedString } from '../types/bioverse';
import { LayeredHumanAnatomySvg, type CirculationLoopMode } from './animations/HumanSystemsSvg';
import { BiologicalAnimationStage } from './BiologicalAnimationStage';
import { DetailActionBar } from './DetailActionBar';
import { SectionLogo } from './SectionLogo';
import { SourcesPanel } from './SourcesPanel';

interface MajorOrganAtlasCard {
  key: 'heart' | 'brain' | 'lungs' | 'liver' | 'kidneys' | 'stomach' | 'small-intestine';
  name: LocalizedString;
  latinName: string;
  metric: string;
  microAnatomy: LocalizedString;
  physiology: LocalizedString;
  layer: HumanAnatomyLayerId;
}

const MAJOR_ORGAN_ATLAS: MajorOrganAtlasCard[] = [
  {
    key: 'heart',
    name: { tr: 'Kalp (4 Odacık & 4 Kapakçık)', en: 'Heart (4 Chambers & 4 Valves)'},
    latinName: 'Cor · Endocardium / Myocardium / Epicardium',
    metric: '120/80 mmHg · ~70 mL Stroke Vol.',
    microAnatomy: {
      tr: 'Sağ/Sol kulakçık ve karıncıklar; Triküspit, Mitral (biküspit), Pulmoner ve Aort yarımay kapakları ile tek yönlü akım sağlar. SA düğüm (pacemaker) ~70 atım/dk ritim üretir.',
      en: 'Right/Left atria and ventricles separated by tricuspid, mitral, pulmonary, and aortic valves ensuring unidirectional flow driven by the SA pacemaker node.',
    },
    physiology: {
      tr: 'Sol karıncık miyokardı (~10–12 mm), sistemik direnci yenmek için sağ karıncıktan 3 kat daha kalındır; koroner arterler diyastolde kası besler.',
      en: 'Left ventricular myocardium (~10–12 mm) is ~3× thicker than the right to overcome systemic resistance; coronary arteries perfuse myocardium during diastole.',
    },
    layer: 'circulatory',
  },
  {
    key: 'brain',
    name: { tr: 'Beyin (Loblar, Beyincik & Beyin Sapı)', en: 'Brain (Lobes, Cerebellum & Brainstem)'},
    latinName: 'Encephalon · Frontal / Parietal / Temporal / Occipital',
    metric: '~86B Nöron · %20 O₂ Tüketimi',
    microAnatomy: {
      tr: 'Frontal (yürütücü kararlar/motor), Parietal (dokunma/uzamsal), Temporal (işitme/hipokampus bellek) ve Oksipital (görme) korteks lobları ile dengeyi yöneten serebellum ve solunumu yöneten beyin sapı.',
      en: 'Frontal (executive/motor), Parietal (somatosensory), Temporal (auditory/memory), and Occipital (visual) lobes paired with cerebellar coordination and autonomic brainstem centers.',
    },
    physiology: {
      tr: 'Miyelinli aksonlarda sıçramalı aksiyon potansiyeli ~120 m/s hıza ulaşır; kan-beyin bariyeri astrosit ayaklarıyla seçici koruma sağlar.',
      en: 'Saltatory conduction along myelinated axons reaches ~120 m/s while astrocyte end-feet seal the selective blood–brain barrier.',
    },
    layer: 'nervous',
  },
  {
    key: 'lungs',
    name: { tr: 'Akciğerler (Alveol & Bronş Ağacı)', en: 'Lungs (Alveoli & Bronchial Tree)'},
    latinName: 'Pulmones · ~300 Million Alveoli',
    metric: '~75 m² Difüzyon Alanı · 0.5 µm Zar',
    microAnatomy: {
      tr: 'Sağ akciğer 3 loblu, sol akciğer kalp çentiği nedeniyle 2 lobludur. Tip I pnömositler gaz difüzyonunu, Tip II pnömositler yüzey gerilimini düşüren sürfaktantı üretir.',
      en: 'Right lung has 3 lobes and left lung 2 lobes (cardiac notch). Type I pneumocytes form the thin gas barrier; Type II cells secrete pulmonary surfactant.',
    },
    physiology: {
      tr: 'Diyafram kasılması intraplevral basıncı düşürerek havayı 23 dallanma kuşağından alveol kılcallarına çeker.',
      en: 'Diaphragmatic contraction drops intrapleural pressure, drawing air across 23 bronchial generations to alveolar capillaries.',
    },
    layer: 'respiratory',
  },
  {
    key: 'liver',
    name: { tr: 'Karaciğer (Hepatik Lobüller)', en: 'Liver (Hepatic Lobules)'},
    latinName: 'Hepar · Portal Triad & Kupffer Cells',
    metric: '~1.5 kg · 500+ Metabolik İşlev',
    microAnatomy: {
      tr: 'Altıgen hepatik lobüller merkez ven etrafında dizilmiş hepatosit plakalarından, sinüzoid kapillerlerden ve Kupffer makrofajlarından oluşur.',
      en: 'Hexagonal hepatic lobules arrange plates of hepatocytes around central veins, fed by dual hepatic artery + portal vein triads.',
    },
    physiology: {
      tr: 'Glikojen depolama (glikogenez), üre döngüsüyle amonyak detoksifikasyonu, safra tuzları üretimi ve plazma albümini sentezi gerçekleştirir.',
      en: 'Performs glycogen buffering, urea-cycle ammonia detoxification, bile-salt secretion for lipid emulsification, and plasma albumin synthesis.',
    },
    layer: 'digestive',
  },
  {
    key: 'kidneys',
    name: { tr: 'Böbrekler (~1 Milyon Nefron)', en: 'Kidneys (~1M Nephrons Each)'},
    latinName: 'Renes · Glomerulus & Loop of Henle',
    metric: '180 L/gün Süzüntü → 1.5 L İdrar',
    microAnatomy: {
      tr: 'Bowman kapsülü içindeki glomerulus kılcal yumağı kanı süzer; proksimal kıvrımlı tüp, Henle kulpu, distal tüp ve toplama kanalı idrar ozmolaritesini ayarlar.',
      en: 'Glomerular tuft inside Bowman’s capsule filters plasma; proximal tubule, Loop of Henle, distal tubule, and collecting duct reclaim 99% of filtrate.',
    },
    physiology: {
      tr: 'Ters akımlı ozmotik çoğaltıcı (Henle kulpu) ve ADH/Aldosteron hormonları kan basıncını, su dengesini ve pH’ı düzenler.',
      en: 'Counter-current multiplication in the Loop of Henle combined with ADH/aldosterone regulates osmolarity, blood volume, and systemic pH.',
    },
    layer: 'reproductive',
  },
  {
    key: 'stomach',
    name: { tr: 'Mide (Parietal & Şef Hücreler)', en: 'Stomach (Gastric Pits & Rugae)'},
    latinName: 'Gaster · Mucosa / Submucosa / Oblique Muscle',
    metric: 'pH 1.5–2.0 · Pepsin + HCl',
    microAnatomy: {
      tr: 'Parietal hücreler H⁺/K⁺ ATPaz ile HCl ve intrinsik faktör salgılar; şef hücreler pepsinojen üretir; goblet/mukus hücreleri bikarbonat kalkanı kurar.',
      en: 'Parietal cells pump HCl via H⁺/K⁺ ATPase and secrete intrinsic factor; chief cells release pepsinogen shielded by bicarbonate mucus.',
    },
    physiology: {
      tr: 'Üç yönlü düz kas tabakası kimusu mekanik olarak yoğurur; düşük pH mikroorganizmaları yok eder ve protein denatürasyonunu başlatır.',
      en: 'Three smooth-muscle layers churn chyme mechanically while low pH sterilizes microbes and unfolds dietary proteins.',
    },
    layer: 'digestive',
  },
  {
    key: 'small-intestine',
    name: { tr: 'İnce Bağırsak (Villus & Lakteal)', en: 'Small Intestine (Villi & Lacteals)'},
    latinName: 'Intestinum tenue · Plicae & Microvilli',
    metric: '~250 m² Fırçamsı Kenar Yüzeyi',
    microAnatomy: {
      tr: 'Kerckring dairesel pilileri, parmak biçimli villuslar ve enterositlerin apikal mikrovillusları emilim yüzeyini 600 kata kadar büyütür.',
      en: 'Circular folds, finger-like villi, and enterocyte microvilli amplify absorptive surface area up to ~250 m².',
    },
    physiology: {
      tr: 'Monosakkarit ve amino asitler kan kılcallarıyla karaciğer kapı sistemine; şilomikron yağ damlacıkları lenf lakteallerine emilir.',
      en: 'Monosaccharides and amino acids enter blood capillaries to the hepatic portal vein; dietary chylomicrons enter lymphatic lacteals.',
    },
    layer: 'digestive',
  },
];

const LAYER_OPTIONS: Array<{ id: HumanAnatomyLayerId; label: LocalizedString; color: string }> = [
  { id: 'skin', label: { tr: 'Deri (Örtü)', en: 'Skin (Integument)' }, color: 'bg-amber-500' },
  { id: 'muscular', label: { tr: 'Kaslar', en: 'Muscular' }, color: 'bg-rose-600' },
  { id: 'skeletal', label: { tr: 'İskelet', en: 'Skeletal' }, color: 'bg-slate-400' },
  { id: 'circulatory', label: { tr: 'Dolaşım & Kalp', en: 'Circulatory' }, color: 'bg-red-500' },
  { id: 'nervous', label: { tr: 'Sinir & Beyin', en: 'Nervous' }, color: 'bg-violet-500' },
  { id: 'respiratory', label: { tr: 'Solunum & Akciğer', en: 'Respiratory' }, color: 'bg-sky-500' },
  { id: 'digestive', label: { tr: 'Sindirim & Karaciğer', en: 'Digestive' }, color: 'bg-yellow-500' },
  { id: 'lymphatic', label: { tr: 'Lenfatik Drenaj', en: 'Lymphatic' }, color: 'bg-emerald-500' },
  { id: 'reproductive', label: { tr: 'Böbrek & Üreme', en: 'Renal / Reprod.' }, color: 'bg-pink-500' },
];

export const HumanBiologyPage: React.FC = () => {
  const { selectedId, navigate, lang, theme, settings, t, loc } = useBioverse();

  const [viewMode, setViewMode] = useState<'systems' | 'layered'>('systems');
  const [activeLayers, setActiveLayers] = useState<HumanAnatomyLayerId[]>([
    'skin',
    'skeletal',
    'circulatory',
    'nervous',
    'respiratory',
    'digestive',
    'reproductive',
  ]);
  const [selectedAtlasOrgan, setSelectedAtlasOrgan] = useState<MajorOrganAtlasCard['key']>('heart');
  const [showAtlasLabels, setShowAtlasLabels] = useState(true);

  const activeSystem: BodySystemEntry = useMemo(() => {
    if (selectedId) {
      const found = HUMAN_BODY_SYSTEMS.find((s) => s.id === selectedId);
      if (found) return found;
    }
    return HUMAN_BODY_SYSTEMS[0];
  }, [selectedId]);

  const [selectedOrganId, setSelectedOrganId] = useState<string | null>(activeSystem.organs[0]?.id ?? null);
  const [circulationLoop, setCirculationLoop] = useState<CirculationLoopMode>('all');

  useEffect(() => {
    setSelectedOrganId(activeSystem.organs[0]?.id ?? null);
    if (activeSystem.animationType !== 'circulation') {
      setCirculationLoop('all');
    }
  }, [activeSystem.id, activeSystem.animationType, activeSystem.organs]);

  const activeOrgan =
    activeSystem.organs.find((o) => o.id === selectedOrganId) ?? activeSystem.organs[0] ?? null;

  const activeAtlasOrganCard =
    MAJOR_ORGAN_ATLAS.find((o) => o.key === selectedAtlasOrgan) ?? MAJOR_ORGAN_ATLAS[0];

  const toggleLayer = (id: HumanAnatomyLayerId) => {
    setActiveLayers((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-5 sm:space-y-6 pb-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="bio-card relative overflow-hidden lg:col-span-8 rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9 flex flex-col justify-center">
          <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-rose-500/20" aria-hidden="true" />
          <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-orange-400/15" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <SectionLogo section="human-biology" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
              <span className="bio-chip">
                <Activity className="w-3 h-3" />
                {loc({ tr: 'İnsan vücudu atlası', en: 'Human body atlas' })}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold bio-text-gradient tracking-tight leading-[1.06]">
              {t('human.title')}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-3xl leading-relaxed">
              {t('human.subtitle')}
            </p>
          </div>
        </div>

        <div className="bio-card relative overflow-hidden lg:col-span-4 rounded-[2.4rem] sm:rounded-[3rem] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <span className="w-12 h-12 shrink-0 rounded-full bio-cta text-white grid place-items-center">
              <Activity className="w-5 h-5" />
            </span>
            <span className="bio-chip tabular-nums">
              {HUMAN_BODY_SYSTEMS.length} {loc({ tr: 'Sistem', en: 'Systems' })} · 9 {loc({ tr: 'Katman', en: 'Layers' })}
            </span>
          </div>
          <div className="inline-flex w-full rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.05] p-1">
            <button
              type="button"
              onClick={() => setViewMode('systems')}
              className={`flex-1 px-3 py-2 rounded-full text-xs font-semibold transition ${
                viewMode === 'systems'
                  ? 'bio-cta text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-blue-500/[0.08] dark:hover:bg-white/[0.07]'
              }`}
            >
              {HUMAN_BODY_SYSTEMS.length} {loc({ tr: 'Sistem', en: 'Systems' })}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('layered')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition ${
                viewMode === 'layered'
                  ? 'bio-cta text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-blue-500/[0.08] dark:hover:bg-white/[0.07]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              {loc({ tr: 'Katmanlı (9)', en: 'Layered (9)' })}
            </button>
          </div>
        </div>
      </section>

      {viewMode === 'layered' ? (
        <div className="bio-card rounded-[2rem] sm:rounded-[2.6rem] p-5 sm:p-7 space-y-5 shadow-xs">
          {/* Presets & Layer Toggle Strip */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveLayers(LAYER_OPTIONS.map((l) => l.id))}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bio-cta text-white"
                >
                  {loc({ tr: 'Tüm 9 Katman', en: 'All 9 Layers' })}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLayers(['skeletal', 'circulatory', 'respiratory'])}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:border-blue-400"
                >
                  {loc({ tr: 'Göğüs Çekirdeği (Kalp+Akciğer)', en: 'Thoracic Core' })}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLayers(['skeletal', 'nervous', 'circulatory'])}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:border-blue-400"
                >
                  {loc({ tr: 'Nörovasküler Ekseni', en: 'Neurovascular Axis' })}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLayers(['skin', 'digestive', 'reproductive', 'lymphatic'])}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:border-rose-400"
                >
                  {loc({ tr: 'Karın & İç Organlar', en: 'Visceral Organs' })}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowAtlasLabels((v) => !v)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200"
              >
                {t('common.annotations')}: {showAtlasLabels ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {LAYER_OPTIONS.map((layer) => {
                const active = activeLayers.includes(layer.id);
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => toggleLayer(layer.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium border transition ${
                      active
                        ? 'border-rose-500/60 bg-rose-500/10 dark:bg-rose-500/15 text-slate-900 dark:text-white font-semibold'
                        : 'border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-slate-400'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${layer.color} ${active ? 'opacity-100' : 'opacity-35'}`} />
                    {loc(layer.label)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 aspect-[10/7] rounded-[1.6rem] overflow-hidden border border-slate-900/[0.06] dark:border-white/10">
              <LayeredHumanAnatomySvg
                activeLayers={activeLayers}
                selectedOrganKey={selectedAtlasOrgan}
                onSelectOrganKey={(key) => {
                  const found = MAJOR_ORGAN_ATLAS.find((o) => o.key === key);
                  if (found) setSelectedAtlasOrgan(found.key);
                }}
                lang={lang}
                isDark={theme === 'dark'}
                showLabels={showAtlasLabels}
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {MAJOR_ORGAN_ATLAS.map((org) => {
                  const sel = selectedAtlasOrgan === org.key;
                  return (
                    <button
                      key={org.key}
                      type="button"
                      onClick={() => {
                        setSelectedAtlasOrgan(org.key);
                        if (!activeLayers.includes(org.layer)) {
                          setActiveLayers((prev) => [...prev, org.layer]);
                        }
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                        sel
                          ? 'border-amber-400 bg-amber-400 text-slate-950 shadow-xs'
                          : 'border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:border-amber-400/60'
                      }`}
                    >
                      {loc(org.name).split(' (')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-4 space-y-3">
                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {activeAtlasOrganCard.latinName}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    {loc(activeAtlasOrganCard.name)}
                  </h3>
                  <div className="mt-2 inline-block px-3 py-1 rounded-full bg-white/60 dark:bg-white/[0.06] border border-slate-900/[0.08] dark:border-white/10 text-xs font-semibold text-slate-900 dark:text-white">
                    {activeAtlasOrganCard.metric}
                  </div>
                </div>
                <details className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-3 text-xs">
                  <summary className="cursor-pointer font-semibold text-slate-800 dark:text-slate-200 select-none">
                    {loc({ tr: 'Detaylı Yapı ve Görev Bilgisi', en: 'Detailed Structure & Function' })}
                  </summary>
                  <div className="mt-2.5 space-y-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800">
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {t('human.organStructure')}
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                        {loc(activeAtlasOrganCard.microAnatomy)}
                      </p>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {t('human.organRole')}
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                        {loc(activeAtlasOrganCard.physiology)}
                      </p>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* 12 System Selector Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {HUMAN_BODY_SYSTEMS.map((sys) => {
              const active = sys.id === activeSystem.id;
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => navigate('human-biology', sys.id)}
                  className={`text-start px-3.5 py-2.5 rounded-[1.2rem] border text-xs transition ${
                    active
                      ? 'bio-cta border-transparent text-white shadow-sm font-semibold'
                      : 'border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:border-rose-400/50'
                  }`}
                >
                  <div className="truncate font-semibold">{loc(sys.name)}</div>
                  <div
                    className={`text-[10px] font-mono italic truncate mt-0.5 ${
                      active ? 'text-white/80' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {sys.latinName}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active System Detail & Anatomical Simulation */}
          <div className="bio-card rounded-[2rem] sm:rounded-[2.4rem] p-5 sm:p-7 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="space-y-1.5 max-w-3xl">
                <div className="text-xs font-mono italic text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 not-italic" />
                  {activeSystem.latinName}
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {loc(activeSystem.name)}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{loc(activeSystem.shortDesc)}</p>
              </div>

              <DetailActionBar
                item={{
                  id: activeSystem.id,
                  entityType: 'body-system',
                  title: loc(activeSystem.name),
                  scientificName: activeSystem.latinName,
                }}
                shareHash={`#human-biology/${activeSystem.id}`}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 xl:col-span-8">
                <BiologicalAnimationStage
                  animationType={activeSystem.animationType}
                  title={loc(activeSystem.name)}
                  lang={lang}
                  steps={activeSystem.simulationSteps}
                  selectedOrganId={selectedOrganId}
                  onSelectOrgan={(organId) => setSelectedOrganId(organId)}
                  circulationLoop={circulationLoop}
                  onChangeCirculationLoop={setCirculationLoop}
                  autoPlay={settings.autoPlayAnimations}
                  isDark={theme === 'dark'}
                />
              </div>

              {/* Interactive Organ Inspector */}
              <div className="lg:col-span-5 xl:col-span-4 space-y-4">
                <div className="rounded-[1.6rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-4 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                      {t('human.selectOrgan')}
                    </h3>
                    <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                      {activeSystem.organs.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeSystem.organs.map((org) => {
                      const sel = activeOrgan?.id === org.id;
                      return (
                        <button
                          key={org.id}
                          type="button"
                          onClick={() => setSelectedOrganId(org.id)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
                            sel
                              ? 'border-amber-400 bg-amber-400 text-slate-950 font-semibold shadow-xs'
                              : 'border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:border-amber-400/60'
                          }`}
                        >
                          {loc(org.name)}
                        </button>
                      );
                    })}
                  </div>

                  {activeOrgan && (
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
                          {t('human.organDetails')}
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                          {loc(activeOrgan.name)}
                        </h4>
                        {activeOrgan.latinName && (
                          <div className="text-xs font-mono italic text-slate-500 dark:text-slate-400">
                            {activeOrgan.latinName}
                          </div>
                        )}
                      </div>

                      {/* Key Physiological Metric */}
                      <div className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-3 py-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {loc({ tr: 'Fizyolojik Ölçüm', en: 'Key Metric'})}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tabular-nums text-end">
                          {activeOrgan.keyMetric}
                        </span>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        {activeOrgan.location && (
                          <div className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-2.5">
                            <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200 mb-0.5">
                              <MapPin className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
                              {t('human.organLocation')}
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{loc(activeOrgan.location)}</p>
                          </div>
                        )}

                        <div className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-2.5">
                          <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200 mb-0.5">
                            <Microscope className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            {t('human.organRole')}
                          </div>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{loc(activeOrgan.role)}</p>
                        </div>

                        {activeOrgan.structure && (
                          <div className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-2.5">
                            <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200 mb-0.5">
                              <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                              {t('human.organStructure')}
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{loc(activeOrgan.structure)}</p>
                          </div>
                        )}

                        {activeOrgan.systemRelation && (
                          <div className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-2.5">
                            <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200 mb-0.5">
                              <Network className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                              {t('human.organRelation')}
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                              {loc(activeOrgan.systemRelation)}
                            </p>
                          </div>
                        )}

                        {activeOrgan.scientificNote && (
                          <div className="rounded-[1.3rem] border border-rose-500/25 dark:border-rose-400/20 bg-rose-500/[0.06] dark:bg-rose-500/[0.08] p-2.5">
                            <div className="flex items-center gap-1.5 font-semibold text-rose-800 dark:text-rose-300 mb-0.5">
                              <Sparkles className="w-3.5 h-3.5 shrink-0" />
                              {t('human.organScience')}
                            </div>
                            <p className="text-rose-900/90 dark:text-rose-200/90 leading-relaxed">
                              {loc(activeOrgan.scientificNote)}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* System Quantitative Physiology Metrics */}
                <div className="grid grid-cols-1 gap-2">
                  {activeSystem.physiologyFacts.map((fact, idx) => (
                    <div
                      key={idx}
                      className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-3.5 py-2.5 flex items-center justify-between gap-2"
                    >
                      <span className="text-xs text-slate-600 dark:text-slate-300">{loc(fact.label)}</span>
                      <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tabular-nums text-end">
                        {fact.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <SourcesPanel sources={activeSystem.sources} />
    </div>
  );
};
