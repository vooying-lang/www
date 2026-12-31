import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from './content.service';
import { CodeExample } from './content';
import { I18nService } from './i18n/i18n.service';
import { exampleCategoryKey, exampleLevelKey } from './example-utils';

@Component({
  selector: 'app-examples-center',
  imports: [RouterLink],
  templateUrl: './examples-center.html',
  styleUrl: './examples.scss',
})
export class ExamplesCenter {
  private readonly i18n = inject(I18nService);
  protected readonly t = (key: string, params?: Record<string, string | number>): string =>
    this.i18n.t(key, params);
  protected readonly query = signal('');
  protected readonly category = signal('ex.cat.all');
  protected readonly examples = computed(() => this.content.content().examples);
  protected readonly categories = computed(() => [
    'ex.cat.all',
    ...new Set(this.examples().map((example) => exampleCategoryKey(example))),
  ]);
  protected readonly filtered = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.examples().filter((example) => {
      const key = exampleCategoryKey(example);
      const inCategory = this.category() === 'ex.cat.all' || key === this.category();
      const haystack =
        `${example.label} ${example.description} ${example.file} ${example.code} ${this.t(key)}`.toLowerCase();
      return inCategory && (!query || haystack.includes(query));
    });
  });
  protected readonly categoryLabel = (example: CodeExample): string =>
    this.t(exampleCategoryKey(example));
  protected readonly levelLabel = (example: CodeExample): string =>
    this.t(exampleLevelKey(example));

  constructor(private readonly content: ContentService) {}

  protected setQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected preview(code: string): string {
    return code.split('\n').slice(0, 5).join('\n');
  }
}
