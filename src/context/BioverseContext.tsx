import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getLanguageMeta, isSupportedLanguage } from '../i18n/languages';
import { pickLocalized, translateUI, type UIKey } from '../i18n/translations';
import { translationStore, useTranslationStoreSnapshot } from '../i18n/translationStore';
import type {
  BiologySectionId,
  LocalizedString,
  UserNote,
  UserSettings,
} from '../types/bioverse';
import type { Grade9ProgressState } from '../types/grade9';
import { DEFAULT_GRADE9_PROGRESS, storage, type FavoriteRef } from '../utils/storage';

interface BioverseContextValue {
  lang: string;
  setLang: (code: string) => void;
  isRtl: boolean;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  settings: UserSettings;
  updateSettings: (patch: Partial<UserSettings>) => void;
  activeSection: BiologySectionId;
  selectedId: string | null;
  navigate: (section: BiologySectionId, itemId?: string | null) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  searchHistory: string[];
  recordSearch: (q: string) => void;
  clearSearchHistory: () => void;
  favorites: FavoriteRef[];
  toggleFavorite: (ref: FavoriteRef) => void;
  clearFavorites: () => void;
  isFavorite: (id: string) => boolean;
  notes: UserNote[];
  addNote: (title: string, content: string, linkedEntityId?: string, linkedEntityTitle?: string) => void;
  deleteNote: (id: string) => void;
  grade9Progress: Grade9ProgressState;
  updateGrade9Progress: (updater: (prev: Grade9ProgressState) => Grade9ProgressState) => void;
  resetGrade9Progress: () => void;
  completedMissions: string[];
  toggleMission: (id: string) => void;
  compareIds: [string, string];
  setCompareSlot: (slot: 0 | 1, organismId: string) => void;
  languageModalOpen: boolean;
  setLanguageModalOpen: (open: boolean) => void;
  aiCacheForLang: Record<string, string>;
  aiTranslating: boolean;
  translateItemsWithAI: (items: Array<{ key: string; text: string }>) => Promise<void>;
  toast: string | null;
  showToast: (msg: string) => void;
  t: (key: UIKey) => string;
  loc: (text: LocalizedString | Record<string, string> | undefined, cacheKey?: string) => string;
}

const BioverseContext = createContext<BioverseContextValue | null>(null);

const VALID_SECTIONS = new Set<BiologySectionId>([
  'home',
  'organisms',
  'viruses',
  'human-biology',
  'cell-molecular',
  'genetics',
  'ecology',
  'biochemistry',
  'grade9',
  'scientists',
  'everyday-biology',
  'evolution',
  'plant-care',
  'discover',
  'search',
  'tools',
  'settings',
  'labs',
  'biyo-ai',
]);

