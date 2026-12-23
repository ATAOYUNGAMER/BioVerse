import type { BiyoAiChatMessage, FlashcardItem, UserNote, UserSettings } from '../types/bioverse';
import type { Grade9ProgressState } from '../types/grade9';

const KEYS = {
  lang: 'bioverse_lang_v1',
  theme: 'bioverse_theme_v2',
  settings: 'bioverse_settings_v2',
  favorites: 'bioverse_favorites_v1',
  grade9Progress: 'bioverse_grade9_progress_v1',
  searchHistory: 'bioverse_search_history_v1',
  notes: 'bioverse_notes_v1',
  completedMissions: 'bioverse_missions_v1',
  aiTranslations: 'bioverse_ai_translations_v1',
  customFlashcards: 'bioverse_custom_flashcards_v1',
  masteredFlashcards: 'bioverse_mastered_cards_v1',
  biyoAiChat: 'bioverse_biyo_ai_chat_v1',
} as const;

export const DEFAULT_USER_SETTINGS: UserSettings = {
  themeMode: 'dark',
  accentPalette: 'sapphire',
  density: 'comfortable',
  autoPlayAnimations: true,
  fontSize: 'normal',
  reduceMotion: false,
  highContrast: false,
  enhancedFocus: false,
  defaultTestSize: 10,
  defaultTestDifficulty: 'mixed',
};

export const DEFAULT_GRADE9_PROGRESS: Grade9ProgressState = {
  watchedLessonIds: [],
  lessonLastScene: {},
  completedMiniChecks: [],
  completedActivityIds: [],
  testSolvedIds: [],
  testHistory: [],
  writtenAttempts: {},
  claimedQuestIds: [],
  xp: 0,
};

export interface FavoriteRef {
  id: string;
  entityType: 'organism' | 'virus' | 'body-system' | 'molecule' | 'domain-topic';
  title: string;
  scientificName?: string;
}

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined' || !window.localStorage) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const storage = {
  getLanguage: (): string => safeGet<string>(KEYS.lang, 'tr'),
  setLanguage: (lang: string): void => safeSet(KEYS.lang, lang),

  getTheme: (): 'light' | 'dark' => safeGet<'light' | 'dark'>(KEYS.theme, 'light'),
  setTheme: (theme: 'light' | 'dark'): void => safeSet(KEYS.theme, theme),

  getSettings: (): UserSettings => {
    const savedTheme = safeGet<'light' | 'dark' | null>(KEYS.theme, null);
    const saved = safeGet<Partial<UserSettings>>(KEYS.settings, {});
    return {
      ...DEFAULT_USER_SETTINGS,
      ...(savedTheme ? { themeMode: savedTheme } : {}),
      ...saved,
    };
  },
  setSettings: (settings: UserSettings): void => {
    safeSet(KEYS.settings, settings);
    if (settings.themeMode === 'light' || settings.themeMode === 'dark') {
      safeSet(KEYS.theme, settings.themeMode);
    }
  },

  getFavorites: (): FavoriteRef[] => safeGet<FavoriteRef[]>(KEYS.favorites, []),
  setFavorites: (items: FavoriteRef[]): void => safeSet(KEYS.favorites, items),

  getGrade9Progress: (): Grade9ProgressState => {
    const saved = safeGet<Partial<Grade9ProgressState>>(KEYS.grade9Progress, {});
    return {
      ...DEFAULT_GRADE9_PROGRESS,
      ...saved,
    };
  },
  setGrade9Progress: (progress: Grade9ProgressState): void => safeSet(KEYS.grade9Progress, progress),

  getSearchHistory: (): string[] => safeGet<string[]>(KEYS.searchHistory, []),
  setSearchHistory: (queries: string[]): void => safeSet(KEYS.searchHistory, queries.slice(0, 12)),

  getNotes: (): UserNote[] => safeGet<UserNote[]>(KEYS.notes, []),
  setNotes: (notes: UserNote[]): void => safeSet(KEYS.notes, notes),

  getCompletedMissions: (): string[] => safeGet<string[]>(KEYS.completedMissions, []),
  setCompletedMissions: (ids: string[]): void => safeSet(KEYS.completedMissions, ids),

  getAiTranslationCache: (): Record<string, Record<string, string>> =>
    safeGet<Record<string, Record<string, string>>>(KEYS.aiTranslations, {}),
  setAiTranslationCache: (cache: Record<string, Record<string, string>>): void =>
    safeSet(KEYS.aiTranslations, cache),

  getCustomFlashcards: (): FlashcardItem[] => safeGet<FlashcardItem[]>(KEYS.customFlashcards, []),
  setCustomFlashcards: (cards: FlashcardItem[]): void => safeSet(KEYS.customFlashcards, cards),

  getMasteredFlashcards: (): string[] => safeGet<string[]>(KEYS.masteredFlashcards, []),
  setMasteredFlashcards: (ids: string[]): void => safeSet(KEYS.masteredFlashcards, ids),

  getBiyoAiChat: (): BiyoAiChatMessage[] => {
    const saved = safeGet<BiyoAiChatMessage[]>(KEYS.biyoAiChat, []);
    return Array.isArray(saved) ? saved.filter((m) => m && typeof m.content === 'string') : [];
  },
  setBiyoAiChat: (messages: BiyoAiChatMessage[]): void =>
    safeSet(KEYS.biyoAiChat, messages.slice(-40)),
};
