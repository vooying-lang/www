export type FeatureCategoryId = 'all' | 'language' | 'memory' | 'verification' | 'compute' | 'engineering';
export type FeatureAccent = 'cyan' | 'violet' | 'blue' | 'pink' | 'mint';

export interface FeatureCategory {
  id: FeatureCategoryId;
  label: string;
  shortLabel: string;
}

export interface CorePillar {
  icon: 'shield' | 'bolt' | 'stack' | 'certificate' | 'spark';
  en: string;
  title: string;
  description: string;
  keywords: string[];
  accent: FeatureAccent;
  span: 'wide' | 'half';
}

export interface SpotlightItem {
  domainIndex: number;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  code: string;
  file: string;
  accent: FeatureAccent;
}

export interface FeatureDomain {
  index: number;
  id: string;
  category: Exclude<FeatureCategoryId, 'all'>;
  title: string;
  en: string;
  lead: string;
  points: string[];
  tags: string[];
  accent: FeatureAccent;
  code?: string;
  file?: string;
  flow?: string[];
  note?: string;
}

export interface FeatureAdvantage {
  index: number;
  title: string;
  description: string;
  tag: string;
  accent: FeatureAccent;
}

export const FEATURE_CATEGORIES: FeatureCategory[] = [
  { id: 'all', label: '全部主题域', shortLabel: '全部' },
  { id: 'language', label: '语言与类型', shortLabel: '类型' },
  { id: 'memory', label: '内存与边界', shortLabel: '内存' },
  { id: 'verification', label: '契约与验证', shortLabel: '验证' },
  { id: 'compute', label: '并发与计算', shortLabel: '计算' },
  { id: 'engineering', label: '工程与生态', shortLabel: '工程' },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    icon: 'shield',
    en: 'SAFETY BY DEFAULT',
    title: '安全为默认',
    description: '安全代码不存在悬垂访问、越界、释放后使用、未初始化读与数据竞争。由类型检查、借用检查、所有权与内存管理共同承载，性能与安全的取舍走显式参数档。',
    keywords: ['所有权', '借用检查', '无数据竞争'],
    accent: 'cyan',
    span: 'wide',
  },
  {
    icon: 'bolt',
    en: 'ZERO OVERHEAD',
    title: '性能极致',
    description: '运行性能、产物体积与资源占用以同语义最优实现为锚定基准，“零开销”贯穿设计始终。',
    keywords: ['零开销抽象', '原生执行'],
    accent: 'violet',
    span: 'wide',
  },
  {
    icon: 'stack',
    en: 'FULLY SELF-CONTAINED',
    title: '全栈自研自给',
    description: '编译器全管线自研、零第三方依赖；产物与运行时不依赖第三方后端、启动代码或运行时，启动、调度与内存管理均为自研实现。',
    keywords: ['零第三方依赖', '原生二进制'],
    accent: 'blue',
    span: 'wide',
  },
  {
    icon: 'certificate',
    en: 'PROVABLE & AUDITABLE',
    title: '可证明、可验证',
    description: '从精化类型到证据证书，正确性不是“测过就算”，而是可携带、可复核的。',
    keywords: ['精化类型', '证据证书'],
    accent: 'mint',
    span: 'half',
  },
  {
    icon: 'spark',
    en: 'COHERENT SYNTAX',
    title: '语法优雅',
    description: '`fn` / `let mut` / `struct` / `enum` / `match` / `impl` 与所有权、move 语义形成一致自洽的心智模型，一屏可读、概念可预期。',
    keywords: ['一致心智模型', '一屏可读'],
    accent: 'pink',
    span: 'half',
  },
];

