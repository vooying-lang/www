import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { Location, ViewportScroller } from '@angular/common';
import { NavigationEnd, Router, UrlHandlingStrategy, UrlSerializer, provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { LocaleUrlHandlingStrategy, LocaleUrlSerializer } from './i18n/locale-url-serializer';
import { I18nService } from './i18n/i18n.service';
import { localeFromPathname } from './i18n/locales';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    { provide: UrlSerializer, useClass: LocaleUrlSerializer },
    { provide: UrlHandlingStrategy, useClass: LocaleUrlHandlingStrategy },
    provideAppInitializer(() => {
      inject(ViewportScroller).setOffset([0, 110]);
      const i18n = inject(I18nService);
      const router = inject(Router);
      const location = inject(Location);
      router.events.subscribe((event) => {
        if (event instanceof NavigationEnd) {
          const info = localeFromPathname(window.location.pathname);
          if (info.code !== i18n.locale()) i18n.setLocaleFromUrl(info.code);
        }
      });
      if (typeof window !== 'undefined') {
        window.addEventListener('popstate', () => {
          const info = localeFromPathname(window.location.pathname);
          if (info.code !== i18n.locale()) i18n.setLocaleFromUrl(info.code);
        });
      }
      return i18n.loadDictionary(i18n.locale());
    }),
  ],
};
