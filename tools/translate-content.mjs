import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { buildDefaultFeaturesBundle } from './features-bundle.mjs';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cacheDir = path.join(rootDir, 'tmp/i18n-cache');
const ENDPOINT = 'https://clients5.google.com/translate_a/t';
const CONCURRENCY = 4;
const MAX_BATCH_ITEMS = 20;
const MAX_BATCH_CHARS = 2200;
const MAX_URL_LEN = 13000;

await mkdir(cacheDir, { recursive: true });

let activePrefix = 'default';
let cache = {};
const loadedCaches = new Map();
let cacheDirty = 0;
function cachePathFor(prefix) {
  return path.join(cacheDir, `translations.${prefix}.json`);
}
async function activateCache(prefix) {
  activePrefix = prefix;
  if (!loadedCaches.has(prefix)) {
    let loaded = {};
    try {
      if (existsSync(cachePathFor(prefix))) loaded = JSON.parse(await readFile(cachePathFor(prefix), 'utf8'));
    } catch {}
    loadedCaches.set(prefix, loaded);
  }
  cache = loadedCaches.get(prefix);
}
function saveCacheSyncSoon() {
  cacheDirty++;
  if (cacheDirty >= 100) {
    cacheDirty = 0;
    void persistCache();
  }
}
let saveChain = Promise.resolve();
function persistCache() {
  const file = cachePathFor(activePrefix);
  const data = JSON.stringify(cache);
  saveChain = saveChain.then(() => writeFile(file, data, 'utf8')).catch(() => {});
  return saveChain;
}

