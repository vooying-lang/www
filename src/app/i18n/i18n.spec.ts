import { TestBed } from '@angular/core/testing';
import { Router, UrlHandlingStrategy, UrlSerializer, provideRouter, withComponentInputBinding } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';
import { ContentService } from '../content.service';
import { I18nService } from './i18n.service';
import { LOCALES } from './locales';
import { metaList, parseFrontmatter } from '../markdown-meta';
import { LocaleUrlHandlingStrategy, LocaleUrlSerializer } from './locale-url-serializer';

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, '', '/');
  document.documentElement.lang = 'zh-CN';
  vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
    const url = new URL(String(input), 'http://localhost/');
    const marker = url.pathname.indexOf('content/');
    const rel = marker >= 0 ? url.pathname.slice(marker) : '';
    const raw = rawFiles[`../../../${rel}`];
    if (raw === undefined) return new Response('Not found', { status: 404 });
    return new Response(raw, { status: 200, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const rawFiles = (import.meta as ImportMeta & {
  glob(pattern: string, options: Record<string, unknown>): Record<string, string>;
}).glob('../../../content/**/*.{md,json}', { query: '?raw', import: 'default', eager: true });

describe('I18nService', () => {
  it('defaults to Simplified Chinese and switches UI messages reactively', async () => {
    TestBed.configureTestingModule({});
    const i18n = TestBed.inject(I18nService);
    expect(i18n.locale()).toBe('zh-CN');
    expect(i18n.t('nav.docs')).toBe('文档');

    await i18n.useLocale('en');
    expect(i18n.locale()).toBe('en');
    expect(i18n.t('nav.docs')).toBe('Docs');
    expect(document.documentElement.lang).toBe('en');

    await i18n.useLocale('ja');
    expect(i18n.locale()).toBe('ja');
    expect(i18n.t('nav.docs')).not.toBe('Docs');
  });

  it('maps localized content paths and locale-prefixed URLs cleanly', async () => {
    TestBed.configureTestingModule({});
    const i18n = TestBed.inject(I18nService);
    expect(i18n.locale()).toBe('zh-CN');
    expect(i18n.contentPath('content/docs/_index.md')).toBe('content/i18n/zh-cn/docs/_index.md');
    await i18n.useLocale('zh-TW');
    expect(i18n.contentPath('content/docs/_index.md')).toBe('content/i18n/zh-tw/docs/_index.md');
    expect(i18n.localizeUrl('/docs?a=1')).toBe('/zh-tw/docs?a=1');
    expect(i18n.unprefixedUrl('/zh-tw/docs?a=1#top')).toBe('/docs?a=1#top');
    expect(i18n.unprefixedUrl('/en')).toBe('/');
    expect(i18n.unprefixedUrl('/docs/beginner')).toBe('/docs/beginner');
  });
});

describe('Unified i18n content layout', () => {
  it('stores every language under content/i18n/<dir> with identical file sets and catalog lists', () => {
    const fileSets = new Map<string, Set<string>>();
    for (const info of LOCALES) {
      const prefix = `../../../content/i18n/${info.dir}/`;
      expect(rawFiles[`${prefix}site-content.json`], info.dir).toBeDefined();
      expect(rawFiles[`${prefix}features.json`], info.dir).toBeDefined();
      expect(rawFiles[`${prefix}docs/_index.md`], info.dir).toBeDefined();
      const relFiles = new Set(
        Object.keys(rawFiles)
          .filter((k) => k.startsWith(prefix) && (k.endsWith('.md') || k.endsWith('.json')))
          .map((k) => k.slice(prefix.length)),
      );
      fileSets.set(info.dir, relFiles);
    }
    const refFiles = fileSets.get('zh-cn')!;
    for (const info of LOCALES) {
      expect([...fileSets.get(info.dir)!].sort(), `${info.dir} file set`).toEqual([...refFiles].sort());
    }

    const indexFiles = [...refFiles].filter((rel) => rel.endsWith('/_index.md') || rel === 'docs/_index.md');
    for (const rel of indexFiles) {
      const refRaw = rawFiles[`../../../content/i18n/zh-cn/${rel}`];
      expect(refRaw?.length, rel).toBeGreaterThan(50);
      const refMeta = parseFrontmatter(refRaw).meta;
      for (const info of LOCALES) {
        const raw = rawFiles[`../../../content/i18n/${info.dir}/${rel}`];
        expect(raw?.length, `${info.dir}/${rel}`).toBeGreaterThan(50);
        const meta = parseFrontmatter(raw).meta;
        for (const key of ['docs', 'learning', 'reference', 'application']) {
          expect(metaList(meta, key) ?? [], `${info.dir}/${rel} ${key}`).toEqual(metaList(refMeta, key) ?? []);
        }
      }
    }
  });

  it('loads default Chinese content from the zh-cn mirror without marking fallback', async () => {
    TestBed.configureTestingModule({});
    const i18n = TestBed.inject(I18nService);
    const content = TestBed.inject(ContentService);
    await content.loaded;
    const md = await content.loadMarkdown('content/pages/about.md');
    expect(md.length).toBeGreaterThan(50);
    expect(content.isFallback('content/pages/about.md')).toBe(false);
    expect(i18n.locale()).toBe('zh-CN');
  });
});

describe('Localized routing', () => {
  async function createAppAt(url: string) {
    window.history.replaceState(null, '', url);
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding()), { provide: UrlSerializer, useClass: LocaleUrlSerializer }, { provide: UrlHandlingStrategy, useClass: LocaleUrlHandlingStrategy }],
    });
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await router.initialNavigation();
    await router.navigateByUrl(url);
    await fixture.whenStable();
    fixture.detectChanges();
    return { fixture, router };
  }

  it('serves English pages under /en while keeping unprefixed routes in Chinese', async () => {
    const { fixture } = await createAppAt('/en/features');
    const i18n = TestBed.inject(I18nService);
    expect(i18n.locale()).toBe('en');
    await i18n.loadDictionary('en');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/en/features');
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a[href="/en/docs"]')).toBeTruthy();
    expect(compiled.querySelector('.desktop-nav a')?.textContent?.trim()).toBe('Features');
  });

  it('switches language from the header menu preserving the current route', async () => {
    const { fixture, router } = await createAppAt('/en/docs');
    const i18n = TestBed.inject(I18nService);
    await i18n.loadDictionary('ja');
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    (compiled.querySelector('.lang-toggle') as HTMLButtonElement).click();
    fixture.detectChanges();
    const items = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.lang-menu button'));
    const jaButton = items.find((button) => button.textContent?.includes('日本語'));
    expect(jaButton).toBeTruthy();
    jaButton!.click();
    await fixture.whenStable();
    await new Promise((r) => setTimeout(r, 0));
    fixture.detectChanges();

    expect(i18n.locale()).toBe('ja');
    expect(router.url).toBe('/ja/docs');
    expect(compiled.querySelector('.desktop-nav a[href="/ja/features"]')).toBeTruthy();
    expect(localStorage.getItem('vy-locale')).toBe('ja');
  });

  it('keeps the default unprefixed route in Chinese', async () => {
    const { fixture, router } = await createAppAt('/');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(TestBed.inject(I18nService).locale()).toBe('zh-CN');
    expect(router.url).toBe('/');
    expect((fixture.nativeElement as HTMLElement).querySelector('a[href="/docs"]')).toBeTruthy();
  });
});

describe('Localized content loading', () => {
  it('loads translated Markdown for English and falls back to source when missing', async () => {
    TestBed.configureTestingModule({});
    const i18n = TestBed.inject(I18nService);
    const content = TestBed.inject(ContentService);
    await content.loaded;
    await i18n.useLocale('en');
    await content.loaded;

    const enAbout = await content.loadMarkdown('content/pages/about.md');
    expect(enAbout).not.toContain('# 关于');
    expect(content.isFallback('content/pages/about.md')).toBe(false);

    const baseMock = globalThis.fetch;
    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes('content/i18n/en/pages/news.md')) {
        return new Response('Not found', { status: 404 });
      }
      return baseMock(input as RequestInfo | URL, init);
    });
    const fallbackMd = await content.loadMarkdown('content/pages/news.md');
    expect(fallbackMd).toContain('新闻');
    expect(content.isFallback('content/pages/news.md')).toBe(true);
  });
});
