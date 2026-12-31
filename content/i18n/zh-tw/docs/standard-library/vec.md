---
subtitle: 標準函式庫 · 使用 Vec
---

# 使用 Vec

`Vec<T>` 適合需要追加元素、依位置讀取、依序遍歷的場景：

```vy
let mut values = Vec::<i64>::new();
values.push(10);
values.push(20);
values.push(30);

println(values.len());
```

`len()` 傳回元素數量。遍歷可以使用 `into_iter()`，需要保留原容器時則使用不消耗容器的存取方式。
