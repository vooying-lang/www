import { readFile } from 'node:fs/promises';
import ts from 'typescript';

export const SPOTLIGHT_LABELS = [
  '一等多值返回',
  '精化类型与证明',
  '四轴契约体系',
  '三档内存与析构',
  '效应系统',
  '参数包与元数',
];

export async function buildDefaultFeaturesBundle(rootDir) {
  const source = await readFile(new URL('../src/app/features-data.ts', import.meta.url), 'utf8');
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  new Function('exports', 'module', 'require', js)(mod.exports, mod, () => ({}));
  return {
    categories: mod.exports.FEATURE_CATEGORIES,
    pillars: mod.exports.CORE_PILLARS,
    spotlights: mod.exports.SPOTLIGHT_ITEMS,
    spotlightLabels: SPOTLIGHT_LABELS,
    domains: mod.exports.FEATURE_DOMAINS,
    advantages: mod.exports.FEATURE_ADVANTAGES,
  };
}
