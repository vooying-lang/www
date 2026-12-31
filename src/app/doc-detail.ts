import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from './content.service';
import { DocLevel, DocSection } from './content';
import { I18nService } from './i18n/i18n.service';
import { DEFAULT_LOCALE } from './i18n/locales';
import { MarkdownService, MarkdownHeading } from './markdown.service';
import { metaString, parseFrontmatter, markdownTitle, stripLeadingH1 } from './markdown-meta';

@Component({
  selector: 'app-doc-detail',
  imports: [RouterLink],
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
  protected readonly fallback = signal(false);
  protected readonly docs = computed(
    () =>
      this.level()
        ?.docs.filter((item) => item.published !== false)
        .sort((a, b) => a.index.localeCompare(b.index)) ?? [],
  );
  protected readonly selectedIndex = computed(() =>
    this.docs().findIndex((item) => item.id === this.doc()?.id),
  );
  protected readonly previousDocument = computed(() => this.docs()[this.selectedIndex() - 1]);
  protected readonly nextDocument = computed(() => this.docs()[this.selectedIndex() + 1]);
  protected readonly rendered = computed(() => this.markdownService.render(this.markdown()));
  protected readonly customPage = computed(() => this.route.snapshot.data['custom'] === true);
  protected readonly manualPage = computed(() => this.level()?.manual === true);
  private readonly i18n = inject(I18nService);
  protected readonly t = (key: string, params?: Record<string, string | number>): string =>
    this.i18n.t(key, params);
  private loadToken = 0;
  private lastLevelId = '';
  private lastId = '';
  private lastLocale = this.i18n.locale();

  constructor(
    private readonly route: ActivatedRoute,
    private readonly content: ContentService,
    private readonly markdownService: MarkdownService,
  ) {
    this.route.paramMap.subscribe((params) => {
      this.lastLevelId = params.get('level') ?? '';
      this.lastId = params.get('id') ?? params.get('slug') ?? '';
      void this.load(this.lastLevelId, this.lastId);
    });
    effect(() => {
      const locale = this.i18n.locale();
      if (locale !== this.lastLocale) {
        this.lastLocale = locale;
        void this.load(this.lastLevelId, this.lastId);
      }
    });
  }

  private async load(levelId: string, id: string): Promise<void> {
    const token = ++this.loadToken;
    this.loading.set(true);
    this.notFound.set(false);
    this.fallback.set(false);
    await this.content.loaded;
    if (token !== this.loadToken) return;

    const custom = this.route.snapshot.data['custom'] === true;
    if (custom) {
      const page = this.content.content().pages.find((item) => item.slug === id);
      if (!page) {
        this.doc.set(null);
        this.fallback.set(false);
        this.loading.set(false);
        this.notFound.set(true);
        return;
      }
      this.level.set(null);
      try {
        const raw = await this.content.loadMarkdown(page.file);
        if (token !== this.loadToken) return;
        this.fallback.set(this.i18n.locale() !== DEFAULT_LOCALE && this.content.isFallback(page.file));
        const { meta, body } = parseFrontmatter(raw);
        const title = metaString(meta, 'title') ?? markdownTitle(body) ?? page.title;
        const doc: DocSection = {
          id: page.slug,
          index: 'PAGE',
          title,
          subtitle: metaString(meta, 'subtitle') ?? page.summary,
          intro: page.summary,
          points: [],
          category: this.i18n.t('doc.projectCategory'),
        };
        this.doc.set(doc);
        this.setBody(stripLeadingH1(body));
      } catch {
        if (token !== this.loadToken) return;
        this.fallback.set(false);
        this.doc.set({
          id: page.slug,
          index: 'PAGE',
          title: page.title,
          subtitle: page.summary,
          intro: page.summary,
          points: [],
          category: this.i18n.t('doc.projectCategory'),
        });
        this.markdown.set('');
        this.hasMarkdown.set(false);
      }
      this.loading.set(false);
      return;
    }

    const foundLevel = this.content.findLevel(levelId) ?? null;
    this.level.set(foundLevel);
    if (!foundLevel) {
      this.doc.set(null);
      this.fallback.set(false);
      this.loading.set(false);
      this.notFound.set(true);
      return;
    }
    await this.content.loadLevelDocs(foundLevel.id);
    if (token !== this.loadToken) return;
    const currentLevel = this.content.findLevel(levelId) ?? foundLevel;
    this.level.set(currentLevel);
    const doc =
      currentLevel.docs.find((item) => item.id === id && item.published !== false) ?? null;
    this.doc.set(doc);
    if (!doc) {
      this.fallback.set(false);
      this.loading.set(false);
      this.notFound.set(true);
      return;
    }
    try {
      const raw = await this.content.loadDocMarkdown(currentLevel.id, doc);
      if (token !== this.loadToken) return;
      this.fallback.set(this.i18n.locale() !== DEFAULT_LOCALE && this.content.isFallback(`content/docs/${currentLevel.id}/${doc.id}.md`));
      const { body } = parseFrontmatter(raw);
      this.setBody(stripLeadingH1(body));
    } catch {
      if (token !== this.loadToken) return;
      this.fallback.set(false);
      this.markdown.set('');
      this.hasMarkdown.set(false);
      this.headings.set([]);
    }
    this.loading.set(false);
  }

  private setBody(body: string): void {
    this.markdown.set(body);
    this.hasMarkdown.set(true);
    this.headings.set(this.markdownService.headings(body));
  }
}
