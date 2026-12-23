import React, { useEffect, useRef, useState } from 'react';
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
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { getLanguageMeta } from '../i18n/languages';
import type { UIKey } from '../i18n/translations';
import type { BiologySectionId } from '../types/bioverse';
import { BiyoAiLogo } from './BiyoAiLogo';

/**
 * Masaüstü (md+) için MacBook Ultra konseptinden esinlenen uzun Dinamik Ada gezinme çubuğu.
 * Çubuk görsel olarak iki tarafa ayrılmıştır: sol taraf lise ders içerikleri
 * (9. sınıf, canlılar, hücre, virüsler), sağ taraf etkinlikler, laboratuvarlar ve
 * keşif/kültür bağlantıları. İki taraf ince bir çizgiyle ayrılır.
 * Beğenilmezse Header.tsx içindeki `ENABLE_DESKTOP_MAC_ISLAND` bayrağı `false` yapılarak
 * veya bu dosya silinerek klasik masaüstü menüye anında dönülebilir.
 */
const ENABLE_EXPANDING_ISLAND_SUBMENU = true;

interface NavItem {
  id: BiologySectionId;
  /** Alt bölüm kimliği (örn. grade9 içindeki sekme). */
  sub?: string;
  key?: UIKey;
  labelTr: string;
  labelEn: string;
  icon: React.ReactNode;
}

interface NavGroup {
  id: 'grade9' | 'life' | 'molecular' | 'culture' | 'activities';
  labelTr: string;
  labelEn: string;
  shortTr: string;
  shortEn: string;
  items: NavItem[];
}

const ICON = 'w-4 h-4 xl:w-[18px] xl:h-[18px]';

/** Sol taraf: lise ders içerikleri. */
const LISE_GROUPS: NavGroup[] = [
  {
    id: 'grade9',
    labelTr: '9. Sınıf TYMM',
    labelEn: 'Grade 9 TYMM',
    shortTr: '9. Sınıf TYMM',
    shortEn: 'Grade 9 TYMM',
    items: [
      { id: 'grade9', sub: 'lessons', labelTr: 'Dersler', labelEn: 'Lessons', icon: <BookOpen className={ICON} /> },
      { id: 'grade9', sub: 'test', labelTr: 'Sınav ve Test', labelEn: 'Exams & Tests', icon: <FileSpreadsheet className={ICON} /> },
      { id: 'grade9', sub: 'progress', labelTr: 'İlerleme', labelEn: 'Progress', icon: <BarChart3 className={ICON} /> },
    ],
  },
  {
    id: 'life',
    labelTr: 'Canlılar ve Yaşam',
    labelEn: 'Life & Organisms',
    shortTr: 'Canlılar',
    shortEn: 'Life',
    items: [
      { id: 'organisms', key: 'nav.organisms', labelTr: 'Canlılar', labelEn: 'Organisms', icon: <Microscope className={ICON} /> },
      { id: 'human-biology', key: 'nav.humanBiology', labelTr: 'İnsan Biyolojisi', labelEn: 'Human Biology', icon: <Activity className={ICON} /> },
      { id: 'ecology', key: 'nav.ecology', labelTr: 'Ekoloji', labelEn: 'Ecology', icon: <Leaf className={ICON} /> },
      { id: 'evolution', labelTr: 'Evrim Merkezi', labelEn: 'Evolution Center', icon: <GitBranch className={ICON} /> },
    ],
  },
  {
    id: 'molecular',
    labelTr: 'Hücre ve Moleküler',
    labelEn: 'Cell & Molecular',
    shortTr: 'Hücre',
    shortEn: 'Cell',
    items: [
      { id: 'biochemistry', key: 'nav.biochemistry', labelTr: 'Biyokimya', labelEn: 'Biochemistry', icon: <Atom className={ICON} /> },
      { id: 'genetics', key: 'nav.genetics', labelTr: 'Genetik', labelEn: 'Genetics', icon: <Dna className={ICON} /> },
    ],
  },
];

const LISE_DIRECT_LINKS: NavItem[] = [
  { id: 'viruses', labelTr: 'Virüsler', labelEn: 'Viruses', icon: <ShieldAlert className={ICON} /> },
];

