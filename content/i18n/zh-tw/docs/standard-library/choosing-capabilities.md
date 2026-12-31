---
subtitle: 標準庫 · 選擇合適的能力
---

# 選擇合適的能力

- 只儲存簡單序列時，優先使用陣列或 `Vec<T>`。
- 需要按鍵尋找時，使用 `HashMap<K, V>`。
- 需要去重時，使用 `HashSet<T>`。
- 需要建構文字時，使用 `String`。
- 需要明確處理缺席和失敗時，使用 `Option<T>` 與 `Result`。

返回[文檔中心](/docs)，或繼續閱讀[中階語言指南](/docs/intermediate/language)。
