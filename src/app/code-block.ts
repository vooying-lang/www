import { Component, computed, inject, input, signal } from '@angular/core';
import { copyText } from './copy-text';
import { I18nService } from './i18n/i18n.service';
import { CodeToken, tokenizeLine } from './syntax-highlight';

type Token = CodeToken;

@Component({
  selector: 'app-code-block',
  template: `
    <div class="code-scroll">
      <pre
        class="code"
        [attr.aria-label]="filename()"
      ><code>@for (line of lines(); track $index) {<div class="code-line"><span class="line-number" aria-hidden="true">{{ $index + 1 }}</span><span class="line-content">@for (token of tokenize(line); track $index) {<span [class]="token.type">{{ token.value }}</span>}</span></div>}</code></pre>
    </div>
    <button
      class="copy-code"
      type="button"
      (click)="copy()"
      [attr.aria-label]="copied() ? t('code.copiedAria') : t('code.copyAria')"
    >
      @if (copied()) {
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10 3 3 7-7" /></svg>
        <span>{{ t('common.copied') }}</span>
      } @else {
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <rect x="6" y="6" width="9" height="10" rx="2" />
          <path d="M12 6V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h1" />
        </svg>
        <span>{{ t('common.copy') }}</span>
      }
    </button>
  `,
  styleUrl: './code-block.scss',
})
export class CodeBlock {
  private readonly i18n = inject(I18nService);
  protected readonly t = (key: string, params?: Record<string, string | number>): string =>
    this.i18n.t(key, params);
  readonly code = input.required<string>();
  readonly filename = input('source.vy');
  protected readonly copied = signal(false);
  protected readonly lines = computed(() => this.code().split('\n'));
  private copyTimer?: ReturnType<typeof setTimeout>;

  protected tokenize(line: string): Token[] {
    return tokenizeLine(line, 'vy');
  }

  protected async copy(): Promise<void> {
    await copyText(this.code());
    this.copied.set(true);
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copied.set(false), 1800);
  }

}
