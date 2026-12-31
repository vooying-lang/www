export type LocaleCode = 'zh-CN' | 'en' | 'zh-TW' | 'ja' | 'ko' | 'es' | 'fr' | 'de' | 'pt' | 'ru';

export interface LocaleInfo {
  code: LocaleCode;
  dir: string;
  urlPrefix: string;
  htmlLang: string;
  label: string;
  shortLabel: string;
}

export const DEFAULT_LOCALE: LocaleCode = 'zh-CN';
export const LOCALE_STORAGE_KEY = 'vy-locale';

export const LOCALES: readonly LocaleInfo[] = [
  { code: 'zh-CN', dir: 'zh-cn', urlPrefix: '', htmlLang: 'zh-CN', label: '简体中文', shortLabel: '中' },
  { code: 'en', dir: 'en', urlPrefix: 'en', htmlLang: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'zh-TW', dir: 'zh-tw', urlPrefix: 'zh-tw', htmlLang: 'zh-Hant', label: '繁體中文', shortLabel: '繁' },
  { code: 'ja', dir: 'ja', urlPrefix: 'ja', htmlLang: 'ja', label: '日本語', shortLabel: 'JA' },
  { code: 'ko', dir: 'ko', urlPrefix: 'ko', htmlLang: 'ko', label: '한국어', shortLabel: 'KO' },
  { code: 'es', dir: 'es', urlPrefix: 'es', htmlLang: 'es', label: 'Español', shortLabel: 'ES' },
  { code: 'fr', dir: 'fr', urlPrefix: 'fr', htmlLang: 'fr', label: 'Français', shortLabel: 'FR' },
  { code: 'de', dir: 'de', urlPrefix: 'de', htmlLang: 'de', label: 'Deutsch', shortLabel: 'DE' },
  { code: 'pt', dir: 'pt', urlPrefix: 'pt', htmlLang: 'pt', label: 'Português', shortLabel: 'PT' },
  { code: 'ru', dir: 'ru', urlPrefix: 'ru', htmlLang: 'ru', label: 'Русский', shortLabel: 'RU' },
];

export function findLocaleByPrefix(segment: string | null | undefined): LocaleInfo | undefined {
  if (!segment) return undefined;
  const lower = segment.toLowerCase();
  return LOCALES.find((info) => info.urlPrefix !== '' && info.urlPrefix === lower);
}

export function localeFromPathname(pathname: string): LocaleInfo {
  const segment = pathname.replace(/^\/+/, '').split(/[/?#]/)[0];
  return findLocaleByPrefix(segment) ?? LOCALES[0];
}
