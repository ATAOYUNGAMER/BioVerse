import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Atom,
  BookOpen,
  Box,
  HeartPulse,
  Microscope,
  RefreshCw,
  Search,
  Sparkles,
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { BIOLOGY_FACTS_OF_DAY } from '../data/domainsAndTools';
import { GRADE9_LESSONS } from '../data/grade9/lessons';
import { HUMAN_BODY_SYSTEMS } from '../data/humanSystems';
import { MOLECULES } from '../data/molecules';
import { ORGANISMS } from '../data/organisms';
import { SCIENTISTS, SCIENTIST_FIELDS } from '../data/scientists';
import type { BiologySectionId } from '../types/bioverse';
import { computeLevelFromXp } from '../utils/grade9Engine';
import { buildFlagshipLabs } from './home/homeBuilders';
import bioverseLogo from '../assets/images/bioverse-logo.jpg';

export const HomePage: React.FC = () => {
  const {
    navigate,
    setSearchQuery,
    recordSearch,
    grade9Progress,
    t,
    loc,
  } = useBioverse();

  const [heroSearch, setHeroSearch] = useState('');
  const [factOffset, setFactOffset] = useState(0);
  const [scientistPhotoUrl, setScientistPhotoUrl] = useState<string | null>(null);

  const now = new Date();
  const dayIndex = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / (1000 * 60 * 60 * 24));
  const activeFact = BIOLOGY_FACTS_OF_DAY[(dayIndex + factOffset) % BIOLOGY_FACTS_OF_DAY.length];

  const flagshipLabs = useMemo(() => buildFlagshipLabs(loc), [loc]);
  const levelInfo = useMemo(() => computeLevelFromXp(grade9Progress.xp), [grade9Progress.xp]);
  // Her takvim gününde farklı bir canlı gösterilir; seçim gün numarasına göre belirlenir.
  const heroOrganism = ORGANISMS.length > 0 ? ORGANISMS[dayIndex % ORGANISMS.length] : undefined;
  // Her takvim gününde farklı bir bilim insanı gösterilir.
  const scientistOfDay = SCIENTISTS.length > 0 ? SCIENTISTS[dayIndex % SCIENTISTS.length] : undefined;
  const scientistFieldLabel = scientistOfDay
    ? SCIENTIST_FIELDS.find((f) => f.id === scientistOfDay.fieldGroup)?.label
    : undefined;
  const scientistInitials = scientistOfDay
    ? scientistOfDay.name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('')
    : '';

  useEffect(() => {
    if (!scientistOfDay?.name) return;
    let active = true;
    const title = encodeURIComponent(scientistOfDay.name.replace(/\s+/g, '_'));
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { thumbnail?: { source?: string }; originalimage?: { source?: string } } | null) => {
        if (!active) return;
        const url = data?.originalimage?.source ?? data?.thumbnail?.source ?? null;
        setScientistPhotoUrl(url);
      })
      .catch(() => {
        if (active) setScientistPhotoUrl(null);
      });
    return () => {
      active = false;
    };
  }, [scientistOfDay?.name]);

  const quickLinks: Array<{
    id: BiologySectionId;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    tone: string;
  }> = [
    {
      id: 'organisms',
      title: t('nav.organisms'),
      subtitle: loc({ tr: `${ORGANISMS.length} kayıtlı tür`, en: `${ORGANISMS.length} cataloged species` }),
      icon: <Microscope className="w-5 h-5" />,
      tone: 'from-blue-600 to-cyan-500',
    },
    {
      id: 'human-biology',
      title: t('nav.humanBiology'),
      subtitle: loc({ tr: `${HUMAN_BODY_SYSTEMS.length} vücut sistemi`, en: `${HUMAN_BODY_SYSTEMS.length} body systems` }),
      icon: <Activity className="w-5 h-5" />,
      tone: 'from-rose-500 to-orange-400',
    },
    {
      id: 'biochemistry',
      title: t('nav.biochemistry'),
      subtitle: loc({ tr: `${MOLECULES.length} 3B molekül`, en: `${MOLECULES.length} 3D molecules` }),
      icon: <Atom className="w-5 h-5" />,
      tone: 'from-violet-600 to-fuchsia-500',
    },
    {
      id: 'everyday-biology',
      title: loc({ tr: 'Günlük Biyoloji', en: 'Everyday Biology' }),
      subtitle: loc({ tr: 'Gündelik süreçlerin bilimi', en: 'Science of daily physiology' }),
      icon: <HeartPulse className="w-5 h-5" />,
      tone: 'from-sky-500 to-teal-500',
    },
  ];

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(heroSearch);
    recordSearch(heroSearch);
    navigate('search');
  };

  return (
    <div className="space-y-5 sm:space-y-9 pb-12">
      {/* ============ 1. GİRİŞ ============ */}
      <section className="bio-card relative overflow-hidden rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-10">
        <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-blue-500/25 dark:bg-blue-500/25" aria-hidden="true" />
        <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-violet-500/15 dark:bg-violet-600/20" aria-hidden="true" />
        <div className="relative grid lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="bio-chip mb-3.5">
              <Sparkles className="w-3 h-3" />
              {loc({ tr: 'Biyoloji, fizik, kimya ve matematik — tek atlasta', en: 'Biology, physics, chemistry & math in one atlas' })}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold tracking-tight leading-[1.08] bio-text-gradient">
              {t('hero.title')}
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              {t('hero.subtitle')}
            </p>

            <form onSubmit={handleHeroSearch} className="mt-6 max-w-xl">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 p-1.5 rounded-[1.6rem] sm:rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.06] backdrop-blur-xl shadow-[0_18px_40px_-26px_rgba(37,99,235,0.55)] focus-within:border-blue-500/50 focus-within:ring-4 focus-within:ring-blue-500/10 transition">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute start-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder={t('hero.searchPlaceholder')}
                    className="w-full ps-11 pe-4 py-2.5 sm:py-3 rounded-full bg-transparent border-0 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bio-cta px-5 py-2.5 sm:py-3 rounded-full text-white font-semibold text-sm shrink-0"
                >
                  {t('hero.searchButton')}
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate('grade9')}
                className="bio-cta inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full text-white text-sm font-semibold"
              >
                <BookOpen className="w-4 h-4" />
                {t('hero.grade9Cta')}
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => navigate('labs', 'cell-3d')}
                className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl text-slate-800 dark:text-slate-100 text-sm font-semibold hover:border-blue-500/50 hover:shadow-[0_16px_34px_-22px_rgba(37,99,235,0.65)] transition-all"
              >
                <Box className="w-4 h-4" />
                {loc({ tr: '3D Laboratuvar', en: '3D Laboratory' })}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[290px] sm:max-w-[340px]">
              <div className="absolute -inset-4 rounded-[2.6rem] bg-gradient-to-br from-blue-500/35 via-cyan-400/20 to-violet-500/35 blur-2xl" aria-hidden="true" />
              <div className="relative aspect-square rounded-[2.2rem] sm:rounded-[2.6rem] overflow-hidden bg-[#081320] border border-white/15 ring-1 ring-white/10 shadow-[0_30px_70px_-24px_rgba(2,6,23,0.85)]">
                <img
                  src={bioverseLogo}
                  alt="Bioverse"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2. 9. SINIF & 3D LABORATUVAR ============ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="bio-card relative overflow-hidden lg:col-span-7 rounded-[2.1rem] sm:rounded-[2.6rem] p-4 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {loc({ tr: '9. Sınıf Biyoloji', en: 'Grade 9 Biology' })}
                </span>
                <h2 className="mt-1 text-[15px] sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {loc({ tr: 'Dersler, testler ve yazılılar', en: 'Lessons, tests and exams' })}
                </h2>
              </div>
              <span className="shrink-0 rounded-full bg-gradient-to-r from-blue-600/10 to-cyan-500/10 ring-1 ring-blue-500/20 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                {grade9Progress.xp} XP
              </span>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                <span>
                  {loc({ tr: `Seviye ${levelInfo.level}`, en: `Level ${levelInfo.level}` })} · {levelInfo.title}
                </span>
                <span className="tabular-nums font-medium">%{levelInfo.progressPct}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-600 dark:bg-blue-400 transition-all"
                  style={{ width: `${Math.max(3, Math.min(100, levelInfo.progressPct))}%` }}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                {
                  value: `${grade9Progress.watchedLessonIds.length}/${GRADE9_LESSONS.length}`,
                  label: loc({ tr: 'Ders', en: 'Lessons' }),
                },
                {
                  value: grade9Progress.completedActivityIds.length,
                  label: loc({ tr: 'Etkinlik', en: 'Activities' }),
                },
                {
                  value: grade9Progress.testHistory.length,
                  label: loc({ tr: 'Test', en: 'Tests' }),
                },
              ].map((s) => (
                <div key={s.label} className="rounded-[1.15rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-3 py-2">
                  <div className="text-sm sm:text-lg font-bold text-slate-900 dark:text-white tabular-nums leading-none">
                    {s.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => navigate('grade9')}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 -ms-2.5 text-sm font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-500/10 transition-colors"
            >
              {loc({ tr: '9. Sınıf Merkezini Aç', en: 'Open Grade 9 Hub' })}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div className="bio-card relative overflow-hidden lg:col-span-5 rounded-[2.1rem] sm:rounded-[2.6rem] p-4 sm:p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {loc({ tr: '3D Laboratuvarlar', en: '3D Laboratories' })}
            </span>
            <h2 className="mt-1 text-[15px] sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {loc({ tr: 'Etkileşimli modeller', en: 'Interactive models' })}
            </h2>
            <div className="mt-3 divide-y divide-slate-200 dark:divide-white/10">
              {flagshipLabs.slice(0, 3).map((lab) => (
                <button
                  key={lab.tabId}
                  type="button"
                  onClick={() => navigate('labs', lab.tabId)}
                  className="w-full flex items-center gap-2.5 sm:gap-3 py-2 sm:py-2.5 text-start group"
                >
                  <span className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full bg-gradient-to-br from-blue-600/15 to-cyan-500/15 ring-1 ring-blue-500/15 grid place-items-center text-blue-700 dark:text-blue-300 group-hover:from-blue-600 group-hover:to-cyan-500 group-hover:text-white group-hover:ring-transparent transition-all">
                    <Box className="w-4 h-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {lab.title}
                    </span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">{lab.badge}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition rtl:rotate-180" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => navigate('labs')}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 -ms-2.5 text-sm font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-500/10 transition-colors"
            >
              {loc({ tr: 'Tüm Laboratuvarlar', en: 'All Laboratories' })}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>

      {/* ============ 3. SADE HIZLI ERİŞİM ŞERİDİ ============ */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {quickLinks.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => navigate(item.id)}
            className="group bio-card bio-lift rounded-full p-2.5 pe-4 sm:pe-5 text-start flex items-center gap-3.5"
          >
            <span className={`w-11 h-11 shrink-0 rounded-full bg-gradient-to-br ${item.tone} text-white grid place-items-center shadow-[0_12px_26px_-12px_rgba(37,99,235,0.65)] ring-1 ring-white/20`}>
              {item.icon}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-slate-900 dark:text-white truncate">
                {item.title}
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {item.subtitle}
              </span>
            </span>
            <span className="shrink-0 w-8 h-8 rounded-full grid place-items-center bg-slate-900/[0.04] dark:bg-white/[0.06] text-slate-400 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-500 transition-colors">
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </span>
          </button>
        ))}
      </section>

      {/* ============ 4. GÜNÜN BİLİM İNSANI & GÜNÜN CANLISI ============ */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {scientistOfDay && (
          <button
            type="button"
            onClick={() => navigate('scientists', scientistOfDay.id)}
            className="group relative w-full h-full text-start bio-card bio-lift overflow-hidden flex flex-col rounded-[2.1rem] sm:rounded-[2.6rem] p-2.5 sm:p-3"
          >
            <div className="relative w-full h-48 sm:h-60 overflow-hidden rounded-[1.7rem] sm:rounded-[2.1rem] bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
              {scientistPhotoUrl ? (
                <>
                  <img
                    src={scientistPhotoUrl}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-2xl scale-125 opacity-40 saturate-150"
                  />
                  <img
                    src={scientistPhotoUrl}
                    alt={scientistOfDay.name}
                    onError={() => setScientistPhotoUrl(null)}
                    className="relative w-full h-full object-contain p-2 sm:p-3 drop-shadow-[0_18px_30px_rgba(2,6,23,0.55)] group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900/80 via-slate-900 to-cyan-950">
                  <span className="w-20 h-20 rounded-3xl bg-white/10 border border-white/15 text-white font-black text-2xl grid place-items-center backdrop-blur-md shadow-[0_18px_40px_-16px_rgba(37,99,235,0.8)]">
                    {scientistInitials}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" aria-hidden="true" />
              <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-slate-950/55 backdrop-blur-md ring-1 ring-white/15 text-[11px] font-medium text-white">
                {scientistOfDay.years}
              </span>
              <span className="absolute top-3 end-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/20 text-[10px] font-semibold uppercase tracking-wider text-sky-100">
                <Sparkles className="w-3 h-3 text-sky-300" />
                {loc({ tr: 'Günün Bilim İnsanı', en: 'Scientist of the Day' })}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div className="text-base sm:text-xl font-bold text-white truncate drop-shadow-sm">
                  {scientistOfDay.name}
                </div>
                <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-sky-200/90 truncate">
                  {loc(scientistFieldLabel)}
                </div>
              </div>
            </div>
            <div className="px-2.5 sm:px-3 pt-3.5 pb-2.5 flex-1 flex items-center justify-between gap-4">
              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                {loc(scientistOfDay.bio)}
              </p>
              <span className="shrink-0 w-9 h-9 rounded-full grid place-items-center bg-slate-900/[0.04] dark:bg-white/[0.06] text-slate-500 dark:text-slate-300 ring-1 ring-slate-900/[0.06] dark:ring-white/10 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-500 transition-colors">
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </span>
            </div>
          </button>
        )}

        {heroOrganism && (
          <button
            type="button"
            onClick={() => navigate('organisms', heroOrganism.id)}
            className="group relative w-full h-full text-start bio-card bio-lift overflow-hidden flex flex-col rounded-[2.1rem] sm:rounded-[2.6rem] p-2.5 sm:p-3"
          >
            <div className="relative w-full h-48 sm:h-60 overflow-hidden rounded-[1.7rem] sm:rounded-[2.1rem] bg-slate-950">
              <img
                src={heroOrganism.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-2xl scale-125 opacity-45 saturate-150"
              />
              <img
                src={heroOrganism.image}
                alt={heroOrganism.scientificName}
                className="relative w-full h-full object-contain p-1 group-hover:scale-[1.04] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" aria-hidden="true" />
              <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-slate-950/55 backdrop-blur-md ring-1 ring-white/15 text-[11px] font-medium italic text-white">
                {heroOrganism.scientificName}
              </span>
              <span className="absolute top-3 end-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/20 text-[10px] font-semibold uppercase tracking-wider text-sky-100">
                <Microscope className="w-3 h-3 text-sky-300" />
                {loc({ tr: 'Günün Canlısı', en: 'Organism of the Day' })}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div className="text-base sm:text-xl font-bold text-white truncate drop-shadow-sm">
                  {loc(heroOrganism.commonName)}
                </div>
              </div>
            </div>
            <div className="px-2.5 sm:px-3 pt-3.5 pb-2.5 flex-1 flex items-center justify-between gap-4">
              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                {loc(heroOrganism.summary)}
              </p>
              <span className="shrink-0 w-9 h-9 rounded-full grid place-items-center bg-slate-900/[0.04] dark:bg-white/[0.06] text-slate-500 dark:text-slate-300 ring-1 ring-slate-900/[0.06] dark:ring-white/10 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-500 transition-colors">
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </span>
            </div>
          </button>
        )}
      </section>

      {/* ============ 5. GÜNÜN KISA BİLGİSİ ============ */}
      <section className="bio-card relative overflow-hidden rounded-[2.1rem] sm:rounded-full ps-5 sm:ps-7 pe-5 sm:pe-7 py-5 sm:py-6 flex items-center justify-between gap-4">
        <div className="bio-orb -start-12 -top-20 h-48 w-48 bg-cyan-400/25 dark:bg-cyan-500/20" aria-hidden="true" />
        <div className="relative min-w-0 flex items-start sm:items-center gap-3.5">
          <span className="shrink-0 inline-flex w-11 h-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 text-white shadow-[0_14px_28px_-10px_rgba(37,99,235,0.75)] ring-1 ring-white/25">
            <Sparkles className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <span className="bio-chip mb-1.5">{t('home.factOfDay')}</span>
            <p className="text-[13px] sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {loc(activeFact)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setFactOffset((n) => n + 1)}
          aria-label={t('home.newRandom')}
          className="relative shrink-0 w-10 h-10 rounded-full grid place-items-center border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] text-slate-500 dark:text-slate-300 shadow-[0_10px_24px_-16px_rgba(37,99,235,0.6)] hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-300 hover:rotate-180 transition-all duration-300"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
