---
subtitle: Manual de lenguaje · Expresar diferentes situaciones con enumeraciones
---

# Usar enumeraciones para expresar diferentes situaciones.

Las enumeraciones colocan un conjunto explícito de posibilidades en el mismo tipo y `match` las maneja por separado:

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

`match` comprueba que todas las situaciones tengan un destino y sean adecuadas para describir forma, estado y resultado.
