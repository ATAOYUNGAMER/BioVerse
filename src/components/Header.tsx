import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Atom,
  BookOpen,
  Box,
  ChevronDown,
  ChevronRight,
  Compass,
  Dna,
  GitBranch,
  Globe2,
  HeartPulse,
  Home,
  Leaf,
  Menu,
  Microscope,
  Moon,
  Search,
  Settings,
  ShieldAlert,
  Star,
  Sun,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { getLanguageMeta } from '../i18n/languages';
import type { UIKey } from '../i18n/translations';
import type { BiologySectionId } from '../types/bioverse';
import bioverseLogo from '../assets/images/bioverse-logo-kucuk.jpg';
import { DynamicIslandNav } from './DynamicIslandNav';
import { DesktopMacIslandNav } from './DesktopMacIslandNav';

/** Beğenilmezse false yapılarak veya ilgili dosya silinerek klasik menüye dönülebilir. */
const ENABLE_DYNAMIC_ISLAND_NAV = true;
const ENABLE_DESKTOP_MAC_ISLAND = true;

type NavLabel = { tr: string; en: string; fa?: string; ar?: string };

interface NavItem {
  id: BiologySectionId;
  key?: UIKey;
  label?: NavLabel;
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

const ICON = 'w-4 h-4';

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'life',
    labelTr: 'Canlılar ve Yaşam',
    labelEn: 'Life & Organisms',
    shortTr: 'Canlılar',
    shortEn: 'Life',
    items: [
      { id: 'organisms', key: 'nav.organisms', icon: <Microscope className={ICON} /> },
      { id: 'human-biology', key: 'nav.humanBiology', icon: <Activity className={ICON} /> },
      { id: 'ecology', key: 'nav.ecology', icon: <Leaf className={ICON} /> },
      { id: 'evolution', label: { tr: 'Evrim Merkezi', en: 'Evolution Center' }, icon: <GitBranch className={ICON} /> },
    ],
  },
  {
    id: 'molecular',
    labelTr: 'Hücre ve Moleküler',
    labelEn: 'Cell & Molecular',
    shortTr: 'Hücre',
    shortEn: 'Cell',
    items: [
      { id: 'biochemistry', key: 'nav.biochemistry', icon: <Atom className={ICON} /> },
      { id: 'genetics', key: 'nav.genetics', icon: <Dna className={ICON} /> },
    ],
  },
  {
    id: 'culture',
    labelTr: 'Keşif ve Kültür',
    labelEn: 'Discovery & Culture',
    shortTr: 'Keşif',
    shortEn: 'Discover',
    items: [
      { id: 'scientists', label: { tr: 'Bilim İnsanları', en: 'Scientists' }, icon: <Users className={ICON} /> },
      { id: 'everyday-biology', label: { tr: 'Günlük Biyoloji', en: 'Everyday Biology' }, icon: <HeartPulse className={ICON} /> },
      { id: 'plant-care', label: { tr: 'Bitki Bakımı', en: 'Plant Care' }, icon: <Leaf className={ICON} /> },
      { id: 'discover', key: 'nav.discover', icon: <Compass className={ICON} /> },
      { id: 'tools', key: 'nav.tools', icon: <Wrench className={ICON} /> },
    ],
  },
];

const DIRECT_LINKS: Array<{ id: BiologySectionId; labelTr: string; labelEn: string; icon: React.ReactNode }> = [
  { id: 'home', labelTr: 'Ana Sayfa', labelEn: 'Home', icon: <Home className={ICON} /> },
  { id: 'viruses', labelTr: 'Virüsler', labelEn: 'Viruses', icon: <ShieldAlert className={ICON} /> },
  { id: 'labs', labelTr: '3D Lab', labelEn: '3D Lab', icon: <Box className={ICON} /> },
  { id: 'grade9', labelTr: '9. Sınıf', labelEn: 'Grade 9', icon: <BookOpen className={ICON} /> },
];

const labelOf = (item: NavItem, t: (key: UIKey) => string, loc: (text: NavLabel) => string): string =>
  item.key ? t(item.key) : loc(item.label ?? { tr: '', en: '' });

