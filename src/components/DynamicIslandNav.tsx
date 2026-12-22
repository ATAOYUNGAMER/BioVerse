import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  Atom,
  BarChart3,
  BookOpen,
  Box,
  ChevronDown,
  Compass,
  Dna,
  FileSpreadsheet,
  GitBranch,
  Globe2,
  HeartPulse,
  Home,
  Leaf,
  Microscope,
  Moon,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  Sun,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { getLanguageMeta } from '../i18n/languages';
import type { UIKey } from '../i18n/translations';
import type { BiologySectionId } from '../types/bioverse';
import { BiyoAiLogo } from './BiyoAiLogo';

/**
 * Bağımsız ve tek noktadan kaldırılabilir Dinamik Ada (Dynamic Island) gezinme bileşeni.
 * Lise (9. sınıf), etkinlikler/laboratuvar ve genel biyoloji konu grupları tek sütunda
 * düzenli başlıklarla ayrılır.
 * Beğenilmezse Header.tsx içindeki `ENABLE_DYNAMIC_ISLAND_NAV` bayrağı `false` yapılarak
 * veya bu dosya silinerek klasik menüye anında dönülebilir.
 */

interface IslandLink {
  id: BiologySectionId;
  /** Alt bölüm kimliği (örn. grade9 içindeki sekme). */
  sub?: string;
  labelTr: string;
  labelEn: string;
  key?: UIKey;
  icon: React.ReactNode;
  accent?: string;
}

interface IslandGroup {
  id: string;
  titleTr: string;
  titleEn: string;
  section: 'school' | 'activities' | 'topics';
  items: IslandLink[];
}

const QUICK_DESTINATIONS: IslandLink[] = [
  { id: 'home', labelTr: 'Ana Sayfa', labelEn: 'Home', icon: <Home className="w-4 h-4" />, accent: 'text-sky-300' },
  { id: 'labs', labelTr: '3D Lab', labelEn: '3D Lab', icon: <Box className="w-4 h-4" />, accent: 'text-emerald-300' },
  { id: 'grade9', labelTr: '9. Sınıf TYMM', labelEn: 'Grade 9 TYMM', icon: <BookOpen className="w-4 h-4" />, accent: 'text-amber-300' },
  { id: 'viruses', labelTr: 'Virüsler', labelEn: 'Viruses', icon: <ShieldAlert className="w-4 h-4" />, accent: 'text-rose-300' },
];

