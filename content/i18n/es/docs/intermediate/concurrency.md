---
subtitle: Corrutinas, canales y actores sin pila
intro: Utilice spawn y .await para aclarar el inicio y la suspensión de tareas y comprender la simultaneidad estructurada y los límites de ejecución actuales.
points:
  - Unirse a Handle y cancelar
  - Canales y actores
  - Límites actuales de las capacidades de ejecución multinúcleo
---

# Modelo de concurrencia

vylang unifica la ejecución asincrónica con corrutinas sin pila. El inicio, la suspensión, la espera y la cancelación de tareas son claramente visibles en el código fuente. Los límites se establecen mediante el paso de mensajes de forma predeterminada y las primitivas de sincronización de memoria compartida están reservadas para escenarios sensibles al rendimiento.

> Contenido basado en: `docs/grammar.md` §25, `docs/concurrency.md`, `docs/async-native.md` y `docs/capability-matrix.md`. Este capítulo separa la semántica del lenguaje de las capacidades actuales del ejecutor.

## dos marcadores visibles

- `spawn`: punto de inicio de la tarea, devuelve `JoinHandle<T>`.
- `.await`: El punto de suspensión semántica, los canales, los temporizadores y la IO siguen esta regla.

```vy
fn worker() {
    timer::sleep(1ms).await;
    println("worker woke");
}

fn main() {
    let h = spawn worker() as "worker";
    match h.wait().await {
        Ok(_) => println("joined"),
        Err(_) => println("task failed"),
    }
}
```

Cuando `.await` aparece en el cuerpo de la función, se puede deducir que es una función suspendible, o se puede usar `async fn` explícitamente. `spawn` siempre se refiere a tareas de rutina y los subprocesos de CPU desnudos usan `thread`. Los dos no se mezclan.

## JoinHandle y error de tarea

`h.wait().await` devuelve `Result<T, TaskError>`. Los pánicos en las tareas se convierten en errores de tareas en lugar de propagarse directamente a todo el ejecutor. Unirse es una operación final y el mismo identificador no puede esperar el resultado repetidamente.

Los parámetros de la tarea requieren una propiedad clara. El préstamo entre tareas está estrictamente restringido y debe transmitirse mediante transferencia de valor, contenedor o canal compartido; `.await` directo dentro de la misma tarea no equivale a compartir tareas cruzadas.

## Concurrencia estructurada y cancelación

- `scope` realiza cancelación y fusión al salir del alcance léxico.
- `CancelToken` se utiliza para la propagación de cancelación colaborativa.
- `Deadline` se utiliza para restringir el tiempo de finalización y se cancelará cuando expire el tiempo de espera.
- `select` se utiliza para esperar varios resultados simultáneos.
- `h.cancel()` se utiliza para la cancelación de controles, y la limpieza de tareas aún debe seguir los contratos de dominio de ejecución y eliminación correspondientes.

## Canales, Actores y Sincronización

| mecanismo | Usos típicos |
|---|---|
| `Mpsc`、`MpscUnbounded` | Mensajería para múltiples productores y un solo consumidor |
| `Rendezvous`、`Oneshot` | Citas y resultados únicos |
| `Broadcast`、`Watch` | Transmitir y compartir el último estado |
| Actor Mailbox | Buzón de mensajes del actor |
| `select`、`scope` | Espera concurrente y gestión del ciclo de vida. |

El modelo de actor absorbe ideas maduras de tolerancia a fallas, incluida la estrategia de enlace, monitoreo, supervisión y reinicio. Se pueden usar bloqueos asincrónicos, semáforos, Notificar y Barrera en escenarios de memoria compartida, pero el paso de mensajes aún se recomienda de forma predeterminada.

## paralelismo de datos

`pfor` expresa bucle paralelo, y `reduce` y `reduce_det` expresan reducción. Elija la reducción determinista cuando se requieran resultados reproducibles.

```vy
let total = pfor i in 0..n reduce_det(0, |x, y| x + y) {
    i + 1
};
```

## límite de capacidad de ejecución actual

Actualmente, existen corrutinas, canales, actores, primitivas de sincronización e implementaciones de plano de control nativos de un solo subproceso. El último `async-native.md` también registra la primera división de ejecución por núcleo: `spawn_on` puede enviar tareas a subprocesos de trabajo reales, publicar resultados y activar JoinHandle.

Esto todavía no equivale a que se complete la ejecución universal de múltiples núcleos. La programación del robo de tareas, el canal/actor completo entre núcleos, el reciclaje unificado, la respuesta a eventos y la matriz de fallas completa aún están en construcción; No se puede indicar `spawn_on` ya que todas las capacidades entre núcleos están listas.

A continuación, [Más información sobre tipos avanzados](/docs/intermediate/data-types).
