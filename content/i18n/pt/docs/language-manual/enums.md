---
subtitle: Manual de Linguagem · Expressando Diferentes Situações com Enumerações
---

# Use enumerações para expressar diferentes situações

As enumerações colocam um conjunto explícito de possibilidades no mesmo tipo e `match` as trata separadamente:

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

`match` verifica se todas as situações têm um destino e são adequadas para descrever forma, estado e resultado.