/** Sağ taraf: etkinlikler, laboratuvarlar, keşif ve araçlar. */
const EXTRA_GROUPS: NavGroup[] = [
  {
    id: 'activities',
    labelTr: 'Etkinlikler',
    labelEn: 'Activities',
    shortTr: 'Etkinlik',
    shortEn: 'Activities',
    items: [
      { id: 'grade9', sub: 'activities-3d', labelTr: '3D & Lab Etkinlikleri', labelEn: '3D & Lab Activities', icon: <Box className={ICON} /> },
      { id: 'grade9', sub: 'fun-learning', labelTr: 'Oyunlarla Öğren', labelEn: 'Fun Learning', icon: <Sparkles className={ICON} /> },
      { id: 'labs', labelTr: '3D Lab', labelEn: '3D Lab', icon: <Box className={ICON} /> },
    ],
  },
  {
    id: 'culture',
    labelTr: 'Keşif ve Kültür',
    labelEn: 'Discovery & Culture',
    shortTr: 'Keşif',
    shortEn: 'Discover',
    items: [
      { id: 'scientists', labelTr: 'Bilim İnsanları', labelEn: 'Scientists', icon: <Users className={ICON} /> },
      { id: 'everyday-biology', labelTr: 'Günlük Biyoloji', labelEn: 'Everyday Biology', icon: <HeartPulse className={ICON} /> },
      { id: 'plant-care', labelTr: 'Bitki Bakımı', labelEn: 'Plant Care', icon: <Leaf className={ICON} /> },
      { id: 'discover', key: 'nav.discover', labelTr: 'Keşfet', labelEn: 'Discover', icon: <Compass className={ICON} /> },
      { id: 'tools', key: 'nav.tools', labelTr: 'Araçlar', labelEn: 'Tools', icon: <Wrench className={ICON} /> },
    ],
  },
];

const ALL_GROUPS: NavGroup[] = [...LISE_GROUPS, ...EXTRA_GROUPS];

/** Sağ taraftaki grupların yanında doğrudan gösterilen bağlantılar (örn. Biyo AI). */
const EXTRA_DIRECT_LINKS: NavItem[] = [
  { id: 'biyo-ai', key: 'nav.biyoAi', labelTr: 'Biyo AI', labelEn: 'Biyo AI', icon: <BiyoAiLogo className={ICON} /> },
];

const itemKey = (item: NavItem) => `${item.id}:${item.sub ?? ''}`;

