---
subtitle: Sistemas de tipos, coincidencia de patrones y valores invocables
intro: Además de la sintaxis básica, combine genéricos, rasgos, enumeraciones, cierres y capacidades de expresión a nivel de declaración.
points:
  - Combinando genéricos y rasgos
  - Organizar ramas usando coincidencia de patrones
  - Comprender los valores de las funciones y los límites de las capacidades de ejecución
---

# guía de idiomas

Esta guía está dirigida a lectores que ya pueden escribir programas básicos y se centra en combinar expresiones, genéricos, rasgos, enumeraciones y valores invocables en estructuras de programas reutilizables.

## Organizar cálculos con expresiones.

`if`, `match` y `loop` pueden producir valores. La expresión al final de la función se convierte directamente en el valor de retorno, por lo que las ramas y los cálculos se pueden escribir en la misma capa:

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}
```

`guard` es adecuado para excluir condiciones que no cumplen con la entrada de función, de modo que la lógica principal permanezca clara:

```vy
guard valid(input) else {
    return;
}
```

## Genéricos y restricciones de tipo

Los genéricos permiten que se aplique la misma definición a múltiples tipos concretos manteniendo las comprobaciones en tiempo de compilación:

```vy
fn identity<T>(value: T) -> T { value }

let number = identity::<i64>(42);
let text = identity("vylang");
```

Utilice rasgos cuando necesite expresar capacidades compartidas. Las restricciones genéricas se verifican durante la creación de instancias y los tipos que no satisfacen las restricciones no pueden ingresar a la función o estructura de datos correspondiente.

Las funciones genéricas, estructuras, enumeraciones e impl generan instancias concretas. `dyn Trait` se utiliza para objetos que deben procesarse con diferentes implementaciones en tiempo de ejecución; los escenarios aplicables y las restricciones de los dos métodos son diferentes.

## Procesamiento de estructuras de datos con coincidencia de patrones.

`match` puede desarmar la carga útil de enumeración y los campos de estructura, y juntar la forma de los datos y las ramas de procesamiento:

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

`Option<T>` y `Result` se manejan de la misma manera, haciendo que la información de ausencia y falla sea explícita en el tipo.

## Funciones, cierres y valores invocables.

Tanto las funciones como los cierres se pueden pasar por valor. Los cierres pueden capturar valores en su entorno y son adecuados para transferir comportamientos a interfaces como tareas de clasificación, transversales o asincrónicas.

Los parámetros predeterminados, los argumentos con nombre y las lambdas finales pueden reducir el texto repetitivo; Al utilizar estas capacidades, aún debe mantener claros los significados de los parámetros y capturar las relaciones.

## Capacidad expresiva a nivel de declaración.

`for x, i in xs` puede obtener elementos y subíndices al mismo tiempo; Los tipos con el protocolo `next` también pueden participar en la iteración. La interpolación de cadenas utiliza `f"...{expr}..."`.

La gramática se puede analizar, pero eso no significa que todos los métodos de ejecución admitan la misma capacidad. Cuando están involucrados resultados nativos u otros dominios de ejecución, también se debe verificar la descripción de la capacidad actual.

Siguiente capítulo, [Una inmersión profunda en genéricos y rasgos](/docs/intermediate/generics). Los tipos y módulos de uso común se pueden encontrar en el [Manual de biblioteca estándar] independiente (/docs/standard-library).
