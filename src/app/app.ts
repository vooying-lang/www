import { Component, HostListener, ViewEncapsulation, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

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
  protected readonly colorTheme = signal<'light' | 'dark'>(initialTheme());
  protected readonly mobileOpen = signal(false);
  protected readonly scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.mobileOpen.set(false);
  }

  protected toggleTheme(): void {
    const theme = this.colorTheme() === 'light' ? 'dark' : 'light';
    this.colorTheme.set(theme);
    try {
      localStorage.setItem('vy-theme', theme);
    } catch {}
  }

  protected toggleMobile(): void {
    this.mobileOpen.update((open) => !open);
  }

  protected closeMobile(): void {
    this.mobileOpen.set(false);
  }
}

function initialTheme(): 'light' | 'dark' {
  try {
    return localStorage.getItem('vy-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}
