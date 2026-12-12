import type { LanguageOption } from '../types/bioverse';

export type SupportedLanguageCode =
  | 'tr'
  | 'en'
  | 'de'
  | 'fr'
  | 'es'
  | 'it'
  | 'pt'
  | 'ru'
  | 'ar'
  | 'fa'
  | 'zh'
  | 'ja'
  | 'ko'
  | 'hi';

export const WORLD_LANGUAGES: LanguageOption[] = [
  { code: 'tr', nativeName: 'Türkçe', englishName: 'Turkish', turkishName: 'Türkçe', coverage: 'full' },
  { code: 'en', nativeName: 'English', englishName: 'English', turkishName: 'İngilizce', coverage: 'full' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', turkishName: 'Almanca', coverage: 'full' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', turkishName: 'Fransızca', coverage: 'full' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', turkishName: 'İspanyolca', coverage: 'full' },
  { code: 'it', nativeName: 'Italiano', englishName: 'Italian', turkishName: 'İtalyanca', coverage: 'full' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', turkishName: 'Portekizce', coverage: 'full' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', turkishName: 'Rusça', coverage: 'full' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', turkishName: 'Arapça', rtl: true, coverage: 'full' },
  { code: 'fa', nativeName: 'فارسی', englishName: 'Persian', turkishName: 'Farsça', rtl: true, coverage: 'full' },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese (Simplified)', turkishName: 'Çince', coverage: 'full' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', turkishName: 'Japonca', coverage: 'full' },
  { code: 'ko', nativeName: '한국어', englishName: 'Korean', turkishName: 'Korece', coverage: 'full' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', turkishName: 'Hintçe', coverage: 'full' },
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
