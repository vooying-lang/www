---
subtitle: 标准库 · 使用 Vec
---

# 使用 Vec

`Vec<T>` 适合需要追加元素、按位置读取和依次遍历的场景：

```vy
let mut values = Vec::<i64>::new();
values.push(10);
values.push(20);
values.push(30);

println(values.len());
```

`len()` 返回元素数量。遍历可以使用 `into_iter()`，需要保留原容器时则使用不消耗容器的访问方式。