export const SPOTLIGHT_ITEMS: SpotlightItem[] = [
  {
    domainIndex: 2,
    kicker: 'SIGNATURE 01 / MULTI-VALUE',
    title: '返回值，不必先打包再拆包。',
    description: '一等多值返回与 Result 多成功载荷协同工作：按名返回、选位重排、多结果 match，以及 `?` 按成功包元数展开，都在语言原生结构里完成。',
    highlights: ['按名乱序 return', '`.result(1, 0)` 选位重排', '`Result<T, U, E>` 多载荷', '泛型多值 `-> T, T`'],
    code: `fn divmod(a: i64, b: i64) -> (q: i64, r: i64) {
    return r = a % b, q = a / b;   // 按名乱序，提交按签名位序
}

fn parse_pair(s: str) -> Result<i64, usize, str>;

fn demo(input: str) -> Result<i64> {
    let q, r = divmod(100, 7);
    let value, consumed = parse_pair(input)?; // ? 按成功包元数展开

    match divmod(q, r) {
        next, 0 if next > 0 => Ok(next * 100),
        _, rem => Ok(rem),
    }
}`,
    file: 'multi-value.vy',
    accent: 'cyan',
  },
  {
    domainIndex: 5,
    kicker: 'SIGNATURE 02 / REFINEMENT',
    title: '让值域约束，写进类型本身。',
    description: '类型不仅描述数据形状，还描述它满足的条件。可证明的边界检查在编译期消去，也可以用 `#[prove]` 开启严格证明门。',
    highlights: ['`where self in 0..=100`', '分支条件编译期传播', '可证检查零运行期开销', '`#[prove]` 严格证明门'],
    code: `type Pos = i64 where self > 0;
type Pct = i64 where self in 0..=100;

fn scale(x: i64 where x > 0, pct: Pct) -> i64 {
    x * pct / 100
}

fn demo(x: i64) -> i64 {
    if x > 0 {
        let p: Pos = x;      // 编译期证明，无运行期检查
        return scale(p, 85);
    }
    0
}

#[prove]
fn certified_div(a: i64, b: i64 where b != 0) -> i64 {
    a / b
}`,
    file: 'refinement.vy',
    accent: 'mint',
  },
  {
    domainIndex: 6,
    kicker: 'SIGNATURE 03 / CONTRACTS',
    title: '行为、使用、性能与错误，皆为协议。',
    description: '契约是语言级协议。前置条件只能减少、后置条件只能增强；调用节奏与性能意图写进声明，由实现兑现，而不是停留在注释里。',
    highlights: ['前置减少 / 后置增强', '`repeat self` 使用契约', '`exactly_once` 资源语义', '性能意图可核验'],
    code: `trait Parser {
    #[requires(!s.is_empty())]
    #[ensures(r => r.ok)]
    fn parse(s: str) -> Result<i64, usize, str>;
}

contract Cache::get { repeat self; }
contract Session::close { consume self; exactly_once; }

contract performance fold_perf {
    direct f;
    inline f;
    no_alloc f.environment;
}

contract par_map { share f across workers; }`,
    file: 'contracts.vy',
    accent: 'violet',
  },
  {
    domainIndex: 3,
    kicker: 'SIGNATURE 04 / MEMORY',
    title: '从全自动回收，到完全无 GC。',
    description: '同一语言覆盖三档内存策略，源码语义保持一致；确定性析构让资源释放时机可预期，共享数据与紧凑位布局各得其所。',
    highlights: ['auto：证明驱动回收', 'explicit：尽早确定释放', 'off：零 GC 资源预算', '块尾确定性析构'],
    code: `scope {
    let f = File::open("data.txt");
    // 离开 scope 时自动析构，释放时机确定
}   // 资源早释放也可用 arena 限定生命周期

enum List {
    Nil,
    Cons(i64, Box<List>),
}

let r = Rc::new(List::Nil);
let w = r.downgrade();
match w.upgrade() {
    Some(h) => println("alive"),
    None => println("released"),
}

let packed: u4 = 15;   // 子位宽标量打包存储`,
    file: 'memory-modes.vy',
    accent: 'blue',
  },
  {
    domainIndex: 7,
    kicker: 'SIGNATURE 05 / EFFECTS',
    title: '副作用写在签名上，不再藏在实现里。',
    description: '效果行是函数类型身份的一部分。接口声明效果上界，实现只能收敛；async 与效果语义共享同一套取消、清理与日志机制。',
    highlights: ['`with {Log, Async}` 效果行', 'impl 效果 ⊆ trait 上界', '`async fn` 等价 `with {Async}`', '逆创建序失败清理'],
    code: `fn handler(x: i64) -> i64 with {Async} {
    x + 1
}

trait Service {
    fn handle(req: Req) -> Resp with {Log, Async};
    // impl 的实际效果 ⊆ trait 声明
}

fn main() {
    let fns: [async fn(i64) -> i64] = [handler];
    let _ = fns[0];
}`,
    file: 'effects.vy',
    accent: 'pink',
  },
  {
    domainIndex: 13,
    kicker: 'SIGNATURE 06 / PARAMETER PACKS',
    title: '元数编程，成为一等公民。',
    description: '参数包贯穿类型层与值层：任意元数转发、类型级索引与算术、余量绑定、编译期过滤推导式与类型反射，一套语法贯通。',
    highlights: ['`Ts...` 任意元数展开', '`Ts[Ts.len() - 1]` 索引', '`let (head, tail...)` 余量绑定', '推导式编译期过滤'],
    code: `fn apply<R, ...Ts>(f: fn(Ts...) -> R, ...args: Ts) -> R {
    f(args...)
}

fn first<Ts...>(args...: Ts...) -> Ts[0] {
    args[0]
}

fn nth<const I: usize, Ts...>(args...: Ts...) -> Ts[I] {
    args[I]
}

fn tail<Ts...>(args...: Ts...) -> (for T, i in Ts if i > 0 => T)...;

fn demo() {
    let a = first(42, true);
    let (head, rest...) = (1, 2, 3);
    let doubled = (for inline v in rest => v + v);
}`,
    file: 'parameter-packs.vy',
    accent: 'cyan',
  },
];