export const Header: React.FC = () => {
  const {
    activeSection,
    navigate,
    theme,
    toggleTheme,
    lang,
    setLanguageModalOpen,
    t,
    loc,
    favorites,
  } = useBioverse();

  const [openDropdown, setOpenDropdown] = useState<NavGroup['id'] | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const langMeta = getLanguageMeta(lang);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [openDropdown]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [mobileMenuOpen]);

  const go = (id: BiologySectionId, itemId: string | null = null) => {
    navigate(id, itemId);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const tabClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
      active
        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-900/[0.06] dark:border-white/[0.08] bg-white/90 md:bg-white/75 dark:bg-[#050912]/90 md:dark:bg-[#050912]/70 bio-glass shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] dark:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.9)]">
        <div className="relative max-w-[1880px] mx-auto px-2 sm:px-4 lg:px-4 h-16 flex items-center gap-1.5 sm:gap-2 lg:gap-2">
          <button
            type="button"
            onClick={() => go('home')}
            className="flex items-center gap-1.5 sm:gap-2.5 shrink-0"
            aria-label="BIOVERSE"
          >
            <img
              src={bioverseLogo}
              alt="Bioverse"
              className="w-8 h-8 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-white/80 dark:ring-white/15 shrink-0 shadow-[0_8px_22px_-8px_rgba(37,99,235,0.65)]"
            />
            <span className="hidden xl:inline font-display font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-blue-700 to-sky-600 dark:from-white dark:via-blue-100 dark:to-cyan-200 bg-clip-text text-transparent text-sm sm:text-base">
              BIOVERSE
            </span>
          </button>

          {/* Dinamik Ada Gezinmesi (telefon ve tabletlerde < 1024px, tam ortalı) */}
          {ENABLE_DYNAMIC_ISLAND_NAV && (
            <div className="lg:hidden flex-1 min-w-0 flex items-center justify-center pointer-events-none px-1">
              <div className="pointer-events-auto min-w-0">
                <DynamicIslandNav />
              </div>
            </div>
          )}

          {/* Masaüstü Uzun Dinamik Ada (MacBook Ultra tarzı) veya Klasik Gezinme */}
          {ENABLE_DESKTOP_MAC_ISLAND ? (
            <DesktopMacIslandNav />
          ) : (
            <nav ref={navRef}             className="hidden lg:flex items-center gap-1 mx-auto" aria-label="Ana gezinme">
            <button
              type="button"
              onClick={() => go('home')}
              className={tabClass(activeSection === 'home')}
            >
              {DIRECT_LINKS[0].icon}
              <span>{loc({ tr: DIRECT_LINKS[0].labelTr, en: DIRECT_LINKS[0].labelEn })}</span>
            </button>

            {NAV_GROUPS.map((group) => {
              const isOpen = openDropdown === group.id;
              const containsActive = group.items.some((item) => item.id === activeSection);
              return (
                <div key={group.id} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenDropdown((prev) => (prev === group.id ? null : group.id))}
                    className={tabClass(isOpen || containsActive)}
                  >
                    <span className="hidden xl:inline">{loc({ tr: group.labelTr, en: group.labelEn })}</span>
                    <span className="xl:hidden">{loc({ tr: group.shortTr, en: group.shortEn })}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      className="absolute start-0 top-full mt-2 w-56 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#151b21] shadow-lg p-1.5 z-50"
                    >
                      <div className="px-2.5 py-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                        {loc({ tr: group.labelTr, en: group.labelEn })}
                      </div>
                      {group.items.map((item) => {
                        const isItemActive = activeSection === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="menuitem"
                            onClick={() => go(item.id)}
                            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-start text-[13px] font-medium transition-colors ${
                              isItemActive
                                ? 'bg-slate-900/10 text-slate-900 dark:bg-white/10 dark:text-white'
                                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5'
                            }`}
                          >
                            <span className="shrink-0 text-slate-600 dark:text-slate-300">{item.icon}</span>
                            <span className="truncate">{labelOf(item, t, loc)}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => go('viruses')}
              className={tabClass(activeSection === 'viruses')}
            >
              {DIRECT_LINKS[1].icon}
              <span>{loc({ tr: DIRECT_LINKS[1].labelTr, en: DIRECT_LINKS[1].labelEn })}</span>
            </button>

            <button
              type="button"
              onClick={() => go('labs')}
              className={tabClass(activeSection === 'labs')}
            >
              {DIRECT_LINKS[2].icon}
              <span>{loc({ tr: DIRECT_LINKS[2].labelTr, en: DIRECT_LINKS[2].labelEn })}</span>
            </button>

            <button
              type="button"
              onClick={() => go('grade9')}
              className={tabClass(activeSection === 'grade9')}
            >
              {DIRECT_LINKS[3].icon}
              <span>{loc({ tr: DIRECT_LINKS[3].labelTr, en: DIRECT_LINKS[3].labelEn })}</span>
            </button>
          </nav>
          )}

          {/* Sağ Araçlar (Masaüstü Mac Adası açıkken sadece telefon ve tablette görünür) */}
          <div className={`${ENABLE_DESKTOP_MAC_ISLAND ? 'lg:hidden ' : ''}ms-auto flex items-center gap-0.5 shrink-0 rounded-full border border-slate-900/[0.06] dark:border-white/10 bg-slate-900/[0.04] dark:bg-white/[0.06] p-1 me-0.5 sm:me-0`}>
            <button
              type="button"
              onClick={() => go('search')}
              aria-label={t('nav.search')}
              className={`touch-hit p-1.5 sm:p-2 rounded-full transition-colors ${
                activeSection === 'search'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setLanguageModalOpen(true)}
              aria-label="Language"
              className="touch-hit inline-flex items-center gap-1 px-1.5 sm:px-2 py-1.5 sm:py-2 rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors"
            >
              <Globe2 className="w-4 h-4" />
              <span className="hidden sm:inline">{langMeta.code.toUpperCase()}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t('common.lightTheme') : t('common.darkTheme')}
              className="touch-hit p-1.5 sm:p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => go('settings')}
              aria-label={t('nav.settings')}
              className={`touch-hit inline-flex p-2 rounded-full transition-colors ${
                activeSection === 'settings'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5'
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobil Alt Gezinme (Sadece klasik menüde: < 768px) */}
      {!ENABLE_DYNAMIC_ISLAND_NAV && (
      <nav
        aria-label="Mobil gezinme"
        className="md:hidden fixed bottom-2.5 inset-x-2.5 z-40 rounded-xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#151b21]/95 bio-glass shadow-lg px-1.5 py-1 flex items-center justify-between"
      >
        {[
          { id: 'home' as BiologySectionId, labelTr: 'Ana Sayfa', labelEn: 'Home', icon: <Home className="w-4 h-4" /> },
          { id: 'grade9' as BiologySectionId, labelTr: '9. Sınıf', labelEn: 'Grade 9', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'labs' as BiologySectionId, labelTr: '3D Lab', labelEn: '3D Lab', icon: <Box className="w-4 h-4" /> },
          { id: 'search' as BiologySectionId, labelTr: 'Ara', labelEn: 'Search', icon: <Search className="w-4 h-4" /> },
        ].map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={`flex-1 min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg text-[11px] font-medium transition-colors ${
                active ? 'bg-teal-700/10 text-teal-800 dark:bg-teal-500/15 dark:text-teal-300' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {item.icon}
              <span>{loc({ tr: item.labelTr, en: item.labelEn })}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-expanded={mobileMenuOpen}
          className={`flex-1 min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg text-[11px] font-medium transition-colors ${
            mobileMenuOpen ? 'bg-teal-700/10 text-teal-800 dark:bg-teal-500/15 dark:text-teal-300' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Menu className="w-4 h-4" />
          <span>{loc({ tr: 'Konular', en: 'Topics' })}</span>
        </button>
      </nav>
      )}

      {/* Mobil Konular Çekmecesi */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Konular menüsü">
          <button
            type="button"
            aria-label="Menüyü kapat"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-slate-950/50"
          />
          <div className="relative h-full overflow-y-auto bg-gradient-to-b from-[#eef4fc] via-[#f6f9fe] to-[#eaf1fb] dark:from-[#060b16] dark:via-[#081120] dark:to-[#050912] px-4 pt-4 pb-10">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 grid place-items-center text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)]">
                  <Dna className="w-4 h-4" />
                </span>
                <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  {loc({ tr: 'Tüm Konular', en: 'All Topics' })}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                <X className="w-4 h-4" />
                <span>{loc({ tr: 'Kapat', en: 'Close' })}</span>
              </button>
            </div>

            <div className="mt-4 space-y-5">
              <div className="grid grid-cols-1 gap-1 bg-white/85 dark:bg-white/[0.05] rounded-2xl border border-slate-900/[0.06] dark:border-white/10 p-1.5 backdrop-blur-xl shadow-[0_18px_40px_-30px_rgba(15,23,42,0.35)]">
                {DIRECT_LINKS.filter((link) => link.id === 'viruses').map((link) => {
                  const active = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => go(link.id)}
                      className={`w-full min-h-[44px] flex items-center justify-between rounded-lg px-3 py-2 text-start text-sm font-medium transition-colors ${
                        active
                          ? 'bg-teal-700/10 text-teal-800 dark:bg-teal-500/15 dark:text-teal-300'
                          : 'text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="text-teal-700 dark:text-teal-400">{link.icon}</span>
                        <span>{loc({ tr: link.labelTr, en: link.labelEn })}</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400 rtl:rotate-180" />
                    </button>
                  );
                })}
              </div>
              {NAV_GROUPS.map((group) => (
                <div key={group.id}>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    {loc({ tr: group.labelTr, en: group.labelEn })}
                  </div>
                  <div className="grid grid-cols-1 gap-1 bg-white/85 dark:bg-white/[0.05] rounded-2xl border border-slate-900/[0.06] dark:border-white/10 p-1.5 backdrop-blur-xl shadow-[0_18px_40px_-30px_rgba(15,23,42,0.35)]">
                    {group.items.map((item) => {
                      const active = activeSection === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => go(item.id)}
                          className={`w-full min-h-[44px] flex items-center justify-between rounded-lg px-3 py-2 text-start text-sm font-medium transition-colors ${
                            active
                              ? 'bg-teal-700/10 text-teal-800 dark:bg-teal-500/15 dark:text-teal-300'
                              : 'text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="text-teal-700 dark:text-teal-400">{item.icon}</span>
                            <span>{labelOf(item, t, loc)}</span>
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-400 rtl:rotate-180" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => go('settings')}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-slate-100"
                >
                  <Settings className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                  <span>{t('nav.settings')}</span>
                </button>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Star className="w-3.5 h-3.5" />
                  {loc({ tr: 'Favoriler', en: 'Favorites' })}: {favorites.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
