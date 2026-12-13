import { Injectable } from '@angular/core';

export interface DonationRecord {
  donorId: string;
  name: string;
  amount: number;
  date: string;
  message?: string;
}

@Injectable({ providedIn: 'root' })
export class DonationService {
  async list(): Promise<DonationRecord[]> {
    const response = await fetch('/content/donations.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Donation records unavailable: ${response.status}`);
    const value = await response.json() as { donations: DonationRecord[] };
    return Array.isArray(value.donations) ? value.donations : [];
  }
}