const TOPIC_GROUPS: IslandGroup[] = [
  {
    id: 'grade9',
    titleTr: 'Lise · 9. Sınıf TYMM',
    titleEn: 'High School · Grade 9 TYMM',
    section: 'school',
    items: [
      { id: 'grade9', sub: 'lessons', labelTr: 'Dersler', labelEn: 'Lessons', icon: <BookOpen className="w-3.5 h-3.5" /> },
      { id: 'grade9', sub: 'test', labelTr: 'Sınav ve Test', labelEn: 'Exams & Tests', icon: <FileSpreadsheet className="w-3.5 h-3.5" /> },
      { id: 'grade9', sub: 'progress', labelTr: 'İlerleme', labelEn: 'Progress', icon: <BarChart3 className="w-3.5 h-3.5" /> },
    ],
  },
  {
    id: 'activities',
    titleTr: 'Etkinlikler ve Laboratuvar',
    titleEn: 'Activities & Lab',
    section: 'activities',
    items: [
      { id: 'grade9', sub: 'activities-3d', labelTr: '3D & Lab Etkinlikleri', labelEn: '3D & Lab Activities', icon: <Box className="w-3.5 h-3.5" /> },
      { id: 'grade9', sub: 'fun-learning', labelTr: 'Oyunlarla Öğren', labelEn: 'Fun Learning', icon: <Sparkles className="w-3.5 h-3.5" /> },
      { id: 'labs', labelTr: '3D Lab', labelEn: '3D Lab', icon: <Box className="w-3.5 h-3.5" /> },
    ],
  },
  {
    id: 'life',
    titleTr: 'Canlılar ve Yaşam',
    titleEn: 'Life & Organisms',
    section: 'topics',
    items: [
      { id: 'organisms', key: 'nav.organisms', labelTr: 'Canlılar', labelEn: 'Organisms', icon: <Microscope className="w-3.5 h-3.5" /> },
      { id: 'human-biology', key: 'nav.humanBiology', labelTr: 'İnsan Biyolojisi', labelEn: 'Human Biology', icon: <Activity className="w-3.5 h-3.5" /> },
      { id: 'ecology', key: 'nav.ecology', labelTr: 'Ekoloji', labelEn: 'Ecology', icon: <Leaf className="w-3.5 h-3.5" /> },
      { id: 'evolution', labelTr: 'Evrim Merkezi', labelEn: 'Evolution Center', icon: <GitBranch className="w-3.5 h-3.5" /> },
    ],
  },
  {
    id: 'molecular',
    titleTr: 'Hücre ve Moleküler',
    titleEn: 'Cell & Molecular',
    section: 'topics',
    items: [
      { id: 'biochemistry', key: 'nav.biochemistry', labelTr: 'Biyokimya', labelEn: 'Biochemistry', icon: <Atom className="w-3.5 h-3.5" /> },
      { id: 'genetics', key: 'nav.genetics', labelTr: 'Genetik', labelEn: 'Genetics', icon: <Dna className="w-3.5 h-3.5" /> },
      { id: 'viruses', labelTr: 'Virüsler', labelEn: 'Viruses', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
    ],
  },
  {
    id: 'culture',
    titleTr: 'Keşif ve Kültür',
    titleEn: 'Discovery & Culture',
    section: 'topics',
    items: [
      { id: 'scientists', labelTr: 'Bilim İnsanları', labelEn: 'Scientists', icon: <Users className="w-3.5 h-3.5" /> },
      { id: 'everyday-biology', labelTr: 'Günlük Biyoloji', labelEn: 'Everyday Biology', icon: <HeartPulse className="w-3.5 h-3.5" /> },
      { id: 'plant-care', labelTr: 'Bitki Bakımı', labelEn: 'Plant Care', icon: <Leaf className="w-3.5 h-3.5" /> },
      { id: 'discover', key: 'nav.discover', labelTr: 'Keşfet', labelEn: 'Discover', icon: <Compass className="w-3.5 h-3.5" /> },
      { id: 'tools', key: 'nav.tools', labelTr: 'Araçlar', labelEn: 'Tools', icon: <Wrench className="w-3.5 h-3.5" /> },
    ],
  },
];

const itemKey = (item: IslandLink) => `${item.id}:${item.sub ?? ''}`;

export const DynamicIslandNav: React.FC = () => {
  const { activeSection, selectedId, navigate, theme, toggleTheme, lang, setLanguageModalOpen, t, loc } = useBioverse();
  const [expanded, setExpanded] = useState(false);
  const langMeta = getLanguageMeta(lang);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const allItems: IslandLink[] = [
    ...QUICK_DESTINATIONS,
    ...TOPIC_GROUPS.flatMap((group) => group.items),
    { id: 'biyo-ai', key: 'nav.biyoAi', labelTr: 'Biyo AI', labelEn: 'Biyo AI', icon: <BiyoAiLogo className="w-4 h-4" />, accent: 'text-emerald-300' },
    { id: 'search', labelTr: 'Arama', labelEn: 'Search', icon: <Search className="w-4 h-4" /> },
    { id: 'settings', labelTr: 'Ayarlar', labelEn: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const currentItem = allItems.find((item) => item.id === activeSection) ?? QUICK_DESTINATIONS[0];
  const currentLabel = currentItem.key ? t(currentItem.key) : loc({ tr: currentItem.labelTr, en: currentItem.labelEn });

  const go = (id: BiologySectionId, sub?: string) => {
    navigate(id, sub ?? null);
    setExpanded(false);
  };

  const isItemActive = (item: IslandLink) =>
    activeSection === item.id && (item.sub ? selectedId === item.sub : item.id !== 'grade9' || !selectedId);

  return (
    <>
      {/* Kapalı Dinamik Ada Kapsülü */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-label={loc({ tr: 'Dinamik Ada Menüsü', en: 'Dynamic Island Menu' })}
        className="relative inline-flex items-center gap-1.5 sm:gap-3 rounded-full bg-gradient-to-b from-slate-900 via-[#070d1c] to-slate-950 text-white px-2.5 py-1.5 sm:px-4 sm:py-2 border border-white/15 ring-1 ring-inset ring-white/10 shadow-[0_8px_22px_-6px_rgba(2,6,23,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-sky-300/45 active:scale-95 touch-manipulation select-none cursor-pointer transition-[transform,border-color] duration-100 max-w-[min(172px,calc(100vw-228px))] sm:max-w-[280px]"
      >
        <span className="relative flex h-2 w-2 shrink-0 pointer-events-none">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <span className={`shrink-0 pointer-events-none ${currentItem.accent ?? 'text-emerald-300'}`}>{currentItem.icon}</span>
        <span className="text-[11px] sm:text-xs font-semibold tracking-tight truncate pointer-events-none">{currentLabel}</span>
        <span className="hidden sm:inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-300 pointer-events-none">
          {loc({ tr: 'Menü', en: 'Menu' })}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 shrink-0 pointer-events-none transition-transform duration-150 ${
            expanded ? 'rotate-180 text-emerald-300' : ''
          }`}
        />
      </button>

      {/* Genişlemiş Dinamik Ada Paneli (body portalı ile transform/sticky çakışmasından bağımsız) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {expanded && (
              <div className="fixed inset-0 z-50 flex items-start justify-center pt-2.5 px-4 sm:px-3 sm:pt-4">
                <motion.button
                  type="button"
                  aria-label={loc({ tr: 'Menüyü kapat', en: 'Close menu' })}
                  onClick={() => setExpanded(false)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="fixed inset-0 bg-slate-950/65 touch-manipulation"
                />

                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Bioverse Dynamic Island"
                  initial={{ opacity: 0, scale: 0.96, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -6 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="relative z-10 w-full max-w-md rounded-3xl bg-gradient-to-b from-[#0b1226] via-[#070d1c] to-slate-950 text-white border border-white/15 ring-1 ring-inset ring-white/10 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)] p-3.5 sm:p-5 space-y-3.5 max-h-[80vh] overflow-y-auto overscroll-contain"
                >
              {/* Üst Bar: Ada Başlığı ve Araçlar */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="text-[11px] font-bold tracking-wider uppercase text-slate-300 truncate">
                    Bioverse · {currentLabel}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => go('search')}
                    aria-label={t('nav.search')}
                    className="p-2 rounded-full bg-white/8 hover:bg-white/15 text-slate-200 transition"
                  >
                    <Search className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setExpanded(false);
                      setLanguageModalOpen(true);
                    }}
                    aria-label="Language"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/8 hover:bg-white/15 text-[11px] font-semibold text-slate-200 transition"
                  >
                    <Globe2 className="w-3.5 h-3.5" />
                    <span>{langMeta.code.toUpperCase()}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={theme === 'dark' ? t('common.lightTheme') : t('common.darkTheme')}
                    className="p-2 rounded-full bg-white/8 hover:bg-white/15 text-slate-200 transition"
                  >
                    {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => go('settings')}
                    aria-label={t('nav.settings')}
                    className="p-2 rounded-full bg-white/8 hover:bg-white/15 text-slate-200 transition"
                  >
                    <Settings className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    aria-label={loc({ tr: 'Kapat', en: 'Close' })}
                    className="p-2 rounded-full bg-white/12 hover:bg-white/20 text-white transition"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Hızlı Geçişler (Ana Sayfa, 3D Lab, 9. Sınıf, Virüsler) */}
              <div className="grid grid-cols-2 gap-1.5">
                {QUICK_DESTINATIONS.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go(item.id)}
                      className={`flex items-center gap-2 rounded-2xl px-3 py-2 text-start border transition-all duration-200 ${
                        active
                          ? 'bg-gradient-to-r from-sky-400/25 to-cyan-400/10 border-sky-300/50 text-white shadow-[0_10px_24px_-14px_rgba(56,189,248,0.8)]'
                          : 'bg-gradient-to-br from-white/[0.08] to-white/[0.03] border-white/10 text-slate-200 hover:border-sky-300/30 hover:from-white/[0.12] transition-colors'
                      }`}
                    >
                      <span className={`shrink-0 ${item.accent ?? 'text-emerald-300'}`}>{item.icon}</span>
                      <span className="text-[11px] font-semibold truncate">
                        {loc({ tr: item.labelTr, en: item.labelEn })}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Konu Grupları: tek sütunda Lise, Etkinlikler ve Genel Konular ayrılmış düzen */}
              <div className="space-y-2.5 pt-2.5 border-t border-white/10">
                {(['school', 'activities'] as const).map((section) =>
                  TOPIC_GROUPS.filter((group) => group.section === section).map((group) => (
                    <div key={group.id}>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 px-1">
                        {loc({ tr: group.titleTr, en: group.titleEn })}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => {
                          const active = isItemActive(item);
                          const label = item.key ? t(item.key) : loc({ tr: item.labelTr, en: item.labelEn });
                          return (
                            <button
                              key={itemKey(item)}
                              type="button"
                              onClick={() => go(item.id, item.sub)}
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium border transition ${
                                active
                                  ? 'bg-white text-slate-950 border-white font-semibold'
                                  : 'bg-white/[0.06] border-white/10 text-slate-200 hover:bg-sky-400/15 hover:border-sky-300/30 transition-colors'
                              }`}
                            >
                              {item.icon}
                              <span>{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )),
                )}

                <div className="space-y-2.5 pt-2.5 border-t border-white/10">
                  {TOPIC_GROUPS.filter((group) => group.section === 'topics').map((group) => (
                    <div key={group.id}>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 px-1">
                        {loc({ tr: group.titleTr, en: group.titleEn })}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => {
                          const active = isItemActive(item);
                          const label = item.key ? t(item.key) : loc({ tr: item.labelTr, en: item.labelEn });
                          return (
                            <button
                              key={itemKey(item)}
                              type="button"
                              onClick={() => go(item.id, item.sub)}
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium border transition ${
                                active
                                  ? 'bg-white text-slate-950 border-white font-semibold'
                                  : 'bg-white/[0.06] border-white/10 text-slate-200 hover:bg-sky-400/15 hover:border-sky-300/30 transition-colors'
                              }`}
                            >
                              {item.icon}
                              <span>{label}</span>
                            </button>
                          );
                        })}
                        {group.id === 'culture' && (
                          <button
                            type="button"
                            onClick={() => go('biyo-ai')}
                            className={`inline-flex items-center gap-1.5 rounded-full ps-1.5 pe-2.5 py-1 text-[11px] font-semibold border transition ${
                              activeSection === 'biyo-ai'
                                ? 'bg-white text-slate-950 border-white'
                                : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/25'
                            }`}
                          >
                            <BiyoAiLogo className="w-4 h-4" />
                            <span>{t('nav.biyoAi')}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
};
