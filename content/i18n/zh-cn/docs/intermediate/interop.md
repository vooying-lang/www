---
subtitle: crABI、内联汇编、裸指针与 GPU
intro: 理解 C 边界、原生接口和底层能力的显式安全边界。
points:
  - crABI 与 C 类型
  - 内联汇编与裸指针
  - GPU 与 bare 能力边界
---

# FFI 与底层能力

crABI、内联汇编、裸指针和 GPU 相关能力提供底层接口，但它们不是无边界的逃生通道。解释器、原生后端和真实设备具有不同的支持范围。

> 内容依据：`docs/grammar/compiler/ffi-*.md`、`docs/inline-asm.md`、`docs/embedded.md` 与 `docs/capability-matrix.md`。

## crABI

`crabi` 标记跨越 C 边界的函数、声明组和结构体，`extern "C"` 是等价别名。

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` 用于导入声明，`crabi fn` 可以导入或导出，`crabi struct` 使用 C 兼容布局。解释器不支持跨界调用，应使用 `vyc asm` 或 `vyc exe` 等编译路径。

## 可跨界的类型

| 可以进入 crABI | 不能直接进入 |
|---|---|
| 定宽整型、`usize`、`isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`、枚举、元组 |
| `*mut T`、`*const T` | 数组、切片、引用、泛型 |
| 递归可表示的 `crabi struct` | 非 C 可表示聚合与 vy 专用值 |

文本需要以指针和明确长度表达，不能把 vylang 的堆字符串布局当作 NUL 结尾 C 字符串。

## 调用约定与链接

当前 ABI 以 x86-64 调用约定为基础，整型和浮点参数分别使用对应寄存器，超出寄存器配额或不符合寄存器分类的聚合体走栈。

自产 ELF 可以为导入生成动态链接信息，导出 `crabi fn` 则进入动态符号表。回调蹦床、部分导入函数取引用、可变参数浮点和更多链接形式仍有明确边界。

## 内联汇编

内联汇编只走原生编译路径，解释器会明确拒绝。`#[asm_syntax(intel)]` 与 `#[asm_syntax(att)]` 选择方言，目标寄存器、约束和内存操作必须遵守对应 ABI 与安全边界。

内联汇编能力不等于所有指令、所有目标和所有执行域都已支持，具体形态以 `docs/inline-asm.md` 和测试为准。

## 裸指针与 unsafe 边界

裸指针解引用、部分 extern 操作、`unchecked`、关闭边界检查和溢出回绕都属于需要显式选择的底层边界。

安全代码不能依赖这些逃逸口来隐藏所有权、别名或生命周期问题。未实现的形态应响亮拒绝，而不是自动转成未定义行为。

## GPU 与嵌入式

`#[gpu]` 标记 kernel。CPU 模拟器、`spirv-val` 结构验证和真实 GPU 设备执行是三个不同状态，不能互相替代。

bare/no_std 能力门只证明对应语言子集与静态预算，不表示所有裸机启动、链接和真实设备路径均已完成。使用前应核对目标能力矩阵。

返回[中阶语言指南](/docs/intermediate/language)，或前往[示例库](/examples)继续实践。
