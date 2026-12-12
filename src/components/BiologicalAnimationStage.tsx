import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { pickLocalized, translateUI } from '../i18n/translations';
import { useTranslationStoreSnapshot } from '../i18n/translationStore';
import type { AnimationType, LocalizedString } from '../types/bioverse';
import { BioProcessesSvg } from './animations/BioProcessesSvg';
import { HumanSystemsSvg, type CirculationLoopMode } from './animations/HumanSystemsSvg';

const HUMAN_ANIMATION_TYPES = new Set<AnimationType>([
  'circulation',
  'respiration',
  'digestion',
  'nervous-impulse',
  'muscle-contraction',
  'skeletal-biomechanics',
  'endocrine-feedback',
  'excretory-nephron',
  'reproductive-meiosis',
  'immune-phagocytosis',
  'lymphatic-drainage',
  'integumentary-thermoregulation',
]);

const ANIMATION_BADGE_LABELS: Record<AnimationType, LocalizedString> = {
  circulation: {
    tr: 'ANATOMİK DOLAŞIM LABORATUVARI',
    en: 'ANATOMICAL CIRCULATION LAB',
    fa: 'آزمایشگاه آناتومیک گردش خون',
    ar: 'مختبر الدورة الدموية التشريحي',
  },
  respiration: {
    tr: 'SOLUNUM ANATOMİSİ SİMÜLASYONU',
    en: 'RESPIRATORY ANATOMY SIMULATION',
    fa: 'شبیه‌سازی آناتومی تنفس',
    ar: 'محاكاة تشريح التنفس',
  },
  digestion: {
    tr: 'SİNDİRİM ANATOMİSİ SİMÜLASYONU',
    en: 'DIGESTIVE ANATOMY SIMULATION',
    fa: 'شبیه‌سازی آناتومی گوارش',
    ar: 'محاكاة تشريح الهضم',
  },
  'nervous-impulse': {
    tr: 'NÖROANATOMİ VE İLETİM LABORATUVARI',
    en: 'NEUROANATOMY & CONDUCTION LAB',
    fa: 'آزمایشگاه نوروآناتومی و هدایت عصبی',
    ar: 'مختبر التشريح العصبي والتوصيل',
  },
  'muscle-contraction': {
    tr: 'KAS VE SARKOMER BİYOMEKANİĞİ',
    en: 'MUSCLE & SARCOMERE BIOMECHANICS',
    fa: 'بیومکانیک عضله و سارکومر',
    ar: 'الميكانيكا الحيوية للعضلات',
  },
  'skeletal-biomechanics': {
    tr: 'İSKELET VE OSTEON ANATOMİSİ',
    en: 'SKELETAL & OSTEON ANATOMY',
    fa: 'آناتومی اسکلت و استئون',
    ar: 'تشريح الهيكل العظمي',
  },
  'endocrine-feedback': {
    tr: 'ENDOKRİN EKSEN SİMÜLASYONU',
    en: 'ENDOCRINE AXIS SIMULATION',
    fa: 'شبیه‌سازی محور غدد درون‌ریز',
    ar: 'محاكاة المحور الصماوي',
  },
  'excretory-nephron': {
    tr: 'BÖBREK VE NEFRON FİLTRASYONU',
    en: 'RENAL & NEPHRON FILTRATION',
    fa: 'فیلتراسیون کلیه و نفرون',
    ar: 'الترشيح الكلوي والنيفرون',
  },
  'reproductive-meiosis': {
    tr: 'ÜREME ANATOMİSİ VE GAMETOGENEZ',
    en: 'REPRODUCTIVE ANATOMY & GAMETOGENESIS',
    fa: 'آناتومی تولیدمثل و گامت‌زایی',
    ar: 'تشريح التكاثر وتكوين الأمشاج',
  },
  'immune-phagocytosis': {
    tr: 'BAĞIŞIKLIK YANITI LABORATUVARI',
    en: 'IMMUNE RESPONSE LABORATORY',
    fa: 'آزمایشگاه پاسخ ایمنی',
    ar: 'مختبر الاستجابة المناعية',
  },
  'lymphatic-drainage': {
    tr: 'LENFATİK DRENAJ ANATOMİSİ',
    en: 'LYMPHATIC DRAINAGE ANATOMY',
    fa: 'آناتومی تخلیه لنفاوی',
    ar: 'تشريح التصريف اللمفاوي',
  },
  'integumentary-thermoregulation': {
    tr: 'DERİ VE TERMOREGÜLASYON',
    en: 'INTEGUMENTARY THERMOREGULATION',
    fa: 'تنظیم دما و آناتومی پوست',
    ar: 'التنظيم الحراري والجلد',
  },
  'bacteriophage-cycle': {
    tr: 'BAKTERİYOFAJ LİTİK DÖNGÜSÜ',
    en: 'BACTERIOPHAGE LYTIC CYCLE',
    fa: 'چرخه لیتیک باکتریوفاژ',
    ar: 'الدورة الحالة للعاثيات',
  },
  'enveloped-virus-cycle': {
    tr: 'ZARFLI VİRÜS REPLİKASYONU',
    en: 'ENVELOPED VIRUS REPLICATION',
    fa: 'تکثیر ویروس پوشش‌دار',
    ar: 'تضاعف الفيروس المغلف',
  },
  'binary-fission': {
    tr: 'PROKARYOT İKİYE BÖLÜNME',
    en: 'PROKARYOTIC BINARY FISSION',
    fa: 'تقسیم دوتایی پروکاریوتی',
    ar: 'الانشطار الثنائي البدائيات',
  },
  mitosis: {
    tr: 'MİTOZ BÖLÜNME EVRELERİ',
    en: 'MITOTIC CELL DIVISION',
    fa: 'مراحل تقسیم میتوز',
    ar: 'مراحل الانقسام المتساوي',
  },
  photosynthesis: {
    tr: 'KLOROPLAST VE FOTOSENTEZ',
    en: 'CHLOROPLAST PHOTOSYNTHESIS',
    fa: 'فتوسنتز در کلروپلاست',
    ar: 'البناء الضوئي في البلاستيدة',
  },
  'fish-gills': {
    tr: 'SOLUNGAÇ TERS AKIM DEĞİŞİMİ',
    en: 'GILL COUNTERCURRENT EXCHANGE',
    fa: 'تبادل جریان متقابل آبشش',
    ar: 'التبادل المعاكس في الخياشيم',
  },
  'bird-respiration': {
    tr: 'KUŞLARDA TEK YÖNLÜ SOLUNUM',
    en: 'AVIAN UNIDIRECTIONAL AIRFLOW',
    fa: 'تنفس یک‌طرفه در پرندگان',
    ar: 'التنفس أحادي الاتجاه في الطيور',
  },
  'insect-trachea': {
    tr: 'BÖCEK TRAKE SİSTEMİ',
    en: 'INSECT TRACHEAL SYSTEM',
    fa: 'سیستم نایی در حشرات',
    ar: 'الجهاز القصبي في الحشرات',
  },
  'dna-replication': {
    tr: 'YARI KORUNUMLU DNA REPLİKASYONU',
    en: 'SEMICONSERVATIVE DNA REPLICATION',
    fa: 'همانندسازی DNA',
    ar: 'تضاعف DNA شبه المحافظ',
  },
  'transcription-translation': {
    tr: 'TRANSKRİPSİYON VE TRANSLASYON',
    en: 'TRANSCRIPTION & TRANSLATION',
    fa: 'رونویسی و ترجمه',
    ar: 'النسخ والترجمة الجزيئية',
  },
  'membrane-transport': {
    tr: 'HÜCRE ZARI TAŞINIM MEKANİZMALARI',
    en: 'MEMBRANE TRANSPORT & ATP PUMPS',
    fa: 'انتقال از عرض غشا',
    ar: 'النقل عبر الغشاء البلازمي',
  },
  'cellular-respiration': {
    tr: 'GLİKOLİZ, KREBS VE ETS SOLUNUMU',
    en: 'CELLULAR RESPIRATION & ATP SYNTHESIS',
    fa: 'تنفس سلولی و تولید ATP',
    ar: 'التنفس الخلوي وتكوين ATP',
  },
  apoptosis: {
    tr: 'PROGRAMLI HÜCRE ÖLÜMÜ (APOPTOZ)',
    en: 'PROGRAMMED CELL DEATH (APOPTOSIS)',
    fa: 'آپوپتوز (مرگ برنامه‌ریزی‌شده)',
    ar: 'الموت الخلوي المبرمج',
  },
  'plant-xylem-phloem': {
    tr: 'BİTKİSEL KSİLEM VE FLOEM TAŞINIMI',
    en: 'PLANT XYLEM & PHLOEM TRANSPORT',
    fa: 'ترابری آوند چوبی و آبکش',
    ar: 'النقل في الخشب واللحاء',
  },
  'stomata-transpiration': {
    tr: 'STOMA AÇILIP KAPANMASI VE TERLEME',
    en: 'STOMATAL CONTROL & TRANSPIRATION',
    fa: 'کنترل روزنه و تعرق',
    ar: 'حركة الثغور والنتح',
  },
  'biofilm-antibiotic': {
    tr: 'MİKROBİYAL BİYOFİLM VE DİRENÇ',
    en: 'BACTERIAL BIOFILM & EPS BARRIER',
    fa: 'بیوفیلم باکتریایی و مقاومت',
    ar: 'الأغشية الحيوية والمقاومة',
  },
};

