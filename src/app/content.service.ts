import { APP_BASE_HREF } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { DEFAULT_PAGE_CONTENTS, DEFAULT_SITE_CONTENT, SiteContent } from './site-content';
import { DocSection } from './content';

@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly content = signal<SiteContent>(structuredClone(DEFAULT_SITE_CONTENT));
  readonly ready = signal(false);
  readonly loaded: Promise<void>;
  private readonly baseHref = inject(APP_BASE_HREF, { optional: true }) ?? '/';

  constructor() {
    this.loaded = this.load();
  }

  async load(): Promise<void> {
    try {
      const response = await fetch(this.contentUrl('content/site-content.json'), { cache: 'no-store' });
      if (response.ok) {
        const value = await response.json() as SiteContent;
        this.content.set(this.normalize(value));
      }
    } catch {
      this.content.set(structuredClone(DEFAULT_SITE_CONTENT));
    } finally {
      this.ready.set(true);
    }
  }

  async loadMarkdown(path: string): Promise<string> {
    const response = await fetch(this.contentUrl(path), { cache: 'no-store' });
    if (!response.ok) throw new Error(`Markdown not found: ${path}`);
    return response.text();
  }

  async loadDocMarkdown(levelId: string, doc: DocSection): Promise<string> {
    if (doc.body !== undefined) return doc.body;
    return this.loadMarkdown(`content/docs/${levelId}/${doc.id}.md`);
  }

  private contentUrl(path: string): string {
    const base = this.baseHref.endsWith('/') ? this.baseHref : `${this.baseHref}/`;
    return `${base}${path.replace(/^\/+/, '')}`;
  }

  private normalize(value: SiteContent): SiteContent {
    return {
      version: 1,
      examples: Array.isArray(value.examples) ? value.examples : [],
      memoryModes: Array.isArray(value.memoryModes) ? value.memoryModes : [],
      tools: Array.isArray(value.tools) ? value.tools : [],
      docLevels: Array.isArray(value.docLevels) ? value.docLevels : structuredClone(DEFAULT_SITE_CONTENT.docLevels),
      manualLevels: Array.isArray(value.manualLevels) ? value.manualLevels : structuredClone(DEFAULT_SITE_CONTENT.manualLevels),
      faqs: Array.isArray(value.faqs) ? value.faqs : [],
      pages: Array.isArray(value.pages) ? value.pages : [],
      pageContents: Array.isArray(value.pageContents) ? value.pageContents : structuredClone(DEFAULT_PAGE_CONTENTS),
    };
  }
}