export const FEATURE_DOMAINS: FeatureDomain[] = [
  {
    index: 1,
    id: 'language-fundamentals',
    category: 'language',
    title: '基础语言面',
    en: 'LANGUAGE FUNDAMENTALS',
    lead: '宽度是类型的一部分；元组、字符串、闭包与条件链构成轻盈的日常表达。',
    points: [
      '**定宽类型模型**：整型 `i8..i256` / `u8..u256` / `usize` / `isize`（另有 1/2/4 位子位宽族），浮点 `f16` / `bf16` / `f32` / `f64` / `f128` 及 `f8` 低精度族——每个值的大小都是类型的一部分。',
      '**字面量后缀定宽 + 自适应推断**：`1u8`、`1.5f32`；无后缀按上下文推断；任意进制、大整数与扩展浮点文本全谱支持。',
      '**同宽运算**：跨宽度显式 `as`，宽度变化在代码里清晰可见。',
      '**元组一等公民、`str` 共享句柄**：多分量取值廉价；字符串拼接复制不消耗原值。',
      '**闭包与统一可调用模型**：显式捕获策略、函数值与高阶函数一体承载。',
      '**条件链**：`if let ... && ...`、`while let` 与 match 守卫链，绑定作用域明确。',
    ],
    tags: ['i256', 'f128', 'u4', '元组', '闭包', 'if let'],
    accent: 'cyan',
    code: `fn divmod(a: i64, b: i64) -> (i64, i64) {
    (a / b, a % b)
}

fn main() -> i64 {
    let dm = divmod(17, 5);
    let double = |x: i64| x * 2;
    let t = "prefix" + "suffix";   // 拼接复制不消耗原字符串
    match dm.0 {
        0 => println("zero"),
        3 => println("three"),
        _ => println("other"),
    };
    0
}`,
    file: 'fundamentals.vy',
  },
  {
    index: 2,
    id: 'multi-value-return',
    category: 'language',
    title: '错误处理与多值返回',
    en: 'MULTI-VALUE & RESULT',
    lead: '招牌能力：出参模板代码被语言原生形态直接取代。',
    points: [
      '**`?` 运算符**：错误提前返回，零开销；作用于多成功载荷 `Result` 时按成功包元数展开。',
      '**一等多值返回**：匿名 / 命名 / 按名乱序、解构、选位重排、多结果 `match`、闭包与泛型多值全链一致。',
      '**Result 多成功载荷**：“值 + 已消耗长度”这类解析器形态直接成为语言原生结构。',
    ],
    tags: ['Result<T, U, E>', '?', '.result()', '多结果 match'],
    accent: 'cyan',
    code: `fn divmod(a: i64, b: i64) -> (q: i64, r: i64) {
    return r = a % b, q = a / b;
}
let q, r = divmod(100, 7);                 // 多值解构
let rr, qq = divmod(100, 7).result(1, 0);  // 选位重排

match divmod(10, 2) {
    q, r if r == 0 => q * 100,
    _, r => r,
}

fn parse_pair(s: str) -> Result<i64, usize, str>;
let value, consumed = parse_pair(input)?;

fn duplicate<T>(v: T) -> T, T { return v, v; }   // 泛型多值`,
    file: 'multi-value-full.vy',
  },
  {
    index: 3,
    id: 'memory-management',
    category: 'memory',
    title: '内存管理：三档 GC 与确定性析构',
    en: 'MEMORY & DETERMINISTIC DROP',
    lead: '覆盖“全自动回收”到“完全无回收”的连续谱，析构时机确定可预期。',
    points: [
      '**auto 档**：证明驱动，绝大多数内存零运行时开销，兜底才回收。',
      '**explicit 档**：普通名确定性尽早释放，GC 堆只装真正共享的数据。',
      '**off 档**：完全无 GC，资源预算锚定本档。',
      '**确定性析构**：块尾自动析构；`scope` / `arena` 可进一步限定生命周期、提前释放资源。',
      '**拥有与共享句柄**：`Box<T>` 让递归类型自然可写，`Rc` / `Weak` 与 `Gc<T>` / `GcCell<T>` 承载共享数据。',
      '**位级紧凑与区域组织**：`u4` 等子位宽标量打包存储，配套 `BitSlice` 位切片、区域生命周期组织与区域级性能核算。',
    ],
    tags: ['auto / explicit / off', 'Box<T>', 'Rc / Weak', 'BitSlice', 'arena'],
    accent: 'blue',
    flow: ['auto · 证明驱动', 'explicit · 尽早释放', 'off · 完全无 GC'],
    code: `scope {
    let f = File::open("data.txt");
    // 块尾自动析构，时机确定
}

enum List { Nil, Cons(i64, Box<List>) }

fn share() {
    let r = Rc::new(42);
    let w = r.downgrade();
    match w.upgrade() {
        Some(h) => println("shared"),
        None => println("dropped"),
    };
}

let x: u4 = 15;   // 位级紧凑布局`,
    file: 'memory.vy',
  },
  {
    index: 4,
    id: 'types-traits-dyn',
    category: 'language',
    title: '类型系统：泛型、trait 与 dyn',
    en: 'GENERICS, TRAITS & DYN',
    lead: '字段契约、特化派发与动态对象自由组合，抽象既有表达力也有清晰边界。',
    points: [
      '**泛型全谱**：函数 / 结构体 / 枚举 / union / 默认实参 / 关联类型 / trait 均支持；表达式位显式实参写法统一，无二义。',
      '**trait 系统**：supertrait 继承（环带诊断）、菱形继承合法、关联类型、trait 字段声明（字段即契约，非存储）、泛型 trait 别名、默认方法与字段转发。',
      '**泛型 impl 特化**：更窄子集给出更具体实现，`refine impl` 让最具体者胜出、缺失方法自动回退。',
      '**`dyn` trait 对象**：单 / 多 trait 集、泛型 trait 对象、跨 trait 探测与转型、supertrait upcast、虚表字段读取、按值 self、`-> Self` 克隆、句柄化（`Rc` / `Arc` / `Gc<dyn T>` / `Weak<dyn T>`）与 static dyn。',
      '**迭代器**：静态协议 `next(&mut self) -> Option<T>`，组合子与 `for x in it` 全通。',
    ],
    tags: ['trait 字段', 'refine impl', 'dyn A + B', 'forward', '关联类型'],
    accent: 'violet',
    code: `trait HasXY { x: i64; y: i64; }
impl HasXY for P2 {}
fn area<T: HasXY>(t: T) -> i64 { t.x * t.y }

trait TextIo<T> = Reader<T> + Writer<T>;
impl Shape for Buffer { forward self.inner; }

impl<T> Show for Cell<T> { fn show(&self) {} }
refine impl Show for Cell<i64> { fn show(&self) {} }

fn demo(rect: Rect, c: dyn A + B) {
    let d: dyn Draw<i64> = rect;
    d.draw();
    let m: dyn A + B = c;
    m.fa(); m.fb();
    let a: dyn A = m;
    match d as B { Some(ob) => ob.fb(), None => () }

    let map = HashMap<i64, i64>::new();
    for x in v.into_iter() { sum = sum + x; }
}`,
    file: 'traits-dyn.vy',
  },
  {
    index: 5,
    id: 'refinement-proofs',
    category: 'language',
    title: '精化类型与证明系统',
    en: 'REFINEMENT TYPES & PROOFS',
    lead: '值域约束写进类型，可证明的检查零成本消掉，也可严格门控。',
    points: [
      '**值域即类型**：`type Pos = i64 where self > 0` 让类型同时描述“是什么”与“满足什么”。',
      '**边界统一检查**：别名与函数参数上的 `where` 约束在赋值、调用与返回边界一致核验。',
      '**证明驱动消去**：区间证明器把可证的检查在编译期消掉，不生成运行期检查代码。',
      '**`#[prove]` 严格证明门**：函数内所有检查必须在编译期给出证明，否则编译失败。',
    ],
    tags: ['where self', '#[prove]', '区间证明', '零成本检查'],
    accent: 'mint',
    code: `type Pos = i64 where self > 0;
type Pct = i64 where self in 0..=100;
fn scale(x: i64 where x > 0, pct: Pct) -> i64 { x * pct / 100 }

fn checked(x: i64) -> i64 {
    if x > 0 {
        let p: Pos = x;       // 编译期证明，无运行期检查
        return scale(p, 90);
    }
    0
}

#[prove]
fn certified_div(a: i64, b: i64 where b != 0) -> i64 {
    a / b
}`,
    file: 'refinement-full.vy',
  },
  {
    index: 6,
    id: 'contracts',
    category: 'verification',
    title: '契约体系：四轴协议',
    en: 'BEHAVIOR, USAGE & PERFORMANCE',
    lead: '行为、使用、性能、错误四轴协议化，接口与实现的偏差在设计期内现形。',
    points: [
      '**行为契约**：`#[requires]` 前置条件 impl 只能减，`#[ensures]` 后置条件 impl 只能增，方向性在编译期检查。',
      '**使用契约**：`contract Type::method` 声明合法使用方式，如 `repeat self` 或 `consume self; exactly_once;`。',
      '**性能契约**：`direct`、`inline`、`no_alloc` 与跨 worker 共享意图进入代码，由核验保证兑现。',
      '**深度静态核算**：配套调用能力与独占重入核算、返回值保留摘要分析、结构化移动性 / 共享性求解（带精确字段路径诊断）、发布协议与五类遍历计划核验。',
    ],
    tags: ['requires / ensures', 'exactly_once', 'no_alloc', '重入核算'],
    accent: 'violet',
    code: `trait Parser {
    #[requires(!s.is_empty())]
    #[ensures(r => r.ok)]
    fn parse(s: str) -> Result<i64, usize, str>;
}

contract Cache::get { repeat self; }
contract Session::close { consume self; exactly_once; }

contract performance fold_perf {
    direct f;
    inline f;
    no_alloc f.environment;
}
contract par_map { share f across workers; }`,
    file: 'contracts-full.vy',
  },
  {
    index: 7,
    id: 'effects',
    category: 'verification',
    title: '效应系统',
    en: 'EXPLICIT EFFECT ROWS',
    lead: '副作用是签名的显式组成部分：可见、可约束、可组合，并贯穿运行时语义。',
    points: [
      '**效果行即类型身份**：`with {Async}` 让函数可执行的副作用成为类型签名的一部分。',
      '**效果上界约束**：trait 声明 `with {Log, Async}` 上界，impl 的实际效果必须是其上界子集。',
      '**与 async 同构**：`async fn` 是 `with {Async}` 的等价形态，闭包与函数数组可直接统一标注。',
      '**运行时一致语义**：任务取消、清理轨迹与效应日志沿同一套语义执行；失败清理按块分序、逆创建序执行。',
    ],
    tags: ['with {Async}', '效果上界', 'async fn', '取消与清理'],
    accent: 'pink',
    code: `fn handler(x: i64) -> i64 with {Async} {
    x + 1
}

trait Service {
    fn handle(req: Req) -> Resp with {Log, Async};
}

fn build_handlers() {
    let fns: [async fn(i64) -> i64] = [handler];
}`,
    file: 'effects-full.vy',
  },
  {
    index: 8,
    id: 'verification-evidence',
    category: 'verification',
    title: '验证与证据体系',
    en: 'VERIFICATION & EVIDENCE',
    lead: '从单函数到全程序，验证证据逐层累积、可携带、可复核。',
    points: [
      '**局部验证器**：语义契约与证据按函数级核对，`vyc explain` 输出机器可读报告。',
      '**契约蕴含裁决**：内置参考推理规则统一核验 `requires` / `ensures` 蕴含方向与区间约束。',
      '**证据证书**：验证结论固化为证书，记录语料、度量、信任根与根理论，支撑安全论证与审计链。',
      '**可携带信任**：证据不只留在构建日志里，而是随产物与模块一起传递、随时复核。',
    ],
    tags: ['局部验证', '契约蕴含', '证据证书', 'vyc explain'],
    accent: 'mint',
    code: `// 契约与精化约束共同进入函数级证据
type NonZero = i64 where self != 0;

#[prove]
fn normalize(value: i64, divisor: NonZero) -> i64 {
    value / divisor
}`,
    file: 'evidence.vy',
    note: '运行 vyc explain 可导出机器可读的契约与证明核对报告，供审计或外部工具消费。',
  },
  {
    index: 9,
    id: 'concurrency-executors',
    category: 'compute',
    title: '并发、执行器与并行',
    en: 'ASYNC, EXECUTORS & PARALLELISM',
    lead: '运行时拓扑是类型化程序文本，任务调度、截止线与并行数据流皆有清晰语义。',
    points: [
      '**async / await 与任务**：async fn、async 闭包、`spawn` 任务与 `JoinHandle`、取消与截止线完整协同。',
      '**声明式执行器**：命名池、`percore`、窃取调度、有界队列、按真实 CPU 拓扑物化、钉核、NUMA 布局选择、可观测性（stats / trace）一应俱全。',
      '**执行可验证**：计划哈希证明、真实重放与抗篡改能力让执行拓扑可复核。',
      '**数据并行与共享安全**：`pfor` 数据并行是一等语句；channel 方法式收发按值转移所有权，原子运算族与锁构成共享内存安全基座。',
      '**生命周期与 actor**：借用引用不可跨任务，存活关系由类型系统保证；actor 协议、域分区与弱内存同步覆盖分布式与共享内存两个并发象限。',
    ],
    tags: ['executor', 'spawn on ... within', 'pfor', 'JoinHandle', 'NUMA'],
    accent: 'blue',
    code: `executor io { workers: 2, queue: 16, policy: stealing }

async fn run(ch: Channel<i64>) -> Result<i64> {
    let h = spawn work() on io within 50ms;
    println(h.wait().await?);   // DeadlineExceeded / Cancelled

    ch.send(1).await;
    let msg = ch.recv().await?;
    Ok(msg)
}

pfor i in 0..n { a[i] = b[i] + c[i]; }`,
    file: 'executor.vy',
  },
  {
    index: 10,
    id: 'simd-gpu',
    category: 'compute',
    title: 'SIMD 向量与 GPU 计算',
    en: 'SIMD VECTORS & GPU KERNELS',
    lead: '向量与核函数都是语言内建能力，无需外部 intrinsic 拼装。',
    points: [
      '**SIMD 全矩阵**：覆盖 `{i, u, f}{8..64}x{...}`（64–512 位向量宽度），标量自动 splat 零成本。',
      '**强类型 mask 与车道操作**：比较生成强类型 mask，`blend` 选路、`reduce_sum` 归约、`shuffle::<...>()` 车道重排。',
      '**GPU 核函数**：`#[gpu]` 标记核函数，配套 `GpuBuf<T>`、`gpu.tid()`、`gpu_shared` 块级共享内存与 `gpu.barrier()`，通过 `gpu_launch` 发射。',
      '**模拟与原生双路径**：支持锁步模拟执行与原生 SPIR-V 发射；模拟期数据竞争是运行期错误，支持九类原子 RMW 与收敛值返回。',
    ],
    tags: ['f64x4', 'mask64x4', '#[gpu]', 'SPIR-V', 'gpu_launch'],
    accent: 'pink',
    code: `fn vector_demo() {
    let a: f64x4 = [1.0, 2.0, 3.0, 4.0];
    let m: mask64x4 = a > 2.0;
    let t = m.blend(a, f64x4::zeros());
    println(a.reduce_sum());
    a.shuffle::<0, 2, 1, 3>();
}

#[gpu]
fn kern(xs: GpuBuf<i64>, n: i64) -> i64 {
    let i = gpu.tid();
    let s = gpu_shared::<i64>(32);
    gpu.barrier();
    xs[i]
}

fn launch(xs: GpuBuf<i64>) {
    gpu_launch(kern, 4, 128, xs, 512);
}`,
    file: 'simd-gpu.vy',
  },
  {
    index: 11,
    id: 'scientific-domains',
    category: 'compute',
    title: '学科域：科学计算内嵌',
    en: 'SCIENTIFIC DOMAINS',
    lead: '物理量纲、精确有理数与化学式，成为语言原生表达的一部分。',
    points: [
      '**物理域**：`domain physics` 内建单位自动推导与核算，`1/2 · m · v²` 直接参与量纲检查。',
      '**数学域**：`domain mathematics` 使用精确有理数而非浮点近似（`1/3 + 1/6 = 1/2`），支持集合、矩阵与求和。',
      '**化学域**：`domain chemistry` 提供化学式解析与组成表达。',
      '**两套数值体系互补**：语言内建 `unit` / `to` 单位系统与精确 / 符号数学域，std 数值库（`math::sqrt` 等）提供通用浮点数值计算。',
    ],
    tags: ['domain physics', '精确有理数', 'unit / to', 'domain chemistry'],
    accent: 'cyan',
    code: `let energy = domain physics {
    m = 2 kg;
    v = 3 m / 2 s;
    1/2 · m · v²        // 单位自动推导与核算
};

let exact = domain mathematics {
    1/3 + 1/6           // 精确有理数：1/2
};

domain chemistry {
    // 化学式解析
};`,
    file: 'domains.vy',
  },
  {
    index: 12,
    id: 'metaprogramming',
    category: 'compute',
    title: '元编程：宏、comptime 与 derive',
    en: 'MACROS, COMPTIME & DERIVE',
    lead: '声明式宏、编译期执行与自动派生各司其职，运行期零残余。',
    points: [
      '**声明式宏**：项、语句、表达式、类型位全通，支持 `$(...)` 重复展开与局部宏。',
      '**`comptime`**：编译期执行的过程式元编程，计算结果固化为编译期常量，运行期零残余。',
      '**`derive`**：struct 派生 `Clone` 等能力零手写标注；手写 `impl` 始终优先于自动推导。',
    ],
    tags: ['macro', 'comptime', '#[derive]', '运行期零残余'],
    accent: 'violet',
    code: `macro twice { (x) => (x + x) }
let y = twice!(21);

comptime fn squares() -> [i64; 8] {
    let mut out = [0; 8];
    for i in 0..8 { out[i] = i * i; }
    out
}
static SQ: [i64; 8] = squares();

#[derive(clone, copy)]
struct P { x: i64, y: i64 }`,
    file: 'metaprogramming.vy',
  },
  {
    index: 13,
    id: 'parameter-packs',
    category: 'language',
    title: '参数包与泛型多值',
    en: 'PARAMETER PACKS & VARIADICS',
    lead: '元数编程一等公民化：类型包、值包与推导式在同一套规则下工作。',
    points: [
      '**任意元数转发**：`...Ts` / `...args` 与 `f(args...)` 支持完整函数签名转发。',
      '**类型级索引与算术**：`Ts[0]`、`Ts[Ts.len() - 1]` 与 `const I: usize` 在编译期精确选定返回类型。',
      '**余量绑定与包拼接**：元组模式支持 `let (head, tail...) = args`，`concat` 可连接两个类型包。',
      '**类型 / 值层推导式**：`(for T, i in Ts if i > 0 => T)` 支持编译期过滤，`for inline v in args` 完成值变换。',
      '**类型反射**：`unpack_type(T)` 将元组类型拆解为元素参数包。',
    ],
    tags: ['Ts...', 'Ts.len()', '余量绑定', 'for T, i in Ts', 'unpack_type'],
    accent: 'cyan',
    code: `fn apply<R, ...Ts>(f: fn(Ts...) -> R, ...args: Ts) -> R { f(args...) }
apply(add, 3, 4);

fn first<Ts...>(args...: Ts...) -> Ts[0] { args[0] }
let a = first(42, true);

fn last_of<Ts...>(args...: Ts...) -> Ts[Ts.len() - 1];
fn nth<const I: usize, Ts...>(args...: Ts...) -> Ts[I] { args[I] }
let (head, tail...) = args;

fn concat<As..., Bs...>(a: (As...), b: (Bs...)) -> (As..., Bs...);
fn tail<Ts...>(args...: Ts...) -> (for T, i in Ts if i > 0 => T)...;
let doubled = (for inline v in args => v + v);
unpack_type(T);`,
    file: 'parameter-packs-full.vy',
  },
  {
    index: 14,
    id: 'extended-numerics',
    category: 'language',
    title: '高精度与扩展数值',
    en: 'EXTENDED NUMERICS',
    lead: '从 1 位整型到 f128、大整数与精确有理数，一套类型系统全覆盖。',
    points: [
      '**大整数**：任意精度整型突破定宽上限，满足密码学、科学计算与精确计数需求。',
      '**扩展浮点**：`f128` 与十进制精确浮点文本处理，高精度小数输入不被意外舍入。',
      '**最短往返格式化**：保证“读回来等于写出去”，文本序列化不丢数值精度。',
      '**数值层与类型层协同**：1/2/4 位子位宽、`u256`、`f128`、大整数与精确有理数共享统一类型体系。',
    ],
    tags: ['大整数', 'f128', '精确十进制', '最短往返'],
    accent: 'mint',
    code: `let ratio: f128 = 0.1f128;   // 十进制精确浮点文本

fn bit_packing() {
    let flags: u4 = 15;
    let small: i2 = -2;
    let wide: u256 = (1u256 << 128) + 1u256;   // 后缀定宽，宽度变化显式可见
}`,
    file: 'numerics.vy',
  },
  {
    index: 15,
    id: 'project-engineering',
    category: 'engineering',
    title: '工程与项目组织',
    en: 'MODULES, VERSIONS & TOOLCHAIN',
    lead: '从单文件脚本到多包工作区，可见性、语言版本与依赖信任都有制度化答案。',
    points: [
      '**五单位模型**：`workspace` / `package` / `mod` / `interface` / `artifact` 层次清晰。',
      '**三态可见性**：`priv`（模块子树）/ 缺省（包内）/ `pub`（出包）。',
      '**区域版本声明**：`#[lang_version]` 与 `#[require_dep]` 逐模块声明语言版本与依赖授权，旧系列行为冻结，升级安全共存。',
      '**完整工具链**：`vyc check/run/exe/test/parse/expand/asm` 与 `vy build`；依赖管理覆盖 add / update / outdated / audit / sbom / trust / abi-diff；支持可解释构建（`--explain` / `--reproduce` / `--matrix`）、内建测试框架与双实现差分核验。',
      '**生命周期标注**：具名生命周期与 outlives 可用，推断优先、零标注为默认；高阶多态支持调用点实例化。',
    ],
    tags: ['priv / pub', '#[lang_version]', 'use 身份制', '--reproduce', '#[test]'],
    accent: 'blue',
    code: `mod a, b, c;
priv fn secret() -> i64 { 1 }
use vooying/geom;
use ~geom_legacy as legacy;

#[lang_version("0.18.0")]
#[require_dep("vooying/geom@>= 1.0.0, < 2.0.0")]
mod compat {}

fn f<'a>(x: &'a mut T) -> &'a T;
fn g(s: str) -> str { s }

#[test]
fn divmod_works() {
    let q, r = divmod(17, 5);
    assert(q == 3 && r == 2);
}`,
    file: 'engineering.vy',
  },
  {
    index: 16,
    id: 'stdlib-ecosystem',
    category: 'engineering',
    title: '标准库、生态与静态嵌入',
    en: 'CORE, ALLOC, STD & EMBEDDING',
    lead: '三档库域零导入即用，统一 API 语义，部署可以收敛为单个文件。',
    points: [
      '**三档库域**：`core`（无分配基础面）/ `alloc`（Vec、迭代器、Deque、HashMap 等分配容器）/ `std`（全量标准面），零导入即用。',
      '**官方库集与生态**：官方预装库集 `vykit` 与生态命名空间并行发展，通用库遵循一库一项目一清单。',
      '**std 对齐纪律**：库 API 命名、签名与返回形态遵循统一语义规范，fail-fast 位置有据可依。',
      '**静态资源嵌入**：编译期把二进制资产嵌入产物作类型化常量，部署单文件化。',
    ],
    tags: ['core / alloc / std', 'vykit', 'HashMap', 'embed_file'],
    accent: 'mint',
    code: `fn build_index() {
    let mut scores = HashMap::<str, i64>::new(); // 容器零导入即用
    scores.insert("vylang", 1);

    let manifest = embed_file("vy.toml");       // 编译期嵌入产物
    println(manifest);
}`,
    file: 'stdlib.vy',
  },
  {
    index: 17,
    id: 'embedded-lowlevel',
    category: 'memory',
    title: '嵌入式与底层能力',
    en: 'LOW-LEVEL & TRUSTED BOUNDARIES',
    lead: '不安全的原语保留给真正需要的场景，并被严格限制在显式边界之内。',
    points: [
      '**底层原语齐备**：支持内联汇编 `asm`、volatile 读写与裸指针原语。',
      '**`trusted` 块边界**：不安全能力显式标注并 confined 在边界内，安全代码不依赖边界内部实现细节。',
      '**静态项全谱**：标量、聚合、枚举、函数值与 `dyn` 均可作为静态项，确定性初始化全链定义。',
    ],
    tags: ['trusted', 'asm', 'read_volatile', '裸指针', '静态项'],
    accent: 'pink',
    code: `trusted {
    let v = ptr::read_volatile(p);
    asm("nop");
}

static MODE: u32 = 3;
static HANDLER: fn(i64) -> i64 = identity;

fn identity(x: i64) -> i64 { x }`,
    file: 'lowlevel.vy',
  },
  {
    index: 18,
    id: 'cross-language-interface',
    category: 'memory',
    title: '跨语言接口',
    en: 'CROSS-LANGUAGE INTERFACE',
    lead: '与外部语言和二进制世界建立受控边界，所有权在签名上显式声明。',
    points: [
      '**边界所有权构造器**：契约上下文类型构造器 `borrow` / `owned` 明确描述跨边界借用与拥有关系。',
      '**外部接口域声明**：`vit mod` 声明外部接口域，集中描述结构体、枚举与外部函数签名。',
      '**实现暴露与双向互调**：`provide` 暴露本语言实现，产物模型支持互调，跨界不失控、所有权语义不模糊。',
    ],
    tags: ['vit mod', 'borrow<T>', 'owned<T>', 'provide'],
    accent: 'violet',
    code: `vit mod demo.math {
    struct Vec2 { x: f64, y: f64 }

    fn scale(v: Vec2, k: f64) -> Vec2;
    fn batch(values: borrow<[i64]>) -> owned<[i64]>;
    fn reject(text: borrow<str>) -> owned<str>;
}`,
    file: 'interface.vy',
    note: '接口域为目标设计形态示意；跨语言接口的具体可用范围与语法以官方语法文档为准。',
  },
  {
    index: 19,
    id: 'capability-security',
    category: 'memory',
    title: '能力注册与安全架构',
    en: 'CAPABILITIES & TRUST CHAIN',
    lead: '特权能力显式授予、最小特权拆分执行域，构建信任链一路延伸到产物凭证。',
    points: [
      '**能力注册表**：文件、网络、执行器配置等特权能力显式注册与授予，权限面可审计。',
      '**最小特权执行组织**：执行域按最小特权拆分核心面与扩展面，降低单点权限集中度。',
      '**安全构建与信任链**：构建身份、信任链与产物信任凭证纳入工具链，来源与构建过程可核验。',
    ],
    tags: ['能力注册表', '最小特权', '构建身份', '信任凭证'],
    accent: 'cyan',
    flow: ['能力显式注册', '最小特权授予', '执行域隔离', '产物信任凭证'],
  },
  {
    index: 20,
    id: 'self-hosting-consistency',
    category: 'engineering',
    title: '自举与执行一致性',
    en: 'SELF-HOSTING & CONSISTENCY',
    lead: '用 vylang 写它自己；开发期解释执行与发布期原生编译行为不漂移。',
    points: [
      '**自宿主前端**：词法器、解析器、检查器以 vy 自身编写，自举差分持续核验一致性——语言表达力由“用它写它自己”持续证明。',
      '**解释与原生同语义**：解释执行与原生编译承载同一语义，以逐字节一致为验收基准。',
      '**开发到发布不漂移**：开发期享受快速解释迭代，发布期生成原生二进制，语义始终如一。',
    ],
    tags: ['自宿主', '自举差分', '逐字节一致', '原生二进制'],
    accent: 'blue',
    code: `# 同一源文件，两种执行路径
vyc run pipeline.vy
vyc exe pipeline.vy
./pipeline > native.out
vyc run pipeline.vy > interpreted.out
cmp native.out interpreted.out`,
    file: 'consistency.sh',
  },
  {
    index: 21,
    id: 'diagnostics-ai',
    category: 'engineering',
    title: '诊断与 AI 协作',
    en: 'ACTIONABLE DIAGNOSTICS & AI',
    lead: '错误码精确到规则面，编译器结论以结构化形式交给外部工具与 AI。',
    points: [
      '**错误码诊断体系**：诊断统一编号分段，每个错误码对应精确的语言规则面并附修复指引；报错位置指向定义处而非实例化点——诊断即文档。',
      '**机器可读语义摘要**：输出语义摘要、闭包与调用分析的专用解释视图，外部工具可直接解析。',
      '**成体系的机器接口面**：覆盖会话、上下文、证据、影响面、恢复与统计，让 AI 与构建工具结构化消费编译器结论。',
    ],
    tags: ['错误码分段', '定义处定位', 'vyc explain', '机器可读输出'],
    accent: 'violet',
    code: `# 人类可读诊断与机器可读分析输出
vyc check src/main.vy
vyc explain closure foo.vy
vyc explain closure foo.vy --output-format=json`,
    file: 'diagnostics.sh',
  },
];

