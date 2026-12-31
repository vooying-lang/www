---
subtitle: 标准库 · 键值数据
---

# 键值数据

`HashMap<K, V>` 用于键值映射，`HashSet<T>` 用于去重集合。泛型参数明确键和值的类型：

```vy
let mut scores = HashMap::<str, i64>::new();
scores.put("compiler", 100);
```

读取结果时，根据接口返回的 `Option<T>` 处理键不存在的情况，不要假定每次查找都一定成功。
