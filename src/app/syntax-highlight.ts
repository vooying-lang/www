export interface CodeToken {
  value: string;
  type: string;
}

const VY_KEYWORDS = 'fn|let|mut|if|else|match|spawn|as|return|for|in|pfor|reduce|reduce_det|comptime|struct|enum|trait|impl|refine|forward|contract|domain|macro|trusted|async|move|const|static|type|use|mod|pub|priv|loop|while|break|continue|effect|handler|with|where|borrow|owned|self|Self|perform|resume|repeat|consume|exactly_once|inline|direct|no_alloc|Some|None|Ok|Err';
const VY_TYPES = 'i1|i2|i4|i8|i16|i32|i64|i128|i256|u1|u2|u4|u8|u16|u32|u64|u128|u256|usize|isize|f8|f16|bf16|f32|f64|f128|f64x4|mask64x4|bool|char|str|String|Option|Result|Box|Vec';
const VY_NUMBERS = '\\d+(?:\\.\\d+)?(?:ms|s|u8|u16|u32|u64|i8|i16|i32|i64|usize|f16|f32|f64)?';
const VY_PATTERN = new RegExp(
  `(\\/\\/.*$|"(?:\\\\.|[^"\\\\])*"|\\b(?:${VY_KEYWORDS})\\b|\\b(?:${VY_TYPES})\\b|\\b${VY_NUMBERS}\\b)`,
  'g',
);

export function tokenizeLine(line: string, language = 'vy'): CodeToken[] {
  const lang = language.toLowerCase();
  if (lang === 'bash' || lang === 'sh' || lang === 'shell' || lang === 'terminal' || lang === 'console') {
    return tokenizeWithPattern(line, /(#.*$|"(?:\\.|[^"\\])*"|'[^']*'|\b(?:vyc|vy|cd|ls|echo|export|chmod|cat|rm|cp|mkdir)\b|--[a-zA-Z0-9_-]+|\b\d+\b)/g, (value) => {
      if (value.startsWith('#')) return 'tok-comment';
      if (value.startsWith('"') || value.startsWith("'")) return 'tok-string';
      if (/^\d/.test(value)) return 'tok-number';
      return 'tok-keyword';
    });
  }
  if (lang === 'toml' || lang === 'yaml' || lang === 'yml') {
    return tokenizeWithPattern(line, /(#.*$|"(?:\\.|[^"\\])*"|'[^']*'|\[[A-Za-z0-9_.-]+\]|\b(?:true|false)\b|\b\d+(?:\.\d+)?\b)/g, (value) => {
      if (value.startsWith('#')) return 'tok-comment';
      if (value.startsWith('"') || value.startsWith("'")) return 'tok-string';
      if (value.startsWith('[')) return 'tok-type';
      if (value === 'true' || value === 'false') return 'tok-keyword';
      return 'tok-number';
    });
  }
  return tokenizeWithPattern(line, VY_PATTERN, vyTokenType, vyPlainTokens);
}

export function highlightCodeHtml(code: string, language = 'vy'): string {
  return code
    .split('\n')
    .map((line) =>
      tokenizeLine(line, language)
        .map((token) => token.type
          ? `<span class="${token.type}">${escapeHtml(token.value)}</span>`
          : escapeHtml(token.value))
        .join(''),
    )
    .join('\n');
}

function tokenizeWithPattern(
  line: string,
  pattern: RegExp,
  typeOf: (value: string) => string,
  plainTokens: (text: string) => CodeToken[] = plainTextTokens,
): CodeToken[] {
  const tokens: CodeToken[] = [];
  let cursor = 0;
  for (const match of line.matchAll(pattern)) {
    const index = match.index;
    if (index > cursor) tokens.push(...plainTokens(line.slice(cursor, index)));
    const value = match[0];
    tokens.push({ value, type: typeOf(value) });
    cursor = index + value.length;
  }
  if (cursor < line.length) tokens.push(...plainTokens(line.slice(cursor)));
  return tokens;
}

function vyPlainTokens(text: string): CodeToken[] {
  return text
    .split(/([A-Za-z_][A-Za-z0-9_]*(?=\())/g)
    .filter(Boolean)
    .map((value) => ({
      value,
      type: /^[A-Za-z_][A-Za-z0-9_]*$/.test(value) ? 'tok-fn' : '',
    }));
}

function plainTextTokens(text: string): CodeToken[] {
  return text ? [{ value: text, type: '' }] : [];
}

function vyTokenType(value: string): string {
  if (value.startsWith('//')) return 'tok-comment';
  if (value.startsWith('"')) return 'tok-string';
  if (/^\d/.test(value)) return 'tok-number';
  if (/^(i|u|f|bool|char|str|String)/.test(value) && !/^(if|in|impl|for|fn)$/.test(value)) return 'tok-type';
  if (/^(Some|None|Ok|Err)$/.test(value)) return 'tok-enum';
  return 'tok-keyword';
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
