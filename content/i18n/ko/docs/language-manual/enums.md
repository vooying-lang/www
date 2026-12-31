---
subtitle: 언어 매뉴얼 · 열거형으로 다양한 상황 표현하기
---

# 열거형을 사용하여 다양한 상황 표현

열거형은 명시적인 가능성 집합을 동일한 유형에 넣고 `match`는 이를 별도로 처리합니다.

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

`match`는 모든 상황에 목적지가 있고 모양, 상태 및 결과를 설명하는 데 적합한지 확인합니다.
