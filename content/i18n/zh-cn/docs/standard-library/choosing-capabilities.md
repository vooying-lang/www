---
subtitle: 标准库 · 选择合适的能力
---

# 选择合适的能力

- 只保存简单序列时，优先使用数组或 `Vec<T>`。
- 需要按键查找时，使用 `HashMap<K, V>`。
- 需要去重时，使用 `HashSet<T>`。
- 需要构建文本时，使用 `String`。
- 需要明确处理缺席和失败时，使用 `Option<T>` 与 `Result`。

返回[文档中心](/docs)，或继续阅读[中阶语言指南](/docs/intermediate/language)。
