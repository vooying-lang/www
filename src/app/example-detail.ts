import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CodeBlock } from './code-block';
import { CodeExample } from './content';
import { ContentService } from './content.service';
import { I18nService } from './i18n/i18n.service';
import { exampleCategoryKey, exampleLevelKey } from './example-utils';

@Component({
  selector: 'app-example-detail',
  imports: [RouterLink, CodeBlock],
  templateUrl: './example-detail.html',
  styleUrl: './examples.scss',
})
export class ExampleDetail {
  private readonly i18n = inject(I18nService);
  protected readonly t = (key: string, params?: Record<string, string | number>): string =>
    this.i18n.t(key, params);
  protected readonly selectedId = signal<string | null>(null);
  protected readonly example = computed(
    () => this.examples().find((item) => item.id === this.selectedId()) ?? null,
  );
  protected readonly examples = computed(() => this.content.content().examples);
  protected readonly index = computed(() =>
    this.examples().findIndex((item) => item.id === this.example()?.id),
  );
  protected readonly previous = computed(() =>
    this.index() > 0 ? this.examples()[this.index() - 1] : null,
  );
  protected readonly next = computed(() =>
    this.index() >= 0 && this.index() < this.examples().length - 1
      ? this.examples()[this.index() + 1]
      : null,
  );
  protected readonly categoryLabel = (example: CodeExample): string =>
    this.t(exampleCategoryKey(example));
  protected readonly levelLabel = (example: CodeExample): string =>
    this.t(exampleLevelKey(example));

  constructor(
    private readonly route: ActivatedRoute,
    private readonly content: ContentService,
  ) {
    this.route.paramMap.subscribe((params) => {
      this.selectedId.set(params.get('id'));
    });
  }
}
