---
subtitle: 語言手冊 · 空值與失敗
---

# 空值與失敗

vylang 沒有可空引用。數值可能不存在時使用 `Option<T>`，操作可能失敗時使用 `Result`。例如，在讀取清單第一項後，可以明確處理兩種情況：

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

下一章，[學習函數與閉包](/docs/beginner/functions)。
