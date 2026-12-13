import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from './content.service';
import { DocSection } from './content';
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
  protected readonly markdown = signal('');
  protected readonly hasMarkdown = signal(false);
  protected readonly headings = signal<MarkdownHeading[]>([]);
  protected readonly loading = signal(true);
  protected readonly notFound = signal(false);
  protected readonly docs = computed(() => this.content.content().docs.filter((item) => item.published !== false).sort((a, b) => a.index.localeCompare(b.index)));
  protected readonly rendered = computed(() => this.markdownService.render(this.markdown()));
  protected readonly customPage = computed(() => this.route.snapshot.data['custom'] === true);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly content: ContentService,
    private readonly markdownService: MarkdownService,
  ) {
    this.route.paramMap.subscribe((params) => void this.load(params.get('id') ?? params.get('slug') ?? ''));
  }

  private async load(id: string): Promise<void> {
    this.loading.set(true);
    this.notFound.set(false);
    await this.content.loaded;
    const custom = this.route.snapshot.data['custom'] === true;
    const page = custom ? this.content.content().pages.find((item) => item.slug === id) : null;
    const doc = custom
      ? page ? { id: page.slug, index: 'PAGE', title: page.title, subtitle: page.summary, intro: page.summary, points: [], category: '项目' } : null
      : this.content.content().docs.find((item) => item.id === id && item.published !== false) ?? null;
    this.doc.set(doc);
    if (!doc) {
      this.loading.set(false);
      this.notFound.set(true);
      return;
    }
    try {
      const body = doc.body ?? await this.content.loadMarkdown(custom ? page!.file : `content/docs/${doc.id}.md`);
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
