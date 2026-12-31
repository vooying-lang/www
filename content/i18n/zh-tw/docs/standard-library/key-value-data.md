---
subtitle: 標準庫 · 鍵值數據
---

# 鍵值數據

`HashMap<K, V>` 用於鍵值映射，`HashSet<T>` 用於去重集合。泛型參數明確鍵和值的型別：

```vy
let mut scores = HashMap::<str, i64>::new();
scores.put("compiler", 100);
```

讀取結果時，根據介面傳回的 `Option<T>` 處理鍵不存在的情況，不要假定每次查找都一定成功。
