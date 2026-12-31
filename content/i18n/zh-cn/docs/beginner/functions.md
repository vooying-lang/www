---
subtitle: 参数、变参、尾随 lambda 与可调用值
intro: 默认参数、命名实参、数组脱糖变参、尾随 lambda 和统一可调用模型。
points:
  - 默认参数与命名实参
  - 变参与尾随 lambda
  - 闭包捕获与函数值
---

# 函数与闭包

函数支持默认参数、命名实参、变参和尾随 lambda。闭包与函数值由统一可调用模型承载，调用便利能力最终都会归一为明确的普通调用。

> 内容依据：`docs/grammar/lang/functions-parameters.md`、`functions-callable-model.md` 与 `docs/callable-implementation.md`。

## 默认参数

缺省参数必须连续居尾：

```vy
fn Button(label: str, width: i64 = 0) -> View
Button("确认")
Button("确认", 100)
```

缺省表达式在每次调用点重新求值，而不是只在函数定义时计算一次。参数类型不匹配、缺少必需参数都会得到诊断。

## 命名实参

命名实参使用 `名称 = 值`，位置参数仍从左占位：

```vy
rect(1, 2, w = 3)
rect(x = 1, y = 2, w = 3)
```

显式实参始终按源码书写顺序求值，再按签名重排。未知名称、重复覆盖和缺失参数会被拒绝。

自由函数、泛型函数、inherent/trait 方法和 extern 声明支持命名实参；局部函数值与闭包调用不携带参数名，因此不支持这一能力。

## 数组脱糖变参

```vy
fn Row(...children: View) -> View
Row(a, b, c)
Row()
```

定义侧的 `children` 是普通 `[View]` 数组，调用侧的多余实参会打包成数组。变参必须居尾、没有默认值，extern 不使用这种脱糖形式。

函数值类型只保留固定的 `fn([T])` 形式，通过函数值调用时不会再次自动打包。

## 尾随 lambda

```vy
Button("确认") { submit(); }
Button("确认") { |ev: Ev| handle(ev) }
```

尾随闭包映射到最后一个参数。未以 `|` 开头的块按零参闭包处理；带参闭包在原生编译路径需要显式参数类型标注。

解析器会在 `if`、`while`、`for`、`match` 和 `with` 头部抑制尾随 lambda，避免把控制流主体误认为闭包。

## 闭包与捕获

闭包可以捕获环境，函数值和闭包可以参与高阶调用。统一可调用模型还覆盖：

- 捕获布局与所有权。
- 用户 `call` 协议和 ExactlyOnce。
- owning / borrowed `dyn fn` 的分阶段支持。
- 可调用对象的效果行与静态特化。
- Future 的 `call` 与 `poll` 分离。

这些能力的解释器、文本后端和自产 ELF 覆盖并不完全一致。特别是部分 dyn fn 原生路径仍会响亮拒绝，应结合 `docs/capability-matrix.md` 判断。

下一章，[了解运行、检查与项目构建](/docs/beginner/tooling)。
