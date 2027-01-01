export const LOCALES = ['en', 'es', 'eu', 'ja', 'zh', 'ko'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export interface LocaleMeta {
  code: Locale;
  htmlLang: string;
  label: string;
  shortLabel: string;
  ogLocale: string;
  googleFontFamily?: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    htmlLang: 'en',
    label: 'English',
    shortLabel: 'EN',
    ogLocale: 'en_US',
  },
  es: {
    code: 'es',
    htmlLang: 'es',
    label: 'Español',
    shortLabel: 'ES',
    ogLocale: 'es_ES',
  },
  eu: {
    code: 'eu',
    htmlLang: 'eu',
    label: 'Euskara',
    shortLabel: 'EU',
    ogLocale: 'eu_ES',
  },
  ja: {
    code: 'ja',
    htmlLang: 'ja',
    label: '日本語',
    shortLabel: 'JA',
    ogLocale: 'ja_JP',
    googleFontFamily: 'Noto+Sans+JP:wght@400;500;600;700',
  },
  zh: {
    code: 'zh',
    htmlLang: 'zh-Hans',
    label: '中文',
    shortLabel: 'ZH',
    ogLocale: 'zh_CN',
    googleFontFamily: 'Noto+Sans+SC:wght@400;500;600;700',
  },
  ko: {
    code: 'ko',
    htmlLang: 'ko',
    label: '한국어',
    shortLabel: 'KO',
    ogLocale: 'ko_KR',
    googleFontFamily: 'Noto+Sans+KR:wght@400;500;600;700',
  },
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

export function pickLocalized<T>(map: Partial<Record<Locale, T>> & { en: T }, locale: Locale): T {
  return map[locale] ?? map.en;
}
