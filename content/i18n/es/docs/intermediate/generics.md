---
subtitle: Monomorfismo, dependencias y despacho dinámico.
intro: Uso completo y límites de parámetros de tipo, genéricos constantes, paquetes de parámetros, rasgos y rasgos dyn.
points:
  - monomorfismo genérico
  - Rasgos y elementos relacionados
  - Despacho estático y rasgo dyn
---

# Genéricos y rasgos

Los genéricos permiten que las estructuras de datos, funciones e implementaciones reutilicen el mismo conjunto de definiciones manteniendo tipos de ancho fijo y comprobaciones estáticas. vylang genera instancias específicas durante la fase de verificación de tipo, y la compilación posterior solo procesa estas instancias sin borrar los genéricos en contenedores de tiempo de ejecución sin tipo.

> Base del contenido: `docs/grammar/lang/generics.md`, `trait-*.md`, `docs/capability-matrix.md`.

## Tipo de parámetros y restricciones

Los parámetros genéricos se declaran mediante corchetes angulares y las restricciones se pueden escribir en parámetros o cláusulas `where`. Los parámetros de tipo pueden tener valores predeterminados, y las funciones, estructuras, enumeraciones, alias de tipo e impl pueden usar genéricos.

```vy
fn identity<T>(value: T) -> T { value }

let a = identity::<i64>(42);
let b = identity("vylang");
```

La derivación de instancias da prioridad a los argumentos explícitos, seguidos por el uso de anotaciones de tipo y, finalmente, la derivación basada en parámetros y valores de campo reales. Cuando falta información necesaria o no se cumplen las restricciones, el compilador la rechazará explícitamente.

## monomorfismo

`vyc check` genera claves de instancia estructuradas para definiciones y argumentos ordenados, luego clona la plantilla y la sustituye. `Foo<3>` y `Foo<4>` son tipos diferentes y la estructura genérica también obtendrá su propia información de diseño y forma.

- Las funciones y métodos genéricos generan instancias concretas.
- Los tipos de asociación están normalizados por el Yo específico.
- El método predeterminado se genera según el entorno impl.
- El desenrollado recursivo de instancias tiene puntos fijos y restricciones presupuestarias para evitar una materialización infinita.

## constante genérica

`const N: usize` permite que los valores formen parte del tipo. Se permiten como argumentos números enteros, booleanos, caracteres literales y expresiones constantes restringidas; actualmente, los argumentos de punto flotante y de cadena se rechazan explícitamente.

La puerta de versión de idioma del parámetro real Const es 0,4; el comportamiento de la puerta en ambos lados de la declaración y la llamada se basa en `docs/langver.md`.

## genéricos variados

Los paquetes de parámetros de tipo están disponibles desde la versión de idioma 0.14:

```vy
fn apply<R, ...Ts>(f: fn(Ts...) -> R, ...args: Ts) -> R { f(args...) }
struct V<...Ts> { vals: Ts }
```

El paquete de parámetros debe ser el último y como máximo uno. El paquete está normalizado a una tupla en la instancia. `Ts...` solo se expande en la posición permitida de la lista de tipos, y la expansión del bit de valor requiere el valor de tupla correspondiente.

## Rasgos y elementos relacionados

Los rasgos describen capacidades compartidas y pueden incluir métodos, tipos asociados, constantes asociadas e implementaciones predeterminadas. Los rasgos genéricos participan tanto en el monomorfismo como en el impl, y los métodos impl inherentes o explícitos escritos a mano tienen prioridad sobre los métodos predeterminados.

Los alias de rasgos pueden componer rasgos existentes, pero no pueden ser objetivos implícitos; Se comprueban los anillos de alias y los anillos de superrasgo.

## Despacho estático y rasgo dyn

El despacho estático se implementa en tiempo de compilación y es adecuado para la abstracción sin costo. `dyn Trait` utiliza valores gruesos para transportar datos e información de tablas virtuales, lo cual es adecuado para escenarios que requieren objetos heterogéneos.

- `is` se puede utilizar para comprobar el tipo de tiempo de ejecución de receptores dyn.
- Existen restricciones explícitas sobre la seguridad de los objetos, la coerción y las implicaciones disponibles.
- SPIR-V, bare y otros dominios de ejecución de dyn Trait tienen diferentes niveles de soporte, por lo que debe verificar la matriz de capacidades.

Siguiente capítulo, [Comprensión de la gestión de la memoria](/docs/intermediate/memory).
