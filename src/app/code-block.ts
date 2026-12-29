import { Component, computed, input, signal } from '@angular/core';
import { copyText } from './copy-text';

interface Token {
  value: string;
  type: string;
}

@Component({
  selector: 'app-code-block',
  template: `
    <div class="code-scroll">
      <pre class="code" [attr.aria-label]="filename()"><code>@for (line of lines(); track $index) {<div class="code-line"><span class="line-number" aria-hidden="true">{{ $index + 1 }}</span><span class="line-content">@for (token of tokenize(line); track $index) {<span [class]="token.type">{{ token.value }}</span>}</span></div>}</code></pre>
    </div>
    <button class="copy-code" type="button" (click)="copy()" [attr.aria-label]="copied() ? '代码已复制' : '复制代码'">
      @if (copied()) {
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10 3 3 7-7" /></svg>
        <span>已复制</span>
      } @else {
        <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="6" y="6" width="9" height="10" rx="2" /><path d="M12 6V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h1" /></svg>
        <span>复制</span>
      }
    </button>
  `,
  styleUrl: './code-block.scss',
})
export class CodeBlock {
  readonly code = input.required<string>();
  readonly filename = input('source.vy');
  protected readonly copied = signal(false);
  protected readonly lines = computed(() => this.code().split('\n'));
  private copyTimer?: ReturnType<typeof setTimeout>;

  protected tokenize(line: string): Token[] {
    const pattern = /(\/\/.*$|"(?:\\.|[^"\\])*"|\b(?:fn|let|mut|if|else|match|spawn|as|return|for|in|pfor|reduce|reduce_det|comptime|struct|enum|trait|impl|refine|forward|contract|domain|macro|trusted|async|move|const|static|type|use|mod|pub|priv|loop|while|break|continue|effect|handler|with|where|borrow|owned|self|Self|perform|resume|repeat|consume|exactly_once|inline|direct|no_alloc|Some|None|Ok|Err)\b|\b(?:i1|i2|i4|i8|i16|i32|i64|i128|i256|u1|u2|u4|u8|u16|u32|u64|u128|u256|usize|isize|f8|f16|bf16|f32|f64|f128|f64x4|mask64x4|bool|char|str|String|Option|Result|Box|Vec)\b|\b\d+(?:\.\d+)?(?:ms|s|u8|u16|u32|u64|i8|i16|i32|i64|usize|f16|f32|f64)?\b)/g;
    const tokens: Token[] = [];
    let cursor = 0;
    for (const match of line.matchAll(pattern)) {
      const index = match.index;
      if (index > cursor) {
        tokens.push(...this.plainTokens(line.slice(cursor, index)));
      }
      const value = match[0];
      tokens.push({ value, type: this.tokenType(value) });
      cursor = index + value.length;
    }
    if (cursor < line.length) {
      tokens.push(...this.plainTokens(line.slice(cursor)));
    }
    return tokens;
  }

  protected async copy(): Promise<void> {
    await copyText(this.code());
    this.copied.set(true);
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copied.set(false), 1800);
  }

  private plainTokens(text: string): Token[] {
    return text.split(/([A-Za-z_][A-Za-z0-9_]*(?=\())/g).filter(Boolean).map((value) => ({
      value,
      type: /^[A-Za-z_][A-Za-z0-9_]*$/.test(value) ? 'tok-fn' : '',
    }));
  }

  private tokenType(value: string): string {
    if (value.startsWith('//')) return 'tok-comment';
    if (value.startsWith('"')) return 'tok-string';
    if (/^\d/.test(value)) return 'tok-number';
    if (/^(i|u|f|bool|char|str|String)/.test(value) && !/^(if|in|impl|for|fn)$/.test(value)) return 'tok-type';
    if (/^(Some|None|Ok|Err)$/.test(value)) return 'tok-enum';
    return 'tok-keyword';
  }
}
