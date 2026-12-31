---
subtitle: 单态化、关联项与动态派发
intro: 类型参数、const 泛型、参数包、Trait 和 dyn Trait 的完整使用方式与边界。
points:
  - 泛型单态化
  - Trait 与关联项
  - 静态派发与 dyn Trait
---

# 泛型与 Trait

泛型让数据结构、函数和实现复用同一套定义，同时保留定宽类型与静态检查。vylang 在类型检查阶段生成具体实例，后续编译只处理这些实例，不把泛型擦除成无类型的运行时容器。

> 内容依据：`docs/grammar/lang/generics.md`、`trait-*.md`、`docs/capability-matrix.md`。

## 类型参数与约束

泛型参数使用尖括号声明，约束可以写在参数或 `where` 子句中。类型参数可以具有默认值，函数、结构体、枚举、类型别名和 impl 都可以使用泛型。

```vy
fn identity<T>(value: T) -> T { value }

let a = identity::<i64>(42);
let b = identity("vylang");
```

实例推导优先考虑显式实参，其次使用类型标注，最后根据实参和字段值推导。缺少必要信息或约束不满足时，编译器会明确拒绝。

## 单态化

`vyc check` 为定义和有序实参生成结构化实例键，再克隆模板并代入。`Foo<3>` 与 `Foo<4>` 是不同类型，泛型结构体也会得到各自的布局与形状信息。

- 泛型函数和方法生成具体实例。
- 关联类型按具体 Self 归一。
- 默认方法按 impl 环境生成。
- 实例递归展开具有不动点和预算限制，避免无限物化。

## Const 泛型

`const N: usize` 允许值成为类型的一部分。整型、布尔、字符字面量和受限常量表达式可作为实参，浮点与字符串实参目前明确拒绝。

Const 实参的语言版本门控为 0.4；声明和调用两侧的门禁行为以 `docs/langver.md` 为准。

## 可变参数泛型

语言版本 0.14 起提供类型参数包：

```vy
fn apply<R, ...Ts>(f: fn(Ts...) -> R, ...args: Ts) -> R { f(args...) }
struct V<...Ts> { vals: Ts }
```

参数包必须居尾且至多一个。包在实例中归一为元组，`Ts...` 只在允许的类型列表位置展开，值位展开要求对应的元组值。

## Trait 与关联项

Trait 描述共享能力，可以包含方法、关联类型、关联常量和默认实现。泛型 trait 与 impl 同样参与单态化，手写 inherent 或显式 impl 方法优先于默认方法。

Trait 别名可以组合已有 trait，但不能作为 impl 目标；别名环和 supertrait 环会被检查。

## 静态派发与 dyn Trait

静态派发在编译期确定实现，适合零成本抽象。`dyn Trait` 使用胖值承载数据与虚表信息，适合需要异构对象的场景。

- `is` 可用于 dyn 接收者的运行期类型检查。
- 对象安全、coercion 和可用 impl 有明确限制。
- dyn Trait 的 SPIR-V、bare 等执行域支持程度不同，应查阅能力矩阵。

下一章，[理解内存管理](/docs/intermediate/memory)。