export interface SimulationStepItem {
  step: number;
  title: LocalizedString;
  description: LocalizedString;
  organId?: string;
}

interface BiologicalAnimationStageProps {
  animationType: AnimationType;
  title: string;
  lang: string;
  steps?: SimulationStepItem[];
  selectedOrganId?: string | null;
  onSelectOrgan?: (organId: string) => void;
  circulationLoop?: CirculationLoopMode;
  onChangeCirculationLoop?: (mode: CirculationLoopMode) => void;
  autoPlay?: boolean;
  isDark?: boolean;
}

export const BiologicalAnimationStage: React.FC<BiologicalAnimationStageProps> = ({
  animationType,
  title,
  lang,
  steps,
  selectedOrganId,
  onSelectOrgan,
  circulationLoop,
  onChangeCirculationLoop,
  autoPlay = true,
  isDark,
}) => {
  useTranslationStoreSnapshot();
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [speed, setSpeed] = useState<number>(1);
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [stepMode, setStepMode] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [phase, setPhase] = useState(0.15);
  const [internalLoop, setInternalLoop] = useState<CirculationLoopMode>('all');

  const activeLoop = circulationLoop ?? internalLoop;
  const handleLoopChange = (mode: CirculationLoopMode) => {
    setInternalLoop(mode);
    onChangeCirculationLoop?.(mode);
  };

  const resolvedDark =
    typeof isDark === 'boolean'
      ? isDark
      : typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    setStepMode(false);
    setActiveStepIndex(0);
    setPhase(0.15);
    setIsPlaying(autoPlay);
    lastTimeRef.current = null;
  }, [animationType, autoPlay]);

  useEffect(() => {
    if (!isPlaying || stepMode) {
      lastTimeRef.current = null;
      return;
    }

    let raf = 0;
    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = (now - lastTimeRef.current) / 1000;
      if (dt >= 0.032) {
        lastTimeRef.current = now;
        setPhase((prev) => (prev + dt * 0.22 * speed) % 1);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, speed, stepMode]);

  const handleRestart = () => {
    setStepMode(false);
    setActiveStepIndex(0);
    setPhase(0);
    setIsPlaying(true);
  };

  const goStep = (delta: number) => {
    if (!steps || steps.length === 0) return;
    const nextIdx = (activeStepIndex + delta + steps.length) % steps.length;
    setStepMode(true);
    setIsPlaying(false);
    setActiveStepIndex(nextIdx);
    setPhase((nextIdx + 0.5) / steps.length);
    if (steps[nextIdx].organId && onSelectOrgan) {
      onSelectOrgan(steps[nextIdx].organId!);
    }
  };

  const isHumanSystem = HUMAN_ANIMATION_TYPES.has(animationType);
  const badgeText = pickLocalized(ANIMATION_BADGE_LABELS[animationType], lang);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            {badgeText}
          </span>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h4>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (stepMode) {
                setStepMode(false);
                setIsPlaying(true);
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 dark:bg-emerald-600 text-white hover:bg-slate-800 dark:hover:bg-emerald-500 transition"
          >
            {isPlaying && !stepMode ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying && !stepMode ? translateUI(lang, 'common.pause') : translateUI(lang, 'common.play')}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {translateUI(lang, 'common.restart')}
          </button>

          <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
            {[0.5, 1, 1.5, 2].map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpeed(sp)}
                className={`px-2 py-1.5 text-xs font-mono transition ${
                  speed === sp
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowAnnotations((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
              showAnnotations
                ? 'border-sky-500/60 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {showAnnotations ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {translateUI(lang, 'common.annotations')}
          </button>

          {steps && steps.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const next = !stepMode;
                setStepMode(next);
                if (next) {
                  setIsPlaying(false);
                  setPhase((activeStepIndex + 0.5) / steps.length);
                  if (steps[activeStepIndex]?.organId && onSelectOrgan) {
                    onSelectOrgan(steps[activeStepIndex].organId!);
                  }
                } else {
                  setIsPlaying(true);
                }
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                stepMode
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
              }`}
            >
              {translateUI(lang, 'common.stepByStep')}
            </button>
          )}
        </div>
      </div>

      {/* Circulation Dual-Loop Switcher (Pulmonary / Systemic / Double) */}
      {animationType === 'circulation' && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {translateUI(lang, 'human.anatomyLab')}
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5">
            {(
              [
                { id: 'all', labelKey: 'human.circAll' },
                { id: 'pulmonary', labelKey: 'human.circPulmonary' },
                { id: 'systemic', labelKey: 'human.circSystemic' },
              ] as const
            ).map((opt) => {
              const active = activeLoop === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleLoopChange(opt.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                    active
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {translateUI(lang, opt.labelKey)}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div
        className={`w-full ${
          isHumanSystem
            ? 'aspect-[10/7] max-h-[440px] bg-slate-50 dark:bg-[#070d19]'
            : 'aspect-[16/9] max-h-[340px] bg-slate-950'
        }`}
      >
        {isHumanSystem ? (
          <HumanSystemsSvg
            type={animationType}
            phase={phase}
            showAnnotations={showAnnotations}
            selectedOrganId={selectedOrganId}
            onSelectOrgan={onSelectOrgan}
            lang={lang}
            circulationLoop={activeLoop}
            isDark={resolvedDark}
          />
        ) : (
          <BioProcessesSvg type={animationType} phase={phase} showAnnotations={showAnnotations} lang={lang} />
        )}
      </div>

      {steps && steps.length > 0 && (
        <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
                {activeStepIndex + 1} / {steps.length}
              </span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                {pickLocalized(steps[activeStepIndex].title, lang)}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goStep(-1)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <SkipBack className="w-3.5 h-3.5" />
                {translateUI(lang, 'common.prevStep')}
              </button>
              <button
                type="button"
                onClick={() => goStep(1)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                {translateUI(lang, 'common.nextStep')}
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
            {pickLocalized(steps[activeStepIndex].description, lang)}
          </p>
        </div>
      )}
    </div>
  );
};
