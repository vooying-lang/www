---
subtitle: 嵌入式手册 · 可跨界的类型
---

# 可跨界的类型

| 可以进入 crABI | 不能直接进入 |
|---|---|
| 定宽整型、`usize`、`isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`、枚举、元组 |
| `*mut T`、`*const T` | 数组、切片、引用、泛型 |
| 递归可表示的 `crabi struct` | 非 C 可表示聚合与 vy 专用值 |

文本需要以指针和明确长度表达，不能把 vylang 的堆字符串布局当作 NUL 结尾 C 字符串。
