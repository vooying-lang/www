import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { EN_MESSAGES } from './messages/en';
import { ZH_CN_MESSAGES } from './messages/zh-cn';
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, LocaleCode, LocaleInfo, LOCALES, findLocaleByPrefix, localeFromPathname } from './locales';

type MessageDictionary = Record<string, string>;

const DICTIONARY_LOADERS: Partial<Record<LocaleCode, () => Promise<MessageDictionary>>> = {
  'zh-TW': () => import('./messages/zh-tw').then((m) => m.default),
  ja: () => import('./messages/ja').then((m) => m.default),
  ko: () => import('./messages/ko').then((m) => m.default),
  es: () => import('./messages/es').then((m) => m.default),
  fr: () => import('./messages/fr').then((m) => m.default),
  de: () => import('./messages/de').then((m) => m.default),
  pt: () => import('./messages/pt').then((m) => m.default),
  ru: () => import('./messages/ru').then((m) => m.default),
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly document = inject(DOCUMENT);
  readonly locale = signal<LocaleCode>(initialUrlLocale());
  readonly localeInfo = computed<LocaleInfo>(() => LOCALES.find((info) => info.code === this.locale()) ?? LOCALES[0]);
  readonly locales = LOCALES;
  private readonly dictionaries = signal<Record<string, MessageDictionary>>({ 'zh-CN': ZH_CN_MESSAGES, en: EN_MESSAGES });
  private readonly pendingLoads = new Map<LocaleCode, Promise<void>>();

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.localeInfo().htmlLang;
    });
  }

  t(key: string, params?: Record<string, string | number>): string {
    const dict = this.dictionaries()[this.locale()];
    let text = dict?.[key] ?? EN_MESSAGES[key] ?? ZH_CN_MESSAGES[key] ?? key;
    if (params) {
      for (const [name, value] of Object.entries(params)) {
        text = text.replaceAll(`{${name}}`, String(value));
      }
    }
    return text;
  }

  loadDictionary(code: LocaleCode): Promise<void> {
    if (code === DEFAULT_LOCALE || code === 'en') return Promise.resolve();
    const pending = this.pendingLoads.get(code);
    if (pending) return pending;
    const loader = DICTIONARY_LOADERS[code];
    if (!loader) return Promise.resolve();
    const promise = loader()
      .then((dict) => {
        this.dictionaries.update((all) => ({ ...all, [code]: dict }));
      })
      .catch(() => {});
    this.pendingLoads.set(code, promise);
    return promise;
  }

  async useLocale(code: LocaleCode): Promise<void> {
    await this.loadDictionary(code);
    this.locale.set(code);
    this.document.documentElement.lang = this.localeInfo().htmlLang;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, code);
    } catch {}
  }

  setLocaleFromUrl(code: LocaleCode): void {
    if (this.locale() === code) return;
    this.locale.set(code);
    this.document.documentElement.lang = this.localeInfo().htmlLang;
    void this.loadDictionary(code);
  }

  contentPath(path: string): string {
    const clean = path.replace(/^\/+/, '');
    if (!clean.startsWith('content/') || clean.startsWith('content/i18n/')) return clean;
    return clean.replace(/^content\//, `content/i18n/${this.localeInfo().dir}/`);
  }

  localizeUrl(url: string): string {
    const prefix = this.localeInfo().urlPrefix;
    if (!prefix || !url.startsWith('/') || url.startsWith('//')) return url;
    if (url === `/${prefix}` || url.startsWith(`/${prefix}/`)) return url;
    return `/${prefix}${url}`;
  }

  unprefixedUrl(url: string): string {
    const match = /^\/([^/?#]+)(.*)$/.exec(url);
    if (match && findLocaleByPrefix(match[1])) {
      const rest = match[2] ?? '';
      if (!rest) return '/';
      return rest.startsWith('/') ? rest : `/${rest}`;
    }
    return url || '/';
  }

  storedPreferredLocale(): LocaleCode | null {
    try {
      const value = localStorage.getItem(LOCALE_STORAGE_KEY) as LocaleCode | null;
      return value && LOCALES.some((info) => info.code === value) ? value : null;
    } catch {
      return null;
    }
  }
}

function initialUrlLocale(): LocaleCode {
  try {
    return localeFromPathname(window.location.pathname).code;
  } catch {
    return DEFAULT_LOCALE;
  }
}
