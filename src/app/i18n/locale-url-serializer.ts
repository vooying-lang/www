import { Injectable, inject } from '@angular/core';
import {
  DefaultUrlSerializer,
  UrlHandlingStrategy,
  UrlSegment,
  UrlSegmentGroup,
  UrlTree,
} from '@angular/router';
import { I18nService } from './i18n.service';
import { findLocaleByPrefix } from './locales';

function primarySegments(tree: UrlTree): UrlSegment[] {
  return tree.root.children['primary']?.segments ?? [];
}

function withPrimarySegments(tree: UrlTree, segments: UrlSegment[]): UrlTree {
  const primary = tree.root.children['primary'];
  const children = { ...tree.root.children };
  children['primary'] = new UrlSegmentGroup(segments, primary?.children ?? {});
  return new UrlTree(new UrlSegmentGroup([], children), tree.queryParams, tree.fragment);
}

function stripLocaleSegments(tree: UrlTree): UrlTree {
  const segments = primarySegments(tree);
  if (segments.length > 0 && findLocaleByPrefix(segments[0].path)) {
    return withPrimarySegments(tree, segments.slice(1));
  }
  return tree;
}

@Injectable()
export class LocaleUrlSerializer extends DefaultUrlSerializer {
  private readonly i18n = inject(I18nService);

  override serialize(tree: UrlTree): string {
    const base = super.serialize(tree);
    const segments = primarySegments(tree);
    if (segments.length > 0 && findLocaleByPrefix(segments[0].path)) {
      return base;
    }
    const prefix = this.i18n.localeInfo().urlPrefix;
    if (!prefix) return base;
    if (base === '/') return `/${prefix}`;
    if (base.startsWith('/')) return `/${prefix}${base}`;
    return `/${prefix}/${base}`;
  }
}

@Injectable()
export class LocaleUrlHandlingStrategy extends UrlHandlingStrategy {
  private readonly i18n = inject(I18nService);

  override shouldProcessUrl(): boolean {
    return true;
  }

  override extract(url: UrlTree): UrlTree {
    return stripLocaleSegments(url);
  }

  override merge(newUrlPart: UrlTree, wholeUrl: UrlTree): UrlTree {
    const nextSegments = primarySegments(newUrlPart);
    if (nextSegments.length > 0 && findLocaleByPrefix(nextSegments[0].path)) {
      return newUrlPart;
    }
    const wholeSegments = primarySegments(wholeUrl);
    const wholeLocale = wholeSegments.length > 0 ? findLocaleByPrefix(wholeSegments[0].path) : undefined;
    const prefix = wholeLocale?.urlPrefix ?? this.i18n.localeInfo().urlPrefix;
    if (!prefix) return newUrlPart;
    return withPrimarySegments(newUrlPart, [new UrlSegment(prefix, {}), ...nextSegments]);
  }
}
