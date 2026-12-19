export interface CodeExample {
  id: string;
  file: string;
  label: string;
  description: string;
  code: string;
  output: string;
  category?: string;
  level?: string;
}

export interface MemoryMode {
  id: string;
  name: string;
  kicker: string;
  title: string;
  description: string;
  command: string;
  tags: string[];
  used: number;
}

export interface DocSection {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  intro: string;
  points: string[];
  code?: string;
  category?: string;
  body?: string;
  published?: boolean;
}

export interface DocLevel {
  id: string;
  name: string;
  title: string;
  eyebrow: string;
  description: string;
  poem: string;
  manual?: boolean;
  docs: DocSection[];
}

export interface ToolCommand {
  id: string;
  name: string;
  title: string;
  description: string;
  command: string;
  capabilities: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CODE_EXAMPLES: CodeExample[] = [
  {
    id: 'hello',
    file: 'hello.vy',
    label: '简洁表达',
    description: '表达式优先，递归也可以清晰直观。',
    code: `fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}

fn main() {
    println("Hello, vylang!");
    println(fib(10));
}`,
    output: 'Hello, vylang!\n55',
  },
  {
    id: 'concurrency',
    file: 'concurrency.vy',
    label: '结构化并发',
    description: '启动与挂起清晰可见，任务结果自然汇合。',
    code: `fn worker() {
    timer::sleep(1ms).await;
    println("worker woke");
}

fn main() {
    let h = spawn worker() as "worker";
    timer::sleep(3ms).await;
    match h.wait().await {
        Ok(_) => println("joined"),
        Err(_) => println("unexpected"),
    }
}`,
    output: 'worker woke\njoined',
  },
  {
    id: 'parallel',
    file: 'parallel.vy',
    label: '数据并行',
    description: '用 pfor 表达并行循环与归约。',
    code: `fn square_sum(n: i64) -> i64 {
    let a = [0; n];
    pfor i in 0..n {
        a[i] = i * i;
    }
    let total = pfor i in 0..n reduce(0, |x, y| x + y) {
        a[i]
    };
    total
}

fn main() {
    println(square_sum(10));
}`,
    output: '285',
  },
  {
    id: 'types',
    file: 'types.vy',
    label: '代数数据类型',
    description: '枚举与模式匹配，让每种形状都有明确去向。',
    code: `enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

fn area(s: Shape) -> f64 {
    match s {
        Shape::Circle(r) => 3.141592 * r * r,
        Shape::Rect { w, h } => w * h,
    }
}

fn main() {
    println(area(Shape::Circle(2.0)));
    println(area(Shape::Rect { w: 3.0, h: 4.0 }));
}`,
    output: '12.566368\n12',
  },
  {
    id: 'comptime',
    file: 'comptime.vy',
    label: '编译期计算',
    description: '把可确定的工作留在编译期。',
    code: `fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}

fn main() {
    let answer = comptime { fib(10) };
    println(answer);
}`,
    output: '55',
  },
];

export const MEMORY_MODES: MemoryMode[] = [
  {
    id: 'auto',
    name: 'Auto',
    kicker: '默认 · 省心档',
    title: '让编译器做正确的决定。',
    description: '编译器证明非逃逸的分配在最后使用点释放，其余交由垃圾回收兜底。静态所有权与借用纪律始终不变。',
    command: 'vyc exe --gc=auto app.vy',
    tags: ['证明驱动', '最后使用点释放', 'GC 兜底'],
    used: 13,
  },
  {
    id: 'explicit',
    name: 'Explicit',
    kicker: '性能档',
    title: '确定释放，共享有序。',
    description: '普通值无条件尽快释放，GC 堆只承载 Rc、Arc 与 Gc 家族等共享数据。把确定性握在手中，同时保留共享表达能力。',
    command: 'vyc exe --gc=explicit app.vy',
    tags: ['尽早释放', '共享数据追踪', '确定性优先'],
    used: 8,
  },
  {
    id: 'off',
    name: 'Off',
    kicker: 'NO-GC · 嵌入式档',
    title: '没有 GC，也不牺牲安全。',
    description: '关闭全部 GC 服务，普通值尽早释放并复用空闲存储。适合要求确定性资源行为的场景，Gc 家族会在编译期明确拒绝。',
    command: 'vyc exe --gc=off app.vy',
    tags: ['零 GC 服务', '空闲链复用', '确定性资源'],
    used: 4,
  },
];

export const TOOL_COMMANDS: ToolCommand[] = [
  {
    id: 'run',
    name: 'vyc run',
    title: '想法，立即运行。',
    description: '脚本模式按书写顺序执行顶层语句；若存在 main，则随后调用。适合快速验证、自动化脚本与语言实验。',
    command: 'vyc run hello.vy',
    capabilities: ['顶层语句', '脚本参数 args()', '共享语言前端'],
  },
  {
    id: 'check',
    name: 'vyc check',
    title: '错误，止步于运行之前。',
    description: '执行名称解析、类型检查与静态语义分析。统一诊断系统让问题有明确位置、错误码与修改线索。',
    command: 'vyc check hello.vy',
    capabilities: ['定宽类型检查', '所有权与借用分析', '结构化诊断'],
  },
  {
    id: 'exe',
    name: 'vyc exe',
    title: '源码，直达原生。',
    description: '经完整中端优化与机器码管线生成原生 ELF。自产汇编与链接能力，不依赖外部汇编器。',
    command: 'vyc exe --gc=auto hello.vy',
    capabilities: ['原生 ELF', '并行代码生成', '三档内存策略'],
  },
  {
    id: 'build',
    name: 'vy build',
    title: '从单文件，走向完整工程。',
    description: '面向项目的构建入口，支持工作区、path 依赖、确定性任务编排与内容寻址缓存。',
    command: 'vy build -R',
    capabilities: ['工作区编排', '增量缓存', '可复现构建'],
  },
];

function defineManual(
  id: string,
  name: string,
  description: string,
  category: '参考手册' | '应用指南',
  sections: [id: string, title: string][],
): DocLevel {
  return {
    id,
    name,
    title: name,
    eyebrow: category === '参考手册' ? 'REFERENCE MANUAL' : 'APPLICATION GUIDE',
    description,
    poem: '',
    manual: true,
    docs: sections.map(([sectionId, title], index) => ({
      id: sectionId,
      index: String(index + 1).padStart(2, '0'),
      title,
      subtitle: `${name} · ${title}`,
      intro: `查阅${name}中关于${title}的内容。`,
      points: [],
      category,
    })),
  };
}

export const DOC_MANUAL_LEVELS: DocLevel[] = [
  defineManual('standard-library', '标准库', '详尽的 vylang 标准库与常用 API 手册。', '参考手册', [
    ['containers', '常用容器'],
    ['vec', '使用 Vec'],
    ['text', '文本与字符串'],
    ['key-value-data', '键值数据'],
    ['files', '文件与失败处理'],
    ['choosing-capabilities', '选择合适的能力'],
  ]),
  defineManual('version-guide', '版本指南', '了解语言版本、条件编译与特性门禁。', '参考手册', [
    ['attributes', '封闭的属性空间'],
    ['conditional-compilation', '条件编译'],
    ['derive', '派生'],
    ['language-versions', '语言版本模型'],
    ['feature-gates', '特性门禁示例'],
  ]),
  defineManual('vy-manual', 'VY 手册', 'vylang 的项目构建与包管理工具。', '参考手册', [
    ['commands', '当前命令速查'],
    ['project-builds', '项目构建与预设'],
    ['workspaces', '工作区与依赖'],
    ['cache', '缓存与可复现'],
  ]),
  defineManual('language-manual', '语言手册', '从第一个程序开始，系统理解语言基础。', '参考手册', [
    ['first-program', '第一个程序'],
    ['values-and-types', '值、变量与类型'],
    ['expressions', '用表达式做出选择'],
    ['enums', '用枚举表达不同情况'],
    ['option-and-result', '空值与失败'],
  ]),
  defineManual('vyc-manual', 'VYC 手册', '熟悉 vylang 编译器中可用的命令与选项。', '参考手册', [
    ['commands', '当前命令速查'],
    ['scripts', '脚本执行与参数'],
    ['check-and-exe', '静态检查与原生输出'],
  ]),
  defineManual('error-index', '编译错误索引表', '理解常见编译错误及对应的排查方式。', '参考手册', [
    ['check', '运行静态检查'],
    ['error-codes', '常见错误码'],
    ['type-mismatch', '类型不匹配'],
    ['arguments', '参数与函数调用'],
    ['ownership', '所有权与借用'],
    ['capability-limits', '当前能力限制'],
  ]),
  defineManual('cli-manual', '命令行手册', '学习使用脚本执行、静态检查与原生编译命令。', '应用指南', [
    ['commands', '当前命令速查'],
    ['scripts', '脚本执行与参数'],
    ['check-and-exe', '静态检查与原生输出'],
    ['project-builds', '项目构建与预设'],
    ['workspaces', '工作区与依赖'],
    ['cache', '缓存与可复现'],
  ]),
  defineManual('embedded-manual', '嵌入式手册', '了解裸机、底层接口与嵌入式能力边界。', '应用指南', [
    ['crabi', 'crABI'],
    ['ffi-types', '可跨界的类型'],
    ['calling-and-linking', '调用约定与链接'],
    ['inline-assembly', '内联汇编'],
    ['raw-pointers', '裸指针与 unsafe 边界'],
    ['gpu-and-embedded', 'GPU 与嵌入式'],
  ]),
];

export const DOC_LEVELS: DocLevel[] = [
  {
    id: 'beginner',
    name: '初阶',
    title: '立志 · 从第一行代码出发',
    eyebrow: '01 / FOUNDATIONS',
    description: '从第一个程序开始，掌握基础语法、函数、构建与测试，建立可以独立实践的语言基础。',
    poem: '昨夜西风凋碧树，独上高楼，望尽天涯路',
    docs: [
      { id: 'language', index: '01', title: '语言指南', subtitle: '第一个程序、表达式与基础类型', intro: '从第一个程序开始，理解文件入口、表达式、定宽类型和基础模式匹配。', points: ['编写并运行第一个程序', '使用表达式与基础类型', '理解枚举、空值与失败'], code: `fn main() {\n    println("Hello, vylang!");\n}` },
      { id: 'functions', index: '02', title: '函数与闭包', subtitle: '参数、变参、尾随 lambda 与可调用值', intro: '默认参数、命名实参、数组脱糖变参、尾随 lambda 和统一可调用模型。', points: ['默认参数与命名实参', '变参与尾随 lambda', '闭包捕获与函数值'] },
      { id: 'tooling', index: '03', title: '构建工具', subtitle: 'vyc、vy 与可复现构建', intro: '覆盖脚本执行、静态检查、原生输出、项目预设、工作区与缓存。', points: ['运行与检查命令', '构建预设', 'workspace 与内容寻址缓存'], code: `vyc check hello.vy\nvyc run hello.vy\nvyc exe hello.vy\nvy build -R` },
      { id: 'testing', index: '04', title: '测试与验证', subtitle: '单元测试、差分与能力矩阵', intro: '使用 #[test] 验证程序，通过差分与能力矩阵确认执行域支持范围。', points: ['vyc test 单元测试', '双后端与并行差分', '能力矩阵证据口径'] },
      { id: 'errors', index: '05', title: '编译错误索引表', subtitle: '常见错误码与排查方法', intro: '理解常见编译错误的含义，从错误码、源码位置和说明中找到修正方向。', points: ['阅读错误码与诊断位置', '排查类型、参数与借用问题', '识别当前执行能力边界'] },
    ],
  },
  {
    id: 'intermediate',
    name: '中阶',
    title: '求索 · 深入语言核心能力',
    eyebrow: '02 / CORE PRACTICE',
    description: '围绕类型、内存与并发组织系统知识，把基础语法转化为可靠、清晰的工程表达。',
    poem: '衣带渐宽终不悔，为伊消得人憔悴',
    docs: [
      { id: 'language', index: '01', title: '语言指南', subtitle: '类型系统、模式匹配与可调用值', intro: '在基础语法之上，组合泛型、Trait、枚举、闭包与语句级表达能力。', points: ['组合泛型与 Trait', '使用模式匹配组织分支', '理解函数值与执行能力边界'] },
      { id: 'generics', index: '02', title: '泛型与 Trait', subtitle: '单态化、关联项与动态派发', intro: '类型参数、const 泛型、参数包、Trait 和 dyn Trait 的完整使用方式与边界。', points: ['泛型单态化', 'Trait 与关联项', '静态派发与 dyn Trait'] },
      { id: 'memory', index: '03', title: '内存管理', subtitle: '所有权、借用与三档回收', intro: '所有权、借用检查与生命周期推断共同构成内存安全基础。', points: ['统一引用模型', '尽早释放与三档回收', 'Rc、Arc 与 Arena'], code: `match values.first() {\n    Some(value) => println(value),\n    None => println("empty"),\n}` },
      { id: 'concurrency', index: '04', title: '并发模型', subtitle: '无栈协程、通道与 Actor', intro: '通过 spawn 和 .await 明确任务启动与挂起，理解结构化并发及当前执行边界。', points: ['JoinHandle 与取消', '通道与 Actor', '当前多核执行能力边界'] },
      { id: 'data-types', index: '05', title: '进阶类型', subtitle: '递归类型、SIMD、精化类型与学科域', intro: '面向数据建模、数值计算与边界契约的进阶类型能力。', points: ['递归数据类型与多载荷枚举', 'SIMD 车道向量', '精化类型与学科域'] },
      { id: 'attributes', index: '06', title: '属性与语言版本', subtitle: '条件编译、派生与特性门禁', intro: '使用属性表达元数据，通过语言版本明确源码规则。', points: ['属性注册表与 cfg', '派生协议', '语言版本模型'] },
      { id: 'interop', index: '07', title: 'FFI 与底层能力', subtitle: 'crABI、内联汇编、裸指针与 GPU', intro: '理解 C 边界、原生接口和底层能力的显式安全边界。', points: ['crABI 与 C 类型', '内联汇编与裸指针', 'GPU 与 bare 能力边界'] },
    ],
  },
  {
    id: 'advanced',
    name: '高阶',
    title: '豁然 · 理解语言如何运作',
    eyebrow: '03 / LANGUAGE IN DEPTH',
    description: '深入语义边界、编译期计算、效应与编译架构，理解代码背后的规则、能力和验证方式。',
    poem: '众里寻他千百度，蓦然回首，那人却在，灯火阑珊处',
    docs: [
      { id: 'language', index: '01', title: '语言指南', subtitle: '语义规则、类型边界与执行能力', intro: '从源码规则到执行结果，综合分析类型、所有权、语言版本和能力边界。', points: ['分析源码规则与执行域', '理解类型和所有权边界', '核对当前能力证据'] },
      { id: 'comptime', index: '02', title: '编译期与宏', subtitle: 'comptime、反射与声明式宏', intro: '在编译期完成求值、类型反射、宏展开和受控输入。', points: ['comptime 求值', '声明与语义反射', '声明式宏与 derive'] },
      { id: 'effects', index: '03', title: '代数效应', subtitle: '让副作用成为可见的接口', intro: '效应行描述函数能力，handler 解释操作，一次性续延恢复计算。', points: ['效应行与 handler', '一次性线性续延', 'v6 预览门禁'] },
      { id: 'architecture', index: '04', title: '编译器架构', subtitle: '当前管线与目标编译架构', intro: '区分当前双后端实现、目标编译架构和自举验证口径。', points: ['当前原生主路径', '目标编译架构', '差分验证与确定性'] },
      { id: 'syntax-style', index: '05', title: '可配置书写风格', subtitle: '实验性设计草案 · 尚未实现', intro: '研究由项目配置选择源码书写形式，同时保持标准语法、唯一语义与运行时零额外开销。', points: ['关键字、类型名与运算符别名', '声明、循环与布局候选形式', '宏、跨包与诊断边界'] },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'vylang 与 Rust、C++ 的关系是什么？',
    answer: 'vylang 是一门独立设计的系统编程语言，不是 Rust 或 C++ 的前端。它同样重视内存安全与原生性能，但从语法、类型、编译管线到运行时均自主设计。当前编译器由 Rust 实现，终态目标是使用 vylang 完成自举。',
  },
  {
    question: '关闭 GC 后，还能保证内存安全吗？',
    answer: '三种档位共享同一套静态所有权与借用纪律。--gc=off 只是关闭运行时 GC 服务，普通值尽早释放并复用空闲存储，并不关闭类型或借用检查。Gc 家族在该档位会被编译器明确拒绝。',
  },
  {
    question: 'vylang 是否依赖外部编译后端或汇编器？',
    answer: '不依赖。当前原生管线覆盖词法分析、语法分析、类型与借用检查、优化、机器码和 ELF 生成。自产汇编与链接能力是项目的核心设计之一。',
  },
  {
    question: '现在可以在哪些平台使用？',
    answer: '当前完整实现目标是 Linux x86-64。其他架构、freestanding、嵌入式与更多操作系统属于已登记的目标体系与后续实施路线，官网不会将它们表述为已经可用。',
  },
  {
    question: 'vylang 适合脚本还是大型工程？',
    answer: '两种工作流都被纳入设计：vyc run 提供轻量脚本执行，vyc exe 生成原生程序，vy build 则负责 workspace、依赖和可复现构建。项目仍在持续演进，选择用于生产环境前应结合当前实现范围进行评估。',
  },
];
