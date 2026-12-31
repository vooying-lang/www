---
subtitle: 嵌入式手冊 · 可跨界的類型
---

# 可跨界的類型

| 可以進入 crABI | 不能直接進入 |
|---|---|
| 定寬整數、`usize`、`isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`、枚舉、元組 |
| `*mut T`、`*const T` | 數組、切片、引用、泛型 |
| 遞歸可表示的 `crabi struct` | 非 C 可表示聚合與 vy 專用值 |

文字需要以指標和明確長度表達，不能把 vylang 的堆疊字串佈局當作 NUL 結尾 C 字串。
