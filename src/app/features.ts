import { Component, computed, effect, inject, signal } from '@angular/core';
import { DomSanitizer, Meta, SafeHtml, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CodeBlock } from './code-block';
import { ContentService } from './content.service';
import { I18nService } from './i18n/i18n.service';
import {
  CORE_PILLARS,
  FEATURE_ADVANTAGES,
  FEATURE_CATEGORIES,
  FEATURE_DOMAINS,
  FeatureCategoryId,
  SpotlightItem,
  SPOTLIGHT_ITEMS,
} from './features-data';

const DEFAULT_SPOTLIGHT_LABELS = [
  '一等多值返回',
  '精化类型与证明',
  '四轴契约体系',
  '三档内存与析构',
  '效应系统',
  '参数包与元数',
];

@Component({
  selector: 'app-features-page',
  imports: [CodeBlock, RouterLink],
  templateUrl: './features.html',
  styleUrl: './features.scss',
})
export class FeaturesPage {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly content = inject(ContentService);
  protected readonly i18n = inject(I18nService);
  protected readonly t = (key: string, params?: Record<string, string | number>): string =>
    this.i18n.t(key, params);
  private readonly inlineCache = new Map<string, SafeHtml>();
  private focusTimer?: ReturnType<typeof setTimeout>;

  protected readonly pillars = signal(CORE_PILLARS);
  protected readonly categories = signal(FEATURE_CATEGORIES);
  protected readonly domains = signal(FEATURE_DOMAINS);
  protected readonly advantages = signal(FEATURE_ADVANTAGES);
  protected readonly spotlights = signal(SPOTLIGHT_ITEMS);
  protected readonly spotlightLabels = signal<string[]>(DEFAULT_SPOTLIGHT_LABELS);

  protected readonly activeCategory = signal<FeatureCategoryId>('all');
  protected readonly query = signal('');
  protected readonly expandedIds = signal<ReadonlySet<string>>(new Set(['multi-value-return']));
  protected readonly spotlightIndex = signal(0);
  protected readonly focusedDomainId = signal<string | null>(null);

  protected readonly spotlight = computed<SpotlightItem>(
    () => this.spotlights()[this.spotlightIndex()],
  );
  protected readonly filteredDomains = computed(() => {
    const category = this.activeCategory();
    const terms = this.query().trim().toLowerCase().split(/\s+/).filter(Boolean);
    return this.domains().filter((domain) => {
      if (category !== 'all' && domain.category !== category) return false;
      if (!terms.length) return true;
      const haystack = [
        String(domain.index),
        domain.title,
        domain.en,
        domain.lead,
        domain.points.join(' '),
        domain.tags.join(' '),
        domain.code ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  });
  protected readonly allFilteredExpanded = computed(() => {
    const list = this.filteredDomains();
    const expanded = this.expandedIds();
    return list.length > 0 && list.every((domain) => expanded.has(domain.id));
  });

  constructor() {
    effect(() => {
      this.title.setTitle(this.t('fp.metaTitle'));
      this.meta.updateTag({ name: 'description', content: this.t('fp.metaDesc') });
    });
    effect(() => {
      const locale = this.i18n.locale();
      void this.content.loadFeaturesBundle().then((bundle) => {
        if (!bundle || this.i18n.locale() !== locale) return;
        this.pillars.set(bundle.pillars);
        this.categories.set(bundle.categories);
        this.domains.set(bundle.domains);
        this.advantages.set(bundle.advantages);
        this.spotlights.set(bundle.spotlights);
        this.spotlightLabels.set(bundle.spotlightLabels);
        this.inlineCache.clear();
      });
    });
  }

  protected countFor(category: FeatureCategoryId): number {
    return category === 'all'
      ? this.domains().length
      : this.domains().filter((domain) => domain.category === category).length;
  }

  protected categoryLabel(category: FeatureCategoryId): string {
    return this.categories().find((item) => item.id === category)?.label ?? '';
  }

  protected domainTitle(index: number): string {
    return this.domains().find((domain) => domain.index === index)?.title ?? '';
  }

  protected padIndex(index: number): string {
    return String(index).padStart(2, '0');
  }

  protected isExpanded(id: string): boolean {
    return this.expandedIds().has(id);
  }

  protected visiblePoints(id: string, points: string[]): string[] {
    return this.isExpanded(id) ? points : points.slice(0, 2);
  }

  protected setCategory(category: FeatureCategoryId): void {
    this.activeCategory.set(category);
  }

  protected onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected clearFilters(): void {
    this.query.set('');
    this.activeCategory.set('all');
  }

  protected toggleDomain(id: string): void {
    const next = new Set(this.expandedIds());
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.expandedIds.set(next);
  }

  protected toggleAllFiltered(): void {
    const list = this.filteredDomains();
    const next = new Set(this.expandedIds());
    if (this.allFilteredExpanded()) {
      list.forEach((domain) => next.delete(domain.id));
    } else {
      list.forEach((domain) => next.add(domain.id));
    }
    this.expandedIds.set(next);
  }

  protected selectSpotlight(index: number): void {
    this.spotlightIndex.set(index);
  }

  protected jumpToSpotlight(index: number): void {
    this.selectSpotlight(index);
    this.scrollToId('features-spotlight');
  }

  protected scrollToDomains(): void {
    this.scrollToId('features-domains');
  }

  protected showDomain(index: number): void {
    const domain = this.domains().find((item) => item.index === index);
    if (!domain) return;
    this.activeCategory.set('all');
    this.query.set('');
    const next = new Set(this.expandedIds());
    next.add(domain.id);
    this.expandedIds.set(next);
    this.focusedDomainId.set(domain.id);
    clearTimeout(this.focusTimer);
    this.focusTimer = setTimeout(() => {
      document
        .getElementById(`domain-${domain.id}`)
        ?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    });
    setTimeout(() => {
      if (this.focusedDomainId() === domain.id) this.focusedDomainId.set(null);
    }, 2600);
  }

  protected inlineMarkup(value: string): SafeHtml {
    const cached = this.inlineCache.get(value);
    if (cached) return cached;
    const escaped = value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
    const html = escaped
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
    const trusted = this.sanitizer.bypassSecurityTrustHtml(html);
    this.inlineCache.set(value, trusted);
    return trusted;
  }

  private scrollToId(id: string): void {
    document.getElementById(id)?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }
}
