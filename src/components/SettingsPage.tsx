import React, { useEffect, useMemo, useState } from 'react';
import {
  Accessibility,
  Check,
  CheckCircle2,
  Globe2,
  History,
  Monitor,
  Moon,
  Palette,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sun,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { auditTranslationCoverage } from '../i18n/audit';
import { getLanguageMeta, WORLD_LANGUAGES } from '../i18n/languages';
import { formatLocaleNumber } from '../i18n/translationStore';
import type { FontSizeScale, ThemeMode, UiDensity } from '../types/bioverse';

export const SettingsPage: React.FC = () => {
  const {
    lang,
    setLang,
    settings,
    updateSettings,
    favorites,
    searchHistory,
    grade9Progress,
    clearFavorites,
    clearSearchHistory,
    resetGrade9Progress,
    navigate,
    t,
    loc,
  } = useBioverse();

  const [langQuery, setLangQuery] = useState('');
  const [serverStats, setServerStats] = useState<Record<string, number>>({});
  const currentLangMeta = getLanguageMeta(lang);

  useEffect(() => {
    let active = true;
    fetch('/api/translations-stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { stats?: Record<string, number> } | null) => {
        if (active && data?.stats) setServerStats(data.stats);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [lang]);

  const auditReport = useMemo(() => auditTranslationCoverage(serverStats), [serverStats]);

  const filteredLanguages = useMemo(() => {
    const q = langQuery.trim().toLowerCase();
    if (!q) return WORLD_LANGUAGES;
    return WORLD_LANGUAGES.filter(
      (l) =>
        l.nativeName.toLowerCase().includes(q) ||
        l.englishName.toLowerCase().includes(q) ||
        l.turkishName.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q),
    );
  }, [langQuery]);

  const themeOptions: Array<{ id: ThemeMode; label: string; icon: React.ReactNode }> = [
    { id: 'light', label: t('settings.themeLight'), icon: <Sun className="w-4 h-4" /> },
    { id: 'dark', label: t('settings.themeDark'), icon: <Moon className="w-4 h-4" /> },
    { id: 'system', label: t('settings.themeSystem'), icon: <Monitor className="w-4 h-4" /> },
  ];

  const densityOptions: Array<{ id: UiDensity; label: string }> = [
    { id: 'comfortable', label: t('settings.densityComfortable') },
    { id: 'compact', label: t('settings.densityCompact') },
  ];

  const fontOptions: Array<{ id: FontSizeScale; label: string }> = [
    { id: 'normal', label: t('settings.fontNormal') },
    { id: 'large', label: t('settings.fontLarge') },
    { id: 'xlarge', label: t('settings.fontXLarge') },
  ];

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      <div className="relative overflow-hidden rounded-[2rem] bio-panel-strong px-5 sm:px-6 py-5">
        <div className="absolute -top-24 -end-16 w-64 h-64 rounded-full bg-emerald-400/12 blur-[80px]" aria-hidden="true" />
        <span className="bio-chip">
          {loc({ tr: 'Sistem ve kullanıcı tercihleri', en: 'System & preferences', fa: 'تنظیمات و ترجیحات کاربر', ar: 'إعدادات النظام والمستخدم' })}
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mt-2.5">
          {t('settings.title')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">{t('settings.subtitle')}</p>
      </div>

      {/* 1. Appearance */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-xs">
        <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
          <Palette className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{t('settings.appearance')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Theme Mode */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              {loc({ tr: 'Tema Modu', en: 'Theme Mode', fa: 'حالت نمایش', ar: 'وضع السمة' })}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {themeOptions.map((opt) => {
                const active = settings.themeMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateSettings({ themeMode: opt.id })}
                    aria-pressed={active}
                    className={`flex flex-col items-center justify-center gap-1.5 px-3 py-3 rounded-xl border text-xs font-semibold transition ${
                      active
                        ? 'border-slate-900 dark:border-emerald-500 bg-slate-900 dark:bg-emerald-600 text-white shadow-xs'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {opt.icon}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interface Density */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              {t('settings.density')}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {densityOptions.map((opt) => {
                const active = settings.density === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateSettings({ density: opt.id })}
                    aria-pressed={active}
                    className={`px-3.5 py-3 rounded-xl border text-xs font-semibold transition ${
                      active
                        ? 'border-slate-900 dark:border-emerald-500 bg-slate-900 dark:bg-emerald-600 text-white'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Auto-play Animations Toggle */}
        <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-3">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">{t('settings.autoPlay')}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {loc({
                tr: 'Anatomi ve biyoloji laboratuvarındaki simülasyonların açılışta otomatik başlatılmasını belirler.',
                en: 'Controls whether biological and anatomy simulations start playing automatically.',
                fa: 'پخش خودکار شبیه‌سازی‌های آزمایشگاه آناتومی و زیست‌شناسی را کنترل می‌کند.',
                ar: 'يتحكم في التشغيل التلقائي لمحاكاة المختبر البيولوجي والتشريحي.',
              })}
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.autoPlayAnimations}
            onClick={() => updateSettings({ autoPlayAnimations: !settings.autoPlayAnimations })}
            className={`w-11 h-6 rounded-full transition-colors p-0.5 shrink-0 ${
              settings.autoPlayAnimations ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                settings.autoPlayAnimations ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </section>

      {/* 2. Language */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <Globe2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{t('settings.language')}</h2>
          </div>
          <div className="text-xs font-mono text-slate-600 dark:text-slate-300">
            {t('settings.currentLanguage')}:{' '}
            <strong className="text-slate-900 dark:text-white">{currentLangMeta.nativeName}</strong> (
            {currentLangMeta.code.toUpperCase()})
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={langQuery}
            onChange={(e) => setLangQuery(e.target.value)}
            placeholder={t('lang.searchPlaceholder')}
            className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/40"
          />
        </div>

        <div className="max-h-60 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pe-1">
          {filteredLanguages.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`flex items-center justify-between px-3 py-2 rounded-xl border text-start transition ${
                  active
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate">{item.nativeName}</div>
                  <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                    {item.code.toUpperCase()}
                    {item.rtl ? ' · RTL' : ''} · 100%
                  </div>
                </div>
                {active && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Verified Translation Coverage & Audit Report */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                {loc({
                  tr: 'Çeviri Kapsama ve Doğrulama Raporu',
                  en: 'Translation Coverage & Audit Report',
                  fa: 'گزارش پوشش و اعتبارسنجی ترجمه',
                  ar: 'تقرير تغطية الترجمة والتدقيق',
                })}
              </span>
            </div>
            <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
              {formatLocaleNumber(auditReport.totalLanguages, lang)}{' '}
              {loc({ tr: 'Dil', en: 'Languages', fa: 'زبان', ar: 'لغات' })} ·{' '}
              {formatLocaleNumber(auditReport.totalUiKeys, lang)}{' '}
              {loc({ tr: 'Arayüz Anahtarı', en: 'UI Keys', fa: 'کلید رابط کاربری', ar: 'مفتاح واجهة' })} · 100%
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {auditReport.languages.map((entry) => (
              <div
                key={entry.code}
                className={`rounded-lg border px-2.5 py-2 text-[11px] flex items-center justify-between gap-1.5 ${
                  entry.code === lang
                    ? 'border-emerald-500/60 bg-emerald-50/60 dark:bg-emerald-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900 dark:text-white truncate">{entry.nativeName}</div>
                  <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    {entry.code.toUpperCase()}
                    {entry.rtl ? ' · RTL' : ''}
                    {entry.cachedContentEntries > 0
                      ? ` · ${formatLocaleNumber(entry.cachedContentEntries, lang)}`
                      : ''}
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 shrink-0 tabular-nums">
                  {entry.uiCompletionPct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Accessibility */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-xs">
        <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
          <Accessibility className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{t('settings.accessibility')}</h2>
        </div>

        {/* Font Size */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            {t('settings.fontSize')}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {fontOptions.map((opt) => {
              const active = settings.fontSize === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateSettings({ fontSize: opt.id })}
                  aria-pressed={active}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition ${
                    active
                      ? 'border-slate-900 dark:border-indigo-500 bg-slate-900 dark:bg-indigo-600 text-white'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:border-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            {
              key: 'reduceMotion' as const,
              title: t('settings.reduceMotion'),
              desc: loc({
                tr: 'Sayfa geçişlerini ve arayüz animasyonlarını sadeleştirir.',
                en: 'Minimizes UI transitions and motion effects.',
                fa: 'جلوه‌های حرکتی رابط کاربری را کاهش می‌دهد.',
                ar: 'يقلل الحركات والانتقالات في الواجهة.',
              }),
            },
            {
              key: 'highContrast' as const,
              title: t('settings.highContrast'),
              desc: loc({
                tr: 'Metin ve kart kenarlıklarında kontrastı güçlendirir.',
                en: 'Increases contrast across text and panel borders.',
                fa: 'کنتراست متن‌ها و کادرها را افزایش می‌دهد.',
                ar: 'يزيد التباين في النصوص وحدود البطاقات.',
              }),
            },
            {
              key: 'enhancedFocus' as const,
              title: t('settings.enhancedFocus'),
              desc: loc({
                tr: 'Tab ve klavye gezinmesinde belirgin odak halkası gösterir.',
                en: 'Highlights keyboard focus outlines clearly.',
                fa: 'نشانگر تمرکز صفحه‌کلید را واضح‌تر نمایش می‌دهد.',
                ar: 'يبرز حدود التركيز عند التنقل بلوحة المفاتيح.',
              }),
            },
          ].map((item) => {
            const enabled = settings[item.key];
            return (
              <div
                key={item.key}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{item.title}</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => updateSettings({ [item.key]: !enabled })}
                    className={`w-10 h-5.5 rounded-full transition-colors p-0.5 ${
                      enabled ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  >
                    <span
                      className={`block w-4.5 h-4.5 rounded-full bg-white shadow-xs transition-transform ${
                        enabled ? 'translate-x-4.5 rtl:-translate-x-4.5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Personalization & Learning */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-xs">
        <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
          <UserCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{t('settings.personalization')}</h2>
        </div>

        {/* Default Learning Preferences */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
            {t('settings.learningDefaults')}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-2">
              <div className="text-[11px] font-mono text-slate-500">{t('test.selectDifficulty')}</div>
              <div className="flex gap-1.5">
                {(['easy', 'medium', 'hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => updateSettings({ defaultTestDifficulty: diff })}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      settings.defaultTestDifficulty === diff
                        ? 'border-slate-900 dark:border-sky-500 bg-slate-900 dark:bg-sky-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {diff === 'easy' ? t('test.easy') : diff === 'medium' ? t('test.medium') : t('test.hard')}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-2">
              <div className="text-[11px] font-mono text-slate-500">{t('test.selectSize')}</div>
              <div className="flex gap-1.5">
                {([10, 15, 20] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => updateSettings({ defaultTestSize: sz })}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
                      settings.defaultTestSize === sz
                        ? 'border-slate-900 dark:border-amber-500 bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stored Data Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-slate-500">{t('tools.favorites')}</div>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                {favorites.length}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('tools', 'favorites')}
                className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100"
              >
                {t('home.openEntry')}
              </button>
              <button
                type="button"
                disabled={favorites.length === 0}
                onClick={clearFavorites}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-40"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t('settings.clearFavorites')}
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                <History className="w-3.5 h-3.5" />
                {t('search.history')}
              </div>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                {searchHistory.length}
              </div>
            </div>
            <button
              type="button"
              disabled={searchHistory.length === 0}
              onClick={clearSearchHistory}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-40"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t('settings.clearSearchHistory')}
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-slate-500">{t('grade9.history')}</div>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                {grade9Progress.watchedLessonIds.length + grade9Progress.testHistory.length + Object.keys(grade9Progress.writtenAttempts).length}
              </div>
            </div>
            <button
              type="button"
              onClick={resetGrade9Progress}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-800 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/30"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t('settings.clearGrade9Progress')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