function parseHashRoute(): { section: BiologySectionId; id: string | null } {
  if (typeof window === 'undefined') return { section: 'home', id: null };
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { section: 'home', id: null };
  const [sec, itemId] = raw.split('/');
  if (VALID_SECTIONS.has(sec as BiologySectionId)) {
    // Bozuk yüzde kodlaması (ör. "%E0%A4%A") çökme yaratmasın: ham metne düş.
    let decodedId: string | null = null;
    if (itemId) {
      try {
        decodedId = decodeURIComponent(itemId);
      } catch {
        decodedId = itemId;
      }
    }
    return { section: sec as BiologySectionId, id: decodedId };
  }
  return { section: 'home', id: null };
}

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export const BioverseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialRoute = useMemo(() => parseHashRoute(), []);

  const [lang, setLangState] = useState<string>(() => {
    const saved = storage.getLanguage();
    return isSupportedLanguage(saved) ? saved : 'tr';
  });
  const [settings, setSettings] = useState<UserSettings>(() => storage.getSettings());
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() => getSystemPrefersDark());
  const [activeSection, setActiveSection] = useState<BiologySectionId>(initialRoute.section);
  const [selectedId, setSelectedId] = useState<string | null>(initialRoute.id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchHistory, setSearchHistory] = useState<string[]>(() => storage.getSearchHistory());
  const [favorites, setFavorites] = useState<FavoriteRef[]>(() => storage.getFavorites());
  const [notes, setNotes] = useState<UserNote[]>(() => storage.getNotes());
  const [grade9Progress, setGrade9Progress] = useState<Grade9ProgressState>(() => storage.getGrade9Progress());
  const [completedMissions, setCompletedMissions] = useState<string[]>(() => storage.getCompletedMissions());
  const [compareIds, setCompareIds] = useState<[string, string]>(['homo-sapiens', 'pan-troglodytes']);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const storeSnap = useTranslationStoreSnapshot();

  const langMeta = useMemo(() => getLanguageMeta(lang), [lang]);
  const isRtl = Boolean(langMeta.rtl);

  const theme: 'light' | 'dark' = useMemo(() => {
    if (settings.themeMode === 'system') {
      return systemPrefersDark ? 'dark' : 'light';
    }
    return settings.themeMode;
  }, [settings.themeMode, systemPrefersDark]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    setSystemPrefersDark(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    void translationStore.hydrateLanguage(lang);
  }, [lang, isRtl]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    storage.setTheme(theme);

    if (settings.accentPalette && settings.accentPalette !== 'sapphire') {
      root.setAttribute('data-accent', settings.accentPalette);
    } else {
      root.removeAttribute('data-accent');
    }

    root.classList.remove('text-scale-lg', 'text-scale-xl');
    if (settings.fontSize === 'large') root.classList.add('text-scale-lg');
    if (settings.fontSize === 'xlarge') root.classList.add('text-scale-xl');

    root.classList.toggle('reduce-motion', settings.reduceMotion);
    root.classList.toggle('high-contrast', settings.highContrast);
    root.classList.toggle('enhanced-focus', settings.enhancedFocus);
    root.classList.toggle('density-compact', settings.density === 'compact');
  }, [theme, settings]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setActiveSection(parsed.section);
      setSelectedId(parsed.id);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);

  const setLang = useCallback((code: string) => {
    const next = isSupportedLanguage(code) ? code : 'tr';
    setLangState(next);
    storage.setLanguage(next);
  }, []);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      storage.setSettings(next);
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setSettings((prev) => {
      const resolved = prev.themeMode === 'system' ? (getSystemPrefersDark() ? 'dark' : 'light') : prev.themeMode;
      const nextMode = resolved === 'dark' ? 'light' : 'dark';
      const next: UserSettings = { ...prev, themeMode: nextMode };
      storage.setSettings(next);
      return next;
    });
  }, []);

  const navigate = useCallback((section: BiologySectionId, itemId: string | null = null) => {
    setActiveSection(section);
    setSelectedId(itemId);
    const nextHash = itemId ? `#${section}/${encodeURIComponent(itemId)}` : `#${section}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const recordSearch = useCallback((q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setSearchHistory((prev) => {
      const next = [trimmed, ...prev.filter((x) => x.toLowerCase() !== trimmed.toLowerCase())].slice(0, 12);
      storage.setSearchHistory(next);
      return next;
    });
  }, []);

  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
    storage.setSearchHistory([]);
  }, []);

  const toggleFavorite = useCallback((ref: FavoriteRef) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === ref.id);
      const next = exists ? prev.filter((f) => f.id !== ref.id) : [ref, ...prev];
      storage.setFavorites(next);
      return next;
    });
  }, []);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    storage.setFavorites([]);
  }, []);

  const isFavorite = useCallback((id: string) => favorites.some((f) => f.id === id), [favorites]);

  const addNote = useCallback(
    (title: string, content: string, linkedEntityId?: string, linkedEntityTitle?: string) => {
      if (!title.trim() || !content.trim()) return;
      const item: UserNote = {
        id: `note-${Date.now()}`,
        title: title.trim(),
        content: content.trim(),
        linkedEntityId,
        linkedEntityTitle,
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      setNotes((prev) => {
        const next = [item, ...prev];
        storage.setNotes(next);
        return next;
      });
    },
    []
  );

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => {
      const next = prev.filter((n) => n.id !== id);
      storage.setNotes(next);
      return next;
    });
  }, []);

  const updateGrade9Progress = useCallback(
    (updater: (prev: Grade9ProgressState) => Grade9ProgressState) => {
      setGrade9Progress((prev) => {
        const next = updater(prev);
        storage.setGrade9Progress(next);
        return next;
      });
    },
    []
  );

  const resetGrade9Progress = useCallback(() => {
    setGrade9Progress(DEFAULT_GRADE9_PROGRESS);
    storage.setGrade9Progress(DEFAULT_GRADE9_PROGRESS);
  }, []);

  const toggleMission = useCallback((id: string) => {
    setCompletedMissions((prev) => {
      const next = prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id];
      storage.setCompletedMissions(next);
      return next;
    });
  }, []);

  const setCompareSlot = useCallback((slot: 0 | 1, organismId: string) => {
    setCompareIds((prev) => {
      const next: [string, string] = [...prev] as [string, string];
      next[slot] = organismId;
      return next;
    });
  }, []);

  const aiCacheForLang = useMemo(
    () => translationStore.getLangMap(lang),
    [lang, storeSnap.version],
  );
  const aiTranslating = storeSnap.translating;

  const translateItemsWithAI = useCallback(
    async (items: Array<{ key: string; text: string }>) => {
      await translationStore.translateExplicit(lang, items);
    },
    [lang],
  );

  const t = useCallback((key: UIKey) => translateUI(lang, key, aiCacheForLang), [lang, aiCacheForLang]);

  const loc = useCallback(
    (text: LocalizedString | Record<string, string> | undefined, cacheKey?: string) =>
      pickLocalized(text, lang, aiCacheForLang, cacheKey),
    [lang, aiCacheForLang],
  );

  const value: BioverseContextValue = {
    lang,
    setLang,
    isRtl,
    theme,
    toggleTheme,
    settings,
    updateSettings,
    activeSection,
    selectedId,
    navigate,
    searchQuery,
    setSearchQuery,
    searchHistory,
    recordSearch,
    clearSearchHistory,
    favorites,
    toggleFavorite,
    clearFavorites,
    isFavorite,
    notes,
    addNote,
    deleteNote,
    grade9Progress,
    updateGrade9Progress,
    resetGrade9Progress,
    completedMissions,
    toggleMission,
    compareIds,
    setCompareSlot,
    languageModalOpen,
    setLanguageModalOpen,
    aiCacheForLang,
    aiTranslating,
    translateItemsWithAI,
    toast,
    showToast,
    t,
    loc,
  };

  return <BioverseContext.Provider value={value}>{children}</BioverseContext.Provider>;
};

export function useBioverse(): BioverseContextValue {
  const ctx = useContext(BioverseContext);
  if (!ctx) throw new Error('useBioverse must be used within BioverseProvider');
  return ctx;
}
