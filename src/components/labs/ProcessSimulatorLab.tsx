import React, { useMemo, useState } from 'react';
import { Activity, Droplets, Flame, FlaskConical, Leaf, TrendingUp } from 'lucide-react';
import { locText as L, useTranslationStoreSnapshot } from '../../i18n/translationStore';

export type SimulatorModelId =
  | 'enzyme-temp'
  | 'enzyme-ph'
  | 'photosynthesis-curve'
  | 'respiration-atp'
  | 'osmosis-tonicity'
  | 'bacterial-growth'
  | 'population-ecology';

// Pure deterministic mathematical models (exported for unit testing)
export function computeEnzymeTempActivity(tempC: number, optimalTempC = 37): number {
  if (tempC <= 0 || tempC >= optimalTempC + 28) return 0;
  if (tempC <= optimalTempC) {
    const rise = Math.exp(-Math.pow((tempC - optimalTempC) / 14.5, 2));
    return Math.round(rise * 1000) / 10;
  }
  const denature = Math.exp(-Math.pow((tempC - optimalTempC) / 6.2, 2));
  return Math.round(denature * 1000) / 10;
}

export function computeEnzymePhActivity(ph: number, optimalPh = 7.0, width = 1.6): number {
  const act = Math.exp(-Math.pow((ph - optimalPh) / width, 2)) * 100;
  return Math.round(act * 10) / 10;
}

export function computePhotosynthesisRate(lightPar: number, co2Ppm: number, tempC = 25): number {
  const lightFactor = lightPar / (lightPar + 260);
  const co2Factor = co2Ppm / (co2Ppm + 240);
  const thermalFactor = Math.exp(-Math.pow((tempC - 27) / 15, 2));
  return Math.round(lightFactor * co2Factor * thermalFactor * 1000) / 10;
}

export function computeLogisticPopulation(t: number, n0: number, r: number, k: number): number {
  if (k <= 0 || n0 <= 0) return 0;
  return k / (1 + ((k - n0) / n0) * Math.exp(-r * t));
}

interface ProcessSimulatorLabProps {
  lang: string;
  isDark: boolean;
}

