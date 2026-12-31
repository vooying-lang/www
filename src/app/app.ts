import { Component, HostListener, ViewEncapsulation, inject, signal } from '@angular/core';
import { Location } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { I18nService } from './i18n/i18n.service';
import { DEFAULT_LOCALE, LocaleCode, LOCALES } from './i18n/locales';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styleUrls: ['./app.scss', './app-theme.scss', './app-light.scss', './app-routing.scss'],
  templateUrl: './app.html',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class.theme-light]': 'colorTheme() === "light"',
    '[class.theme-dark]': 'colorTheme() === "dark"',
  },
})
export class App {
  protected readonly i18n = inject(I18nService);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  protected readonly colorTheme = signal<'light' | 'dark'>(initialTheme());
  protected readonly mobileOpen = signal(false);
  protected readonly langOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly t = (key: string, params?: Record<string, string | number>): string => this.i18n.t(key, params);

  constructor() {
    if (window.location.pathname === '/' && this.i18n.locale() === DEFAULT_LOCALE) {
      const preferred = this.i18n.storedPreferredLocale();
      if (preferred && preferred !== DEFAULT_LOCALE) {
        const info = LOCALES.find((item) => item.code === preferred);
        void this.i18n.loadDictionary(preferred).then(() => {
          if (window.location.pathname === '/' && this.i18n.locale() === DEFAULT_LOCALE && info) {
            void this.i18n.useLocale(preferred).then(() => this.router.navigateByUrl(`/${info.urlPrefix}`));
          }
        });
      }
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.mobileOpen.set(false);
    this.langOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!(event.target as HTMLElement | null)?.closest?.('.lang-switcher')) {
      this.langOpen.set(false);
    }
  }

  protected toggleTheme(): void {
    const theme = this.colorTheme() === 'light' ? 'dark' : 'light';
    this.colorTheme.set(theme);
    try {
      localStorage.setItem('vy-theme', theme);
    } catch {}
  }

  protected toggleMobile(): void {
    this.langOpen.set(false);
    this.mobileOpen.update((open) => !open);
  }

  protected closeMobile(): void {
    this.mobileOpen.set(false);
  }

  protected toggleLang(): void {
    this.langOpen.update((open) => !open);
  }

  protected async switchLanguage(code: LocaleCode): Promise<void> {
    this.langOpen.set(false);
    this.closeMobile();
    if (code === this.i18n.locale()) return;
    const currentUrl = window.location.pathname + window.location.search + window.location.hash;
    const unprefixed = this.i18n.unprefixedUrl(currentUrl);
    const info = LOCALES.find((item) => item.code === code) ?? LOCALES[0];
    await this.i18n.useLocale(code);
    const unprefixedPath = unprefixed.split(/[?#]/)[0] || '/';
    const unprefixedSuffix = unprefixed.slice(unprefixedPath.length);
    const targetUrl = info.urlPrefix ? (unprefixedPath === '/' ? `/${info.urlPrefix}` : `/${info.urlPrefix}${unprefixedPath}`) + unprefixedSuffix : unprefixed;
    await this.router.navigateByUrl(unprefixed, { skipLocationChange: true });
    if (window.location.pathname + window.location.search !== targetUrl.split('#')[0]) {
      this.location.go(targetUrl);
    }
  }
}

function initialTheme(): 'light' | 'dark' {
  try {
    return localStorage.getItem('vy-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}
