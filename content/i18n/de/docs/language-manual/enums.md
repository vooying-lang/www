---
subtitle: Sprachhandbuch · Verschiedene Situationen mit Aufzählungen ausdrücken
---

# Verwenden Sie Aufzählungen, um unterschiedliche Situationen auszudrücken

Aufzählungen fügen einen expliziten Satz von Möglichkeiten in denselben Typ ein und `match` behandelt sie separat:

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

`match` prüft, ob alle Situationen ein Ziel haben und zur Beschreibung von Form, Zustand und Ergebnis geeignet sind.
