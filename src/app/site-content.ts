import { CodeExample, DocLevel, FaqItem, MemoryMode, ToolCommand, CODE_EXAMPLES, DOC_LEVELS, DOC_MANUAL_LEVELS, FAQS, MEMORY_MODES, TOOL_COMMANDS } from './content';

export interface CustomPage {
  slug: string;
  title: string;
  summary: string;
  file: string;
}

export interface LandingPageContent {
  id: string;
  name: string;
  title: string;
  accent: string;
  subtitle: string;
  file: string;
}

export interface SiteContent {
  version: 1;
  examples: CodeExample[];
  memoryModes: MemoryMode[];
  tools: ToolCommand[];
  docLevels: DocLevel[];
  manualLevels: DocLevel[];
  faqs: FaqItem[];
  pages: CustomPage[];
  pageContents: LandingPageContent[];
}

export const DEFAULT_PAGE_CONTENTS: LandingPageContent[] = [
  { id: 'home', name: '首页', title: '系统编程的', accent: '下一种可能。', subtitle: '安全不是附加检查，性能不是事后补偿。vylang 将现代类型、三档内存管理与原生编译管线融为一体，为下一代系统软件提供清晰而强大的表达。', file: 'content/pages/home.md' },
  { id: 'features', name: '语言特性', title: '一门语言，', accent: '完整的系统世界。', subtitle: '安全为默认、性能零开销、正确性可证明。21 个主题域完整呈现 vylang 设计方案全景，从一等多值返回与四轴契约到声明式执行器与学科计算。', file: 'content/pages/features.md' },
  { id: 'lab', name: '语言实验室', title: '不止观看，', accent: '亲手探索。', subtitle: '五组真实 vylang 语法切片。切换示例，观察从简洁脚本到原生并发的不同表达。', file: 'content/pages/lab.md' },
  { id: 'memory', name: '内存管理', title: '一种安全模型。', accent: '三种内存策略。', subtitle: '场景不同，回收策略可以不同；安全标准，从不改变。点击档位，查看每种策略的工作方式。', file: 'content/pages/memory.md' },
  { id: 'concurrency', name: '并发模型', title: '百万任务之前，', accent: '先让每一步清晰。', subtitle: '统一的无栈协程模型，让任务启动、挂起、等待与取消都有明确语义。默认推荐消息传递，也为性能敏感场景保留共享内存同步原语。', file: 'content/pages/concurrency.md' },
  { id: 'compiler', name: '编译器', title: '每一层，', accent: '都掌握在自己手中。', subtitle: '语言与编译器协同设计，不让历史包袱决定未来。每一阶段都有清晰边界，每一次变换都有据可查。', file: 'content/pages/compiler.md' },
  { id: 'tooling', name: '工具链', title: '从想法到产物，', accent: '一条工具链。', subtitle: '轻量探索与完整工程不必二选一。点击命令，了解每个工具在整个工作流中的位置。', file: 'content/pages/tooling.md' },
  { id: 'roadmap', name: '演进路线', title: '今天的工程，', accent: '明天的语言生态。', subtitle: '路线图不是发布日期承诺，而是架构演进方向。每一步都以完整测试与差分验证为验收标准。', file: 'content/pages/roadmap.md' },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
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
    {
      slug: 'about',
      title: '关于悟滢语言',
      summary: '项目定位、设计原则与品牌说明。',
      file: 'content/pages/about.md',
    },
    {
      slug: 'acknowledgements',
      title: '参考与致谢',
      summary: '感谢为项目提供参考与启发的语言、编译器及工具社区。',
      file: 'content/pages/acknowledgements.md',
    },
    {
      slug: 'community',
      title: '社区',
      summary: '学习、交流和参与悟滢语言项目。',
      file: 'content/pages/community.md',
    },
    {
      slug: 'news',
      title: '新闻',
      summary: '版本发布、项目进展与社区公告。',
      file: 'content/pages/news.md',
    },
    {
      slug: 'license',
      title: '通用授权条款',
      summary: '工具链使用、用户程序、非商业修改、商业服务与贡献授权条款。',
      file: 'content/pages/license.md',
    },
  ],
  pageContents: DEFAULT_PAGE_CONTENTS,
};
