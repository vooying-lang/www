---
subtitle: Manual de Idiomas · Realizar selecciones con expresiones
---

# Hacer selecciones usando expresiones.

`if` no solo puede controlar las ramas de ejecución, sino también generar directamente un valor. Una expresión sin punto y coma al final de una función devuelve el resultado:

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

Este programa genera `42`. `-> i64` significa que la función devuelve un valor `i64`.
