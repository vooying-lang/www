---
subtitle: Primeros procedimientos, expresiones y tipos básicos.
intro: Comience con el primer programa y comprenda las entradas de archivos, las expresiones, los tipos de ancho fijo y la coincidencia de patrones básicos.
points:
  - Escribe y ejecuta tu primer programa.
  - Usar expresiones y tipos básicos
  - Comprender las enumeraciones, los valores nulos y los fallos
---

# guía de idiomas

Esta guía está dirigida a lectores nuevos en vylang. Sólo necesita preparar un archivo `.vy` para escribir, ejecutar y comprender su primer programa.

## primer programa

Nuevo `hello.vy`:

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` declara una función, `main` es el punto de entrada del programa y `println` envía una línea de texto al terminal. Ejecute el siguiente comando:

```bash
vyc run hello.vy
```

Cuando necesite generar programas nativos, utilice:

```bash
vyc exe hello.vy
```

## Valores, variables y tipos.

Utilice `let` para nombrar el valor. El compilador normalmente puede inferir el tipo o puede escribir el tipo explícitamente:

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

En la etapa principiante, primero conozca estos tipos comunes:

| tipo | usar | Ejemplo |
|---|---|---|
| `i64` | Entero con signo de 64 bits | `42` |
| `f64` | número de coma flotante de 64 bits | `3.14` |
| `bool` | Juicio condicional | `true`、`false` |
| `char` | carácter único | `'v'` |
| `str` | texto | `"hello"` |

Los valores numéricos de diferentes anchos requieren una conversión explícita y el compilador no cambiará silenciosamente la forma en que se representa el valor.

## Hacer selecciones usando expresiones.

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

## Usar enumeraciones para expresar diferentes situaciones.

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

## Valores nulos y fallo

vylang no tiene ninguna referencia que acepte valores NULL. Utilice `Option<T>` cuando el valor no exista, utilice `Result` cuando la operación pueda fallar. Por ejemplo, después de leer el primer elemento de una lista, se pueden manejar explícitamente dos casos:

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

Siguiente capítulo, [Funciones de aprendizaje y cierres](/docs/beginner/functions).
