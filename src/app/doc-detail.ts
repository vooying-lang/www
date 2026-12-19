import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from './content.service';
import { DocLevel, DocSection } from './content';
import { MarkdownService, MarkdownHeading } from './markdown.service';
import { CodeBlock } from './code-block';

@Component({
  selector: 'app-doc-detail',
  imports: [RouterLink, CodeBlock],
  templateUrl: './doc-detail.html',
  styleUrl: './docs.scss',
})
export class DocDetail {
  protected readonly doc = signal<DocSection | null>(null);
  protected readonly level = signal<DocLevel | null>(null);
  protected readonly markdown = signal('');
  protected readonly hasMarkdown = signal(false);
  protected readonly headings = signal<MarkdownHeading[]>([]);
  protected readonly loading = signal(true);
  protected readonly notFound = signal(false);
  protected readonly docs = computed(() => this.level()?.docs.filter((item) => item.published !== false).sort((a, b) => a.index.localeCompare(b.index)) ?? []);
  protected readonly selectedIndex = computed(() => this.docs().findIndex((item) => item.id === this.doc()?.id));
  protected readonly previousDocument = computed(() => this.docs()[this.selectedIndex() - 1]);
  protected readonly nextDocument = computed(() => this.docs()[this.selectedIndex() + 1]);
  protected readonly rendered = computed(() => this.markdownService.render(this.markdown()));
  protected readonly customPage = computed(() => this.route.snapshot.data['custom'] === true);
  protected readonly manualPage = computed(() => this.level()?.manual === true);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly content: ContentService,
    private readonly markdownService: MarkdownService,
  ) {
    this.route.paramMap.subscribe((params) => void this.load(
      params.get('level') ?? '',
      params.get('id') ?? params.get('slug') ?? '',
    ));
  }

  private async load(levelId: string, id: string): Promise<void> {
    this.loading.set(true);
    this.notFound.set(false);
    await this.content.loaded;
    const custom = this.route.snapshot.data['custom'] === true;
    const page = custom ? this.content.content().pages.find((item) => item.slug === id) : null;
    const level = custom ? null : [...this.content.content().docLevels, ...this.content.content().manualLevels].find((item) => item.id === levelId) ?? null;
    const doc = custom
      ? page ? { id: page.slug, index: 'PAGE', title: page.title, subtitle: page.summary, intro: page.summary, points: [], category: '项目' } : null
      : level?.docs.find((item) => item.id === id && item.published !== false) ?? null;
    this.level.set(level);
    this.doc.set(doc);
    if (!doc) {
      this.loading.set(false);
      this.notFound.set(true);
      return;
    }
    try {
      const body = custom ? doc.body ?? await this.content.loadMarkdown(page!.file) : await this.content.loadDocMarkdown(level!.id, doc);
      const lines = (body || doc.intro).trimStart().split('\n');
      if (lines[0]?.trim() === `# ${doc.title}`) lines.shift();
      this.markdown.set(lines.join('\n').trimStart());
      this.hasMarkdown.set(true);
    } catch {
      this.markdown.set(doc.intro);
      this.hasMarkdown.set(false);
    }
    this.headings.set(this.markdownService.headings(this.markdown()));
    this.loading.set(false);
  }
}
