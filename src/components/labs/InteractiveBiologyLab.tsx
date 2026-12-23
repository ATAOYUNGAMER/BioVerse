import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Atom,
  BookOpen,
  Dna,
  FlaskConical,
  Leaf,
  Maximize2,
  Minimize2,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { locText as L } from '../../i18n/translationStore';
import type { AnimationType, BiologySectionId, LocalizedString } from '../../types/bioverse';
import {
  BiologicalAnimationStage,
  type SimulationStepItem,
} from '../BiologicalAnimationStage';

type LabCategory = 'all' | 'human' | 'cellular' | 'micro' | 'comparative';

interface InteractiveLabPreset {
  type: AnimationType;
  category: Exclude<LabCategory, 'all'>;
  title: LocalizedString;
  summary: LocalizedString;
  keyEquationOrMetric: string;
  relatedSection: BiologySectionId;
  steps: SimulationStepItem[];
}

const INTERACTIVE_PRESETS: InteractiveLabPreset[] = [
  {
    type: 'circulation',
    category: 'human',
    title: { tr: 'İnsan Dolaşım Sistemi', en: 'Human Circulatory System' },
    summary: {
      tr: 'Büyük (sistemik) ve küçük (pulmoner) kan dolaşımında oksijenlenmiş ve oksijensiz kanın kalp odacıkları ile damar ağındaki akışı.',
      en: 'Flow of oxygenated and deoxygenated blood through heart chambers and vessels in systemic and pulmonary circuits.',
    },
    keyEquationOrMetric: 'CO = HR × SV · 120/80 mmHg',
    relatedSection: 'human-biology',
    steps: [
      {
        step: 1,
        title: { tr: 'Sağ Kulakçık & Karıncık', en: 'Right Atrium & Ventricle' },
        description: {
          tr: 'Vücuttan gelen oksijensiz kan üst/alt ana toplardamarlarla sağ kulakçığa dolar ve sağ karıncığa geçer.',
          en: 'Deoxygenated blood enters the right atrium via venae cavae and passes into the right ventricle.',
        },
      },
      {
        step: 2,
        title: { tr: 'Küçük Dolaşım (Akciğer)', en: 'Pulmonary Circuit' },
        description: {
          tr: 'Akciğer atardamarıyla akciğer kılcallarına pompalanan kan CO₂ verir, O₂ alarak temizlenir.',
          en: 'Blood pumped via the pulmonary artery exchanges CO₂ for O₂ in alveolar capillaries.',
        },
      },
      {
        step: 3,
        title: { tr: 'Sol Kalp & Aort', en: 'Left Heart & Aorta' },
        description: {
          tr: 'Oksijenlenmiş kan sol kulakçığa döner; kalın kaslı sol karıncıktan aortla tüm vücuda pompalanır.',
          en: 'Oxygenated blood returns to the left atrium and is propelled by the left ventricle into the aorta.',
        },
      },
    ],
  },
  {
    type: 'respiration',
    category: 'human',
    title: { tr: 'Solunum & Alveol Gaz Değişimi', en: 'Respiration & Alveolar Exchange' },
    summary: {
      tr: 'Diyafram kasılmasıyla hava girişi ve alveol-kılcal zarında kısmi basınç farkına dayalı O₂/CO₂ difüzyonu.',
      en: 'Airflow driven by diaphragm contraction and partial-pressure diffusion of O₂/CO₂ across the alveolar membrane.',
    },
    keyEquationOrMetric: 'Hb + 4 O₂ ⇌ Hb(O₂)₄',
    relatedSection: 'human-biology',
    steps: [
      {
        step: 1,
        title: { tr: 'İnhalasyon (Soluk Alma)', en: 'Inhalation' },
        description: {
          tr: 'Diyafram düzleşir, kaburga kasları kasılır; göğüs içi basınç düşer ve hava alveollere dolar.',
          en: 'The diaphragm flattens and intercostals contract, lowering intrathoracic pressure to draw air in.',
        },
      },
      {
        step: 2,
        title: { tr: 'Alveoler Difüzyon', en: 'Alveolar Diffusion' },
        description: {
          tr: 'O₂ yüksek basınçtan kılcallara, CO₂ ise kandan alveol boşluğuna pasif difüzyonla geçer.',
          en: 'O₂ diffuses into capillaries while CO₂ diffuses into alveoli down partial-pressure gradients.',
        },
      },
      {
        step: 3,
        title: { tr: 'Ekshalasyon (Soluk Verme)', en: 'Exhalation' },
        description: {
          tr: 'Diyafram gevşeyip kubbeleşir, akciğer elastik geri çekilmesiyle CO₂ dışarı atılır.',
          en: 'Diaphragm relaxation and elastic recoil expel CO₂-rich air from the lungs.',
        },
      },
    ],
  },
  {
    type: 'nervous-impulse',
    category: 'human',
    title: { tr: 'Aksiyon Potansiyeli & Sinaps', en: 'Action Potential & Synapse' },
    summary: {
      tr: 'Nöron aksonunda Na⁺/K⁺ iyon kanallarıyla elektriksel iletim ve sinaptik aralıkta nörotransmitter salınımı.',
      en: 'Electrical propagation via Na⁺/K⁺ channels along the axon and neurotransmitter release at the synapse.',
    },
    keyEquationOrMetric: '-70 mV → +30 mV (Depolarizasyon)',
    relatedSection: 'human-biology',
    steps: [
      {
        step: 1,
        title: { tr: 'Dinlenim & Eşik Değer', en: 'Resting & Threshold' },
        description: {
          tr: 'Na⁺/K⁺ pompası zarı -70 mV’da tutar; eşik uyaranla voltaj kapılı Na⁺ kanalları açılır.',
          en: 'The Na⁺/K⁺ pump holds -70 mV; threshold stimulus opens voltage-gated Na⁺ channels.',
        },
      },
      {
        step: 2,
        title: { tr: 'Saltatorik İletim', en: 'Saltatory Conduction' },
        description: {
          tr: 'Miyelin kılıflı aksonlarda impuls Ranvier boğumlarından sıçrayarak yüksek hızda ilerler.',
          en: 'Action potentials jump between nodes of Ranvier along myelinated axons for rapid conduction.',
        },
      },
      {
        step: 3,
        title: { tr: 'Sinaptik Aktarım', en: 'Synaptic Transmission' },
        description: {
          tr: 'Akson ucuna Ca²⁺ girişiyle kesecikler nörotransmitter salgılar ve hedef hücreyi uyarır.',
          en: 'Ca²⁺ influx triggers vesicle fusion, releasing neurotransmitters across the synaptic cleft.',
        },
      },
    ],
  },
  {
    type: 'excretory-nephron',
    category: 'human',
    title: { tr: 'Böbrek Nefron Filtrasyonu', en: 'Renal Nephron Filtration' },
    summary: {
      tr: 'Glomerulustan süzülme, proksimal/Henle kıvrımında geri emilim ve idrar oluşumu mekanizması.',
      en: 'Glomerular filtration, tubular reabsorption across Henle loop, and urine concentration.',
    },
    keyEquationOrMetric: 'GFR ≈ 125 mL/dk · %99 Geri Emilim',
    relatedSection: 'human-biology',
    steps: [
      {
        step: 1,
        title: { tr: 'Glomerüler Süzülme', en: 'Glomerular Filtration' },
        description: {
          tr: 'Yüksek kan basıncıyla su, glikoz, amino asit ve üre Bowman kapsülüne süzülür.',
          en: 'Hydrostatic pressure filters water, glucose, amino acids, and urea into Bowman capsule.',
        },
      },
      {
        step: 2,
        title: { tr: 'Geri Emilim & Henle', en: 'Reabsorption & Henle Loop' },
        description: {
          tr: 'Yararlı besinler proksimal tüpte geri emilir; Henle kulpu ozmotik dengeyi kurar.',
          en: 'Nutrients are reclaimed in the proximal tubule while the loop of Henle concentrates solutes.',
        },
      },
      {
        step: 3,
        title: { tr: 'Salgılama & Toplama', en: 'Secretion & Collecting Duct' },
        description: {
          tr: 'H⁺ ve artık maddeler salgılanır; ADH kontrolünde su dengesi sağlanarak idrar toplanır.',
          en: 'Ions and wastes are secreted; ADH regulates final water reabsorption in the collecting duct.',
        },
      },
    ],
  },
  {
    type: 'membrane-transport',
    category: 'cellular',
    title: { tr: 'Hücre Zarı Taşınım Mekanizmaları', en: 'Membrane Transport & ATP Pumps' },
    summary: {
      tr: 'Fosfolipit çift tabakadan basit difüzyon, kanal proteinleri ve ATP harcayan aktif taşıma.',
      en: 'Passive diffusion across the phospholipid bilayer, channel transport, and ATP-driven active pumps.',
    },
    keyEquationOrMetric: 'Pasif (ΔG < 0) · Aktif (ATP → ADP + Pi)',
    relatedSection: 'cell-molecular',
    steps: [
      {
        step: 1,
        title: { tr: 'Basit & Kolaylaştırılmış Difüzyon', en: 'Simple & Facilitated Diffusion' },
        description: {
          tr: 'Moleküller çok yoğun ortamdan az yoğun ortama ATP harcanmadan zar veya kanal proteinleriyle geçer.',
          en: 'Solutes move down their concentration gradient without ATP via lipid bilayer or channel proteins.',
        },
      },
      {
        step: 2,
        title: { tr: 'Aktif Taşıma (ATP Pompası)', en: 'Active Transport Pump' },
        description: {
          tr: 'Az yoğun ortamdan çok yoğun ortama taşıyıcı protein ve ATP hidroliziyle iyon pompalanır.',
          en: 'Carrier proteins hydrolyze ATP to pump ions against their electrochemical gradient.',
        },
      },
    ],
  },
  {
    type: 'cellular-respiration',
    category: 'cellular',
    title: { tr: 'Hücresel Solunum & ATP Sentezi', en: 'Cellular Respiration & ATP' },
    summary: {
      tr: 'Sitoplazmada glikolizden mitokondride Krebs döngüsü ve elektron taşıma sistemine uzanan ATP üretimi.',
      en: 'ATP generation from cytosolic glycolysis to mitochondrial Krebs cycle and electron transport chain.',
    },
    keyEquationOrMetric: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~32 ATP',
    relatedSection: 'biochemistry',
    steps: [
      {
        step: 1,
        title: { tr: 'Glikoliz (Sitoplazma)', en: 'Glycolysis (Cytosol)' },
        description: {
          tr: '6 karbonlu glikoz 2 pirüvata parçalanır; net 2 ATP ve 2 NADH üretilir.',
          en: 'Glucose is split into two pyruvate molecules, yielding a net 2 ATP and 2 NADH.',
        },
      },
      {
        step: 2,
        title: { tr: 'Krebs Döngüsü (Matriks)', en: 'Krebs Cycle (Matrix)' },
        description: {
          tr: 'Asetil-CoA okside edilirken CO₂ açığa çıkar; NADH ve FADH₂ elektron taşıyıcıları yüklenir.',
          en: 'Acetyl-CoA oxidation releases CO₂ and loads NADH and FADH₂ electron carriers.',
        },
      },
      {
        step: 3,
        title: { tr: 'ETS & ATP Sentaz', en: 'ETC & ATP Synthase' },
        description: {
          tr: 'Krista zarında kurulan proton gradyanı ATP sentazı döndürerek yüksek miktarda ATP üretir.',
          en: 'The proton gradient across cristae drives ATP synthase to produce the bulk of cellular ATP.',
        },
      },
    ],
  },
  {
    type: 'photosynthesis',
    category: 'cellular',
    title: { tr: 'Kloroplast & Fotosentez', en: 'Chloroplast Photosynthesis' },
    summary: {
      tr: 'Tilakoid zarlarda ışığa bağımlı tepkimelerle ATP/NADPH üretimi ve stromada Calvin döngüsüyle glikoz sentezi.',
      en: 'Light-dependent ATP/NADPH synthesis in thylakoids coupled with carbon fixation in the Calvin cycle.',
    },
    keyEquationOrMetric: '6 CO₂ + 6 H₂O + Işık → C₆H₁₂O₆ + 6 O₂',
    relatedSection: 'cell-molecular',
    steps: [
      {
        step: 1,
        title: { tr: 'Işığa Bağımlı Tepkimeler', en: 'Light-Dependent Reactions' },
        description: {
          tr: 'Klorofil ışığı soğurur, su fotolizle O₂ serbest bırakır; ATP ve NADPH sentezlenir.',
          en: 'Chlorophyll absorbs photons, water photolysis releases O₂, and ATP/NADPH are generated.',
        },
      },
      {
        step: 2,
        title: { tr: 'Calvin Döngüsü (Stroma)', en: 'Calvin Cycle (Stroma)' },
        description: {
          tr: 'RuBisCO enzimi CO₂’yi bağlar; ATP ve NADPH kullanılarak organik şeker sentezlenir.',
          en: 'RuBisCO fixes CO₂ using ATP and NADPH to synthesize triose phosphates.',
        },
      },
    ],
  },
  {
    type: 'dna-replication',
    category: 'cellular',
    title: { tr: 'Yarı Korunumlu DNA Replikasyonu', en: 'Semiconservative DNA Replication' },
    summary: {
      tr: 'Helikazın sarmalı açması ve DNA polimerazın kesintisiz (leading) ile kesintili (lagging) iplikleri sentezlemesi.',
      en: 'Helicase unwinding and DNA polymerase synthesis along leading and lagging strands.',
    },
    keyEquationOrMetric: '5′ → 3′ Sentez · Helikaz + Polimeraz + Ligaz',
    relatedSection: 'genetics',
    steps: [
      {
        step: 1,
        title: { tr: 'Çatal Açılımı (Helikaz)', en: 'Fork Unwinding (Helicase)' },
        description: {
          tr: 'Helikaz hidrojen bağlarını kırarak iki kalıp DNA ipliğini birbirinden ayırır.',
          en: 'Helicase breaks hydrogen bonds to separate the parental DNA duplex.',
        },
      },
      {
        step: 2,
        title: { tr: 'DNA Polimeraz Uzaması', en: 'DNA Polymerase Elongation' },
        description: {
          tr: 'Kalıp ipliklere tamamlayıcı A-T ve G-C nükleotidleri 5′→3′ yönünde eklenir.',
          en: 'Complementary A-T and G-C nucleotides are added in the 5′→3′ direction.',
        },
      },
    ],
  },
  {
    type: 'transcription-translation',
    category: 'cellular',
    title: { tr: 'Transkripsiyon & Protein Sentezi', en: 'Transcription & Translation' },
    summary: {
      tr: 'Çekirdekte DNA’dan mRNA sentezi ve ribozomda tRNA antikodon eşleşmesiyle polipeptit zinciri oluşumu.',
      en: 'mRNA synthesis from DNA in the nucleus followed by ribosomal polypeptide assembly via tRNA.',
    },
    keyEquationOrMetric: 'DNA → mRNA → Polipeptit',
    relatedSection: 'genetics',
    steps: [
      {
        step: 1,
        title: { tr: 'Transkripsiyon (mRNA)', en: 'Transcription (mRNA)' },
        description: {
          tr: 'RNA polimeraz ilgili genden tek zincirli mRNA kopyası üretir.',
          en: 'RNA polymerase transcribes a complementary mRNA strand from the template gene.',
        },
      },
      {
        step: 2,
        title: { tr: 'Translasyon (Ribozom)', en: 'Translation (Ribosome)' },
        description: {
          tr: 'Ribozom mRNA kodonlarını okur; tRNA’ların getirdiği amino asitler peptit bağıyla birleşir.',
          en: 'Ribosomes decode mRNA codons as tRNAs deliver amino acids for peptide bonding.',
        },
      },
    ],
  },
  {
    type: 'bacteriophage-cycle',
    category: 'micro',
    title: { tr: 'Bakteriyofaj T4 Litik Döngüsü', en: 'Bacteriophage T4 Lytic Cycle' },
    summary: {
      tr: 'Fajın konak bakteriye tutunması, DNA enjeksiyonu, viral kopyalama ve hücre lizisi aşamaları.',
      en: 'Phage attachment, genome injection, viral assembly, and host cell lysis.',
    },
    keyEquationOrMetric: 'ICTV · Straboviridae · Litik Faz',
    relatedSection: 'viruses',
    steps: [
      {
        step: 1,
        title: { tr: 'Tutunma & Enjeksiyon', en: 'Attachment & Injection' },
        description: {
          tr: 'Kuyruk lifleri bakteri reseptörüne bağlanır ve viral DNA’yı hücre içine enjekte eder.',
          en: 'Tail fibers bind host receptors and inject viral DNA across the cell wall.',
        },
      },
      {
        step: 2,
        title: { tr: 'Sentez, Montaj & Lizis', en: 'Synthesis, Assembly & Lysis' },
        description: {
          tr: 'Konak ribozomları yeni faj parçaları üretir; olgun fajlar bakteriyi parçalayarak serbest kalır.',
          en: 'Host machinery builds new virions until lysozyme ruptures the bacterium.',
        },
      },
    ],
  },
  {
    type: 'enveloped-virus-cycle',
    category: 'micro',
    title: { tr: 'Zarflı Virüs Replikasyonu', en: 'Enveloped Virus Replication' },
    summary: {
      tr: 'Yüzey glikoproteinleriyle reseptör tanıma, membran füzyonu, genom eşlenmesi ve tomurcuklanma.',
      en: 'Receptor binding via surface spikes, membrane fusion, genome replication, and budding.',
    },
    keyEquationOrMetric: 'Füzyon → Replikasyon → Tomurcuklanma',
    relatedSection: 'viruses',
    steps: [
      {
        step: 1,
        title: { tr: 'Reseptör Bağlanması & Füzyon', en: 'Receptor Binding & Fusion' },
        description: {
          tr: 'Spike proteinleri konak reseptörüne kenetlenir ve zar kaynaşmasıyla viral genom içeri girer.',
          en: 'Surface glycoproteins dock to host receptors, triggering envelope fusion and genome entry.',
        },
      },
      {
        step: 2,
        title: { tr: 'Tomurcuklanma ile Çıkış', en: 'Budding Release' },
        description: {
          tr: 'Yeni virüsler konak hücre zarından lipit zarf alarak hücreyi parçalamadan dışarı çıkar.',
          en: 'Assembled capsids acquire a host-derived lipid envelope while budding outward.',
        },
      },
    ],
  },
  {
    type: 'fish-gills',
    category: 'comparative',
    title: { tr: 'Solungaç Ters Akım Değişimi', en: 'Gill Countercurrent Exchange' },
    summary: {
      tr: 'Suda çözünmüş oksijenin %80’e varan verimle kana geçmesini sağlayan zıt yönlü su ve kan akışı.',
      en: 'Opposite water and blood flow maintaining a continuous O₂ gradient for up to 80% extraction.',
    },
    keyEquationOrMetric: 'Ters Akım Verimi ≈ %80 O₂',
    relatedSection: 'organisms',
    steps: [
      {
        step: 1,
        title: { tr: 'Zıt Yönlü Akış', en: 'Countercurrent Flow' },
        description: {
          tr: 'Su solungaç lamellerinden geriye doğru akarken kılcallardaki kan öne doğru ilerler.',
          en: 'Water flows across gill lamellae opposite to the direction of capillary blood flow.',
        },
      },
      {
        step: 2,
        title: { tr: 'Sürekli Difüzyon Gradyanı', en: 'Continuous Gradient' },
        description: {
          tr: 'Lameller boyunca sudaki O₂ kısmi basıncı daima kandan yüksek kalır ve tam doygunluk sağlanır.',
          en: 'Water PO₂ remains higher than blood PO₂ along the entire capillary length.',
        },
      },
    ],
  },
  {
    type: 'stomata-transpiration',
    category: 'comparative',
    title: { tr: 'Stoma Kontrolü & Terleme', en: 'Stomatal Control & Transpiration' },
    summary: {
      tr: 'Bekçi hücrelere K⁺ ve su girişiyle turgor artışı, stoma açıklığının açılması ve gaz değişimi.',
      en: 'Guard cell K⁺ uptake and turgor-driven stomatal opening regulating CO₂ intake and transpiration.',
    },
    keyEquationOrMetric: 'K⁺ Girişi → Turgor ↑ → Stoma Açılır',
    relatedSection: 'plant-care',
    steps: [
      {
        step: 1,
        title: { tr: 'Turgor Artışı (Açılma)', en: 'Turgor Increase (Opening)' },
        description: {
          tr: 'Işıkta bekçi hücrelere K⁺ pompalanır; ozmozla su girer ve iç çeper gerginliği stomayı açar.',
          en: 'K⁺ influx draws water into guard cells by osmosis, bowing walls outward to open the pore.',
        },
      },
      {
        step: 2,
        title: { tr: 'Su Kaybı Koruması (Kapanma)', en: 'Drought Closure' },
        description: {
          tr: 'Kuraklıkta ABA hormonu iyon çıkışını tetikler; turgor düşer ve stoma kapanarak suyu korur.',
          en: 'Under water stress, ABA triggers ion efflux, reducing turgor to seal the stoma.',
        },
      },
    ],
  },
];

