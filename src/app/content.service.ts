import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';
import { DEFAULT_DOCS_HOME, DEFAULT_PAGE_CONTENTS, DEFAULT_SITE_CONTENT, SiteContent } from './site-content';
import { DocLevel, DocSection, DocsHome } from './content';
import { metaList, metaString, parseFrontmatter, markdownTitle } from './markdown-meta';
import { I18nService } from './i18n/i18n.service';
import { LocaleCode } from './i18n/locales';
import type { CorePillar, FeatureAdvantage, FeatureCategory, FeatureDomain, SpotlightItem } from './features-data';

export interface FeaturesBundle {
  categories: FeatureCategory[];
  pillars: CorePillar[];
  spotlights: SpotlightItem[];
  spotlightLabels: string[];
  domains: FeatureDomain[];
  advantages: FeatureAdvantage[];
}

@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly content = signal<SiteContent>(structuredClone(DEFAULT_SITE_CONTENT));
  readonly docLevels = signal<DocLevel[]>([]);
  readonly manualLevels = signal<DocLevel[]>([]);
  readonly docsHome = signal<DocsHome>(structuredClone(DEFAULT_DOCS_HOME));
  readonly ready = signal(false);
  readonly fallbackPaths = signal<ReadonlySet<string>>(new Set());
  private _loaded: Promise<void>;
  private loadedLocale: LocaleCode;
  private localeLoadToken = 0;
  private readonly document = inject(DOCUMENT);
  private readonly i18n = inject(I18nService);
  private readonly rawMarkdownCache = new Map<string, Promise<string>>();
  private readonly levelDocsLoaded = new Set<string>();
  private readonly featuresBundleCache = new Map<string, Promise<FeaturesBundle | null>>();
  private referenceIds: string[] = [];
  private applicationIds: string[] = [];

  get loaded(): Promise<void> {
    return this._loaded;
  }

  constructor() {
    this.loadedLocale = this.i18n.locale();
    this._loaded = this.load();
    effect(() => {
      const code = this.i18n.locale();
      if (code !== this.loadedLocale) {
        this.loadedLocale = code;
        const token = ++this.localeLoadToken;
        this._loaded = this.reloadForLocale(token);
      }
    });
  }

  async load(): Promise<void> {
    await this.loadSiteContent();
    await this.loadDocs();
    this.ready.set(true);
  }

  private async reloadForLocale(token: number): Promise<void> {
    this.levelDocsLoaded.clear();
    this.rawMarkdownCache.clear();
    this.fallbackPaths.set(new Set());
    this.ready.set(false);
    await this.loadSiteContent();
    if (token !== this.localeLoadToken) return;
    await this.loadDocs();
    if (token !== this.localeLoadToken) return;
    this.ready.set(true);
  }

  private async loadSiteContent(): Promise<void> {
    const localized = this.i18n.contentPath('content/site-content.json');
    const canonical = 'content/i18n/zh-cn/site-content.json';
    const candidates = Array.from(new Set([localized, canonical]));
    for (const candidate of candidates) {
      try {
        const response = await fetch(this.contentUrl(candidate), { cache: 'no-store' });
        if (response.ok) {
          const value = await response.json() as SiteContent;
          this.content.set(this.normalize(value));
          return;
        }
      } catch {
        // try next candidate or keep defaults
      }
    }
    this.content.set(structuredClone(DEFAULT_SITE_CONTENT));
  }

  async reloadDocs(): Promise<void> {
    this.levelDocsLoaded.clear();
    this.rawMarkdownCache.clear();
    await this.loadDocs();
  }

  isFallback(path: string): boolean {
    return this.fallbackPaths().has(path);
  }

  async loadMarkdown(path: string): Promise<string> {
    const clean = path.replace(/^\/+/g, '');
    const localized = this.i18n.contentPath(clean);
    const localizedText = await this.fetchMarkdownText(this.contentUrl(localized));
    if (localizedText !== null) {
      this.markFallback(clean, false);
      return localizedText;
    }
    const canonical = localized.replace(/^content\/i18n\/[^/]+\//, 'content/i18n/zh-cn/');
    if (canonical !== localized) {
      const fallbackText = await this.fetchMarkdownText(this.contentUrl(canonical));
      if (fallbackText !== null) {
        this.markFallback(clean, true);
        return fallbackText;
      }
    }
    throw new Error(`Markdown not found: ${localized}`);
  }

  private async fetchMarkdownText(url: string): Promise<string | null> {
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) return null;
      const contentType = response.headers?.get?.('content-type') ?? '';
      if (contentType.includes('text/html')) return null;
      const text = await response.text();
      return /^\s*<(!doctype|html)\b/i.test(text) ? null : text;
    } catch {
      return null;
    }
  }

  loadFeaturesBundle(): Promise<FeaturesBundle | null> {
    const prefix = this.i18n.localeInfo().urlPrefix || 'default';
    let cached = this.featuresBundleCache.get(prefix);
    if (!cached) {
      cached = this.fetchFeaturesBundle();
      this.featuresBundleCache.set(prefix, cached);
    }
    return cached;
  }

  private async fetchFeaturesBundle(): Promise<FeaturesBundle | null> {
    const path = this.i18n.contentPath('content/features.json');
    try {
      const response = await fetch(this.contentUrl(path), { cache: 'no-store' });
      if (!response.ok) return null;
      return await response.json() as FeaturesBundle;
    } catch {
      return null;
    }
  }

  private markFallback(path: string, fallback: boolean): void {
    const current = this.fallbackPaths();
    if (fallback === current.has(path)) return;
    const next = new Set(current);
    if (fallback) next.add(path);
    else next.delete(path);
    this.fallbackPaths.set(next);
  }

  async loadDocMarkdown(levelId: string, doc: DocSection): Promise<string> {
    return this.loadRawDoc(`content/docs/${levelId}/${doc.id}.md`);
  }

  async loadLevelDocs(levelId: string): Promise<DocSection[]> {
    const level = this.findLevel(levelId);
    if (!level) return [];
    if (!this.levelDocsLoaded.has(levelId)) {
      const entries = await Promise.all(level.docs.map(async (item) => {
        const path = `content/docs/${levelId}/${item.id}.md`;
        try {
          const raw = await this.loadRawDoc(path);
          const { meta, body } = parseFrontmatter(raw);
          return {
            ...item,
            index: metaString(meta, 'index') ?? item.index,
            title: metaString(meta, 'title') ?? markdownTitle(body) ?? item.id,
            subtitle: metaString(meta, 'subtitle') ?? '',
            intro: metaString(meta, 'intro') ?? '',
            points: metaList(meta, 'points') ?? [],
            label: metaString(meta, 'label') ?? undefined,
            category: level.category,
            published: meta['published'] !== false,
          } satisfies DocSection;
        } catch {
          return { ...item, published: false };
        }
      }));
      this.replaceLevelDocs(levelId, entries);
      this.levelDocsLoaded.add(levelId);
      return entries;
    }
    return this.findLevel(levelId)?.docs ?? [];
  }

  async firstDocUrl(levelId: string): Promise<string> {
    await this.loaded;
    const level = this.findLevel(levelId);
    if (!level) return '/docs';
    const docs = await this.loadLevelDocs(level.id);
    const first = docs.find((doc) => doc.published !== false);
    return first ? `/docs/${level.id}/${first.id}` : '/docs';
  }

  findLevel(levelId: string): DocLevel | undefined {
    return [...this.docLevels(), ...this.manualLevels()].find((level) => level.id === levelId);
  }

  referenceManuals(): DocLevel[] {
    return this.referenceIds.map((id) => this.manualLevels().find((level) => level.id === id)).filter((level): level is DocLevel => !!level);
  }

  applicationManuals(): DocLevel[] {
    return this.applicationIds.map((id) => this.manualLevels().find((level) => level.id === id)).filter((level): level is DocLevel => !!level);
  }

  private async loadDocs(): Promise<void> {
    try {
      const rootRaw = await this.loadMarkdown('content/docs/_index.md');
      const { meta } = parseFrontmatter(rootRaw);
      this.docsHome.set({
        eyebrow: metaString(meta, 'eyebrow') ?? DEFAULT_DOCS_HOME.eyebrow,
        title: metaString(meta, 'title') ?? DEFAULT_DOCS_HOME.title,
        description: metaString(meta, 'description') ?? '',
        countLabel: metaString(meta, 'countLabel') ?? DEFAULT_DOCS_HOME.countLabel,
        countHint: metaString(meta, 'countHint') ?? DEFAULT_DOCS_HOME.countHint,
        referenceEyebrow: metaString(meta, 'referenceEyebrow') ?? DEFAULT_DOCS_HOME.referenceEyebrow,
        referenceTitle: metaString(meta, 'referenceTitle') ?? DEFAULT_DOCS_HOME.referenceTitle,
        referenceDescription: metaString(meta, 'referenceDescription') ?? '',
        applicationEyebrow: metaString(meta, 'applicationEyebrow') ?? DEFAULT_DOCS_HOME.applicationEyebrow,
        applicationTitle: metaString(meta, 'applicationTitle') ?? DEFAULT_DOCS_HOME.applicationTitle,
      });
      const learningIds = metaList(meta, 'learning') ?? [];
      const referenceIds = metaList(meta, 'reference') ?? [];
      const applicationIds = metaList(meta, 'application') ?? [];
      this.referenceIds = referenceIds;
      this.applicationIds = applicationIds;
      const manualIds = [...referenceIds, ...applicationIds];
      const allIds = [...new Set([...learningIds, ...manualIds])];
      const loaded = await Promise.all(allIds.map(async (id) => this.loadLevelShell(id)));
      const byId = new Map(loaded.map((level) => [level.id, level]));
      this.docLevels.set(learningIds.map((id) => byId.get(id)).filter((level): level is DocLevel => !!level));
      this.manualLevels.set(manualIds.map((id) => byId.get(id)).filter((level): level is DocLevel => !!level));
    } catch {
      this.docLevels.set([]);
      this.manualLevels.set([]);
    }
  }

  private async loadLevelShell(id: string): Promise<DocLevel> {
    const raw = await this.loadMarkdown(`content/docs/${id}/_index.md`);
    const { meta } = parseFrontmatter(raw);
    const manual = meta['manual'] === true;
    const category = metaString(meta, 'category') ?? (manual ? '参考手册' : undefined);
    const name = metaString(meta, 'name') ?? id;
    const docIds = metaList(meta, 'docs') ?? [];
    return {
      id,
      name,
      title: metaString(meta, 'title') ?? name,
      eyebrow: metaString(meta, 'eyebrow') ?? '',
      description: metaString(meta, 'description') ?? '',
      poem: metaString(meta, 'poem') ?? '',
      manual,
      category,
      label: metaString(meta, 'label') ?? (manual ? (category === '应用指南' ? 'APPLICATION GUIDE' : 'REFERENCE MANUAL') : 'LEARNING GUIDE'),
      docs: docIds.map((docId, index) => ({
        id: docId,
        index: String(index + 1).padStart(2, '0'),
        title: docId,
        subtitle: '',
        intro: '',
        points: [],
        category,
        published: true,
      })),
    };
  }

  private replaceLevelDocs(levelId: string, docs: DocSection[]): void {
    this.docLevels.update((levels) => levels.map((level) => level.id === levelId ? { ...level, docs } : level));
    this.manualLevels.update((levels) => levels.map((level) => level.id === levelId ? { ...level, docs } : level));
  }

  private loadRawDoc(path: string): Promise<string> {
    const key = this.i18n.contentPath(path);
    let cached = this.rawMarkdownCache.get(key);
    if (!cached) {
      cached = this.loadMarkdown(path);
      this.rawMarkdownCache.set(key, cached);
      cached.catch(() => this.rawMarkdownCache.delete(key));
    }
    return cached;
  }

  private contentUrl(path: string): string {
    return new URL(path.replace(/^\/+/, ''), this.document.baseURI).toString();
  }

  private normalize(value: SiteContent): SiteContent {
    return {
      version: 1,
      examples: Array.isArray(value.examples) ? value.examples : [],
      memoryModes: Array.isArray(value.memoryModes) ? value.memoryModes : [],
      pages: Array.isArray(value.pages) ? value.pages : [],
      pageContents: Array.isArray(value.pageContents) ? value.pageContents : structuredClone(DEFAULT_PAGE_CONTENTS),
    };
  }
}
