import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  Atom,
  BookOpen,
  Box,
  ChevronDown,
  Compass,
  Dna,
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
  Sun,
  Users,
  Wrench,
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { getLanguageMeta } from '../i18n/languages';
import type { UIKey } from '../i18n/translations';
import type { BiologySectionId } from '../types/bioverse';

/**
 * Masaüstü (md+) için MacBook Ultra konseptinden esinlenen uzun Dinamik Ada gezinme çubuğu.
 * Beğenilmezse Header.tsx içindeki `ENABLE_DESKTOP_MAC_ISLAND` bayrağı `false` yapılarak
 * veya bu dosya silinerek klasik masaüstü menüye anında dönülebilir.
 *
 * `ENABLE_EXPANDING_ISLAND_SUBMENU = true` iken kategoriye basınca küçük dropdown yerine
 * adanın kendisi aşağı doğru modern bir panel olarak büyür; `false` yapılırsa eski dropdown'a döner.
 */
const ENABLE_EXPANDING_ISLAND_SUBMENU = true;

interface NavItem {
  id: BiologySectionId;
  key?: UIKey;
  labelTr: string;
  labelEn: string;
  icon: React.ReactNode;
}

interface NavGroup {
  id: 'life' | 'molecular' | 'culture';
  labelTr: string;
  labelEn: string;
  shortTr: string;
  shortEn: string;
  items: NavItem[];
}

const GROUPS: NavGroup[] = [
  {
    id: 'life',
    labelTr: 'Canlılar ve Yaşam',
    labelEn: 'Life & Organisms',
    shortTr: 'Canlılar',
    shortEn: 'Life',
    items: [
      { id: 'organisms', key: 'nav.organisms', labelTr: 'Canlılar', labelEn: 'Organisms', icon: <Microscope className="w-4 h-4" /> },
      { id: 'human-biology', key: 'nav.humanBiology', labelTr: 'İnsan Biyolojisi', labelEn: 'Human Biology', icon: <Activity className="w-4 h-4" /> },
      { id: 'ecology', key: 'nav.ecology', labelTr: 'Ekoloji', labelEn: 'Ecology', icon: <Leaf className="w-4 h-4" /> },
      { id: 'evolution', labelTr: 'Evrim Merkezi', labelEn: 'Evolution Center', icon: <GitBranch className="w-4 h-4" /> },
    ],
  },
  {
    id: 'molecular',
    labelTr: 'Hücre ve Moleküler',
    labelEn: 'Cell & Molecular',
    shortTr: 'Hücre',
    shortEn: 'Cell',
    items: [
      { id: 'biochemistry', key: 'nav.biochemistry', labelTr: 'Biyokimya', labelEn: 'Biochemistry', icon: <Atom className="w-4 h-4" /> },
      { id: 'genetics', key: 'nav.genetics', labelTr: 'Genetik', labelEn: 'Genetics', icon: <Dna className="w-4 h-4" /> },
    ],
  },
  {
    id: 'culture',
    labelTr: 'Keşif ve Kültür',
    labelEn: 'Discovery & Culture',
    shortTr: 'Keşif',
    shortEn: 'Discover',
    items: [
      { id: 'scientists', labelTr: 'Bilim İnsanları', labelEn: 'Scientists', icon: <Users className="w-4 h-4" /> },
      { id: 'everyday-biology', labelTr: 'Günlük Biyoloji', labelEn: 'Everyday Biology', icon: <HeartPulse className="w-4 h-4" /> },
      { id: 'plant-care', labelTr: 'Bitki Bakımı', labelEn: 'Plant Care', icon: <Leaf className="w-4 h-4" /> },
      { id: 'discover', key: 'nav.discover', labelTr: 'Keşfet', labelEn: 'Discover', icon: <Compass className="w-4 h-4" /> },
      { id: 'tools', key: 'nav.tools', labelTr: 'Araçlar', labelEn: 'Tools', icon: <Wrench className="w-4 h-4" /> },
    ],
  },
];

