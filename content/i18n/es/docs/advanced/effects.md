---
subtitle: Hacer visibles los efectos secundarios a través de interfaces
intro: La línea de efecto describe la capacidad de la función, el controlador explica la operación y la continuación única reanuda el cálculo.
points:
  - Líneas de efectos y controladores.
  - Extensión lineal única
  - control de acceso de vista previa v6
---

# efecto algebraico

Los efectos algebraicos separan "lo que se calcula que debe hacer" de "cómo se explican los efectos secundarios". Las líneas de efectos describen las capacidades de las funciones, los controladores manejan las operaciones dentro del alcance léxico y las continuaciones de una sola vez reanudan los cálculos capturados.

> Contenido basado en: `docs/effects.md`, `docs/grammar/lang/effect-handlers.md` y `docs/langver.md`. Los controladores de efectos utilizan la versión 6 para obtener una vista previa del control de acceso y la versión del idioma predeterminado no avanzará automáticamente debido a la implementación.

## Un ejemplo de Estado completo

```vy
effect State<S> {
    fn get() -> S;
    fn set(value: S);
}

handler LocalState(initial: i64) for State<i64> {
    let mut current = initial;

    get() => resume(current)
    set(value) => {
        current = value;
        resume(())
    }
}

fn answer() -> i64 with {State<i64>} {
    perform State::<i64>::set(42);
    perform State::<i64>::get()
}

fn main() {
    with LocalState(0) {
        println(answer());
    }
}
```

`perform` es un punto de transferencia de control explícito y dinámicamente la última operación de procesamiento del controlador. `with LocalState(0)` instala el controlador y los parámetros y el estado privado del controlador se inicializan de forma independiente cada vez que se activa.

## Filas de efectos e interfaces de funciones.

Las funciones pueden escribir líneas de efectos después del tipo de retorno, haciendo que los efectos secundarios formen parte del contrato de interfaz. Las filas de efectos están desordenadas y son idempotentes, y las instancias genéricas son efectos diferentes. Por ejemplo, `State<i64>` y `State<str>` no se pueden mezclar.

Una línea de efecto vacía `{}` solo significa que no hay efectos algebraicos que vylang pueda rastrear, pero no significa que sea matemáticamente puro, que no tenga pánico, que no tenga asignaciones o que pueda eliminarse arbitrariamente.

## Formulario de controlador

| forma | Comportamiento | Escenarios aplicables |
|---|---|---|
| deep | Reinstale el controlador cuando la recuperación se retrase | Las operaciones posteriores siguen siendo interpretadas por el mismo procesador. |
| shallow | No reinstale el controlador durante la recuperación | Procese solo la etapa actual y devuélvala a la capa exterior más tarde. |
| partial | Las operaciones descubiertas se reenvían al exterior. | Combine múltiples procesadores con diferentes responsabilidades |

Los manejadores no parciales deben cubrir todas las operaciones. `return` sólo se ejecuta cuando el cuerpo principal se completa normalmente; `forward` reenvía la misma operación de la capa exterior con la instantánea del parámetro original para evitar evaluaciones repetidas.

## Renovación única

`resume(v)` restaura la renovación actual y `resume(k, v)` restaura la renovación explícita. Renovación `!Send` de nivel de usuario, de solo movimiento, no clonable y restaurada como máximo una vez.

Las renovaciones no pueden abarcar tareas, crABI o períodos de activación del controlador correspondientes. El cálculo capturado se destruye y su ruta de caída se ejecuta cuando no se restaura; Los disparos múltiples, la serialización y la activación de escapes de período extra no son parte del diseño actual.

## Compilar y ejecutar

El compilador elige según el flujo de control:

- directo: un cuerpo puro o un camino que se puede regresar directamente.
- trampolín: recuperación continua de la cola y avance transparente.
- Captura universal: recuperación sin cola, desconocida temporal o dinámica, utilizando marcos de continuación sin pila.

La ruta de captura universal es una garantía infalible de corrección permanente. El intérprete, el ELF local y el backend del ensamblaje de texto comparten las mismas reglas de ejecución.

Comptime sólo permite efectos puros cerrados y `Fs::read(path)` restringidos; De forma predeterminada, se deniegan las escrituras asíncronas, de red, de proceso, de reloj, aleatorias y de otro tipo.

Siguiente capítulo, [Comprensión de la arquitectura del compilador](/docs/advanced/architecture), o continúe explorando la [Biblioteca de ejemplos](/examples).