function evaluate(tsSource, requireFn = () => ({})) {
  const source = ts.transpileModule(tsSource, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const module = { exports: {} };
  new Function('exports', 'module', 'require', source)(module.exports, module, requireFn);
  return module.exports;
}

async function importTsFile(relPath, requireFn) {
  return evaluate(await readFile(path.join(rootDir, relPath), 'utf8'), requireFn);
}

const { ZH_CN_MESSAGES } = await importTsFile('src/app/i18n/messages/zh-cn.ts');
const { EN_MESSAGES } = await importTsFile('src/app/i18n/messages/en.ts');
const languageModule = await importTsFile('src/app/content.ts');
const siteModule = await importTsFile('src/app/site-content.ts', (id) => (id === './content' ? languageModule : {}));
const featuresModule = await importTsFile('src/app/features-data.ts');



const TARGETS = [
  { code: 'en', prefix: 'en', gl: 'en' },
  { code: 'zh-TW', prefix: 'zh-tw', gl: 'zh-TW' },
  { code: 'ja', prefix: 'ja', gl: 'ja' },
  { code: 'ko', prefix: 'ko', gl: 'ko' },
  { code: 'es', prefix: 'es', gl: 'es' },
  { code: 'fr', prefix: 'fr', gl: 'fr' },
  { code: 'de', prefix: 'de', gl: 'de' },
  { code: 'pt', prefix: 'pt', gl: 'pt' },
  { code: 'ru', prefix: 'ru', gl: 'ru' },
];

const DOCS_HOME_TITLE_OVERRIDES = {"en": "Docs", "zh-tw": "技術文件", "ja": "ドキュメント", "ko": "문서", "es": "Documentación", "fr": "Documentation", "de": "Dokumentation", "pt": "Documentação", "ru": "Документация"};
const LEVEL_NAME_OVERRIDES = {"en": ["Beginner", "Intermediate", "Advanced"], "zh-tw": ["初階", "中階", "高階"], "ja": ["入門", "中級", "上級"], "ko": ["초급", "중급", "고급"], "es": ["Principiante", "Intermedio", "Avanzado"], "fr": ["Débutant", "Intermédiaire", "Avancé"], "de": ["Anfänger", "Mittelstufe", "Fortgeschrittene"], "pt": ["Iniciante", "Intermediário", "Avançado"], "ru": ["Начальный", "Средний", "Продвинутый"]};
const CAT_LABEL_OVERRIDES = {"en": ["All Domains", "Language & Types", "Memory & Safety", "Contracts & Verification", "Concurrency & Compute", "Engineering"], "zh-tw": ["全部領域", "語言與型別", "記憶體與安全", "契約與驗證", "並行與計算", "工程實踐"], "ja": ["すべての領域", "言語と型", "メモリと安全性", "契約と検証", "並行処理と計算", "エンジニアリング"], "ko": ["전체 영역", "언어와 타입", "메모리와 안전성", "계약과 검증", "동시성과 계산", "엔지니어링"], "es": ["Todos los dominios", "Lenguaje y tipos", "Memoria y seguridad", "Contratos y verificación", "Concurrencia y cómputo", "Ingeniería"], "fr": ["Tous les domaines", "Langage et types", "Mémoire et sécurité", "Contrats et vérification", "Concurrence et calcul", "Ingénierie"], "de": ["Alle Bereiche", "Sprache & Typen", "Speicher & Sicherheit", "Verträge & Prüfung", "Nebenläufigkeit & Berechnung", "Engineering"], "pt": ["Todos os domínios", "Linguagem e tipos", "Memória e segurança", "Contratos e verificação", "Concorrência e cômputo", "Engenharia"], "ru": ["Все домены", "Язык и типы", "Память и безопасность", "Контракты и проверка", "Параллелизм и вычисления", "Инженерия"]};
const LEVEL_IDS = ['beginner', 'intermediate', 'advanced'];
const UI_OVERRIDES = {
  'zh-tw': {
    'nav.getStarted': '開始使用',
    'home.startBuilding': '開始建構',
  },
  ja: {
    'nav.features': '機能', 'nav.docs': 'ドキュメント', 'nav.examples': 'サンプル', 'nav.lab': 'ラボ',
    'nav.tooling': 'ツールチェーン', 'nav.donate': '支援する', 'nav.about': 'プロジェクト概要', 'nav.community': 'コミュニティ',
    'nav.news': 'ニュース', 'nav.getStarted': 'はじめる', 'home.startBuilding': '開発を始める',
    'common.copy': 'コピー', 'common.copied': 'コピー済み',
  },
  ko: {
    'nav.features': '기능', 'nav.docs': '문서', 'nav.examples': '예제', 'nav.lab': '랩',
    'nav.tooling': '도구 모음', 'nav.donate': '후원', 'nav.about': '프로젝트 소개', 'nav.community': '커뮤니티',
    'nav.news': '소식', 'nav.getStarted': '시작하기', 'home.startBuilding': '개발 시작',
    'common.copy': '복사', 'common.copied': '복사됨',
  },
  es: {
    'nav.features': 'Características', 'nav.docs': 'Documentación', 'nav.examples': 'Ejemplos', 'nav.lab': 'Laboratorio',
    'nav.tooling': 'Herramientas', 'nav.donate': 'Donar', 'nav.about': 'Acerca de', 'nav.community': 'Comunidad',
    'nav.news': 'Noticias', 'nav.getStarted': 'Empezar', 'home.startBuilding': 'Empezar a crear',
    'common.copy': 'Copiar', 'common.copied': 'Copiado',
  },
  fr: {
    'nav.features': 'Fonctionnalités', 'nav.docs': 'Docs', 'nav.examples': 'Exemples', 'nav.lab': 'Labo',
    'nav.tooling': 'Outillage', 'nav.donate': 'Soutenir', 'nav.about': 'À propos', 'nav.community': 'Communauté',
    'nav.news': 'Actualités', 'nav.getStarted': 'Commencer', 'home.startBuilding': 'Commencer à coder',
    'common.copy': 'Copier', 'common.copied': 'Copié',
  },
  de: {
    'nav.features': 'Funktionen', 'nav.docs': 'Doku', 'nav.examples': 'Beispiele', 'nav.lab': 'Labor',
    'nav.tooling': 'Toolchain', 'nav.donate': 'Spenden', 'nav.about': 'Über das Projekt', 'nav.community': 'Community',
    'nav.news': 'Neuigkeiten', 'nav.getStarted': 'Loslegen', 'home.startBuilding': 'Jetzt entwickeln',
    'common.copy': 'Kopieren', 'common.copied': 'Kopiert',
  },
  pt: {
    'nav.features': 'Recursos', 'nav.docs': 'Docs', 'nav.examples': 'Exemplos', 'nav.lab': 'Lab',
    'nav.tooling': 'Ferramentas', 'nav.donate': 'Apoiar', 'nav.about': 'Sobre', 'nav.community': 'Comunidade',
    'nav.news': 'Notícias', 'nav.getStarted': 'Começar', 'home.startBuilding': 'Começar a criar',
    'common.copy': 'Copiar', 'common.copied': 'Copiado',
  },
  ru: {
    'nav.features': 'Возможности', 'nav.docs': 'Документация', 'nav.examples': 'Примеры', 'nav.lab': 'Лаборатория',
    'nav.tooling': 'Инструменты', 'nav.donate': 'Поддержать', 'nav.about': 'О проекте', 'nav.community': 'Сообщество',
    'nav.news': 'Новости', 'nav.getStarted': 'Начать', 'home.startBuilding': 'Начать разработку',
    'common.copy': 'Копировать', 'common.copied': 'Скопировано',
  },
};

function hasCJK(text) {
  return /[぀-ヿ㐀-鿿豈-﫿]/.test(text);
}

function shouldTranslate(text) {
  const trimmed = text.trim();
  if (!trimmed) return false;
  if (hasCJK(trimmed)) return true;
  if (/^(https?:\/\/|[#@{}[\]]|[\d\s.,;:|/\\()[\]<>=+*'_-]+$)/.test(trimmed)) return false;
  const words = trimmed.split(/\s+/).filter(Boolean);
  return trimmed.length >= 50 && words.length >= 8;
}

function fixBrandForTarget(text, tl) {
  if (tl === 'zh-CN') return text;
  if (tl === 'zh-TW') return text.replace(/悟滢/g, '悟瀅');
  return text
    .replace(/Wuying[ -](?:Language|language)\b/g, 'Vooying Language')
    .replace(/Wuying/g, 'Vooying')
    .replace(/wuying/g, 'Vooying')
    .replace(/Vooying Language(?=vooying-lang)/g, 'Vooying Language ');
}

function normalizeBrandSourceForGoogle(text) {
  return text.replace(/悟滢語言|悟滢语言/g, 'Vooying Language').replace(/悟滢/g, 'Vooying');
}

function cleanText(text) {
  return text.replace(/[\u200B\u200C\uFEFF]/g, '');
}

function capitalizeFirst(text) {
  return text.replace(/^\s*[a-z]/, (ch) => ch.toUpperCase());
}

function sourceLangFor(text) {
  return hasCJK(text) ? 'zh-CN' : 'en';
}

const PROTECT_PATTERNS = [
  /`[^`\n]+`/g,
  /https?:\/\/[^\s)\]]+/g,
  /\{\w+\}/g,
  /Vooying Language|Vooying|vooying-lang|vooying|vylang|vyc|vy-core/g,
  /[\w.-]+\.(?:md|vy|rs|json|toml)/g,
];

function protect(text) {
  const saved = [];
  let out = text;
  for (const pattern of PROTECT_PATTERNS) {
    out = out.replace(pattern, (match) => {
      const token = `ZXQCVN${saved.length}Q`;
      saved.push(match);
      return token;
    });
  }
  return { text: out, saved };
}

function restore(text, saved) {
  return text.replace(/ZXQCVN\s*(\d+)\s*Q/gi, (full, num) => {
    const idx = Number(num);
    return Number.isInteger(idx) && idx >= 0 && idx < saved.length ? saved[idx] : full;
  });
}

function placeholdersIntact(sourceTokens, translatedRaw) {
  const matches = new Set();
  for (const m of translatedRaw.matchAll(/ZXQCVN\s*(\d+)\s*Q/gi)) matches.add(Number(m[1]));
  return sourceTokens.every((_, idx) => matches.has(idx));
}

function normalizeResponse(raw, expectedCount) {
  if (!Array.isArray(raw)) throw new Error('Non-array response');
  if (expectedCount === 1 && raw.length > 1) {
    const first = raw[0];
    if (Array.isArray(first) && typeof first[0] === 'string' && first.length > 2) {
      return [raw.map((part) => (Array.isArray(part) ? part[0] : part)).join('')];
    }
  }
  return raw.map((item) => {
    if (typeof item === 'string') return item;
    if (Array.isArray(item)) {
      if (typeof item[0] === 'string' && (item.length === 2 || /^[a-z]{2}(-[A-Za-z]+)?$/.test(String(item[1])))) {
        return item[0];
      }
      return item.map((sub) => (Array.isArray(sub) ? sub[0] : sub)).join('');
    }
    return String(item ?? '');
  });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function requestBatch(texts, sl, tl) {
  const params = [['client', 'dict-chrome-ex'], ['sl', sl], ['tl', tl]];
  for (const text of texts) params.push(['q', text]);
  const query = new URLSearchParams(params).toString();
  if (query.length > MAX_URL_LEN * 1.4) throw new Error('Batch URL too long');
  const url = `${ENDPOINT}?${query}`;
  let lastError;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(35000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const items = normalizeResponse(data, texts.length);
      if (items.length !== texts.length) throw new Error(`Expected ${texts.length} items, got ${items.length}`);
      return items;
    } catch (error) {
      lastError = error;
      await sleep(1000 * 2 ** attempt);
    }
  }
  throw lastError;
}

async function translateSingleCached(text, sl, tl) {
  const key = `${tl}\u0001${sl}\u0001${text}`;
  if (cache[key] !== undefined) return fixBrandForTarget(cache[key], tl);
  const { text: protectedText, saved } = protect(tl === 'zh-TW' ? text : normalizeBrandSourceForGoogle(text));
  const items = await requestBatch([protectedText], sl, tl);
  let raw = items[0];
  if (!placeholdersIntact(saved, raw)) {
    const retry = await requestBatch([protectedText], sl, tl);
    raw = retry[0];
  }
  const value = fixBrandForTarget(cleanText(placeholdersIntact(saved, raw) ? restore(raw, saved) : text), tl);
  cache[key] = value;
  saveCacheSyncSoon();
  return value;
}

async function translateList(texts, tl) {
  const result = new Array(texts.length);
  const pendingByLang = new Map();
  texts.forEach((text, index) => {
    if (!shouldTranslate(text)) {
      result[index] = text;
      return;
    }
    const sl = sourceLangFor(text);
    const key = `${tl}\u0001${sl}\u0001${text}`;
    if (cache[key] !== undefined) {
      result[index] = fixBrandForTarget(cache[key], tl);
    } else {
      if (!pendingByLang.has(sl)) pendingByLang.set(sl, []);
      pendingByLang.get(sl).push({ text, index });
    }
  });

  for (const [sl, items] of pendingByLang) {
    const batches = [];
    let current = [];
    let currentChars = 0;
    for (const item of items) {
      const p = protect(item.text);
      const estLen = encodeURIComponent(p.text).length + 20;
      if (current.length > 0 && (current.length >= MAX_BATCH_ITEMS || currentChars + p.text.length > MAX_BATCH_CHARS || current.reduce((acc, x) => acc + x.estLen, 0) + estLen > MAX_URL_LEN)) {
        batches.push(current);
        current = [];
        currentChars = 0;
      }
      current.push({ ...item, estLen });
      currentChars += p.text.length;
    }
    if (current.length) batches.push(current);

    let cursor = 0;
    async function worker() {
      while (cursor < batches.length) {
        const batchIndex = cursor++;
        const batch = batches[batchIndex];
        const protectedItems = batch.map((item) => ({ ...item, p: protect(tl === 'zh-TW' ? item.text : normalizeBrandSourceForGoogle(item.text)) }));
        try {
          const raws = await requestBatch(protectedItems.map((x) => x.p.text), sl, tl);
          for (let i = 0; i < batch.length; i++) {
            const item = protectedItems[i];
            let raw = raws[i];
            let value = item.text;
            if (placeholdersIntact(item.p.saved, raw)) {
              value = cleanText(restore(raw, item.p.saved));
            } else {
              try {
                value = await translateSingleCached(item.text, sl, tl);
              } catch {
                value = item.text;
              }
            }
            value = fixBrandForTarget(value, tl);
            result[item.index] = value;
            cache[`${tl}\u0001${sl}\u0001${item.text}`] = value;
          }
        } catch {
          await Promise.all(batch.map(async (item) => {
            try {
              result[item.index] = await translateSingleCached(item.text, sl, tl);
            } catch (err) {
              console.warn(`[warn] failed segment for ${tl}: ${String(err)}`);
              result[item.index] = item.text;
            }
          }));
        }
        saveCacheSyncSoon();
      }
    }
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, batches.length) }, worker));
  }
  await persistCache();
  return result;
}

async function mapDeepAsync(value, transform) {
  if (typeof value === 'string') return transform(value);
  if (Array.isArray(value)) return Promise.all(value.map((item) => mapDeepAsync(item, transform)));
  if (value && typeof value === 'object') {
    const entries = await Promise.all(Object.entries(value).map(async ([key, val]) => [key, await mapDeepAsync(val, transform)]));
    return Object.fromEntries(entries);
  }
  return value;
}

async function translateObjectFields(obj, fields, tl) {
  const clone = structuredClone(obj);
  const tasks = [];
  const appliers = [];
  function visit(node) {
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (node && typeof node === 'object') {
      for (const [key, val] of Object.entries(node)) {
        if (fields.includes(key)) {
          if (typeof val === 'string') {
            const idx = tasks.push(val) - 1;
            appliers.push((values) => { const v = values[idx]; node[key] = (key === 'title' || key === 'label' || key === 'shortLabel') && !val.startsWith('vylang') && !val.startsWith('vyc') ? v.replace(/^(\s*)[a-z]/, (ch) => ch.toUpperCase()) : v; });
          } else if (Array.isArray(val)) {
            val.forEach((item, itemIdx) => {
              if (typeof item === 'string') {
                const tIdx = tasks.push(item) - 1;
                appliers.push((values) => { val[itemIdx] = key === 'spotlightLabels' ? values[tIdx] : values[tIdx]; });
              }
            });
          }
        } else if (val && typeof val === 'object') {
          visit(val);
        }
      }
    }
  }
  visit(clone);
  const values = await translateList(tasks, tl);
  appliers.forEach((apply) => apply(values));
  return clone;
}


function alignCatalogIdLists(translated, sourceRaw) {
  const keys = new Set(['learning', 'reference', 'application', 'docs']);
  const extract = (text) => {
    const lines = text.split('\n');
    const map = new Map();
    for (let i = 0; i < lines.length; i++) {
      const m = /^([A-Za-z0-9_-]+):(?:\s*(.*))?$/.exec(lines[i]);
      if (m && keys.has(m[1]) && !m[2]) {
        let j = i + 1;
        while (j < lines.length && /^\s+-\s+/.test(lines[j])) j++;
        map.set(m[1], lines.slice(i, j).join('\n'));
        i = j - 1;
      }
    }
    return map;
  };
  const src = extract(sourceRaw);
  const lines = translated.split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const m = /^([A-Za-z0-9_-]+):(?:\s*(.*))?$/.exec(lines[i]);
    if (m && keys.has(m[1]) && !m[2]) {
      while (i + 1 < lines.length && /^\s+-\s+/.test(lines[i + 1])) i++;
      if (src.has(m[1])) out.push(src.get(m[1]));
      continue;
    }
    out.push(lines[i]);
  }
  return out.join('\n');
}

const SKIP_FRONTMATTER_KEYS = new Set(['learning', 'reference', 'application', 'docs', 'manual', 'published', 'index']);
const LIST_TRANSLATE_KEYS = new Set(['points']);

function formatFrontmatterValue(value) {
  const trimmed = value.trim();
  if (/^[:#?*!&|>'"%@\[\]{},]/.test(trimmed) || trimmed.includes(': ') || trimmed.includes(' #') || trimmed !== value) {
    return JSON.stringify(trimmed);
  }
  return trimmed;
}

async function translateMarkdown(markdown, tl) {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const out = new Array(lines.length).fill(null);
  let fmStart = -1;
  let fmEnd = -1;
  const firstNonEmpty = lines.findIndex((l) => l.trim().length > 0);
  if (firstNonEmpty !== -1 && lines[firstNonEmpty].trim() === '---') {
    fmStart = firstNonEmpty;
    for (let i = fmStart + 1; i < lines.length; i++) {
      if (lines[i].trim() === '---' || lines[i].trim() === '...') {
        fmEnd = i;
        break;
      }
    }
  }

  const jobs = [];
  const setJob = (lineIndex, makeText, raw) => {
    jobs.push({ makeText, raw });
    out[lineIndex] = ''; // marker filled later
  };

  if (fmStart !== -1) {
    for (let i = 0; i < fmStart; i++) out[i] = lines[i];
    out[fmStart] = lines[fmStart];
    out[fmEnd] = lines[fmEnd];
    for (let i = fmStart + 1; i < fmEnd; i++) {
      const line = lines[i];
      const match = /^(\s*)([A-Za-z0-9_-]+):(?:\s*(.*))?$/.exec(line);
      if (!match) {
        out[i] = line;
        continue;
      }
      const [, indent, key, rawValue = ''] = match;
      if (SKIP_FRONTMATTER_KEYS.has(key)) {
        out[i] = line;
        continue;
      }
      const trimmed = rawValue.trim();
      if (trimmed) {
        let inner = trimmed;
        let wasQuoted = false;
        if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
          try {
            inner = JSON.parse(trimmed);
            wasQuoted = true;
          } catch {}
        }
        if (shouldTranslate(inner)) {
          const lineIndex = i;
          jobs.push({
            raw: inner,
            makeText: (translated) => {
              const finalText = key === 'title' || key === 'name' ? capitalizeFirst(translated) : translated;
              out[lineIndex] = `${indent}${key}: ${wasQuoted ? JSON.stringify(finalText) : formatFrontmatterValue(finalText)}`;
            },
          });
          out[i] = '__PENDING__';
        } else {
          out[i] = line;
        }
      } else if (LIST_TRANSLATE_KEYS.has(key)) {
        out[i] = line;
        while (i + 1 < fmEnd && /^\s+-\s+(.*)$/.test(lines[i + 1])) {
          i++;
          const itemMatch = /^(\s+)-\s+(.*)$/.exec(lines[i]);
          const itemText = itemMatch[2].trim();
          if (shouldTranslate(itemText)) {
            const itemIndent = itemMatch[1];
            const lineIndex = i;
            jobs.push({
              raw: itemText,
              makeText: (translated) => {
                out[lineIndex] = `${itemIndent}- ${formatFrontmatterValue(translated)}`;
              },
            });
            out[i] = '__PENDING__';
          } else {
            out[i] = lines[i];
          }
        }
      } else {
        out[i] = line;
      }
    }
  }

  const rowFinalizers = [];
  let inCode = false;
  const startBody = fmEnd !== -1 ? fmEnd + 1 : 0;
  for (let i = startBody; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      inCode = !inCode;
      out[i] = line;
      continue;
    }
    if (inCode || !line.trim() || /^\s*(---|\*\*\*)\s*$/.test(line)) {
      out[i] = line;
      continue;
    }
    if (/^\s*\|.*\|\s*$/.test(line)) {
      if (/^\s*\|?(?:\s*:?-{2,}:?\s*\|)+\s*$/.test(line)) {
        out[i] = line;
        continue;
      }
      const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
      const values = new Array(cells.length).fill(null);
      cells.forEach((cell, cellIndex) => {
        if (shouldTranslate(cell)) {
          jobs.push({
            raw: cell,
            makeText: (translated) => {
              values[cellIndex] = translated;
            },
          });
        }
      });
      out[i] = '__TABLE__';
      const rowLineIndex = i;
      rowFinalizers.push(() => {
        out[rowLineIndex] = `| ${cells.map((orig, idx) => (values[idx] !== null ? values[idx] : orig)).join(' | ')} |`;
      });
      continue;
    }
    const prefixMatch = /^(\s*(?:(?:#{1,6})\s+|[-*]\s+|\d+[.)]\s+|>\s*)*)(.*)$/.exec(line);
    if (prefixMatch) {
      const prefix = prefixMatch[1];
      const trailingSpaces = (prefixMatch[2].match(/ +$/) || [''])[0];
      const content = prefixMatch[2].trim();
      if (shouldTranslate(content)) {
        jobs.push({
          raw: content,
          makeText: (translated) => {
            out[i] = `${prefix}${translated}${trailingSpaces}`;
          },
        });
        out[i] = '__PENDING__';
        continue;
      }
    }
    out[i] = line;
  }

  const values = await translateList(jobs.map((j) => j.raw), tl);
  jobs.forEach((job, idx) => job.makeText(values[idx]));
  rowFinalizers.forEach((finalize) => finalize());

  return out.map((line) => (line === '__PENDING__' || line === null ? '' : line)).join('\n');
}

async function collectFiles(dir, filterFn) {
  const entries = await readdir(path.join(rootDir, dir), { recursive: true });
  return entries
    .map((entry) => String(entry).replace(/\\/g, '/'))
    .filter(filterFn)
    .map((entry) => `${dir}/${entry}`)
    .sort();
}

const baseSiteContent = JSON.parse(await readFile(path.join(rootDir, 'content/i18n/zh-cn/site-content.json'), 'utf8'));
const markdownFiles = [
  ...(await collectFiles('content/i18n/zh-cn/docs', (rel) => rel.endsWith('.md'))),
  ...(await collectFiles('content/i18n/zh-cn/pages', (rel) => rel.endsWith('.md'))),
];

console.log(`Loaded ${markdownFiles.length} markdown files, ${Object.keys(ZH_CN_MESSAGES).length} UI keys.`);

const onlyTarget = process.argv.find((arg) => arg.startsWith('--only='))?.slice(7);
const onlySet = onlyTarget ? new Set(onlyTarget.split(',')) : null;

for (const target of TARGETS) {
  if (onlySet && !onlySet.has(target.prefix)) continue;
  await activateCache(target.prefix);
  const startedAt = Date.now();
  console.log(`\n=== Starting locale ${target.code} (${target.prefix}) ===`);

  // 1. UI messages
  if (target.code !== 'en') {
    const keys = Object.keys(ZH_CN_MESSAGES);
    const sourceStrings = keys.map((key) => ZH_CN_MESSAGES[key]);
    const translated = await translateList(sourceStrings, target.gl);
    const dict = {};
    keys.forEach((key, i) => {
      dict[key] = translated[i];
    });
    Object.assign(dict, UI_OVERRIDES[target.prefix] ?? {});
    const messagesPath = path.join(rootDir, `src/app/i18n/messages/${target.prefix}.ts`);
    await writeFile(messagesPath, `export default ${JSON.stringify(dict, null, 2)} as Record<string, string>;\n`, 'utf8');
    console.log(`[${target.prefix}] UI messages written`);
  }

  // 2. site-content.json
  const siteOut = structuredClone(baseSiteContent);
  siteOut.examples = await translateObjectFields(siteOut.examples, ['label', 'description', 'category', 'level'], target.gl);
  siteOut.memoryModes = await translateObjectFields(siteOut.memoryModes, ['kicker', 'title', 'description', 'tags'], target.gl);
  siteOut.pages = await translateObjectFields(siteOut.pages, ['title', 'summary'], target.gl);
  siteOut.pageContents = await translateObjectFields(siteOut.pageContents, ['name', 'title', 'accent', 'subtitle'], target.gl);
  const siteDir = path.join(rootDir, `content/i18n/${target.prefix}`);
  await mkdir(siteDir, { recursive: true });
  await writeFile(path.join(siteDir, 'site-content.json'), `${JSON.stringify(siteOut, null, 2)}\n`, 'utf8');
  console.log(`[${target.prefix}] site-content.json written`);

  // 3. features.json
  const featuresBundle = await buildDefaultFeaturesBundle(rootDir);
  const translatedFeatures = await translateObjectFields(
    featuresBundle,
    ['label', 'shortLabel', 'title', 'description', 'keywords', 'highlights', 'lead', 'points', 'tags', 'note', 'flow', 'tag', 'spotlightLabels'],
    target.gl,
  );
  const catLabels = CAT_LABEL_OVERRIDES[target.prefix];
  if (catLabels) {
    const ids = ['all', 'language', 'memory', 'verification', 'compute', 'engineering'];
    translatedFeatures.categories.forEach((category, idx) => {
      if (ids[idx]) category.label = catLabels[idx];
    });
  }
  await writeFile(path.join(siteDir, 'features.json'), `${JSON.stringify(translatedFeatures, null, 2)}\n`, 'utf8');
  console.log(`[${target.prefix}] features.json written`);

  // 4. Markdown files (skip translating pure ASCII license-like blocks automatically handled)
  let done = 0;
  for (const fileRel of markdownFiles) {
    const contentRelative = fileRel.slice('content/i18n/zh-cn/'.length);
    const dest = path.join(rootDir, `content/i18n/${target.prefix}`, contentRelative);
    if (existsSync(dest) && process.env.FORCE_I18N !== '1') {
      done++;
      continue;
    }
    const raw = await readFile(path.join(rootDir, fileRel), 'utf8');
    const translated = await translateMarkdown(raw, target.gl);
    let output = translated;
    const lvIdx = LEVEL_IDS.indexOf(fileRel.split('/')[4] ?? '');
    if (fileRel.split('/').pop() === '_index.md' && lvIdx >= 0 && LEVEL_NAME_OVERRIDES[target.prefix]) {
      const lvName = LEVEL_NAME_OVERRIDES[target.prefix][lvIdx];
      output = output.replace(/^name: .+$/m, `name: ${JSON.stringify(lvName)}`);
    }
    if (fileRel.split('/').pop() === '_index.md') {
      output = alignCatalogIdLists(output, raw);
      if (fileRel === 'content/i18n/zh-cn/docs/_index.md' && DOCS_HOME_TITLE_OVERRIDES[target.prefix]) {
        const homeTitle = DOCS_HOME_TITLE_OVERRIDES[target.prefix];
        output = output.replace(/^title: .+$/m, `title: ${JSON.stringify(homeTitle)}`);
      }
    }
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, output, 'utf8');
    done++;
    if (done % 10 === 0 || done === markdownFiles.length) {
      console.log(`[${target.prefix}] markdown ${done}/${markdownFiles.length} (${Math.round((Date.now() - startedAt) / 1000)}s elapsed)`);
    }
  }

  await persistCache();
  console.log(`=== Finished ${target.code} in ${Math.round((Date.now() - startedAt) / 1000)}s ===`);
}

await persistCache();
console.log('\nAll requested locales processed.');
