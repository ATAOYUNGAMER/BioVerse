import { WORLD_LANGUAGES } from './languages';
import { ALL_UI_KEYS, UI_TRANSLATIONS, type UIKey } from './translations';
import { translationStore } from './translationStore';

export interface LanguageAuditEntry {
  code: string;
  nativeName: string;
  englishName: string;
  rtl: boolean;
  totalUiKeys: number;
  translatedUiKeys: number;
  missingUiKeys: UIKey[];
  uiCompletionPct: number;
  cachedContentEntries: number;
  isComplete: boolean;
}

export interface TranslationAuditReport {
  generatedAt: string;
  totalLanguages: number;
  totalUiKeys: number;
  allLanguagesComplete: boolean;
  languages: LanguageAuditEntry[];
}

/**
 * Audits every configured language in WORLD_LANGUAGES for 100% UI dictionary completeness
 * and reports live cached scientific content counts.
 */
export function auditTranslationCoverage(
  serverStats?: Record<string, number>,
): TranslationAuditReport {
  const totalUiKeys = ALL_UI_KEYS.length;
  const languages: LanguageAuditEntry[] = WORLD_LANGUAGES.map((meta) => {
    const dict = UI_TRANSLATIONS[meta.code];
    const missingUiKeys: UIKey[] = [];

    for (const key of ALL_UI_KEYS) {
      const val = dict?.[key];
      if (!val || val.trim().length === 0) {
        missingUiKeys.push(key);
      }
    }

    const translatedUiKeys = totalUiKeys - missingUiKeys.length;
    const uiCompletionPct = totalUiKeys > 0 ? Math.round((translatedUiKeys / totalUiKeys) * 100) : 100;
    const localCount = translationStore.getCachedCount(meta.code);
    const serverCount = serverStats?.[meta.code] ?? 0;

    return {
      code: meta.code,
      nativeName: meta.nativeName,
      englishName: meta.englishName,
      rtl: Boolean(meta.rtl),
      totalUiKeys,
      translatedUiKeys,
      missingUiKeys,
      uiCompletionPct,
      cachedContentEntries: Math.max(localCount, serverCount),
      isComplete: missingUiKeys.length === 0,
    };
  });

  return {
    generatedAt: new Date().toISOString(),
    totalLanguages: languages.length,
    totalUiKeys,
    allLanguagesComplete: languages.every((l) => l.isComplete),
    languages,
  };
}