export const DesktopMacIslandNav: React.FC = () => {
  const { activeSection, selectedId, navigate, theme, toggleTheme, lang, setLanguageModalOpen, t, loc } = useBioverse();
  const [openGroup, setOpenGroup] = useState<NavGroup['id'] | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const langMeta = getLanguageMeta(lang);

  useEffect(() => {
    if (!openGroup) return;
    const onPointerDown = (event: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(event.target as Node)) {
        setOpenGroup(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenGroup(null);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openGroup]);

  const go = (id: BiologySectionId, sub?: string) => {
    navigate(id, sub ?? null);
    setOpenGroup(null);
  };

  const activePillId: string | null = openGroup
    ? `group-${openGroup}`
    : activeSection === 'home'
      ? 'home'
      : [...LISE_DIRECT_LINKS, ...EXTRA_DIRECT_LINKS, ...EXTRA_GROUPS.find((g) => g.id === 'activities')!.items].some((l) => l.id === activeSection)
        ? activeSection
        : ALL_GROUPS.find((g) => g.items.some((item) => item.id === activeSection))
          ? `group-${ALL_GROUPS.find((g) => g.items.some((item) => item.id === activeSection))!.id}`
          : null;

  const pillBtn = (active: boolean) =>
    `relative z-10 shrink-0 inline-flex items-center gap-1 2xl:gap-1.5 rounded-full px-2 xl:px-2.5 2xl:px-3.5 py-2 text-sm xl:text-base font-medium whitespace-nowrap transition-all duration-200 ${
      active
        ? 'text-slate-950 font-semibold'
        : 'text-slate-200/90 hover:text-white hover:bg-white/10 hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]'
    }`;

  const activeGroupObj = openGroup ? ALL_GROUPS.find((g) => g.id === openGroup) ?? null : null;

  const isItemActive = (item: NavItem) =>
    activeSection === item.id && (item.sub ? selectedId === item.sub : item.id !== 'grade9' || !selectedId);

  const renderGroupButton = (group: NavGroup) => {
    const isOpen = openGroup === group.id;
    const highlighted = activePillId === `group-${group.id}`;
    return (
      <div key={group.id} className="relative shrink-0">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-haspopup="menu"
          onClick={() => setOpenGroup((prev) => (prev === group.id ? null : group.id))}
          className={pillBtn(highlighted)}
        >
          {highlighted && (
            <motion.span
              // Alt menü açılırken ada büyüdüğü için ortak "layoutId" köşe bozulmasına yol açıyordu;
              // açık grubun kapsülü ayrı bir kimlikle (morph olmadan) çizilir.
              layoutId={isOpen ? 'desktop-mac-island-pill-open' : 'desktop-mac-island-pill'}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-white via-white to-blue-100 shadow-[0_6px_18px_-4px_rgba(96,165,250,0.55),inset_0_1px_0_rgba(255,255,255,0.9)]"
            />
          )}
          {group.id === 'grade9' && <BookOpen className="w-4 h-4 xl:w-[18px] xl:h-[18px] shrink-0" />}
          <span className="hidden min-[1720px]:inline">{loc({ tr: group.labelTr, en: group.labelEn })}</span>
          <span className="min-[1720px]:hidden">{loc({ tr: group.shortTr, en: group.shortEn })}</span>
          <ChevronDown className={`w-3 h-3 xl:w-3.5 xl:h-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {!ENABLE_EXPANDING_ISLAND_SUBMENU && (
          <AnimatePresence>
            {isOpen && (
              <motion.div
                role="menu"
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="absolute start-0 top-full mt-3 w-60 rounded-2xl border border-white/15 bg-slate-950/95 text-white shadow-[0_20px_50px_rgba(2,6,23,0.65)] backdrop-blur-xl p-1.5 z-50"
              >
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {loc({ tr: group.labelTr, en: group.labelEn })}
                </div>
                {group.items.map((item) => {
                  const active = isItemActive(item);
                  const label = item.key ? t(item.key) : loc({ tr: item.labelTr, en: item.labelEn });
                  return (
                    <button
                      key={itemKey(item)}
                      type="button"
                      role="menuitem"
                      onClick={() => go(item.id, item.sub)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-start transition-colors ${
                        active
                          ? 'bg-emerald-500/20 text-emerald-300 font-semibold'
                          : 'text-slate-200 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {item.icon}
                      <span>{label}</span>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    );
  };

  const renderDirectLink = (item: NavItem) => {
    const active = activePillId === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => go(item.id)}
        className={pillBtn(active)}
      >
        {active && (
          <motion.span
            layoutId="desktop-mac-island-pill"
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-white via-white to-blue-100 shadow-[0_6px_18px_-4px_rgba(96,165,250,0.55),inset_0_1px_0_rgba(255,255,255,0.9)]"
          />
        )}
        {item.icon}
        <span>{item.key ? t(item.key) : loc({ tr: item.labelTr, en: item.labelEn })}</span>
      </button>
    );
  };

  return (
    <div ref={barRef} className="hidden lg:block relative flex-1 min-w-0 h-11">
      <div
        // Sabit 26px yarıçap: kapalıyken yükseklik kısa olduğu için tarayıcı zaten
        // yarıya kırpar (tam yuvarlak görünür). Böylece açılırken köşe yarıçapı
        // animasyonu oluşmaz ve köşeler bozulmaz. Alt menü büyürken içerik taşmasın
        // diye kırpma yalnızca genişleyen ada modunda uygulanır.
        className={`absolute start-1/2 -translate-x-1/2 rtl:translate-x-1/2 top-0 z-50 w-fit max-w-full bg-gradient-to-b from-slate-900/90 via-[#070d1c]/95 to-slate-950/95 text-white border border-white/15 ring-1 ring-inset ring-white/10 shadow-[0_20px_50px_-8px_rgba(2,6,23,0.6),0_0_0_1px_rgba(96,165,250,0.07),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl rounded-[26px] ${
          ENABLE_EXPANDING_ISLAND_SUBMENU ? 'overflow-hidden' : ''
        }`}
      >
        <div className="flex items-center justify-start lg:justify-center gap-2 px-2 py-1 min-w-0">
          {/* Sol + Orta: Ana Sayfa, lise içerikleri | etkinlik/lab/keşif */}
          <div className="flex items-center gap-2 min-w-0 overflow-x-auto">
            <div className="flex items-center gap-0.5 xl:gap-1 2xl:gap-1.5 shrink-0">
            <span className="hidden xl:flex relative h-2 w-2 ms-1.5 me-0.5 shrink-0" title="Bioverse Live">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>

            <button
              type="button"
              onClick={() => go('home')}
              className={pillBtn(activePillId === 'home')}
            >
              {activePillId === 'home' && (
                <motion.span
                  layoutId="desktop-mac-island-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-white via-white to-blue-100 shadow-[0_6px_18px_-4px_rgba(96,165,250,0.55),inset_0_1px_0_rgba(255,255,255,0.9)]"
                />
              )}
              <Home className="w-4 h-4 shrink-0" />
              <span>{loc({ tr: 'Ana Sayfa', en: 'Home' })}</span>
            </button>

            <span className="h-5 w-px bg-gradient-to-b from-transparent via-white/25 to-transparent mx-0.5 shrink-0" aria-hidden="true" />

            {/* Sol taraf: lise ile ilgili içerikler */}
            <nav aria-label="Lise içerikleri" className="flex items-center gap-0.5 xl:gap-1 2xl:gap-1.5 shrink-0">
              {LISE_GROUPS.map((group) => renderGroupButton(group))}
              {LISE_DIRECT_LINKS.map((item) => renderDirectLink(item))}
            </nav>

            </div>

            <div className="flex items-center gap-0.5 xl:gap-1 2xl:gap-1.5 shrink-0">
              <span className="h-6 w-px bg-gradient-to-b from-transparent via-sky-200/35 to-transparent mx-1 shrink-0" aria-hidden="true" />

              {/* Sağ taraf: etkinlikler, laboratuvarlar, keşif ve araçlar */}
              <nav aria-label="Etkinlik ve laboratuvarlar" className="flex items-center gap-0.5 xl:gap-1 2xl:gap-1.5 shrink-0">
                {EXTRA_GROUPS.map((group) => renderGroupButton(group))}
                {EXTRA_DIRECT_LINKS.map((item) => renderDirectLink(item))}
              </nav>
            </div>
          </div>

          {/* Sağ: Sistem Araçları Kapsülü */}
          <div className="shrink-0 flex items-center gap-0.5 rounded-full bg-gradient-to-b from-white/[0.1] to-white/[0.04] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] px-1 py-0.5">
            <button
              type="button"
              onClick={() => go('search')}
              aria-label={t('nav.search')}
              className={`p-1.5 rounded-full transition-colors ${
                activeSection === 'search' ? 'bg-gradient-to-b from-white to-blue-100 text-slate-950 shadow-[0_4px_12px_-2px_rgba(96,165,250,0.5)]' : 'text-slate-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setLanguageModalOpen(true)}
              aria-label="Language"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-semibold text-slate-300 hover:bg-white/15 hover:text-white transition-colors"
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>{langMeta.code.toUpperCase()}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t('common.lightTheme') : t('common.darkTheme')}
              className="p-1.5 rounded-full text-slate-300 hover:bg-white/15 hover:text-white transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => go('settings')}
              aria-label={t('nav.settings')}
              className={`p-1.5 rounded-full transition-colors ${
                activeSection === 'settings' ? 'bg-gradient-to-b from-white to-blue-100 text-slate-950 shadow-[0_4px_12px_-2px_rgba(96,165,250,0.5)]' : 'text-slate-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Genişleyen Ada Alt Seçenek Paneli (Sadece Masaüstü · Silinebilir) */}
        <AnimatePresence initial={false}>
          {ENABLE_EXPANDING_ISLAND_SUBMENU && activeGroupObj && (
            <motion.div
              key={activeGroupObj.id}
              role="menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="overflow-hidden"
            >
              <div className="px-4 pt-2.5 pb-4 border-t border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-sky-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.9)]" />
                    {loc({ tr: activeGroupObj.labelTr, en: activeGroupObj.labelEn })}
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] text-slate-400">
                    <kbd className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">Esc</kbd>
                    {loc({ tr: 'veya dışarı tıkla', en: 'or click outside' })}
                  </span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
                  {activeGroupObj.items.map((item) => {
                    const active = isItemActive(item);
                    const label = item.key ? t(item.key) : loc({ tr: item.labelTr, en: item.labelEn });
                    return (
                      <button
                        key={itemKey(item)}
                        type="button"
                        role="menuitem"
                        onClick={() => go(item.id, item.sub)}
                        className={`group/item flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-start border transition-all duration-200 ${
                          active
                            ? 'bg-gradient-to-r from-sky-400/25 to-cyan-400/10 border-sky-300/50 text-white font-semibold shadow-[0_10px_24px_-14px_rgba(56,189,248,0.8)]'
                            : 'bg-gradient-to-br from-white/[0.07] to-white/[0.03] border-white/10 text-slate-200 hover:border-sky-300/30 hover:from-white/[0.12] hover:to-white/[0.05] hover:-translate-y-0.5'
                        }`}
                      >
                        <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400/25 to-cyan-400/10 ring-1 ring-white/10 grid place-items-center shrink-0 text-sky-200 group-hover/item:scale-105 transition-transform">
                          {item.icon}
                        </span>
                        <span className="text-xs font-semibold truncate">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
