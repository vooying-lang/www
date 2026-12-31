export type FrontmatterValue = string | number | boolean | string[] | null;
export type Frontmatter = Record<string, FrontmatterValue>;

export interface ParsedMarkdown {
  meta: Frontmatter;
  body: string;
}

export function parseFrontmatter(markdown: string): ParsedMarkdown {
  const lines = markdown.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
  const first = lines.findIndex((line) => line.trim().length > 0);
  if (first === -1 || lines[first].trim() !== '---') {
    return { meta: {}, body: markdown.replace(/\r\n?/g, '\n') };
  }
  let end = -1;
  for (let i = first + 1; i < lines.length; i++) {
    if (lines[i].trim() === '---' || lines[i].trim() === '...') {
      end = i;
      break;
    }
  }
  if (end === -1) return { meta: {}, body: markdown.replace(/\r\n?/g, '\n') };

  const meta: Frontmatter = {};
  for (let i = first + 1; i < end; i++) {
    const line = lines[i];
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const match = /^([A-Za-z0-9_-]+):(?:\s*(.*))?$/.exec(line);
    if (!match) continue;
    const key = match[1];
    const raw = (match[2] ?? '').trim();
    if (raw) {
      meta[key] = parseScalarOrList(raw);
      continue;
    }
    const items: string[] = [];
    while (i + 1 < end) {
      const itemMatch = /^\s+-\s+(.*)$/.exec(lines[i + 1]);
      if (!itemMatch) break;
      i++;
      items.push(String(parseScalar(itemMatch[1].trim())));
    }
    meta[key] = items.length ? items : '';
  }
  const body = lines.slice(end + 1).join('\n').replace(/^(?:[ \t]*\n)+/, '');
  return { meta, body };
}

function parseScalarOrList(raw: string): FrontmatterValue {
  if (raw.startsWith('[') && raw.endsWith(']')) {
    const inner = raw.slice(1, -1).trim();
    if (!inner) return [];
    return splitInlineList(inner).map((part) => String(parseScalar(part.trim())));
  }
  return parseScalar(raw);
}

function parseScalar(raw: string): string | number | boolean {
  if (raw.startsWith('"') && raw.endsWith('"')) {
    try {
      return JSON.parse(raw) as string;
    } catch {
      return raw.slice(1, -1);
    }
  }
  if (raw.startsWith("'") && raw.endsWith("'")) {
    return raw.slice(1, -1).replace(/''/g, "'");
  }
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
  return raw;
}

function splitInlineList(value: string): string[] {
  const parts: string[] = [];
  let current = '';
  let quote = '';
  for (const ch of value) {
    if (quote) {
      current += ch;
      if (ch === quote) quote = '';
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
    } else if (ch === ',') {
      parts.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current);
  return parts;
}

export function markdownTitle(body: string): string | null {
  let inCode = false;
  for (const line of body.replace(/\r\n?/g, '\n').split('\n')) {
    if (/^\s*```/.test(line)) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const match = /^#\s+(.+?)\s*#*\s*$/.exec(line);
    if (match) return match[1].trim();
  }
  return null;
}

export function stripLeadingH1(body: string): string {
  const lines = body.replace(/\r\n?/g, '\n').split('\n');
  const first = lines.findIndex((line) => line.trim().length > 0);
  if (first !== -1 && /^#\s+/.test(lines[first])) {
    lines.splice(first, 1);
    while (first < lines.length && !lines[first].trim()) lines.splice(first, 1);
  }
  return lines.join('\n').replace(/^(?:[ \t]*\n)+/, '').trimEnd() + '\n';
}

export function metaString(meta: Frontmatter, key: string): string | undefined {
  const value = meta[key];
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return undefined;
}

export function metaList(meta: Frontmatter, key: string): string[] | undefined {
  const value = meta[key];
  if (Array.isArray(value)) return value;
  if (typeof value === 'string' && value.trim()) return value.split(',').map((item) => item.trim()).filter(Boolean);
  return undefined;
}
