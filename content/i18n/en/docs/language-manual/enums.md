---
subtitle: Language Manual · Expressing Different Situations with Enumerations
---

# Use enumerations to express different situations

Enumerations put an explicit set of possibilities into the same type, and `match` handles them separately:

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

`match` checks that all situations have a destination and are suitable for describing shape, state, and result.
