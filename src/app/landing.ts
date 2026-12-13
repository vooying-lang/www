import { AfterViewInit, Component, computed, effect, input, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UpperCasePipe } from '@angular/common';
import { CodeBlock } from './code-block';
import { ContentService } from './content.service';
import { copyText } from './copy-text';
import { DEFAULT_PAGE_CONTENTS } from './site-content';
import { MarkdownService } from './markdown.service';

@Component({
  selector: 'app-landing',
  imports: [CodeBlock, UpperCasePipe, RouterLink],
  templateUrl: './landing.html',
})
export class LandingPage implements AfterViewInit {
  readonly page = input.required<string>();
  protected readonly examples = computed(() => this.content.content().examples);
  protected readonly memoryModes = computed(() => this.content.content().memoryModes);
  protected readonly tools = computed(() => this.content.content().tools);
  protected readonly faqs = computed(() => this.content.content().faqs);
  protected readonly memoryCells = Array.from({ length: 30 }, (_, index) => index);
  protected readonly particles = Array.from({ length: 18 }, (_, index) => index);
  protected readonly selectedExampleId = signal('hello');
  protected readonly selectedMemoryId = signal('auto');
  protected readonly selectedToolId = signal('run');
  protected readonly openFaqIndex = signal(0);
  protected readonly commandCopied = signal(false);
  protected readonly pageContent = computed(() =>
    this.content.content().pageContents.find((item) => item.id === this.page()) ?? DEFAULT_PAGE_CONTENTS.find((item) => item.id === this.page()),
  );
  protected readonly pageMarkdown = signal('');
  protected readonly pageHtml = computed(() => this.markdownService.render(this.pageMarkdown()));
  protected readonly selectedExample = computed(
    () => this.examples().find((example) => example.id === this.selectedExampleId()) ?? this.examples()[0],
  );
  protected readonly memoryMode = computed(
    () => this.memoryModes().find((mode) => mode.id === this.selectedMemoryId()) ?? this.memoryModes()[0],
  );
  protected readonly selectedTool = computed(
    () => this.tools().find((tool) => tool.id === this.selectedToolId()) ?? this.tools()[0],
  );
  private copyTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private readonly content: ContentService,
    private readonly route: ActivatedRoute,
    private readonly markdownService: MarkdownService,
  ) {
    effect(() => void this.loadPageContent(this.page()));
    this.route.queryParams.subscribe((params) => {
      const example = params['example'];
      if (example && this.examples().some((item) => item.id === example)) this.selectedExampleId.set(example);
    });
  }

  ngAfterViewInit(): void {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) setTimeout(() => target.scrollIntoView());
  }

  protected selectExample(id: string): void {
    this.selectedExampleId.set(id);
  }

  protected selectMemory(id: string): void {
    this.selectedMemoryId.set(id);
  }

  protected selectTool(id: string): void {
    this.selectedToolId.set(id);
  }

  protected toggleFaq(index: number): void {
    this.openFaqIndex.update((current) => current === index ? -1 : index);
  }

  protected async copyInstallCommand(): Promise<void> {
    await copyText('cargo build --release');
    this.commandCopied.set(true);
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.commandCopied.set(false), 1800);
  }

  private async loadPageContent(id: string): Promise<void> {
    await this.content.loaded;
    const file = this.pageContent()?.file;
    if (!file) return;
    try {
      const markdown = await this.content.loadMarkdown(file);
      if (this.page() === id) this.pageMarkdown.set(markdown);
    } catch {
      if (this.page() === id) this.pageMarkdown.set('');
    }
  }
}
