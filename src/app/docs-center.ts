import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from './content.service';
import { DocLevel } from './content';
import { I18nService } from './i18n/i18n.service';

@Component({
  selector: 'app-docs-center',
  imports: [RouterLink],
  templateUrl: './docs-center.html',
  styleUrl: './docs.scss',
})
export class DocsCenter {
  private readonly i18n = inject(I18nService);
  protected readonly t = (key: string, params?: Record<string, string | number>): string =>
    this.i18n.t(key, params);
  protected readonly levels = computed(() => this.content.docLevels());
  protected readonly home = computed(() => this.content.docsHome());
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  protected readonly referenceLinks = computed(() => this.toLinks(this.content.referenceManuals()));
  protected readonly applicationLinks = computed(() =>
    this.toLinks(this.content.applicationManuals()),
  );

  constructor(private readonly content: ContentService) {
    void this.loadLevels();
  }

  protected retry(): void {
    void this.loadLevels(true);
  }

  private async loadLevels(force = false): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      await this.content.loaded;
      if (force) await this.content.reloadDocs();
      if (!this.content.docLevels().length) this.error.set(this.i18n.t('docsCenter.errorDesc'));
    } catch {
      this.error.set(this.i18n.t('docsCenter.errorDesc'));
    } finally {
      this.loading.set(false);
    }
  }

  private toLinks(levels: DocLevel[]) {
    return levels.map((level) => {
      const first = level.docs.find((doc) => doc.published !== false);
      return {
        title: level.title || level.name,
        description: level.description,
        route: first ? ['/docs', level.id, first.id] : ['/docs', level.id],
      };
    });
  }
}
