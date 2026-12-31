---
subtitle: 语言手册 · 用表达式做出选择
---

# 用表达式做出选择

`if` 不仅能控制执行分支，也能直接产生一个值。函数末尾不带分号的表达式就是返回结果：

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

这段程序输出 `42`。`-> i64` 表示函数返回一个 `i64` 值。
