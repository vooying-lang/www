import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from './content.service';

@Component({
  selector: 'app-docs-level',
  imports: [RouterLink],
  templateUrl: './docs-level.html',
  styleUrl: './docs.scss',
})
export class DocsLevel {
  protected readonly levelId = signal('');
  protected readonly level = computed(() => [...this.content.content().docLevels, ...this.content.content().manualLevels].find((level) => level.id === this.levelId()));
  protected readonly levels = computed(() => this.content.content().docLevels);
  protected readonly documents = computed(() => this.level()?.docs.filter((doc) => doc.published !== false).sort((a, b) => a.index.localeCompare(b.index)) ?? []);
  protected readonly loading = computed(() => !this.content.ready());
  protected readonly notFound = computed(() => this.content.ready() && !this.level());

  constructor(
    private readonly route: ActivatedRoute,
    private readonly content: ContentService,
  ) {
    this.route.paramMap.subscribe((params) => this.levelId.set(params.get('level') ?? ''));
  }
}
