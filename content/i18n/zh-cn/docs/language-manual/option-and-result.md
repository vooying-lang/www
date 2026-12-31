---
subtitle: 语言手册 · 空值与失败
---

# 空值与失败

vylang 没有可空引用。值可能不存在时使用 `Option<T>`，操作可能失败时使用 `Result`。例如，读取列表第一项后，可以明确处理两种情况：

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

下一章，[学习函数与闭包](/docs/beginner/functions)。
