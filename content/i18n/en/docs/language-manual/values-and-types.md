---
subtitle: Language Manual · Values, Variables, and Types
---

# Values, variables and types

Use `let` to name the value. The compiler can usually infer the type, or it can write the type explicitly:

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

In the beginner stage, first get to know these common types:

| type | use | Example |
|---|---|---|
| `i64` | 64-bit signed integer | `42` |
| `f64` | 64-bit floating point number | `3.14` |
| `bool` | Conditional judgment | `true`、`false` |
| `char` | single character | `'v'` |
| `str` | text | `"hello"` |

Numeric values ​​of different widths require explicit conversion, and the compiler will not silently change the way the value is represented.
