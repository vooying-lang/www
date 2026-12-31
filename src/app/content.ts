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
  category?: string;
  label?: string;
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
  category?: string;
  label?: string;
  docs: DocSection[];
}

export interface DocsHome {
  eyebrow: string;
  title: string;
  description: string;
  countLabel: string;
  countHint: string;
  referenceEyebrow: string;
  referenceTitle: string;
  referenceDescription: string;
  applicationEyebrow: string;
  applicationTitle: string;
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