export const FEATURE_ADVANTAGES: FeatureAdvantage[] = [
  { index: 1, title: '一等多值返回 + 多载荷 Result', description: '出参模板代码被语言原生形态直接取代。', tag: 'CONTROL FLOW', accent: 'cyan' },
  { index: 2, title: '精化类型 + 证明系统', description: '值域约束进类型，可证明的检查零成本消掉，可严格门控。', tag: 'PROOF', accent: 'mint' },
  { index: 3, title: '契约四轴一体', description: '行为、使用、性能、错误全部协议化，接口偏差在编译期现形。', tag: 'CONTRACT', accent: 'violet' },
  { index: 4, title: '效应显式化', description: '副作用在签名上可见，效果上界约束实现，异步、日志与取消统一语义。', tag: 'EFFECTS', accent: 'pink' },
  { index: 5, title: '泛型 impl 特化', description: '最具体者胜出 + 缺失方法自动回退，派发规则清晰可预期。', tag: 'GENERICS', accent: 'blue' },
  { index: 6, title: '三档内存 + 确定性析构', description: '析构时机确定，内存策略按场景选择，安全标准不变。', tag: 'MEMORY', accent: 'cyan' },
  { index: 7, title: '声明式执行器 + 执行可验证', description: '并发拓扑是类型化程序文本，证据链可复核、抗篡改。', tag: 'CONCURRENCY', accent: 'violet' },
  { index: 8, title: '参数包类型系统', description: '元数泛型编程成为一等公民，转发、索引与推导式贯通。', tag: 'TYPE SYSTEM', accent: 'blue' },
  { index: 9, title: '验证与证据体系', description: '局部验证、契约蕴含推导、证书与信任根，让正确性可携带、可审计。', tag: 'EVIDENCE', accent: 'mint' },
  { index: 10, title: 'SIMD / GPU / 学科域内建', description: '向量、核函数、单位核算与精确值都是语言的一部分。', tag: 'COMPUTE', accent: 'pink' },
  { index: 11, title: '数值全谱覆盖', description: '1 位整型到 f128、大整数、精确有理数，一套类型系统覆盖。', tag: 'NUMERICS', accent: 'cyan' },
  { index: 12, title: '区域版本机制', description: '语言演进与存量代码在同一工程中安全共存。', tag: 'EVOLUTION', accent: 'blue' },
  { index: 13, title: '双执行路径一致 + 自宿主', description: '开发与生产行为不漂移，表达力由自举持续验证。', tag: 'SELF-HOSTING', accent: 'mint' },
  { index: 14, title: '跨语言边界受控', description: '跨界所有权显式声明，互调拥有清晰的产物模型。', tag: 'INTERFACE', accent: 'violet' },
  { index: 15, title: '诊断即文档 + AI 协作', description: '错误码精确到规则面，机器协议输出让工具与 AI 结构化消费结论。', tag: 'TOOLING & AI', accent: 'pink' },
  { index: 16, title: '能力与信任内建', description: '能力注册、安全构建与产物信任凭证成为工具链的一部分。', tag: 'TRUST', accent: 'cyan' },
];
