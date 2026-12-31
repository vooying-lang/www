---
subtitle: Language Manual · Making selections with expressions
---

# Make selections using expressions

`if` can not only control execution branches, but also directly generate a value. An expression without a semicolon at the end of a function returns the result:

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

This program outputs `42`. `-> i64` means that the function returns a `i64` value.
