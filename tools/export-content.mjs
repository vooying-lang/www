import { readFile, writeFile, mkdir } from 'node:fs/promises';
import ts from 'typescript';

function evaluate(path, require) {
  const source = ts.transpileModule(path.source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const module = { exports: {} };
  new Function('exports', 'module', 'require', source)(module.exports, module, require);
  return module.exports;
}

const source = await readFile(new URL('../src/app/content.ts', import.meta.url), 'utf8');
const language = evaluate({ source }, () => ({}));
const { CODE_EXAMPLES, DOC_LEVELS, DOC_MANUAL_LEVELS, FAQS, MEMORY_MODES, TOOL_COMMANDS } = language;
const siteSource = await readFile(new URL('../src/app/site-content.ts', import.meta.url), 'utf8');
const site = evaluate({ source: siteSource }, (id) => id === './content' ? language : {});
const content = {
  version: 1,
  examples: CODE_EXAMPLES,
  memoryModes: MEMORY_MODES,
  tools: TOOL_COMMANDS,
  docLevels: DOC_LEVELS.map((level) => ({
    ...level,
    docs: level.docs.map((doc) => ({
      ...doc,
      body: undefined,
      published: true,
    })),
  })),
  manualLevels: DOC_MANUAL_LEVELS.map((level) => ({
    ...level,
    docs: level.docs.map((doc) => ({
      ...doc,
      body: undefined,
      published: true,
    })),
  })),
  faqs: FAQS,
  pages: [
    { slug: 'about', title: '关于 VooYing-lang', summary: '项目定位、设计原则与品牌说明。', file: 'content/pages/about.md' },
    { slug: 'acknowledgements', title: '参考与致谢', summary: '感谢为项目提供参考与启发的语言、编译器及工具社区。', file: 'content/pages/acknowledgements.md' },
    { slug: 'community', title: '社区', summary: '学习、交流和参与悟滢语言项目。', file: 'content/pages/community.md' },
    { slug: 'news', title: '新闻', summary: '版本发布、项目进展与社区公告。', file: 'content/pages/news.md' },
    { slug: 'license', title: '通用授权条款', summary: '工具链使用、用户程序、非商业修改、商业服务与贡献授权条款。', file: 'content/pages/license.md' },
  ],
  pageContents: site.DEFAULT_PAGE_CONTENTS,
};
const destination = new URL('../content/site-content.json', import.meta.url);
await mkdir(new URL('../content/', import.meta.url), { recursive: true });
if (process.argv.includes('--merge')) {
  const current = JSON.parse(await readFile(destination, 'utf8'));
  current.pageContents = content.pageContents;
  await writeFile(destination, `${JSON.stringify(current, null, 2)}\n`);
  console.log('Merged page contents without replacing existing content');
} else {
  await writeFile(destination, `${JSON.stringify(content, null, 2)}\n`);
  console.log('Exported content/site-content.json');
}