interface InteractiveBiologyLabProps {
  lang: string;
  isDark: boolean;
}

export const InteractiveBiologyLab: React.FC<InteractiveBiologyLabProps> = ({
  lang,
  isDark,
}) => {
  const { navigate, settings } = useBioverse();
  const [category, setCategory] = useState<LabCategory>('all');
  const [selectedType, setSelectedType] = useState<AnimationType>('circulation');
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  const categories: Array<{ id: LabCategory; label: string; icon: React.ReactNode }> = [
    { id: 'all', label: L(lang, 'Tümü', 'All'), icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
    { id: 'human', label: L(lang, 'İnsan Fizyolojisi', 'Human Physiology'), icon: <Activity className="w-3.5 h-3.5" /> },
    { id: 'cellular', label: L(lang, 'Hücre & Moleküler', 'Cell & Molecular'), icon: <Atom className="w-3.5 h-3.5" /> },
    { id: 'micro', label: L(lang, 'Viroloji', 'Virology'), icon: <ShieldAlert className="w-3.5 h-3.5" /> },
    { id: 'comparative', label: L(lang, 'Bitki & Karşılaştırmalı', 'Plant & Comparative'), icon: <Leaf className="w-3.5 h-3.5" /> },
  ];

  const visiblePresets = useMemo(
    () =>
      category === 'all'
        ? INTERACTIVE_PRESETS
        : INTERACTIVE_PRESETS.filter((p) => p.category === category),
    [category],
  );

  const activePreset = useMemo(
    () =>
      INTERACTIVE_PRESETS.find((p) => p.type === selectedType) ??
      visiblePresets[0] ??
      INTERACTIVE_PRESETS[0],
    [selectedType, visiblePresets],
  );

  const handleCategoryChange = (nextCat: LabCategory) => {
    setCategory(nextCat);
    const list =
      nextCat === 'all'
        ? INTERACTIVE_PRESETS
        : INTERACTIVE_PRESETS.filter((p) => p.category === nextCat);
    if (list.length > 0 && !list.some((p) => p.type === selectedType)) {
      setSelectedType(list[0].type);
    }
  };

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-3 z-50 rounded-[2rem] border border-slate-900/[0.08] dark:border-white/10 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl p-4 sm:p-5 overflow-y-auto shadow-2xl space-y-5'
          : 'p-4 sm:p-5 space-y-5'
      }
    >
      {/* Header & Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            {L(lang, 'İnteraktif Biyoloji Simülasyon Laboratuvarı', 'Interactive Biology Simulation Lab')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            {L(
              lang,
              'Fizyolojik, hücresel ve moleküler süreçleri adım adım inceleyin, hızını ayarlayın ve etiketleri kontrol edin.',
              'Inspect physiological, cellular, and molecular processes step by step with speed and annotation controls.',
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                    : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20'
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            );
          })}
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

      {/* Simulation Selector Pills */}
      <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto pb-1 sm:pb-0">
        {visiblePresets.map((preset) => {
          const active = activePreset.type === preset.type;
          return (
            <button
              key={preset.type}
              type="button"
              onClick={() => setSelectedType(preset.type)}
              className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                active
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                  : 'border-slate-900/[0.06] dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20'
              }`}
            >
              {lang === 'en' ? preset.title.en : preset.title.tr}
            </button>
          );
        })}
      </div>

      {/* Main Stage + Process Guide */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start min-w-0">
        <div className="xl:col-span-8 min-w-0">
          <BiologicalAnimationStage
            animationType={activePreset.type}
            title={lang === 'en' ? activePreset.title.en : activePreset.title.tr}
            lang={lang}
            steps={activePreset.steps}
            autoPlay={settings.autoPlayAnimations}
            isDark={isDark}
          />
        </div>

        <aside className="xl:col-span-4 min-w-0 rounded-xl border border-slate-900/[0.06] dark:border-white/10 bg-white/70 dark:bg-white/[0.04] p-4 space-y-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {L(lang, 'Süreç Özeti', 'Process Overview')}
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">
              {lang === 'en' ? activePreset.title.en : activePreset.title.tr}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-1.5">
              {lang === 'en' ? activePreset.summary.en : activePreset.summary.tr}
            </p>
          </div>

          <div className="rounded-lg border border-slate-900/[0.06] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] px-3 py-2.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {L(lang, 'Temel İlişki / Ölçüt', 'Key Relationship / Metric')}
            </div>
            <div className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100 mt-1">
              {activePreset.keyEquationOrMetric}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Dna className="w-3.5 h-3.5" />
              {L(lang, 'Aşama Rehberi', 'Stage Guide')}
            </div>
            <div className="space-y-2">
              {activePreset.steps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-lg border border-slate-900/[0.06] dark:border-white/10 bg-white/70 dark:bg-white/[0.04] p-2.5"
                >
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {st.step}. {lang === 'en' ? st.title.en : st.title.tr}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                    {lang === 'en' ? st.description.en : st.description.tr}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate(activePreset.relatedSection)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition"
          >
            <BookOpen className="w-3.5 h-3.5" />
            {L(lang, 'İlgili Konu Modülüne Git', 'Open Related Module')}
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </button>
        </aside>
      </div>
    </div>
  );
};
