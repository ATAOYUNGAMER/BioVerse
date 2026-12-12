import React, { useEffect, useMemo, useState } from 'react';
import {
  Atom,
  Award,
  CheckCircle2,
  Compass,
  FlaskConical,
  GitBranch,
  History,
  Layers,
  MapPin,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import type { CellModelId } from '../../data/flagshipLabsData';
import { MOLECULES } from '../../data/molecules';
import { Cell3DLab } from '../labs/Cell3DLab';
import { Molecule3DViewer } from '../Molecule3DViewer';
import { Grade9Membrane3DCanvas, type MembraneModeId } from './Grade9Membrane3DCanvas';
import {
  ACTIVITIES,
  ENDEMIC_HOTSPOTS,
  FOOD_REAGENTS,
  FOOD_SAMPLES,
  GRADE9_MOLECULE_IDS,
  LIVING_SPECIMENS,
  METHOD_SCENARIOS,
  METHOD_STEPS_TARGET,
  MONOMER_PAIRS,
  SCIENTIST_CARDS,
  TAXONOMY_RANKS_TARGET,
  type Grade9ActivityId,
} from './grade9ActivitiesData';

export type { Grade9ActivityId };

interface Grade9ActivitiesLabProps {
  initialActivityId?: string | null;
}

export const Grade9ActivitiesLab: React.FC<Grade9ActivitiesLabProps> = ({ initialActivityId }) => {
  const { theme, grade9Progress, updateGrade9Progress, showToast } = useBioverse();
  const isDark = theme === 'dark';

  const validInitial = ACTIVITIES.some((a) => a.id === initialActivityId)
    ? (initialActivityId as Grade9ActivityId)
    : 'act-milestones';

  const [activeId, setActiveId] = useState<Grade9ActivityId>(validInitial);

  useEffect(() => {
    if (initialActivityId && ACTIVITIES.some((a) => a.id === initialActivityId)) {
      setActiveId(initialActivityId as Grade9ActivityId);
    }
  }, [initialActivityId]);

  const markActivityComplete = (id: Grade9ActivityId) => {
    const alreadyDone = grade9Progress.completedActivityIds.includes(id);
    updateGrade9Progress((prev) => {
      if (prev.completedActivityIds.includes(id)) return prev;
      return {
        ...prev,
        completedActivityIds: [...prev.completedActivityIds, id],
        xp: prev.xp + 35,
      };
    });
    showToast(alreadyDone ? 'Bu etkinlik zaten tamamlandı olarak kayıtlı.' : 'Etkinlik tamamlandı! +35 XP kazandın.');
  };

  // 1. Milestones state
  const [selectedScientist, setSelectedScientist] = useState(SCIENTIST_CARDS[0]);
  const [matchSelections, setMatchSelections] = useState<Record<string, string>>({});

  // 2. Scientific method state
  const [orderedSteps, setOrderedSteps] = useState<string[]>([]);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [revealedVars, setRevealedVars] = useState(false);

  // 3. Living vs Virus state
  const [selectedSpecimenId, setSelectedSpecimenId] = useState('virus');

  // 4. Molecules + Food Reagents state
  const [selectedMolId, setSelectedMolId] = useState<string>('water-h2o');
  const [selectedFoodId, setSelectedFoodId] = useState<string>('potato');
  const [selectedReagentId, setSelectedReagentId] = useState<string>('lugol');
  const [heatOn, setHeatOn] = useState<boolean>(false);
  const [reagentRunResult, setReagentRunResult] = useState<{ color: string; message: string; positive: boolean } | null>(null);

  // 5. Enzyme Lab state
  const [enzymeType, setEnzymeType] = useState<'pepsin' | 'amylase' | 'trypsin'>('amylase');
  const [enzymeTemp, setEnzymeTemp] = useState<number>(37);
  const [enzymePh, setEnzymePh] = useState<number>(7);
  const [isDenaturedLatch, setIsDenaturedLatch] = useState<boolean>(false);

  useEffect(() => {
    if (enzymeTemp > 58) {
      setIsDenaturedLatch(true);
    }
  }, [enzymeTemp]);

  const enzymeOptPh = enzymeType === 'pepsin' ? 2 : enzymeType === 'amylase' ? 7 : 8.5;
  const enzymeRate = useMemo(() => {
    if (isDenaturedLatch) return 0;
    const tempFactor =
      enzymeTemp <= 37
        ? Math.max(0.03, Math.exp(-Math.pow((enzymeTemp - 37) / 18, 2)))
        : Math.max(0, Math.exp(-Math.pow((enzymeTemp - 37) / 11, 2)));
    const phFactor = Math.max(0.04, Math.exp(-Math.pow((enzymePh - enzymeOptPh) / 2.2, 2)));
    return Math.round(tempFactor * phFactor * 100);
  }, [enzymeTemp, enzymePh, enzymeOptPh, isDenaturedLatch]);

  // 6. 3D Cells preset state
  const [cellPreset, setCellPreset] = useState<CellModelId>('animal');

  // 7. 3D Membrane state
  const [membraneMode, setMembraneMode] = useState<MembraneModeId>('simple-diffusion');
  const [tonicity, setTonicity] = useState<'hypotonic' | 'isotonic' | 'hypertonic'>('isotonic');

  // 8. Taxonomy state
  const [taxOrder, setTaxOrder] = useState<string[]>([]);
  const [selectedDomainTab, setSelectedDomainTab] = useState<'Bacteria' | 'Archaea' | 'Eukarya'>('Eukarya');

  // 9. Turkey Biodiversity state
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>('kazdagi');
  const [threatFilter, setThreatFilter] = useState<string>('all');

  const shuffledSteps = useMemo(
    () => [
      METHOD_STEPS_TARGET[2],
      METHOD_STEPS_TARGET[0],
      METHOD_STEPS_TARGET[4],
      METHOD_STEPS_TARGET[1],
      METHOD_STEPS_TARGET[5],
      METHOD_STEPS_TARGET[3],
    ],
    [],
  );

  const shuffledRanks = useMemo(
    () => ['Şube', 'Tür', 'Sınıf', 'Üst Âlem (Domain)', 'Takım', 'Cins', 'Âlem', 'Familya (Aile)'],
    [],
  );

  const activeMeta = ACTIVITIES.find((a) => a.id === activeId)!;
  const isCompleted = grade9Progress.completedActivityIds.includes(activeId);

  const runFoodReagentTest = () => {
    const sample = FOOD_SAMPLES.find((s) => s.id === selectedFoodId)!;
    const reagent = FOOD_REAGENTS.find((r) => r.id === selectedReagentId)!;
    const hasTarget = sample.nutrients[reagent.target];

    if (!hasTarget) {
      setReagentRunResult({
        color: '#93c5fd',
        positive: false,
        message: `${sample.label} içinde ${reagent.label} ile hedeflenen besin grubu baskın değildir; renk değişimi gözlenmedi (Negatif Kontrol).`,
      });
      return;
    }

    if (reagent.needsHeat && !heatOn) {
      setReagentRunResult({
        color: '#3b82f6',
        positive: false,
        message:
          'Benedict çözeltisi mavi kaldı! İndirgen şeker (glikoz) tepkimesinin gerçekleşmesi için ısıtıcıyı (su banyosu) açmalısın.',
      });
      return;
    }

    setReagentRunResult({
      color: reagent.positiveColor,
      positive: true,
      message: `${sample.label} + ${reagent.label}: ${reagent.positiveLabel}`,
    });
  };

  const activeMolecule = useMemo(
    () => MOLECULES.find((m) => m.id === selectedMolId) ?? MOLECULES[0],
    [selectedMolId],
  );

  const activeSpecimen = LIVING_SPECIMENS.find((s) => s.id === selectedSpecimenId) ?? LIVING_SPECIMENS[2];
  const activeHotspot = ENDEMIC_HOTSPOTS.find((h) => h.id === selectedHotspotId) ?? ENDEMIC_HOTSPOTS[0];
  const visibleHotspots =
    threatFilter === 'all' ? ENDEMIC_HOTSPOTS : ENDEMIC_HOTSPOTS.filter((h) => h.threat === threatFilter);

  return (
    <div className="space-y-6">
      {/* 9-Activity Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {ACTIVITIES.map((act) => {
          const active = act.id === activeId;
          const done = grade9Progress.completedActivityIds.includes(act.id);
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => setActiveId(act.id)}
              className={`text-start rounded-2xl border p-3.5 transition-all ${
                active
                  ? 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/50 shadow-sm ring-1 ring-emerald-500/30'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {act.outcomeCode}
                </span>
                {done ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Tamamlandı
                  </span>
                ) : (
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{act.badgeText}</span>
                )}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{act.title}</div>
            </button>
          );
        })}
      </div>

      {/* Active Activity Header Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200">
              {activeMeta.outcomeCode}
            </span>
            <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {activeMeta.badgeText}
            </span>
          </div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white">{activeMeta.title}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">{activeMeta.summary}</p>
        </div>

        <button
          type="button"
          onClick={() => markActivityComplete(activeId)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
            isCompleted
              ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
          }`}
        >
          <Award className="w-4 h-4" />
          {isCompleted ? 'Etkinlik Tamamlandı ✓' : 'Etkinliği Tamamla (+35 XP)'}
        </button>
      </div>

      {/* Activity 1: Milestones */}
      {activeId === 'act-milestones' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <History className="w-4 h-4 text-emerald-600" />
              Biyoloji Tarihinde Dönüm Noktaları (Kronolojik İnceleme)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SCIENTIST_CARDS.map((card) => {
                const chosen = selectedScientist.id === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedScientist(card)}
                    className={`text-start rounded-xl border p-3.5 transition-all ${
                      chosen
                        ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-black text-emerald-600 dark:text-emerald-400">{card.year}</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{card.name}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{card.contribution}</div>
                  </button>
                );
              })}
            </div>
            <div className="rounded-xl bg-slate-900 text-white p-4">
              <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider">Seçili Dönüm Noktası ({selectedScientist.year})</div>
              <div className="text-base font-extrabold mt-1">{selectedScientist.name}</div>
              <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">{selectedScientist.contribution}</p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="text-sm font-bold text-slate-900 dark:text-white">Hızlı Bilim İnsanı – Keşif Eşleştirme Testi</div>
            {[
              { qId: 'm1', prompt: 'Bulaşıcı hastalıkların görünmez canlı etkenlerle yayıldığını öngördü:', expected: 'Akşemseddin' },
              { qId: 'm2', prompt: 'Kuğu boyunlu balon deneyiyle mikrop teorisini doğruladı:', expected: 'Louis Pasteur' },
              { qId: 'm3', prompt: 'Fotoğraf 51 X-ışını kırınımıyla DNA çift sarmalını aydınlattı:', expected: 'Rosalind Franklin' },
            ].map((item) => {
              const chosen = matchSelections[item.qId] ?? '';
              const ok = chosen === item.expected;
              return (
                <div key={item.qId} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">{item.prompt}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {['Akşemseddin', 'Louis Pasteur', 'Rosalind Franklin', 'Gregor Mendel'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setMatchSelections((prev) => ({ ...prev, [item.qId]: opt }))}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                          chosen === opt
                            ? ok
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-rose-600 text-white border-rose-600'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Activity 2: Scientific Method & Variable Detective */}
      {activeId === 'act-scientific-method' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Compass className="w-4 h-4 text-emerald-600" />
                Bilimsel Araştırma Basamaklarını Doğru Sırala
              </div>
              <button
                type="button"
                onClick={() => setOrderedSteps([])}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Sıfırla
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Aşağıdaki basamaklara gözlemden raporlamaya doğru sırayla tıkla:
            </p>
            <div className="flex flex-wrap gap-2">
              {shuffledSteps.map((step) => {
                const used = orderedSteps.includes(step);
                return (
                  <button
                    key={step}
                    type="button"
                    disabled={used}
                    onClick={() => setOrderedSteps((prev) => [...prev, step])}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      used
                        ? 'opacity-40 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                        : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-emerald-500'
                    }`}
                  >
                    {step}
                  </button>
                );
              })}
            </div>
            <div className="space-y-1.5 pt-2">
              {orderedSteps.map((step, idx) => {
                const isCorrectPos = METHOD_STEPS_TARGET[idx] === step;
                return (
                  <div
                    key={step}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold border ${
                      isCorrectPos
                        ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                        : 'border-rose-300 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                    }`}
                  >
                    <span>
                      {idx + 1}. {step}
                    </span>
                    <span>{isCorrectPos ? 'Doğru Sıra ✓' : `Beklenen: ${METHOD_STEPS_TARGET[idx]}`}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-slate-900 dark:text-white">Kontrollü Deney Değişken Dedektifi</div>
              <div className="flex gap-1.5">
                {METHOD_SCENARIOS.map((sc, i) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      setScenarioIdx(i);
                      setRevealedVars(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      scenarioIdx === i
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Deney {i + 1}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4">
              <div className="text-sm font-bold text-slate-900 dark:text-white">{METHOD_SCENARIOS[scenarioIdx].title}</div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                {METHOD_SCENARIOS[scenarioIdx].description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRevealedVars((r) => !r)}
              className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold"
            >
              {revealedVars ? 'Değişken Çözümünü Gizle' : 'Değişkenleri Analiz Et & Göster'}
            </button>
            {revealedVars && (
              <div className="space-y-2 text-xs">
                <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 p-3">
                  <span className="font-bold text-blue-800 dark:text-blue-200">Bağımsız Değişken (Araştırmacının Değiştirdiği): </span>
                  <span className="text-slate-700 dark:text-slate-200">{METHOD_SCENARIOS[scenarioIdx].independent}</span>
                </div>
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3">
                  <span className="font-bold text-emerald-800 dark:text-emerald-200">Bağımlı Değişken (Sonuçta Ölçülen): </span>
                  <span className="text-slate-700 dark:text-slate-200">{METHOD_SCENARIOS[scenarioIdx].dependent}</span>
                </div>
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3">
                  <span className="font-bold text-amber-800 dark:text-amber-200">Kontrol Edilen (Sabit) Değişkenler: </span>
                  <span className="text-slate-700 dark:text-slate-200">{METHOD_SCENARIOS[scenarioIdx].controlled}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Activity 3: Living Traits & Virus Position */}
      {activeId === 'act-living-virus' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
          <div className="flex flex-wrap gap-2">
            {LIVING_SPECIMENS.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setSelectedSpecimenId(sp.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  selectedSpecimenId === sp.id
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="text-[11px] font-bold uppercase text-slate-500">Hücresel Yapı</div>
              <div className={`text-sm font-extrabold mt-1 ${activeSpecimen.cellular ? 'text-emerald-600' : 'text-rose-600'}`}>
                {activeSpecimen.cellular ? 'Var ✓' : 'Yok ✗'}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="text-[11px] font-bold uppercase text-slate-500">Ribozom & Enzim Sistemi</div>
              <div className={`text-sm font-extrabold mt-1 ${activeSpecimen.ribosome ? 'text-emerald-600' : 'text-rose-600'}`}>
                {activeSpecimen.ribosome ? 'Kendi ribozomuna sahip ✓' : 'Yok ✗'}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="text-[11px] font-bold uppercase text-slate-500">Kendi Başına ATP Üretimi</div>
              <div className={`text-sm font-extrabold mt-1 ${activeSpecimen.ownAtp ? 'text-emerald-600' : 'text-rose-600'}`}>
                {activeSpecimen.ownAtp ? 'Üretebilir ✓' : 'Üretemez ✗'}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="text-[11px] font-bold uppercase text-slate-500">Nükleik Asit</div>
              <div className="text-sm font-extrabold mt-1 text-slate-900 dark:text-white">{activeSpecimen.genetic}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4">
              <div className="text-xs font-bold text-slate-500 uppercase">Sınıflandırma Durumu: {activeSpecimen.type}</div>
              <p className="text-sm text-slate-800 dark:text-slate-200 mt-1.5 leading-relaxed">{activeSpecimen.verdict}</p>
            </div>
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-4">
              <div className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase">Antibiyotik Testi Tepkisi</div>
              <p className="text-sm text-amber-950 dark:text-amber-100 mt-1.5 leading-relaxed">{activeSpecimen.antibiotic}</p>
            </div>
          </div>
        </div>
      )}

      {/* Activity 4: 3D Molecules + Food Reagent Bench */}
      {activeId === 'act-molecules-foodtest' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Atom className="w-4 h-4 text-emerald-600" />
                  3D Biyomolekül İnceleme
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {GRADE9_MOLECULE_IDS.map((mId) => {
                    const m = MOLECULES.find((entry) => entry.id === mId);
                    if (!m) return null;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMolId(m.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                          selectedMolId === m.id
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {m.name.tr.split(' (')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="h-[340px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                <Molecule3DViewer
                  molecule={activeMolecule}
                  lang="tr"
                  isDark={isDark}
                  rotateHint="Sürükleyerek 3D döndür"
                  clickHint="Atomları seçerek incele"
                />
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-xs text-slate-700 dark:text-slate-300">
                <span className="font-bold text-slate-900 dark:text-white">{activeMolecule.name.tr} ({activeMolecule.formula}): </span>
                {activeMolecule.summary.tr}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {/* Interactive Food Reagent Bench */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <FlaskConical className="w-4 h-4 text-emerald-600" />
                  Besinlerde Organik Madde Tayini Laboratuvarı
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">1. Besin Örneği Seç</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {FOOD_SAMPLES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setSelectedFoodId(s.id);
                          setReagentRunResult(null);
                        }}
                        className={`px-2.5 py-2 rounded-xl text-xs font-semibold border text-start ${
                          selectedFoodId === s.id
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100'
                            : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">2. Ayıraç (Belirteç) Seç</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {FOOD_REAGENTS.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          setSelectedReagentId(r.id);
                          setReagentRunResult(null);
                        }}
                        className={`px-2.5 py-2 rounded-xl text-xs font-semibold border text-start ${
                          selectedReagentId === r.id
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-100'
                            : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setHeatOn((h) => !h)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                      heatOn
                        ? 'bg-orange-500 text-white border-orange-500'
                        : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Isıtıcı (Su Banyosu): {heatOn ? 'AÇIK 🔥' : 'KAPALI'}
                  </button>
                  <button
                    type="button"
                    onClick={runFoodReagentTest}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                  >
                    Ayıracı Damlat & Test Et
                  </button>
                </div>

                {reagentRunResult && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 flex items-center gap-3 bg-slate-50 dark:bg-slate-800/60">
                    <div
                      className="w-8 h-14 rounded-b-full border-2 border-slate-400 shrink-0 transition-colors"
                      style={{ backgroundColor: reagentRunResult.color }}
                      aria-label="Deney tüpü renk sonucu"
                    />
                    <div className="text-xs leading-relaxed">
                      <div className={`font-bold ${reagentRunResult.positive ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-300'}`}>
                        {reagentRunResult.positive ? 'Pozitif Renk Değişimi!' : 'Tepkime Gözlenmedi / Koşul Eksik'}
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 mt-0.5">{reagentRunResult.message}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Monomer-Polymer Reference */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
                <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Monomer – Polimer – Bağ Özeti</div>
                {MONOMER_PAIRS.map((row) => (
                  <div key={row.polymer} className="text-xs flex items-center justify-between gap-2 py-1 border-b border-slate-100 dark:border-slate-800 last:border-0">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{row.polymer}</span>
                    <span className="text-emerald-700 dark:text-emerald-300 font-bold">{row.monomer} ({row.bond})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity 5: Enzyme Kinetics Lab */}
      {activeId === 'act-enzyme-lab' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="text-sm font-bold text-slate-900 dark:text-white">Enzim Seçimi ve Ortam Koşulları</div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'pepsin' as const, label: 'Pepsin (Opt pH 2)' },
                { id: 'amylase' as const, label: 'Amilaz (Opt pH 7)' },
                { id: 'trypsin' as const, label: 'Tripsin (Opt pH 8.5)' },
              ].map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => {
                    setEnzymeType(e.id);
                    setIsDenaturedLatch(false);
                    setEnzymeTemp(37);
                    setEnzymePh(e.id === 'pepsin' ? 2 : e.id === 'amylase' ? 7 : 8.5);
                  }}
                  className={`px-2.5 py-2 rounded-xl text-xs font-bold border ${
                    enzymeType === e.id
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {e.label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span>Sıcaklık (°C)</span>
                <span className={enzymeTemp > 58 ? 'text-rose-600' : 'text-emerald-600'}>{enzymeTemp} °C</span>
              </div>
              <input
                type="range"
                min={0}
                max={75}
                value={enzymeTemp}
                onChange={(e) => setEnzymeTemp(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span>Ortam pH Değeri</span>
                <span>pH {enzymePh.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                step={0.5}
                value={enzymePh}
                onChange={(e) => setEnzymePh(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>

            {isDenaturedLatch ? (
              <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 p-3.5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-800 dark:text-rose-200">
                  <ShieldAlert className="w-4 h-4" />
                  Geri Dönüşümsüz Denatürasyon!
                </div>
                <p className="text-xs text-rose-700 dark:text-rose-300">
                  Sıcaklık 58 °C’nin üzerine çıktığı için enzimin üç boyutlu aktif merkezi kalıcı olarak bozuldu. Sıcaklığı 37 °C’ye düşürsen bile tepkime başlamaz.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsDenaturedLatch(false);
                    setEnzymeTemp(37);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Taze Enzim Ekle ve 37 °C’ye Sıfırla
                </button>
              </div>
            ) : enzymeTemp <= 5 ? (
              <div className="rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 p-3 text-xs text-sky-900 dark:text-sky-200">
                0–5 °C soğukta enzim yapısı bozulmaz, yalnızca kinetik enerji azaldığı için tepkime yavaşlar; 37 °C’ye ısıtıldığında geri döner.
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-slate-900 dark:text-white">Canlı Tepkime Hızı & İndüklenmiş Uyum Modeli</div>
              <div className="text-lg font-black text-emerald-600 dark:text-emerald-400">Hız: %{enzymeRate}</div>
            </div>
            <div className="w-full h-4 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${isDenaturedLatch ? 'bg-rose-500' : 'bg-emerald-500'}`}
                style={{ width: `${enzymeRate}%` }}
              />
            </div>

            <svg viewBox="0 0 560 220" className="w-full rounded-xl bg-slate-950 border border-slate-800">
              <path d="M40 165 Q160 160 220 55 Q275 160 490 175" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="6 4" />
              <path d="M40 165 Q160 160 220 108 Q275 160 490 175" fill="none" stroke="#10b981" strokeWidth="4" />
              <text x="50" y="34" fill="#fca5a5" fontSize="12" fontWeight="bold">Enzimsiz Aktivasyon Enerjisi (Yüksek)</text>
              <text x="50" y="54" fill="#6ee7b7" fontSize="12" fontWeight="bold">Enzimli Aktivasyon Enerjisi (Düşürülmüş)</text>
              <text x="235" y="96" fill="#fff" fontSize="11">ΔEa Azalır</text>

              {/* Induced fit sketch */}
              <g transform="translate(360,30)">
                <rect x="0" y="0" width="180" height="110" rx="14" fill="#0f172a" stroke="#334155" />
                <text x="14" y="22" fill="#e2e8f0" fontSize="11" fontWeight="bold">
                  {isDenaturedLatch ? 'Aktif Merkez Denatüre!' : 'İndüklenmiş Uyum (ES)'}
                </text>
                <path
                  d={
                    isDenaturedLatch
                      ? 'M25 85 C20 50, 95 48, 125 88 L25 85 Z'
                      : 'M25 88 C25 48, 65 44, 72 62 C82 70, 98 70, 108 62 C115 44, 155 48, 155 88 Z'
                  }
                  fill={isDenaturedLatch ? '#be123c' : '#0ea5e9'}
                  opacity="0.85"
                />
                {!isDenaturedLatch && <ellipse cx="90" cy="52" rx="18" ry="11" fill="#facc15" />}
                <text x="16" y="102" fill="#94a3b8" fontSize="10">
                  Aktif merkez substrata esnek uyum sağlar
                </text>
              </g>
            </svg>
          </div>
        </div>
      )}

      {/* Activity 6: 3D Animal, Plant & Prokaryote Cells */}
      {activeId === 'act-cells-3d' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'animal' as CellModelId, label: 'Ökaryot Hayvan Hücresi' },
              { id: 'plant' as CellModelId, label: 'Ökaryot Bitki Hücresi (Kloroplast + Çeper)' },
              { id: 'bacteria' as CellModelId, label: 'Prokaryot Bakteri Hücresi' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setCellPreset(p.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                  cellPreset === p.id
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <Cell3DLab key={cellPreset} lang="tr" isDark={isDark} initialCellId={cellPreset} />
          </div>
        </div>
      )}

      {/* Activity 7: 3D Membrane Transport + Osmosis/Diffusion */}
      {activeId === 'act-membrane-3d' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'simple-diffusion' as MembraneModeId, label: 'Basit Difüzyon (Pasif)' },
                { id: 'facilitated-diffusion' as MembraneModeId, label: 'Kolaylaştırılmış Difüzyon (Kanal)' },
                { id: 'osmosis' as MembraneModeId, label: 'Ozmoz (Su Geçişi)' },
                { id: 'active-transport' as MembraneModeId, label: 'Aktif Taşıma (ATP)' },
                { id: 'vesicle' as MembraneModeId, label: 'Endositoz / Ekzositoz' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMembraneMode(m.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                    membraneMode === m.id
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <Grade9Membrane3DCanvas mode={membraneMode} tonicity={tonicity} isDark={isDark} />
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div>
              <div className="text-xs font-bold uppercase text-slate-500 mb-2">Çözelti Ortamı (Ozmoz Durumu)</div>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'hypotonic' as const, label: 'Hipotonik' },
                  { id: 'isotonic' as const, label: 'İzotonik' },
                  { id: 'hypertonic' as const, label: 'Hipertonik' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTonicity(t.id)}
                    className={`py-2 rounded-xl text-xs font-bold border ${
                      tonicity === t.id
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5 space-y-2 text-xs">
              <div className="font-bold text-slate-900 dark:text-white">Bitki vs Hayvan (Alyuvar) Tepkisi</div>
              {tonicity === 'hypotonic' && (
                <>
                  <p><strong className="text-emerald-600">Bitki Hücresi:</strong> Su alır, koful büyür ve <strong>Turgor</strong> durumuna geçer; selüloz çeper patlamayı önler.</p>
                  <p><strong className="text-rose-600">Alyuvar (Hayvan):</strong> Çeper olmadığı için aşırı su girişiyle şişer ve <strong>Hemoliz</strong> (patlama) yaşayabilir.</p>
                </>
              )}
              {tonicity === 'isotonic' && (
                <>
                  <p><strong>Bitki & Alyuvar:</strong> Hücre içi ve dışı ozmotik derişim eşittir; net su girişi-çıkışı sıfırdır (dinamik denge).</p>
                </>
              )}
              {tonicity === 'hypertonic' && (
                <>
                  <p><strong className="text-amber-600">Bitki Hücresi:</strong> Su kaybeder, hücre zarı çeperden ayrılarak büzülür (<strong>Plazmoliz</strong>).</p>
                  <p><strong className="text-amber-600">Alyuvar (Hayvan):</strong> Su kaybedip büzüşür.</p>
                </>
              )}
            </div>

            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3 text-xs text-emerald-900 dark:text-emerald-200">
              <strong>Müfredat Notu:</strong> 9. sınıf kapsamında pasif (basit difüzyon, kolaylaştırılmış difüzyon, ozmoz) ve ATP gerektiren aktif taşıma ile endositoz/ekzositoz incelenir.
            </div>
          </div>
        </div>
      )}

      {/* Activity 8: Taxonomy Ranks & 3 Domains */}
      {activeId === 'act-taxonomy-domains' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Layers className="w-4 h-4 text-emerald-600" />
                Tür → Üst Âlem Sıralama Merdiveni
              </div>
              <button
                type="button"
                onClick={() => setTaxOrder([])}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                Sıfırla
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">En dar ve en çok ortak özellik barındıran kategoriden (Tür) en genişe (Üst Âlem) sırayla seç:</p>
            <div className="flex flex-wrap gap-1.5">
              {shuffledRanks.map((rank) => {
                const used = taxOrder.includes(rank);
                return (
                  <button
                    key={rank}
                    type="button"
                    disabled={used}
                    onClick={() => setTaxOrder((prev) => [...prev, rank])}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border ${
                      used
                        ? 'opacity-40 bg-slate-100 dark:bg-slate-800'
                        : 'border-slate-300 dark:border-slate-700 hover:border-emerald-500'
                    }`}
                  >
                    {rank}
                  </button>
                );
              })}
            </div>
            <div className="space-y-1">
              {taxOrder.map((r, i) => {
                const ok = TAXONOMY_RANKS_TARGET[i] === r;
                return (
                  <div
                    key={r}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex justify-between ${
                      ok
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                    }`}
                  >
                    <span>{i + 1}. {r}</span>
                    <span>{ok ? '✓' : `Doğrusu: ${TAXONOMY_RANKS_TARGET[i]}`}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <GitBranch className="w-4 h-4 text-emerald-600" />
              3 Üst Âlem (Domains) ve İkili Adlandırma Analizi
            </div>
            <div className="flex gap-2">
              {(['Bacteria', 'Archaea', 'Eukarya'] as const).map((dom) => (
                <button
                  key={dom}
                  type="button"
                  onClick={() => setSelectedDomainTab(dom)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                    selectedDomainTab === dom
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {dom}
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 text-xs leading-relaxed space-y-1.5">
              {selectedDomainTab === 'Bacteria' && (
                <>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">Bacteria Üst Âlemi</div>
                  <p>Çekirdek zarı ve zarlı organeli yoktur (prokaryot). Hücre duvarında <strong>peptidoglikan</strong> bulunur; halkasal DNA taşırlar.</p>
                </>
              )}
              {selectedDomainTab === 'Archaea' && (
                <>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">Archaea (Arkeler) Üst Âlemi</div>
                  <p>Prokaryotturlar; ancak hücre duvarlarında peptidoglikan yoktur. Ekstrem tuzlu, aşırı sıcak veya metanojenik ortamlarda yaşayabilirler.</p>
                </>
              )}
              {selectedDomainTab === 'Eukarya' && (
                <>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">Eukarya Üst Âlemi (4 Ökaryot Âlem)</div>
                  <p>Çekirdek zarı ve zarlı organelleri bulunur. Altındaki 4 âlem: <strong>Protista</strong>, <strong>Mantarlar (Fungi)</strong>, <strong>Bitkiler (Plantae)</strong> ve <strong>Hayvanlar (Animalia)</strong>.</p>
                </>
              )}
            </div>
            <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-3.5 text-xs">
              <div className="font-bold text-amber-900 dark:text-amber-200">İkili Adlandırma İpucu:</div>
              <p className="mt-1 text-amber-800 dark:text-amber-300">
                <em>Pinus nigra</em> (Karaçam) ve <em>Pinus sylvestris</em> (Sarıçam) aynı cins adını (<strong>Pinus</strong>) paylaştıkları için, aynı tanımlayıcı ada sahip <em>Morus nigra</em>’ya (Karadut) kıyasla birbirine çok daha yakın akrabadır.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Activity 9: Turkey Biodiversity & Endemic Map */}
      {activeId === 'act-turkey-biodiversity' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <MapPin className="w-4 h-4 text-emerald-600" />
                Türkiye Endemik Türler & Tehdit Haritası
              </div>
              <div className="flex flex-wrap gap-1">
                {['all', 'Habitat Kaybı', 'Biyokaçakçılık', 'İstilacı Tür', 'İklim Krizi'].map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    onClick={() => setThreatFilter(tf)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold ${
                      threatFilter === tf
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {tf === 'all' ? 'Tümü' : tf}
                  </button>
                ))}
              </div>
            </div>

            <svg viewBox="0 0 640 310" className="w-full rounded-xl bg-sky-950/90 border border-slate-700">
              {/* Stylized Anatolia + Thrace silhouette */}
              <path
                d="M42 74 L95 48 L152 62 L212 50 L292 48 L380 56 L468 50 L548 52 L592 84 L574 152 L596 196 L532 232 L444 248 L368 242 L292 258 L224 268 L150 264 L82 238 L66 178 L88 134 L50 105 Z"
                fill="#065f46"
                fillOpacity="0.65"
                stroke="#34d399"
                strokeWidth="2.5"
              />
              {/* Sea of Marmara + Van Lake hints */}
              <ellipse cx="115" cy="76" rx="18" ry="8" fill="#0284c7" opacity="0.65" />
              <ellipse cx="526" cy="148" rx="22" ry="11" fill="#0284c7" opacity="0.65" />
              <text x="20" y="25" fill="#93c5fd" fontSize="11" fontWeight="bold">KARADENİZ</text>
              <text x="150" y="294" fill="#93c5fd" fontSize="11" fontWeight="bold">AKDENİZ</text>

              {visibleHotspots.map((spot) => {
                const selected = spot.id === activeHotspot.id;
                return (
                  <g
                    key={spot.id}
                    onClick={() => setSelectedHotspotId(spot.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={spot.x}
                      cy={spot.y}
                      r={selected ? 12 : 8}
                      fill={selected ? '#facc15' : '#10b981'}
                      stroke="#ffffff"
                      strokeWidth="2.5"
                    />
                    <text
                      x={spot.x}
                      y={spot.y - 14}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="10"
                      fontWeight="bold"
                    >
                      {spot.species.split(' (')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300">
              <Sparkles className="w-4 h-4" />
              {activeHotspot.region}
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">{activeHotspot.species}</h3>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                {activeHotspot.category} • Baskın Tehdit: {activeHotspot.threat}
              </div>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{activeHotspot.fact}</p>
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3.5 text-xs">
              <div className="font-bold text-emerald-800 dark:text-emerald-200">Koruma Stratejisi:</div>
              <p className="text-emerald-900 dark:text-emerald-100 mt-1 leading-relaxed">{activeHotspot.conservation}</p>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Haritadaki herhangi bir işaretçiye tıklayarak Türkiye’nin 7 coğrafi bölgesinden endemik türleri inceleyebilirsin.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
