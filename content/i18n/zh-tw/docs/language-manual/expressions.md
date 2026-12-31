---
subtitle: 語言手冊 · 用表達式做出選擇
---

# 用表達式做出選擇

`if` 不僅能控制執行分支，也能直接產生一個值。函數末尾不帶分號的表達式就是回傳結果：

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

這段程式輸出 `42`。 `-> i64` 表示函數傳回一個 `i64` 值。
