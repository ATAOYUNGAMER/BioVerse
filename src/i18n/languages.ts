import type { LanguageOption } from '../types/bioverse';

export type SupportedLanguageCode = 'tr' | 'en';

export const WORLD_LANGUAGES: LanguageOption[] = [
  { code: 'tr', nativeName: 'Türkçe', englishName: 'Turkish', turkishName: 'Türkçe', coverage: 'full' },
  { code: 'en', nativeName: 'English', englishName: 'English', turkishName: 'İngilizce', coverage: 'full' },
];

export const SUPPORTED_LANGUAGE_CODES: SupportedLanguageCode[] = WORLD_LANGUAGES.map(
  (l) => l.code as SupportedLanguageCode,
);

export function isSupportedLanguage(code: string): code is SupportedLanguageCode {
  return SUPPORTED_LANGUAGE_CODES.includes(code as SupportedLanguageCode);
}

export function getLanguageMeta(code: string): LanguageOption {
  return (
    WORLD_LANGUAGES.find((l) => l.code === code) ?? WORLD_LANGUAGES[0]
  );
}
