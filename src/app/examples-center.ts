import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from './content.service';
import { exampleCategory, exampleLevel } from './example-utils';

@Component({
  selector: 'app-examples-center',
  imports: [RouterLink],
  templateUrl: './examples-center.html',
  styleUrl: './examples.scss',
})
export class ExamplesCenter {
  protected readonly query = signal('');
  protected readonly category = signal('全部');
  protected readonly examples = computed(() => this.content.content().examples);
  protected readonly categories = computed(() => ['全部', ...new Set(this.examples().map((example) => exampleCategory(example)))]);
  protected readonly filtered = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.examples().filter((example) => {
      const inCategory = this.category() === '全部' || exampleCategory(example) === this.category();
      const haystack = `${example.label} ${example.description} ${example.file} ${example.code}`.toLowerCase();
      return inCategory && (!query || haystack.includes(query));
    });
  });
  protected readonly categoryOf = exampleCategory;
  protected readonly levelOf = exampleLevel;

  constructor(private readonly content: ContentService) {}

  protected setQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected preview(code: string): string {
    return code.split('\n').slice(0, 5).join('\n');
  }
}
