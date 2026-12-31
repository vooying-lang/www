---
subtitle: 语言手册 · 用枚举表达不同情况
---

# 用枚举表达不同情况

枚举把一组明确的可能性放在同一个类型中，`match` 则分别处理它们：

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

`match` 会检查所有情况是否都有去向，适合描述形状、状态和结果。
