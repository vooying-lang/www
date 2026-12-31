---
subtitle: comptime、反射与声明式宏
intro: 在编译期完成求值、类型反射、宏展开和受控输入。
points:
  - comptime 求值
  - 声明与语义反射
  - 声明式宏与 derive
---

# 编译期与宏

编译期计算把可确定的工作留在构建阶段。vylang 复用解释器执行 comptime，并提供 const 泛型、反射、声明式宏和受控的编译期文件访问。

> 内容依据：`docs/grammar/lang/compile-comptime.md`、`compile-macros.md`、`docs/comptime-plan.md` 与 `docs/macros.md`。

## Comptime 块与表达式

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}

let answer = comptime { fib(10) };
```

`comptime { ... }` 在编译期求值，结果折叠为常量。需要编译期值的位置也接受 `comptime fib(10)` 这样的单表达式形式。

运行期名字、失败的断言、无法折叠的聚合结果和超出求值预算都会形成明确编译错误。默认求值步数具有上限，防止无限循环或指数展开拖死编译器。

## Const 求值模型

受限常量表达式使用 mini 求值器，comptime 块使用完整解释器，两者共享全局 const 值表。

编译期整数采用无限域计算，绑定到声明类型时才收窄；超出目标类型表示域会报错，而不是静默回绕。`embed_file` 等输入会进入依赖指纹，确保内容变化使缓存失效。

## 反射

| API | 用途 |
|---|---|
| `typeInfo(T)` | 类型种类、名称、字段、变体及可用布局信息 |
| `fieldsOf(T)` | 结构体字段名称与类型 |
| `variantsOf(T)` | 枚举变体 |
| `semanticTypeInfo(T)` | 类型检查后的 impl、方法与效果等语义信息 |

声明与布局反射在 comptime 中使用；语义反射有独立的阶段门，不能用早期源码信息冒充类型检查后的语义事实。

## 声明式宏

语言版本 0.8 起启用 `macro`：

```text
macro name {
    (matcher) => { transcriber }
}
```

调用使用 `name!(...)`、`name![...]` 或 `name!{...}`。支持表达式、类型、模式、语句、标识符、字面量、块、路径、可见性、token tree 和 item 等 fragment。

宏展开在模块合成之后、comptime fold 之前执行，具有展开轮数上限。转录器产生的普通绑定会进行 mixed-site 重命名，降低意外捕获风险。

## 过程宏与派生

`comptime fn` 可以处理 `syntax::Node`，用于 fn-like 过程宏。`#[derive(T)]` 按约定查找 `derive_T`，语义 derive 会在类型检查后展开并重新检查生成项。

属性宏、模式位、完整的 SyntaxContext 卫生模型和展开缓存仍有明确留界，不能将设计面全部视为当前能力。

下一章，[理解代数效应](/docs/advanced/effects)。
