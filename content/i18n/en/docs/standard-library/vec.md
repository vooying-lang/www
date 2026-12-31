---
subtitle: Standard Library · Using Vec
---

# Use Vec

`Vec<T>` is suitable for scenarios that require appending elements, reading by position, and traversing sequentially:

```vy
let mut values = Vec::<i64>::new();
values.push(10);
values.push(20);
values.push(30);

println(values.len());
```

`len()` returns the number of elements. You can use `into_iter()` for traversal. If you need to retain the original container, use the access method that does not consume the container.
