---
subtitle: Manuel de langue · Exprimer différentes situations avec des énumérations
---

# Utiliser des énumérations pour exprimer différentes situations

Les énumérations mettent un ensemble explicite de possibilités dans le même type, et `match` les gère séparément :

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

`match` vérifie que toutes les situations ont une destination et sont adaptées à la description de la forme, de l'état et du résultat.