export const ProcessSimulatorLab: React.FC<ProcessSimulatorLabProps> = ({ lang, isDark }) => {
  useTranslationStoreSnapshot();
  const [modelId, setModelId] = useState<SimulatorModelId>('enzyme-temp');
  const [tempC, setTempC] = useState(37);
  const [optTempC, setOptTempC] = useState(37);
  const [phVal, setPhVal] = useState(7.0);
  const [optPhVal, setOptPhVal] = useState(7.0);
  const [lightPar, setLightPar] = useState(800);
  const [co2Ppm, setCo2Ppm] = useState(420);
  const [oxygenPct, setOxygenPct] = useState(21);
  const [glucoseCount, setGlucoseCount] = useState(2);
  const [extMolar, setExtMolar] = useState(0.3);
  const [doublingMin, setDoublingMin] = useState(25);
  const [growthRateR, setGrowthRateR] = useState(0.45);
  const [carryingK, setCarryingK] = useState(500);

  const models: Array<{ id: SimulatorModelId; icon: React.ReactNode; label: string }> = [
    { id: 'enzyme-temp', icon: <Flame className="w-3.5 h-3.5" />, label: L(lang, 'Enzim × Sıcaklık', 'Enzyme × Temp', 'آنزیم × دما', 'الإنزيم × الحرارة') },
    { id: 'enzyme-ph', icon: <FlaskConical className="w-3.5 h-3.5" />, label: L(lang, 'Enzim × pH', 'Enzyme × pH', 'آنزیم × pH', 'الإنزيم × pH') },
    { id: 'photosynthesis-curve', icon: <Leaf className="w-3.5 h-3.5" />, label: L(lang, 'Fotosentez × Işık/CO₂', 'Photosynthesis × Light/CO₂', 'فتوسنتز', 'البناء الضوئي') },
    { id: 'respiration-atp', icon: <Activity className="w-3.5 h-3.5" />, label: L(lang, 'Solunum & ATP Verimi', 'Respiration & ATP', 'تنفس و ATP', 'التنفس و ATP') },
    { id: 'osmosis-tonicity', icon: <Droplets className="w-3.5 h-3.5" />, label: L(lang, 'Ozmoz & Tonisite', 'Osmosis & Tonicity', 'اسمز و تونیکیته', 'التناضح والضغط') },
    { id: 'bacterial-growth', icon: <TrendingUp className="w-3.5 h-3.5" />, label: L(lang, 'Bakteri Üreme Eğrisi', 'Bacterial Growth', 'رشد باکتری', 'نمو البكتيريا') },
    { id: 'population-ecology', icon: <TrendingUp className="w-3.5 h-3.5" />, label: L(lang, 'Popülasyon Dinamiği', 'Population Ecology', 'بوم‌شناسی جمعیت', 'ديناميكية الجماعة') },
  ];

  // Generate SVG polyline points [0..100] -> canvas (48..572, 200..28)
  const curveData = useMemo(() => {
    const pts: Array<{ x: number; y: number; val: number; xVal: number }> = [];
    const mapX = (norm: number) => 48 + norm * 524;
    const mapY = (pct: number) => 205 - (Math.max(0, Math.min(100, pct)) / 100) * 172;

    if (modelId === 'enzyme-temp') {
      for (let t = 0; t <= 90; t += 2) {
        const v = computeEnzymeTempActivity(t, optTempC);
        pts.push({ x: mapX(t / 90), y: mapY(v), val: v, xVal: t });
      }
    } else if (modelId === 'enzyme-ph') {
      for (let p = 0; p <= 14; p += 0.35) {
        const v = computeEnzymePhActivity(p, optPhVal);
        pts.push({ x: mapX(p / 14), y: mapY(v), val: v, xVal: Number(p.toFixed(1)) });
      }
    } else if (modelId === 'photosynthesis-curve') {
      for (let l = 0; l <= 1600; l += 40) {
        const v = computePhotosynthesisRate(l, co2Ppm, 26);
        pts.push({ x: mapX(l / 1600), y: mapY(v), val: v, xVal: l });
      }
    } else if (modelId === 'bacterial-growth') {
      const kRate = 60 / doublingMin;
      for (let hr = 0; hr <= 12; hr += 0.3) {
        let logLevel = 20;
        if (hr < 1.8) logLevel = 20;
        else if (hr < 6.5) logLevel = Math.min(92, 20 + (hr - 1.8) * 14 * (kRate / 2.4));
        else if (hr < 9.5) logLevel = 92;
        else logLevel = Math.max(42, 92 - (hr - 9.5) * 18);
        pts.push({ x: mapX(hr / 12), y: mapY(logLevel), val: logLevel, xVal: Number(hr.toFixed(1)) });
      }
    } else if (modelId === 'population-ecology') {
      for (let t = 0; t <= 24; t += 0.6) {
        const n = computeLogisticPopulation(t, 25, growthRateR, carryingK);
        const pct = (n / 1000) * 100;
        pts.push({ x: mapX(t / 24), y: mapY(pct), val: Math.round(n), xVal: Number(t.toFixed(1)) });
      }
    }
    return pts;
  }, [modelId, optTempC, optPhVal, co2Ppm, doublingMin, growthRateR, carryingK]);

  const currentEnzymeTemp = computeEnzymeTempActivity(tempC, optTempC);
  const currentEnzymePh = computeEnzymePhActivity(phVal, optPhVal);
  const currentPsRate = computePhotosynthesisRate(lightPar, co2Ppm, 26);
  const aerobicShare = Math.min(1, oxygenPct / 15);
  const totalAtp = Math.round(glucoseCount * (aerobicShare * 32 + (1 - aerobicShare) * 2));

  const tonicityState =
    extMolar < 0.27 ? 'hypotonic' : extMolar > 0.33 ? 'hypertonic' : 'isotonic';

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-sm">
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400">
            {L(lang, 'Etkileşimli Biyolojik Süreç Simülatörü', 'Interactive Quantitative Biology Simulator', 'شبیه‌ساز کمی فرآیندهای زیستی', 'محاكي العمليات الحيوية الكمي')}
          </span>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {L(lang, 'Parametre Değiştir · Anlık Matematiksel Eğriyi Gözlemle', 'Adjust Biological Parameters & Observe Real-Time Response', 'تنظیم پارامترها و مشاهده منحنی پاسخ', 'اضبط المتغيرات وراقب المنحنى الرياضي مباشرة')}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {models.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModelId(m.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border inline-flex items-center gap-1.5 transition ${
                modelId === m.id
                  ? 'bg-sky-600 border-sky-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {m.icon}
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 p-4 sm:p-5 gap-5">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-4">
          {modelId === 'enzyme-temp' && (
            <div className="space-y-3 rounded-xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{L(lang, 'Ortam Sıcaklığı', 'Reaction Temperature', 'دمای واکنش', 'حرارة التفاعل')}</span>
                  <span className="font-mono text-sky-600">{tempC} °C</span>
                </div>
                <input type="range" min={0} max={90} value={tempC} onChange={(e) => setTempC(Number(e.target.value))} className="w-full accent-sky-600" />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{L(lang, 'Optimum Enzim Sıcaklığı (T_opt)', 'Enzyme T_opt (Mesophile vs Thermophile)', 'دمای بهینه', 'الحرارة المثلى')}</span>
                  <span className="font-mono text-amber-600">{optTempC} °C</span>
                </div>
                <input type="range" min={20} max={75} value={optTempC} onChange={(e) => setOptTempC(Number(e.target.value))} className="w-full accent-amber-500" />
                <div className="flex gap-1.5 mt-2">
                  <button type="button" onClick={() => setOptTempC(37)} className="px-2 py-1 text-[11px] rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">Human (37°C)</button>
                  <button type="button" onClick={() => setOptTempC(72)} className="px-2 py-1 text-[11px] rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">Taq Polymerase (72°C)</button>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-xs text-slate-500">{L(lang, 'Bağıl Tepkime Hızı', 'Relative Enzyme Activity', 'سرعت نسبی', 'النشاط الإنزيمي النسبي')}</div>
                <div className="text-2xl font-bold font-mono text-emerald-600">{currentEnzymeTemp}%</div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {tempC > optTempC + 10
                    ? L(lang, 'Hidrojen bağları koptuğu için tersinmez denatürasyon gerçekleşiyor.', 'Thermal unfolding denatures the 3D active site.', 'دناتوراسیون حرارتی رخ می‌دهد.', 'تمسخ حراري يفقد الإنزيم شكله النشط.')
                    : L(lang, 'Kinetik çarpışma sıklığı arttıkça enzim-substrat kompleksi hızlanır.', 'Higher kinetic energy boosts enzyme-substrate collision frequency.', 'افزایش برخورد مؤثر آنزیم و سوبسترا.', 'زيادة الطاقة الحركية ترفع تصادم الإنزيم بالركيزة.')}
                </p>
              </div>
            </div>
          )}

          {modelId === 'enzyme-ph' && (
            <div className="space-y-3 rounded-xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{L(lang, 'Çözelti pH Değeri', 'Solution pH', 'pH محیط', 'الرقم الهيدروجيني pH')}</span>
                  <span className="font-mono text-sky-600">pH {phVal.toFixed(1)}</span>
                </div>
                <input type="range" min={0} max={14} step={0.2} value={phVal} onChange={(e) => setPhVal(Number(e.target.value))} className="w-full accent-sky-600" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button type="button" onClick={() => { setOptPhVal(2.0); setPhVal(2.0); }} className="px-2.5 py-1 text-xs rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">Pepsin (pH 2.0)</button>
                <button type="button" onClick={() => { setOptPhVal(6.8); setPhVal(6.8); }} className="px-2.5 py-1 text-xs rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">Amylase (pH 6.8)</button>
                <button type="button" onClick={() => { setOptPhVal(8.2); setPhVal(8.2); }} className="px-2.5 py-1 text-xs rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">Trypsin (pH 8.2)</button>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-xs text-slate-500">{L(lang, 'Katalitik Aktivite', 'Catalytic Activity', 'فعالیت کاتالیزوری', 'النشاط التحفيزي')}</div>
                <div className="text-2xl font-bold font-mono text-indigo-600">{currentEnzymePh}%</div>
              </div>
            </div>
          )}

          {modelId === 'photosynthesis-curve' && (
            <div className="space-y-3 rounded-xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{L(lang, 'Işık Şiddeti (PAR)', 'Light Intensity (PAR)', 'شدت نور', 'شدة الإضاءة')}</span>
                  <span className="font-mono text-amber-600">{lightPar} µmol/m²·s</span>
                </div>
                <input type="range" min={0} max={1600} step={20} value={lightPar} onChange={(e) => setLightPar(Number(e.target.value))} className="w-full accent-amber-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>CO₂ {L(lang, 'Derişimi', 'Concentration', 'غلظت', 'تركيز')}</span>
                  <span className="font-mono text-emerald-600">{co2Ppm} ppm</span>
                </div>
                <input type="range" min={80} max={1200} step={20} value={co2Ppm} onChange={(e) => setCo2Ppm(Number(e.target.value))} className="w-full accent-emerald-600" />
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-xs text-slate-500">{L(lang, 'Net Fotosentez Hızı', 'Net Carbon Fixation Index', 'نرخ تثبیت کربن', 'معدل البناء الضوئي')}</div>
                <div className="text-2xl font-bold font-mono text-emerald-600">{currentPsRate}%</div>
              </div>
            </div>
          )}

          {modelId === 'respiration-atp' && (
            <div className="space-y-3 rounded-xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{L(lang, 'Glikoz Molekülü', 'Glucose Molecules', 'مولکول گلوکز', 'جزيئات الغلوكوز')}</span>
                  <span className="font-mono">{glucoseCount} C₆H₁₂O₆</span>
                </div>
                <input type="range" min={1} max={10} value={glucoseCount} onChange={(e) => setGlucoseCount(Number(e.target.value))} className="w-full accent-rose-600" />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>O₂ {L(lang, 'Mezvcudiyeti', 'Availability', 'دسترسی به اکسیژن', 'توافر الأكسجين')}</span>
                  <span className="font-mono">{oxygenPct}%</span>
                </div>
                <input type="range" min={0} max={25} value={oxygenPct} onChange={(e) => setOxygenPct(Number(e.target.value))} className="w-full accent-sky-600" />
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-xs text-slate-500">{L(lang, 'Tahmini Net ATP Kazancı', 'Estimated Net ATP Yield', 'بازده خالص ATP', 'صافي إنتاج ATP')}</div>
                <div className="text-2xl font-bold font-mono text-orange-600">{totalAtp} ATP</div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {oxygenPct < 5
                    ? L(lang, 'Oksijen yetersiz: Laktik asit / Etanol fermantasyonu (glikoz başına yalnızca 2 ATP)', 'Hypoxic fermentation (~2 ATP/glucose)', 'تخمیر بی‌هوازی (۲ ATP)', 'تخمر لاهوائي (2 ATP فقط)')
                    : L(lang, 'Aerobik Solunum: Glikoliz + Krebs + Oksidatif Fosforilasyon (~30–32 ATP/glikoz)', 'Aerobic respiration via Oxidative Phosphorylation (~32 ATP/glucose)', 'تنفس هوازی (~۳۲ ATP)', 'تنفس هوائي كامل (~32 ATP)')}
                </div>
              </div>
            </div>
          )}

          {modelId === 'osmosis-tonicity' && (
            <div className="space-y-3 rounded-xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{L(lang, 'Dış Ortam Çözünen Derişimi (Hücre İçi = 0.30 M)', 'External Solute Molarity (Cytosol = 0.30 M)', 'غلظت بیرونی', 'التركيز الخارجي')}</span>
                  <span className="font-mono text-sky-600">{extMolar.toFixed(2)} M</span>
                </div>
                <input type="range" min={0.05} max={0.8} step={0.05} value={extMolar} onChange={(e) => setExtMolar(Number(e.target.value))} className="w-full accent-sky-600" />
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-xs uppercase font-mono font-bold text-sky-600">{tonicityState}</div>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                  {tonicityState === 'hypotonic'
                    ? L(lang, 'Su hücre içine akar → Hayvan hücresi şişer (hemoliz); bitki hücresi duvarı sayesinde TURGOR durumuna geçer.', 'Net water influx: Animal cell swells; Plant cell gains healthy Turgor.', 'ورود آب به سلول؛ تورژسانس در گیاه و لیز در جانور.', 'يتدفق الماء للداخل: انتفاخ وامتلاء خلوي.')
                    : tonicityState === 'hypertonic'
                      ? L(lang, 'Su hücre dışına çıkar → Hayvan hücresi büzüşür (krenasyon); bitki hücresinde zar duvardan ayrılır (PLAZMOLİZ).', 'Net water efflux: Crenation in animal cell; Plasmolysis in plant cell.', 'خروج آب از سلول و پلاسمولیز.', 'يخرج الماء فتكمش الخلية (بلزمة).')
                      : L(lang, 'İç ve dış su potansiyeli eşit; net su geçişi sıfır (Dinamik Denge).', 'Dynamic osmotic equilibrium (0 net water movement).', 'تعادل اسمزی پویا.', 'توازن أسموزي ديناميكي.')}
                </p>
              </div>
            </div>
          )}

          {modelId === 'bacterial-growth' && (
            <div className="space-y-3 rounded-xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{L(lang, 'İkiye Katlanma Süresi (Generasyon)', 'Doubling Time (Generation Time)', 'زمان دو برابر شدن', 'زمن التضاعف')}</span>
                  <span className="font-mono text-emerald-600">{doublingMin} min</span>
                </div>
                <input type="range" min={15} max={90} step={5} value={doublingMin} onChange={(e) => setDoublingMin(Number(e.target.value))} className="w-full accent-emerald-600" />
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {L(lang, '4 Evre: 1) Lag (Uyum), 2) Log/Eksponansiyel (2ⁿ), 3) Durağan (Besin sınırlaması), 4) Ölüm.', 'Four classical phases: Lag, Exponential Log, Stationary, and Death.', 'چهار فاز رشد: تأخیر، لگاریتمی، ثابت و مرگ.', 'المراحل الأربع: التكيف، النمو الأسي، الثبات، الموت.')}
              </p>
            </div>
          )}

          {modelId === 'population-ecology' && (
            <div className="space-y-3 rounded-xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{L(lang, 'İçsel Büyüme Hızı (r)', 'Intrinsic Growth Rate (r)', 'نرخ رشد ذاتی (r)', 'معدل النمو الجوهري (r)')}</span>
                  <span className="font-mono text-emerald-600">{growthRateR.toFixed(2)}</span>
                </div>
                <input type="range" min={0.15} max={0.95} step={0.05} value={growthRateR} onChange={(e) => setGrowthRateR(Number(e.target.value))} className="w-full accent-emerald-600" />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{L(lang, 'Taşıma Kapasitesi (K)', 'Carrying Capacity (K)', 'ظرفیت برد (K)', 'السعة الاستيعابية (K)')}</span>
                  <span className="font-mono text-sky-600">{carryingK} birey</span>
                </div>
                <input type="range" min={200} max={950} step={50} value={carryingK} onChange={(e) => setCarryingK(Number(e.target.value))} className="w-full accent-sky-600" />
              </div>
            </div>
          )}
        </div>

        {/* Visualization Column */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 flex items-center justify-center">
          {modelId === 'osmosis-tonicity' ? (
            <svg viewBox="0 0 560 220" className="w-full h-56" role="img" aria-label="Osmosis animal vs plant cell tonicity">
              <text x="140" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={isDark ? '#cbd5e1' : '#334155'}>
                Animal Cell (No Wall)
              </text>
              <circle
                cx="140"
                cy="120"
                r={tonicityState === 'hypotonic' ? 70 : tonicityState === 'hypertonic' ? 36 : 54}
                fill={tonicityState === 'hypotonic' ? '#fda4af' : '#fb7185'}
                stroke="#be123c"
                strokeWidth="3"
                strokeDasharray={tonicityState === 'hypertonic' ? '8 4' : undefined}
              />
              <text x="140" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#be123c">
                {tonicityState === 'hypotonic' ? 'Swelling / Lysis Risk' : tonicityState === 'hypertonic' ? 'Crenation (Shrinking)' : 'Normal Biconcave'}
              </text>

              <text x="415" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={isDark ? '#cbd5e1' : '#334155'}>
                Plant Cell (Cellulose Wall)
              </text>
              <rect x="340" y="54" width="150" height="128" rx="14" fill="none" stroke="#15803d" strokeWidth="5" />
              <rect
                x={tonicityState === 'hypertonic' ? 362 : 347}
                y={tonicityState === 'hypertonic' ? 76 : 61}
                width={tonicityState === 'hypertonic' ? 106 : 136}
                height={tonicityState === 'hypertonic' ? 84 : 114}
                rx="10"
                fill={tonicityState === 'hypotonic' ? '#4ade80' : '#86efac'}
                stroke="#16a34a"
                strokeWidth="2.5"
              />
              <text x="415" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">
                {tonicityState === 'hypotonic' ? 'Turgid (Optimal)' : tonicityState === 'hypertonic' ? 'Plasmolysis' : 'Flaccid'}
              </text>
            </svg>
          ) : modelId === 'respiration-atp' ? (
            <svg viewBox="0 0 560 220" className="w-full h-56" role="img" aria-label="Cellular respiration ATP breakdown">
              <rect x="20" y="20" width="520" height="180" rx="12" fill={isDark ? '#0f172a' : '#ffffff'} stroke={isDark ? '#334155' : '#e2e8f0'} />
              <text x="40" y="52" fontSize="13" fontWeight="800" fill={isDark ? '#f8fafc' : '#0f172a'}>
                ATP Yield Allocation ({totalAtp} total ATP)
              </text>
              {/* Glycolysis Bar */}
              <text x="40" y="92" fontSize="11" fontWeight="600" fill={isDark ? '#cbd5e1' : '#475569'}>Glycolysis (Cytosol): {glucoseCount * 2} ATP</text>
              <rect x="40" y="100" width={Math.max(24, glucoseCount * 2 * 1.4)} height="18" rx="5" fill="#0ea5e9" />
              {/* Krebs + ETC Bar */}
              <text x="40" y="146" fontSize="11" fontWeight="600" fill={isDark ? '#cbd5e1' : '#475569'}>
                Mitochondrial ETC & Chemiosmosis: {Math.max(0, totalAtp - glucoseCount * 2)} ATP
              </text>
              <rect x="40" y="154" width={Math.max(6, (totalAtp - glucoseCount * 2) * 1.4)} height="22" rx="5" fill="#ea580c" />
            </svg>
          ) : (
            <svg viewBox="0 0 600 230" className="w-full h-56" role="img" aria-label={`Mathematical simulation curve for ${modelId}`}>
              {/* Axes */}
              <line x1="48" y1="24" x2="48" y2="205" stroke={isDark ? '#475569' : '#94a3b8'} strokeWidth="2" />
              <line x1="48" y1="205" x2="572" y2="205" stroke={isDark ? '#475569' : '#94a3b8'} strokeWidth="2" />
              {[0, 25, 50, 75, 100].map((pct) => {
                const y = 205 - (pct / 100) * 172;
                return (
                  <g key={pct}>
                    <line x1="48" y1={y} x2="572" y2={y} stroke={isDark ? '#1e293b' : '#e2e8f0'} strokeWidth="1" />
                    <text x="40" y={y + 4} textAnchor="end" fontSize="10" fill={isDark ? '#94a3b8' : '#64748b'}>
                      {modelId === 'population-ecology' ? `${pct * 10}` : `${pct}%`}
                    </text>
                  </g>
                );
              })}

              {/* Polyline */}
              {curveData.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  points={curveData.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
                />
              )}

              {/* Active Cursor Marker */}
              {modelId === 'enzyme-temp' && (
                <circle cx={48 + (tempC / 90) * 524} cy={205 - (currentEnzymeTemp / 100) * 172} r="6.5" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
              )}
              {modelId === 'enzyme-ph' && (
                <circle cx={48 + (phVal / 14) * 524} cy={205 - (currentEnzymePh / 100) * 172} r="6.5" fill="#6366f1" stroke="#ffffff" strokeWidth="2" />
              )}
              {modelId === 'photosynthesis-curve' && (
                <circle cx={48 + (lightPar / 1600) * 524} cy={205 - (currentPsRate / 100) * 172} r="6.5" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
              )}
            </svg>
          )}
        </div>
      </div>
    </div>
  );
};