const DIRECT_LINKS: NavItem[] = [
  { id: 'viruses', labelTr: 'Virüsler', labelEn: 'Viruses', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
  { id: 'labs', labelTr: '3D Lab', labelEn: '3D Lab', icon: <Box className="w-3.5 h-3.5" /> },
  { id: 'grade9', labelTr: '9. Sınıf', labelEn: 'Grade 9', icon: <BookOpen className="w-3.5 h-3.5" /> },
];

export const DesktopMacIslandNav: React.FC = () => {
  const { activeSection, navigate, theme, toggleTheme, lang, setLanguageModalOpen, t, loc } = useBioverse();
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

  const go = (id: BiologySectionId) => {
    navigate(id);
    setOpenGroup(null);
  };

  const activePillId: string | null = openGroup
    ? `group-${openGroup}`
    : activeSection === 'home'
      ? 'home'
      : DIRECT_LINKS.some((l) => l.id === activeSection)
        ? activeSection
        : GROUPS.find((g) => g.items.some((item) => item.id === activeSection))
          ? `group-${GROUPS.find((g) => g.items.some((item) => item.id === activeSection))!.id}`
          : null;

  const pillBtn = (active: boolean) =>
    `relative z-10 shrink-0 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
      active ? 'text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
    }`;

  const activeGroupObj = openGroup ? GROUPS.find((g) => g.id === openGroup) ?? null : null;

  return (
    <div ref={barRef} className="hidden md:block relative flex-1 min-w-0 max-w-[1100px] mx-auto h-10">
      <div
        className={`absolute inset-x-0 top-0 z-50 w-full bg-gradient-to-b from-slate-900/95 to-slate-950/95 text-white border border-white/15 ring-1 ring-inset ring-white/10 shadow-[0_14px_40px_rgba(2,6,23,0.48)] backdrop-blur-2xl transition-all duration-200 ${
          ENABLE_EXPANDING_ISLAND_SUBMENU && activeGroupObj
            ? 'rounded-[26px]'
            : 'rounded-full'
        }`}
      >
        <div className="flex items-center justify-between gap-2 lg:gap-3 px-2 lg:px-3 py-1.5 min-w-0">
      {/* Sol + Orta Gezinme Hattı */}
      <div className="flex items-center gap-1.5 lg:gap-2 min-w-0 overflow-x-auto">
        <span className="hidden xl:flex relative h-2 w-2 mx-1 shrink-0" title="Bioverse Live">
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
              className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_2px_10px_rgba(255,255,255,0.25)]"
            />
          )}
          <Home className="w-3.5 h-3.5 shrink-0" />
          <span>{loc({ tr: 'Ana Sayfa', en: 'Home' })}</span>
        </button>

      <span className="h-4 w-px bg-white/15 mx-0.5 shrink-0" aria-hidden="true" />

      {/* Orta: Dengeli Gezinme Hattı */}
      <nav aria-label="Ana gezinme" className="flex items-center gap-0.5 lg:gap-1 shrink-0">
        {GROUPS.map((group) => {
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
                    layoutId="desktop-mac-island-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                  />
                )}
                <span className="hidden xl:inline">{loc({ tr: group.labelTr, en: group.labelEn })}</span>
                <span className="xl:hidden">{loc({ tr: group.shortTr, en: group.shortEn })}</span>
                <ChevronDown className={`w-3 h-3 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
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
                      const active = activeSection === item.id;
                      const label = item.key ? t(item.key) : loc({ tr: item.labelTr, en: item.labelEn });
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          onClick={() => go(item.id)}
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
        })}

        <span className="h-4 w-px bg-white/15 mx-1 shrink-0" aria-hidden="true" />

        {DIRECT_LINKS.map((item) => {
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
                  className="absolute inset-0 -z-10 rounded-full bg-white"
                />
              )}
              {item.icon}
              <span>{loc({ tr: item.labelTr, en: item.labelEn })}</span>
            </button>
          );
        })}
      </nav>
      </div>

      {/* Sağ: Sistem Araçları Kapsülü */}
      <div className="shrink-0 flex items-center gap-0.5 rounded-full bg-white/[0.07] border border-white/10 px-1 py-0.5">
        <button
          type="button"
          onClick={() => go('search')}
          aria-label={t('nav.search')}
          className={`p-1.5 rounded-full transition-colors ${
            activeSection === 'search' ? 'bg-white text-slate-950' : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setLanguageModalOpen(true)}
          aria-label="Language"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Globe2 className="w-3.5 h-3.5" />
          <span>{langMeta.code.toUpperCase()}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? t('common.lightTheme') : t('common.darkTheme')}
          className="p-1.5 rounded-full text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={() => go('settings')}
          aria-label={t('nav.settings')}
          className={`p-1.5 rounded-full transition-colors ${
            activeSection === 'settings' ? 'bg-white text-slate-950' : 'text-slate-300 hover:bg-white/10 hover:text-white'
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
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300/90">
                    {loc({ tr: activeGroupObj.labelTr, en: activeGroupObj.labelEn })}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {loc({ tr: 'Kapatmak için Esc veya dışarı tıkla', en: 'Press Esc or click outside to close' })}
                  </span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
                  {activeGroupObj.items.map((item) => {
                    const active = activeSection === item.id;
                    const label = item.key ? t(item.key) : loc({ tr: item.labelTr, en: item.labelEn });
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => go(item.id)}
                        className={`flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-start border transition ${
                          active
                            ? 'bg-emerald-500/20 border-emerald-400/60 text-white font-semibold'
                            : 'bg-white/[0.06] border-white/10 text-slate-200 hover:bg-white/12 hover:border-white/25'
                        }`}
                      >
                        <span className="w-8 h-8 rounded-xl bg-white/10 grid place-items-center shrink-0 text-emerald-300">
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
