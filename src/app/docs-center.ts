import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SafeHtml } from '@angular/platform-browser';
import { ContentService } from './content.service';
import { DocSection } from './content';
import { MarkdownHeading, MarkdownService } from './markdown.service';

@Component({
  selector: 'app-docs-center',
  imports: [RouterLink],
  templateUrl: './docs-center.html',
  styleUrl: './docs.scss',
})
export class DocsCenter {
  protected readonly documents = signal<DocSection[]>([]);
  protected readonly selectedId = signal('');
  protected readonly selectedDocument = computed(() => this.documents().find((doc) => doc.id === this.selectedId()));
  protected readonly selectedIndex = computed(() => this.documents().findIndex((doc) => doc.id === this.selectedId()));
  protected readonly previousDocument = computed(() => this.documents()[this.selectedIndex() - 1]);
  protected readonly nextDocument = computed(() => this.documents()[this.selectedIndex() + 1]);
  protected readonly groups = computed(() => [
    { category: '语言设计', label: '语言与核心能力' },
    { category: '编译与工具', label: '工具与编译架构' },
  ].map((group) => ({ ...group, documents: this.documents().filter((doc) => (doc.category || '语言设计') === group.category) })).filter((group) => group.documents.length));
  protected readonly rendered = signal<SafeHtml | null>(null);
  protected readonly headings = signal<MarkdownHeading[]>([]);
  protected readonly loading = signal(true);
  protected readonly contentLoading = signal(false);
  protected readonly error = signal('');
  private requestVersion = 0;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly content: ContentService,
    private readonly markdownService: MarkdownService,
  ) {
    void this.loadDocuments();
    this.route.fragment.subscribe((fragment) => {
      if (fragment && fragment !== this.selectedId() && this.documents().some((doc) => doc.id === fragment)) void this.selectDocument(fragment);
    });
  }

  protected async selectDocument(id: string, scroll = true): Promise<void> {
    const doc = this.documents().find((item) => item.id === id);
    if (!doc) return;
    if (this.selectedId() === id && this.rendered()) {
      if (scroll) this.scrollToDocument();
      return;
    }
    const version = ++this.requestVersion;
    this.selectedId.set(id);
    this.contentLoading.set(true);
    this.error.set('');
    this.rendered.set(null);
    this.headings.set([]);
    try {
      let body: string;
      try {
        body = doc.body ?? await this.content.loadMarkdown(`content/docs/${doc.id}.md`);
      } catch {
        body = [doc.intro, ...doc.points.map((point) => `- ${point}`)].join('\n\n');
      }
      if (version !== this.requestVersion) return;
      const lines = body.trimStart().split('\n');
      if (lines[0]?.trim() === `# ${doc.title}`) lines.shift();
      const markdown = lines.join('\n').trimStart();
      this.headings.set(this.markdownService.headings(markdown, `guide-${id}`));
      this.rendered.set(this.markdownService.render(markdown, `guide-${id}`));
      this.contentLoading.set(false);
      if (scroll) setTimeout(() => this.scrollToDocument());
    } catch {
      if (version !== this.requestVersion) return;
      this.contentLoading.set(false);
      this.error.set('暂时无法显示这篇教程，请稍后重试。');
    }
  }

  protected retry(): void {
    void this.loadDocuments();
  }

  private async loadDocuments(): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      await this.content.load();
      const documents = this.content.content().docs.filter((doc) => doc.published !== false).sort((a, b) => a.index.localeCompare(b.index));
      this.documents.set(documents);
      const fragment = this.route.snapshot.fragment;
      const selected = documents.find((doc) => doc.id === fragment) ?? documents.find((doc) => doc.id === 'language') ?? documents[0];
      if (!selected) throw new Error('No published guides');
      this.loading.set(false);
      await this.selectDocument(selected.id, false);
    } catch {
      this.loading.set(false);
      this.contentLoading.set(false);
      this.error.set('暂时无法读取官网教程，请刷新页面重试。');
    }
  }

  protected scrollToHeading(id: string, event: Event): void {
    event.preventDefault();
    this.scrollToElement(document.getElementById(id));
  }

  private scrollToDocument(): void {
    this.scrollToElement(document.querySelector('.grammar-document'));
  }

  private scrollToElement(element: Element | null): void {
    if (!element) return;
    const top = window.scrollY + element.getBoundingClientRect().top - 100;
    window.scrollTo({ top, left: 0 });
  }
}
