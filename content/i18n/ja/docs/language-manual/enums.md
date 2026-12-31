---
subtitle: 言語マニュアル · 列挙型でさまざまな状況を表現する
---

# 列挙を使用してさまざまな状況を表現する

列挙では、可能性の明示的なセットが同じ型に入れられ、`match` はそれらを個別に処理します。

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

`match` は、すべての状況に目的地があり、形状、状態、結果を記述するのに適しているかどうかをチェックします。
