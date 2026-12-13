import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CodeBlock } from './code-block';
import { CodeExample } from './content';
import { ContentService } from './content.service';
import { exampleCategory, exampleLevel } from './example-utils';

@Component({
  selector: 'app-example-detail',
  imports: [RouterLink, CodeBlock],
  templateUrl: './example-detail.html',
  styleUrl: './examples.scss',
})
export class ExampleDetail {
  protected readonly example = signal<CodeExample | null>(null);
  protected readonly examples = computed(() => this.content.content().examples);
  protected readonly index = computed(() => this.examples().findIndex((item) => item.id === this.example()?.id));
  protected readonly previous = computed(() => this.index() > 0 ? this.examples()[this.index() - 1] : null);
  protected readonly next = computed(() => this.index() >= 0 && this.index() < this.examples().length - 1 ? this.examples()[this.index() + 1] : null);
  protected readonly categoryOf = exampleCategory;
  protected readonly levelOf = exampleLevel;

  constructor(private readonly route: ActivatedRoute, private readonly content: ContentService) {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.example.set(this.examples().find((example) => example.id === id) ?? null);
    });
  }
}
