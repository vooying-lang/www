---
subtitle: 語言手冊 · 用枚舉表達不同狀況
---

# 用枚舉表達不同情況

枚舉把一組明確的可能性放在同一個類型中，`match` 則分別處理它們：

```vy
enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

fn area(shape: Shape) -> f64 {
    match shape {
        Shape::Circle(r) => 3.141592 * r * r,
        Shape::Rect { w, h } => w * h,
    }
}
```

`match` 會檢查所有情況是否都有去向，適合描述形狀、狀態和結果。
