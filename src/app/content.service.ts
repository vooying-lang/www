import { Injectable, signal } from '@angular/core';
import { DEFAULT_PAGE_CONTENTS, DEFAULT_SITE_CONTENT, SiteContent } from './site-content';

@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly content = signal<SiteContent>(structuredClone(DEFAULT_SITE_CONTENT));
  readonly ready = signal(false);
  readonly loaded: Promise<void>;

  constructor() {
    this.loaded = this.load();
  }

  async load(): Promise<void> {
    try {
      const response = await fetch('/content/site-content.json', { cache: 'no-store' });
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
    const response = await fetch(`/${path}`, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Markdown not found: ${path}`);
    return response.text();
  }

  private normalize(value: SiteContent): SiteContent {
    return {
      version: 1,
      examples: Array.isArray(value.examples) ? value.examples : [],
      memoryModes: Array.isArray(value.memoryModes) ? value.memoryModes : [],
      tools: Array.isArray(value.tools) ? value.tools : [],
      docs: Array.isArray(value.docs) ? value.docs : [],
      faqs: Array.isArray(value.faqs) ? value.faqs : [],
      pages: Array.isArray(value.pages) ? value.pages : [],
      pageContents: Array.isArray(value.pageContents) ? value.pageContents : structuredClone(DEFAULT_PAGE_CONTENTS),
    };
  }
}
