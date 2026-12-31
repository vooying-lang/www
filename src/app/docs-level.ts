import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from './content.service';
import { I18nService } from './i18n/i18n.service';

@Component({
  selector: 'app-docs-level',
  imports: [RouterLink],
  templateUrl: './docs-level.html',
  styleUrl: './docs.scss',
})
export class DocsLevel {
  private readonly i18n = inject(I18nService);
  protected readonly t = (key: string, params?: Record<string, string | number>): string =>
    this.i18n.t(key, params);
  protected readonly levelId = signal('');
  protected readonly level = computed(() => this.content.findLevel(this.levelId()));
  protected readonly levels = computed(() => this.content.docLevels());
  protected readonly documents = computed(
    () =>
      this.level()
        ?.docs.filter((doc) => doc.published !== false)
        .sort((a, b) => a.index.localeCompare(b.index)) ?? [],
  );
  protected readonly loading = computed(() => !this.content.ready());
  protected readonly notFound = computed(() => this.content.ready() && !this.level());

  constructor(
    private readonly route: ActivatedRoute,
    private readonly content: ContentService,
  ) {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('level') ?? '';
      this.levelId.set(id);
      void this.content.loaded.then(() => this.content.loadLevelDocs(id));
    });
  }
}
