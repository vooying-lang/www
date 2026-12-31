import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DonationRecord, DonationService } from './donation.service';
import { I18nService } from './i18n/i18n.service';

interface DonorRank {
  donorId: string;
  name: string;
  amount: number;
  message?: string;
  rank: number;
}

type RankingPeriod = 'total' | 'annual';

@Component({
  selector: 'app-donation',
  imports: [RouterLink],
  templateUrl: './donation.html',
  styleUrl: './donation.scss',
})
export class DonationPage {
  private readonly i18n = inject(I18nService);
  protected readonly t = (key: string, params?: Record<string, string | number>): string =>
    this.i18n.t(key, params);
  protected readonly records = signal<DonationRecord[]>([]);
  protected readonly period = signal<RankingPeriod>('total');
  protected readonly loading = signal(true);
  protected readonly failed = signal(false);
  protected readonly currentYear = new Date().getFullYear();
  protected readonly totalAmount = computed(() =>
    this.records().reduce((sum, record) => sum + record.amount, 0),
  );
  protected readonly annualAmount = computed(() =>
    this.records()
      .filter((record) => this.recordYear(record) === this.currentYear)
      .reduce((sum, record) => sum + record.amount, 0),
  );
  protected readonly supporterCount = computed(
    () => new Set(this.records().map((record) => record.donorId)).size,
  );
  protected readonly ranking = computed(() => this.buildRanking(this.period()));
  protected readonly podium = computed(() =>
    [this.ranking()[1], this.ranking()[0], this.ranking()[2]].filter(
      (donor) => donor !== undefined,
    ),
  );
  protected readonly remaining = computed(() => this.ranking().slice(3));

  constructor(private readonly donations: DonationService) {
    void this.load();
  }

  protected setPeriod(period: RankingPeriod): void {
    this.period.set(period);
  }

  protected formatAmount(amount: number): string {
    return new Intl.NumberFormat(this.i18n.localeInfo().htmlLang, {
      style: 'currency',
      currency: 'CNY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  }

  protected initial(name: string): string {
    return name.trim().slice(0, 1).toUpperCase();
  }

  protected scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }

  protected retry(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    this.loading.set(true);
    this.failed.set(false);
    try {
      this.records.set(await this.donations.list());
    } catch {
      this.failed.set(true);
    } finally {
      this.loading.set(false);
    }
  }

  private buildRanking(period: RankingPeriod): DonorRank[] {
    const donors = new Map<string, DonationRecord[]>();
    for (const record of this.records()) {
      if (period === 'annual' && this.recordYear(record) !== this.currentYear) continue;
      donors.set(record.donorId, [...(donors.get(record.donorId) ?? []), record]);
    }
    return Array.from(donors, ([donorId, records]) => ({
      donorId,
      name: records.at(-1)!.name,
      amount: records.reduce((sum, record) => sum + record.amount, 0),
      message: [...records].reverse().find((record) => record.message)?.message,
      rank: 0,
    }))
      .sort((a, b) => b.amount - a.amount || a.name.localeCompare(b.name, 'zh-CN'))
      .map((donor, index) => ({ ...donor, rank: index + 1 }));
  }

  private recordYear(record: DonationRecord): number {
    return new Date(record.date).getFullYear();
  }
}
