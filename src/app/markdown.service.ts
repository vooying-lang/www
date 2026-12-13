import { Injectable } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

export interface MarkdownHeading {
  id: string;
  text: string;
  level: number;
}

@Injectable({ providedIn: 'root' })
export class MarkdownService {
  constructor(private readonly sanitizer: DomSanitizer) {}

  render(markdown: string, headingPrefix = 'section'): SafeHtml {
    const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
    const html: string[] = [];
    let paragraph: string[] = [];
    let list: 'ul' | 'ol' | null = null;
    let code: string[] | null = null;
    let codeLanguage = 'CODE';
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
          codeLanguage = fence[1]?.toUpperCase() || 'CODE';
        } else {
          html.push(`<pre data-language="${codeLanguage}"><code>${this.escape(code.join('\n'))}</code></pre>`);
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
        const id = `${headingPrefix}-${headingIndex++}`;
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
    if (code !== null) html.push(`<pre data-language="${codeLanguage}"><code>${this.escape(code.join('\n'))}</code></pre>`);
    flushParagraph();
    flushList();
    return this.sanitizer.bypassSecurityTrustHtml(html.join(''));
  }

  headings(markdown: string, headingPrefix = 'section'): MarkdownHeading[] {
    let inCode = false;
    let index = 0;
    const headings: MarkdownHeading[] = [];
    for (const line of markdown.split('\n')) {
      if (line.trim().startsWith('```')) inCode = !inCode;
      if (inCode) continue;
      const match = /^(#{1,3})\s+(.+)$/.exec(line);
      if (match) headings.push({ id: `${headingPrefix}-${index++}`, text: match[2], level: match[1].length });
    }
    return headings;
  }

  private inline(value: string): string {
    let text = this.escape(value);
    text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return text.replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, (match, label: string, url: string) => {
      return this.safeUrl(url) ? `<a href="${url}">${label}</a>` : match;
    });
  }

  private safeUrl(url: string): boolean {
    return /^(https?:\/\/|\/|#|mailto:)/i.test(url) && !/["'<>\s]/.test(url);
  }

  private escape(value: string): string {
    return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
}
