import { Injectable, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { I18nService } from './i18n/i18n.service';
import { highlightCodeHtml } from './syntax-highlight';

export interface MarkdownHeading {
  id: string;
  text: string;
  level: number;
}

@Injectable({ providedIn: 'root' })
export class MarkdownService {
  constructor(private readonly sanitizer: DomSanitizer) {}
  private readonly i18n = inject(I18nService);

  render(markdown: string, headingPrefix = 'section'): SafeHtml {
    const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
    const html: string[] = [];
    let paragraph: string[] = [];
    let list: 'ul' | 'ol' | null = null;
    let code: string[] | null = null;
    let codeLanguage = 'CODE';
    let codeLang = 'CODE';
    const headingList = this.headings(markdown, headingPrefix);
    let headingIndex = 0;

    const flushParagraph = () => {
      if (paragraph.length) html.push(`<p>${paragraph.map((line) => this.inline(line)).join('<br>')}</p>`);
      paragraph = [];
    };
    const flushList = () => {
      if (list) html.push(`</${list}>`);
      list = null;
    };

    const tableCells = (value: string) => value.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
    const tableRow = (value: string) => /^\s*\|.*\|\s*$/.test(value);
    const tableSeparator = /^\s*\|?(?:\s*:?-{2,}:?\s*\|)+\s*$/;

    for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
      const line = lines[lineIndex];
      const fence = /^\s*```([a-zA-Z0-9_-]*)/.exec(line);
      if (fence) {
        flushParagraph();
        flushList();
        if (code === null) {
          code = [];
          codeLang = fence[1] || 'text';
          codeLanguage = (fence[1] || 'code').toUpperCase();
        } else {
          html.push(`<pre data-language="${codeLanguage}"><code>${highlightCodeHtml(code.join('\n'), codeLang)}</code></pre>`);
          code = null;
        }
        continue;
      }
      if (code !== null) {
        code.push(line);
        continue;
      }
      if (tableRow(line) && tableSeparator.test(lines[lineIndex + 1] ?? '')) {
        flushParagraph();
        flushList();
        const headers = tableCells(line);
        const rows: string[][] = [];
        lineIndex += 2;
        while (lineIndex < lines.length && tableRow(lines[lineIndex])) {
          rows.push(tableCells(lines[lineIndex]));
          lineIndex++;
        }
        lineIndex--;
        html.push(`<div class="markdown-table"><table><thead><tr>${headers.map((cell) => `<th>${this.inline(cell)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${this.inline(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
        continue;
      }
      const heading = /^(#{1,4})\s+(.+)$/.exec(line);
      if (heading) {
        flushParagraph();
        flushList();
        const level = heading[1].length;
        const id = headingList[headingIndex]?.id ?? `${headingPrefix}-${headingIndex}`;
        headingIndex++;
        html.push(`<h${level} id="${id}">${this.inline(heading[2])}</h${level}>`);
        continue;
      }
      const unordered = /^\s*[-*]\s+(.+)$/.exec(line);
      const ordered = /^\s*\d+[.)]\s+(.+)$/.exec(line);
      if (unordered || ordered) {
        flushParagraph();
        const type = unordered ? 'ul' : 'ol';
        if (list !== type) {
          flushList();
          list = type;
          html.push(`<${type}>`);
        }
        html.push(`<li>${this.inline((unordered ?? ordered)![1])}</li>`);
        continue;
      }
      if (/^\s*>\s?/.test(line)) {
        flushParagraph();
        flushList();
        html.push(`<blockquote>${this.inline(line.replace(/^\s*>\s?/, ''))}</blockquote>`);
        continue;
      }
      const blockImage = /^\s*!\[([^\]]*)\]\(([^\s)]+)\)\s*$/.exec(line);
      if (blockImage) {
        flushParagraph();
        flushList();
        const alt = blockImage[1];
        const url = blockImage[2];
        if (this.safeUrl(url)) {
          const caption = alt ? `<figcaption>${this.escape(alt)}</figcaption>` : '';
          html.push(`<figure class="markdown-figure"><img src="${url}" alt="${this.escape(alt)}" loading="lazy">${caption}</figure>`);
        }
        continue;
      }
      if (/^\s*(---|\*\*\*)\s*$/.test(line)) {
        flushParagraph();
        flushList();
        html.push('<hr>');
        continue;
      }
      if (!line.trim()) {
        flushParagraph();
        flushList();
      } else {
        paragraph.push(line);
      }
    }
    if (code !== null) html.push(`<pre data-language="${codeLanguage}"><code>${highlightCodeHtml(code.join('\n'), codeLang)}</code></pre>`);
    flushParagraph();
    flushList();
    return this.sanitizer.bypassSecurityTrustHtml(html.join(''));
  }

  headings(markdown: string, headingPrefix = 'section'): MarkdownHeading[] {
    let inCode = false;
    let index = 0;
    const headings: MarkdownHeading[] = [];
    for (const line of markdown.replace(/\r\n?/g, '\n').split('\n')) {
      if (/^\s*```([a-zA-Z0-9_-]*)/.test(line)) {
        inCode = !inCode;
        continue;
      }
      if (inCode) continue;
      const match = /^(#{1,4})\s+(.+)$/.exec(line);
      if (match) headings.push({ id: `${headingPrefix}-${index++}`, text: this.plainInline(match[2]), level: match[1].length });
    }
    return headings;
  }

  private plainInline(value: string): string {
    return value
      .replace(/!\[([^\]]*)\]\([^\s)]+\)/g, '$1')
      .replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/~~([^~]+)~~/g, '$1')
      .trim();
  }

  private inline(value: string): string {
    let text = this.escape(value);
    text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    text = text.replace(/!\[([^\]]*)\]\(([^\s)]+)\)/g, (match, alt: string, url: string) => {
      if (!this.safeUrl(url)) return match;
      return `<img src="${url}" alt="${alt}">`;
    });
    return text.replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, (match, label: string, url: string) => {
      if (!this.safeUrl(url)) return match;
      const localizedUrl = url.startsWith('/') ? this.i18n.localizeUrl(url) : url;
      return `<a href="${localizedUrl}">${label}</a>`;
    });
  }

  private safeUrl(url: string): boolean {
    return /^(https?:\/\/|\/|#|mailto:)/i.test(url) && !/["'<>\s]/.test(url);
  }

  private escape(value: string): string {
    return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
}
